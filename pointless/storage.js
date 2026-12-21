/* Pointless: storage layer.
 *
 *   const st = PointlessStorage.create(config);
 *   st.prefs.get(key) / st.prefs.set(key, value)   // this device only (name, language, sound...)
 *   st.blobs.get(hash) -> Promise<dataUrl|null>    // photos and card sounds, by content hash
 *   st.blobs.put(hash, dataUrl) -> Promise
 *   st.rooms.load(room) -> Promise<roomState|null>  // last saved room (deck, stories, results...)
 *   st.rooms.save(room, roomState) -> Promise      // called by the host, debounced by the app
 *   st.rooms.estimate(room, entry) -> Promise      // one settled story {storyId, title, value, round, at}
 *
 * Providers:
 *   'browser' (default): prefs in localStorage, blobs in IndexedDB, rooms not saved anywhere.
 *   'api': same prefs, blobs cached in IndexedDB and shared through the API, rooms saved through the API.
 *          Endpoints expected under cfg.baseUrl (see README):
 *            GET  /rooms/{room}            -> roomState | 404
 *            PUT  /rooms/{room}            <- roomState      (host only, checked by the server)
 *            POST /rooms/{room}/estimates  <- entry          (host only)
 *            GET  /blobs/{hash}            -> {data: dataUrl} | 404
 *            PUT  /blobs/{hash}            <- {data: dataUrl}
 *          Not yet tested against a real backend.
 */
(function () {
  'use strict';
  const S = (window.PointlessStorage = window.PointlessStorage || { adapters: {} });
  S.adapters = S.adapters || {};
  S.create = function (config) {
    const cfg = config || {};
    const make = S.adapters[cfg.provider || 'browser'];
    if (!make) throw new Error('Pointless: unknown storage provider "' + cfg.provider + '"');
    return make(cfg);
  };

  const prefs = (prefix) => ({
    get(k) { try { return JSON.parse(localStorage.getItem(prefix + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(prefix + k, JSON.stringify(v)); } catch (e) {} },
  });

  function idb(name) {
    let dbp = null;
    const db = () => dbp || (dbp = new Promise((res) => {
      try {
        const r = indexedDB.open(name, 1);
        r.onupgradeneeded = () => r.result.createObjectStore('b');
        r.onsuccess = () => res(r.result); r.onerror = () => res(null);
      } catch (e) { res(null); }
    }));
    return {
      async get(k) {
        const d = await db(); if (!d) return null;
        return new Promise((r) => {
          try { const q = d.transaction('b').objectStore('b').get(k); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); } catch (e) { r(null); }
        });
      },
      async put(k, v) { const d = await db(); if (!d) return; try { d.transaction('b', 'readwrite').objectStore('b').put(v, k); } catch (e) {} },
    };
  }

  const noRooms = { load: async () => null, save: async () => {}, estimate: async () => {} };

  S.adapters.browser = (cfg) => ({ prefs: prefs(cfg.prefix || 'pointless_'), blobs: idb(cfg.db || 'pointless'), rooms: noRooms });

  S.adapters.api = function (cfg) {
    const base = String(cfg.baseUrl || '/api').replace(/\/$/, '');
    const cache = idb(cfg.db || 'pointless');
    async function call(method, path, body) {
      const headers = { 'Content-Type': 'application/json' };
      if (cfg.getToken) headers.Authorization = 'Bearer ' + (await cfg.getToken());
      const res = await fetch(base + path, { method, headers, credentials: 'include', body: body === undefined ? undefined : JSON.stringify(body) });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(method + ' ' + path + ' ' + res.status);
      return res.status === 204 ? null : res.json();
    }
    const quiet = (p) => p.catch(() => null);
    const enc = encodeURIComponent;
    return {
      prefs: prefs(cfg.prefix || 'pointless_'),
      blobs: {
        async get(h) {
          const local = await cache.get(h); if (local) return local;
          const r = await quiet(call('GET', '/blobs/' + enc(h)));
          if (r && typeof r.data === 'string') { cache.put(h, r.data); return r.data; }
          return null;
        },
        async put(h, d) { await cache.put(h, d); await quiet(call('PUT', '/blobs/' + enc(h), { data: d })); },
      },
      rooms: {
        load: (room) => quiet(call('GET', '/rooms/' + enc(room))),
        save: (room, state) => quiet(call('PUT', '/rooms/' + enc(room), state)),
        estimate: (room, entry) => quiet(call('POST', '/rooms/' + enc(room) + '/estimates', entry)),
      },
    };
  };
})();
