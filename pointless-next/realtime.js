/* Pointless: real-time layer.
 *
 * The app only talks to this interface, so the transport can be swapped
 * (Supabase today, Azure Web PubSub inside the company, BroadcastChannel for local tests).
 *
 *   const conn = PointlessRealtime.create(config, {room, id});
 *   conn.connect({
 *     status(s)          // 'live' | 'off'
 *     presence(list)     // [{id, meta}] everyone currently in the room (yourself included)
 *     event(name, data)  // a message another player sent with conn.send
 *   });
 *   conn.send(name, data)  // to everyone else in the room (never echoed back)
 *   conn.track(meta)       // your presence data (name, avatar, vote, away...)
 *   conn.close()
 *
 * Adding a provider: PointlessRealtime.adapters.myProvider = (config, {room, id}) => conn
 */
(function () {
  'use strict';
  const R = (window.PointlessRealtime = window.PointlessRealtime || { adapters: {} });
  R.adapters = R.adapters || {};
  R.create = function (config, opts) {
    const cfg = config || {};
    const make = R.adapters[cfg.provider || 'supabase'];
    if (!make) throw new Error('Pointless: unknown realtime provider "' + cfg.provider + '"');
    return make(cfg, opts);
  };

  const loadScript = (src) => new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s);
  });

  /* ---------- Supabase Realtime (broadcast + presence, no tables) ---------- */
  R.adapters.supabase = function (cfg, { room, id }) {
    let ch = null, h = null;
    function wire() {
      if (!window.supabase) { h.status('off'); return; }
      const sb = window.supabase.createClient(cfg.url, cfg.key, {
        auth: { persistSession: false, autoRefreshToken: false },
        realtime: { params: { eventsPerSecond: cfg.eventsPerSecond || 20 } },
      });
      ch = sb.channel((cfg.prefix || 'pointless-') + room, { config: { broadcast: { self: false }, presence: { key: id } } });
      ch.on('presence', { event: 'sync' }, () => {
        const st = ch.presenceState(), list = [];
        for (const [k, metas] of Object.entries(st)) {
          const m = metas && metas[metas.length - 1];
          if (m && typeof m === 'object') list.push({ id: String(k), meta: m });
        }
        h.presence(list);
      });
      ch.on('broadcast', { event: '*' }, ({ event, payload }) => h.event(event, payload));
      ch.subscribe((st) => {
        if (st === 'SUBSCRIBED') h.status('live');
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') h.status('off');
      });
    }
    return {
      connect(handlers) {
        if (h) return; h = handlers;
        if (window.supabase) { wire(); return; }
        loadScript(cfg.lib || 'supabase.js').then(wire, () => h.status('off'));
      },
      send(event, payload) {
        if (!ch) return;
        try { const r = ch.send({ type: 'broadcast', event, payload }); r && r.catch && r.catch(() => {}); } catch (e) {}
      },
      track(meta) { if (ch) try { ch.track(meta); } catch (e) {} },
      close() { if (ch) try { ch.unsubscribe(); } catch (e) {} ch = null; },
    };
  };

  /* ---------- presence over plain messages (for transports without presence) ----------
   * Each client announces itself on join, on every change and every `beat` ms.
   * Peers that stay silent for `ttl` ms are dropped. */
  function heartbeatPresence(id, sendRaw, onList, beat, ttl) {
    const peers = new Map(); let me = null, timer = null, sweep = null;
    const emit = () => {
      const list = [];
      peers.forEach((p, k) => list.push({ id: k, meta: p.meta }));
      if (me) list.push({ id, meta: me });
      onList(list);
    };
    return {
      start() {
        sendRaw({ t: 'presq' });
        timer = setInterval(() => me && sendRaw({ t: 'pres', m: me }), beat);
        sweep = setInterval(() => {
          const now = Date.now(); let gone = false;
          peers.forEach((p, k) => { if (now - p.at > ttl) { peers.delete(k); gone = true; } });
          if (gone) emit();
        }, 2000);
      },
      stop() { clearInterval(timer); clearInterval(sweep); if (me) sendRaw({ t: 'bye' }); peers.clear(); },
      track(meta) { me = meta; sendRaw({ t: 'pres', m: meta }); emit(); },
      onRaw(msg) {
        if (!msg || typeof msg !== 'object' || typeof msg.from !== 'string' || msg.from === id) return false;
        if (msg.t === 'pres' && msg.m && typeof msg.m === 'object') { peers.set(msg.from.slice(0, 40), { meta: msg.m, at: Date.now() }); emit(); return true; }
        if (msg.t === 'presq') { if (me) setTimeout(() => sendRaw({ t: 'pres', m: me }), 50 + Math.random() * 400); return true; }
        if (msg.t === 'bye') { if (peers.delete(msg.from)) emit(); return true; }
        return false;
      },
    };
  }
  R.heartbeatPresence = heartbeatPresence;

  /* ---------- BroadcastChannel: tabs of the same browser, no network (?rt=local) ---------- */
  R.adapters.local = function (cfg, { room, id }) {
    let bc = null, h = null, pres = null;
    const raw = (m) => { if (bc) try { bc.postMessage({ ...m, from: id }); } catch (e) {} };
    return {
      connect(handlers) {
        if (h) return; h = handlers;
        if (typeof BroadcastChannel !== 'function') { h.status('off'); return; }
        bc = new BroadcastChannel((cfg.prefix || 'pointless-') + room);
        pres = heartbeatPresence(id, raw, (l) => h.presence(l), cfg.beat || 5000, cfg.ttl || 15000);
        bc.onmessage = ({ data }) => {
          if (pres.onRaw(data)) return;
          if (data && data.t === 'ev' && data.from !== id && typeof data.e === 'string') h.event(data.e, data.p);
        };
        pres.start();
        setTimeout(() => h.status('live'), 0);
      },
      send(event, payload) { raw({ t: 'ev', e: event, p: payload }); },
      track(meta) { if (pres) pres.track(meta); },
      close() { if (pres) pres.stop(); if (bc) bc.close(); bc = null; },
    };
  };

  /* ---------- Azure Web PubSub (json.webpubsub.azure.v1, client-to-group) ----------
   * Needs a small server endpoint (cfg.negotiateUrl) that returns {url} from
   * WebPubSubServiceClient.getClientAccessToken({userId, roles:[
   *   'webpubsub.joinLeaveGroup.<group>', 'webpubsub.sendToGroup.<group>']}).
   * cfg.getToken (optional) returns a bearer token (Entra ID) sent to that endpoint.
   * Not yet tested against a real Azure resource. */
  R.adapters.webpubsub = function (cfg, { room, id }) {
    const group = (cfg.prefix || 'pointless-') + room;
    let ws = null, h = null, pres = null, ack = 1, closed = false, tries = 0;
    const raw = (m) => {
      if (!ws || ws.readyState !== 1) return;
      try { ws.send(JSON.stringify({ type: 'sendToGroup', group, dataType: 'json', noEcho: true, data: { ...m, from: id } })); } catch (e) {}
    };
    async function open() {
      try {
        const headers = {};
        if (cfg.getToken) headers.Authorization = 'Bearer ' + (await cfg.getToken());
        const u = cfg.negotiateUrl + (cfg.negotiateUrl.includes('?') ? '&' : '?') + 'room=' + encodeURIComponent(room) + '&id=' + encodeURIComponent(id);
        const res = await fetch(u, { headers, credentials: 'include' });
        if (!res.ok) throw new Error('negotiate ' + res.status);
        const { url } = await res.json();
        ws = new WebSocket(url, 'json.webpubsub.azure.v1');
      } catch (e) { h.status('off'); retry(); return; }
      const joinId = ack++;
      ws.onopen = () => ws.send(JSON.stringify({ type: 'joinGroup', group, ackId: joinId }));
      ws.onmessage = ({ data }) => {
        let msg; try { msg = JSON.parse(data); } catch (e) { return; }
        if (msg.type === 'ack' && msg.ackId === joinId) {
          if (msg.success === false && !(msg.error && msg.error.name === 'Duplicate')) { h.status('off'); return; }
          tries = 0; h.status('live'); pres.start(); return;
        }
        if (msg.type === 'message' && msg.from === 'group' && msg.group === group) {
          const d = msg.data;
          if (pres.onRaw(d)) return;
          if (d && d.t === 'ev' && d.from !== id && typeof d.e === 'string') h.event(d.e, d.p);
        }
      };
      ws.onclose = () => { pres.stop(); ws = null; if (!closed) { h.status('off'); retry(); } };
    }
    function retry() { if (closed) return; tries++; setTimeout(open, Math.min(30000, 1000 * 2 ** tries)); }
    return {
      connect(handlers) {
        if (h) return; h = handlers;
        pres = heartbeatPresence(id, raw, (l) => h.presence(l), cfg.beat || 10000, cfg.ttl || 30000);
        open();
      },
      send(event, payload) { raw({ t: 'ev', e: event, p: payload }); },
      track(meta) { if (pres) pres.track(meta); },
      close() { closed = true; if (pres) pres.stop(); if (ws) ws.close(); },
    };
  };
})();
