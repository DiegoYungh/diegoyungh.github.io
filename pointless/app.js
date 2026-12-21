{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- mode: bot demo or live room ---------- */
const Q=new URLSearchParams(location.search);
const CFG=window.POINTLESS_CONFIG||{};
const liveHost=h=>CFG.liveHosts?CFG.liveHosts.some(x=>x[0]==='.'?h.endsWith(x):h===x):/(^|\.)yunghlabs\.com\.br$|\.github\.io$/.test(h);
const ONLINE=!Q.has('demo')&&(Q.has('online')||Q.get('rt')==='local'||liveHost(location.hostname));
const ROOM=((Q.get('room')||'main').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24))||'main';
/* realtime + storage live behind small interfaces (realtime.js, storage.js), chosen in config.js */
const RT_CFG=Q.get('rt')==='local'?{provider:'local'}:(CFG.realtime||{provider:'supabase',url:'https://rjrgiqntoxhmjluoioev.supabase.co',key:'sb_publishable_rx0WCjg-bJnwcjpgyve0yg_JcxQKcba',lib:'supabase.js'});
const ST=(()=>{try{return window.PointlessStorage?PointlessStorage.create(CFG.storage):null}catch(e){return null}})();
const store=ST?ST.prefs:{get(k){try{return JSON.parse(localStorage.getItem('pointless_'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('pointless_'+k,JSON.stringify(v))}catch(e){}}};

const T={en:{
room:'Coffee Squad room',demoRoom:'Demo room with bots',openStory:'Open story {a}',tapMore:'tap for details',allDoneHint:'Add more in Stories.',noDesc:'No description yet.',lastVote:'How it was estimated',editStory:'Edit this story',titleL:'Title',descL:'Description',prev:'Previous',next:'Next',voteThis:'Vote on this one',saved:'Saved',upNext:'Up next',history:'History',copyCsv:'Copy history as CSV',copied:'Copied to the clipboard',copyFail:'Could not copy here',noHist:'Settled stories show up here, with every vote and how the battle went.',seeAll:'See all',nothingNext:'Nothing else in the queue.',
hKO:'{a} won the battle with {b}',hAgree:'{a} agreed, {b} won',hStop:'Battle stopped: {a} vs {b}',hHost:'Host picked after {a} vs {b}',hMoves:'{a} moves',hRounds:'{a} rounds',
rooms:'Rooms',thisRoom:'You are in',person:'person here',people:'people here',roomGoLbl:'Create or join a room',impTitle:'Import stories',impHint:'Paste a CSV exported from Azure DevOps (ID, Title, Description) or Jira (Issue key, Summary, Description), or one story per line like ABC-12 Title.',impPh:'ID,Title,Description',impFile:'Choose CSV file',impAdd:'Add stories',impFound:'Found {a}: {b}',impNone:'No stories found. Check that the file has a Title or Summary column.',impCap:'Only {a} fit in this room (60 max).',impDone:'Added {a} stories',impBig:'That file is over 2 MB',newRoomPh:'e.g. team-falcon',create:'Go',roomHint:'Anyone who opens the same name joins the same room. The first one in is the host.',recent:'Your recent rooms',roomBad:'Use letters and numbers',
keyForget:'Remove my key',keyGone:'Your GIPHY key was removed from this browser',gifLimit:'Your GIPHY key hit its hourly limit. Try again later or paste a GIPHY link below.',
roomLbl:'Room “{a}”',deck:'Room',pen:'Doodle',sound:'Sound',guide:'Style guide',back:'Back to the room',stories:'Stories',
storyOf:'Story {a} of {b}',voted:'{a} of {b} voted',reveal:'Reveal cards',yourHand:'Your card (tap again to take it back)',pickCard:'Pick your card',handDone:'Cards are on the table.',waitOn:'Waiting on {a}',allIn:'Everyone voted. Reveal!',flipping:'Revealing…',andMore:'+{a}',yourTurnT:'Your turn to argue!',
suggest:'Table suggestion',avg:'Average',cons:'agreement',revote:'Vote again',accept:'Settle on {a}',
consensus:'Consensus! Everyone voted {a}.',dist:'How the table voted',aim:'Aim at {a}',close:'Close',nudge:'Nudge',
afk:'AFK for 12 min. Nudge twice to wake him up.',awayNow:'Away from the screen right now. A nudge buzzes when they come back.',
penOn:'Doodle on the screen. It fades on its own.',penOnLive:'Doodle over the table. Everyone sees it, and it fades on its own.',done:'Done',
roomTitle:'Room settings',deckLbl:'Deck',gapLabel:'Start a battle when votes are',gapCards:'or more cards apart',
customLabel:'Your cards, separated by commas',storiesTitle:'Session stories',add:'Add',
newTitle:'New story title',newId:'Code',est:'Estimated at {a}',current:'Voting now',wait:'Up next',
sample:'Demo room: the other players are bots. Nothing leaves this page.',sampleLive:'Temporary test room. Nothing is saved on a server: votes and doodles only live on the screens of whoever is here.',
demoLink:'Try the bot demo',liveLink:'Back to the live room',
nudgeMe:"Come on, you're the last one!",eduHint:'Only Edu left. Someone nudge him?',wake:'Oops, back! Was getting coffee.',here:"I'm here, I'm here.",sleep:'zzz… five more minutes',
art:"Modern art. You're welcome.",allDone:'Queue is empty! The host can add more in Stories.',and:'and',noVotes:'Nobody voted yet.',howTo:'How to play',
tip1:'Tap a teammate at the table to throw an emoji at them or nudge them.',tip2:'Doodle lets you draw over everything. The ink fades on its own.',
tip3:'Edu is AFK. Nudge him twice and he comes back.',tip4:'If votes land far apart, the two ends fight an argument battle until one side agrees.',
tip2Live:'Doodle draws over the table on everyone’s screen. The ink fades on its own.',tip3Live:'Someone who left the tab shows zzz. Nudge them and their phone buzzes when they come back.',
nextOk:'Settled on {a}. Next!',hint:'Reveal once everyone has voted.',pass:'? and coffee votes are left out of the math.',
invite:'Invite',inviteText:'Send this link to your teammates. Everyone who opens it sits at this table.',copy:'Copy link',copied:'Link copied',copyManual:'Select the link and copy it',
newRoom:'Start a new room',newRoomHint:'A new room gets its own link and its own host: you.',
joinTitle:'Grab a seat',editMe:'Your name and look',yourName:'Your name',yourRole:'Team or role (optional)',look:'Look',join:'Sit down',save:'Save',
nudgedYou:'{a} nudged you!',nudgedAway:'{a} nudged you while you were away',nudgeAll:'Nudge who hasn’t voted',
alone:"You're alone here. Send the invite link to your teammates.",live:'live',connecting:'connecting…',offline:'offline, retrying…',lostConn:'Connection lost. Trying again…',
host:'host',hostIs:'{a} is the host.',youHost:'You are the host.',onlyHost:'Only the host changes these.',waitHost:'Waiting for {a} to reveal.',
takeOver:'Take over as host',hostGone:'The host left the room.',makeHost:'Make host',nowHost:'{a} is now the host.',
arena:'Arena',emojis:'Emojis people can throw',emojiHint:'Pick up to 12.',sounds:'Card sounds',soundsHint:'Each card plays its sound when it is revealed and when it attacks in a battle. Uploaded audio is cut to 2.5 s and shared with everyone in the room.',
upload:'Upload',resetSnd:'Default',play:'Play',sndSaved:'Sound set for card {a}',sndBad:'Couldn’t read that audio file.',
photo:'Upload a photo',removePhoto:'Use a drawn face',cropTitle:'Fit your photo',zoom:'Zoom',cropRound:'Round crop',keepPng:'Keep transparent PNG',
cropHint:'Drag to move. Transparent PNGs stay square, without the circle.',usePhoto:'Use this',cancel:'Cancel',photoBad:'Couldn’t open that image.',
bTitle:'Argument battle!',bStart:'{a} vs {b}. Fight!',bTurn:'{a}’s turn',bYourTurn:'Your turn: make your argument',
bPh:'Why is it {a}?',bAttack:'Attack',bAgree:'I agree',bQuick:'Quick arguments',bThinking:'{a} is thinking…',bSpect:'Cheer by throwing emojis at the fighters.',
bUsed:'{a} used {b}!',bCrit:'Critical argument!',bKO:'{a} ran out of conviction!',bZero:'{a} ran out of conviction.',sndReady:'custom',sndLoading:'downloading…',bZeroHint:'The bar is just for fun: keep arguing or tap I agree. The host can also pick.',bAgreed:'{a} agreed.',bWins:'Team {a} wins!',bStarting:'The host is starting the battle…',
bStop:'Stop the battle',bEmpty:'Make your argument first.',hp:'conviction',botAgree:'Okay, okay… I agree.',you:'You',
say:'Say',sayTitle:'Say something',sayPh:'Short message',send:'Send',chat:'Chat',chatPh:'Say something…',chatEmpty:'Messages show up here and pop over the sender’s seat.',trending:'Trending on GIPHY',results:'Results',gifKeyAsk:'GIF search uses your own free GIPHY key, so each person gets their own hourly limit. Until you save one, you can still paste GIPHY links below.',gifStep1:'Create an account and an app of type API in the',gifDash:'GIPHY developer dashboard',gifStep2:'Copy the API key it shows.',gifStep3:'Paste it here and tap Save. Only this browser keeps it; nobody else sees it.',gifAskHost:'GIF search turns on when {a}, the host, adds a GIPHY key. You can still paste a GIF link.',keyBad:'That doesn’t look like a working GIPHY key.',keySaved:'GIPHY key saved. GIF search is on for the room.',gifs:'GIFs',gifSearch:'Search GIFs',gifPaste:'Or paste a GIPHY link',gifNoKey:'GIF search turns on when the host adds a GIPHY key in Room settings. You can still paste a GIF link.',giphyKey:'GIPHY API key (turns on GIF search)',giphyHint:'Free key from the GIPHY developer dashboard. Everyone in this room uses it for searching.',gifBad:'That link isn’t a GIPHY or Tenor GIF.',gifDemo:'GIFs work in the live room. The demo only sends text.',gifNone:'No GIFs found.',quick:['Ship it!','Need coffee','Hot take incoming','Can we timebox this?','LGTM'],
arenas:{felt:'Training hall',field:'Stadium lawn',lava:'Lava crater',ice:'Glacier',city:'Night rooftop'}
}};
const LINES={
throw:{en:["That's for Friday's deploy.",'Here, wake up!','It slipped, I swear.','A gift from the retro.','For luck this sprint.'],pt:['Isso foi pelo deploy de sexta.','Toma, pra acordar!','Escorregou, juro.','Presente da retro.','Pra dar sorte no sprint.']},
hit:{en:['Hey!',"I'm opening an incident.",'This is going in the retro.','Rude.','Payback in 3, 2…'],pt:['Ei!','Vou abrir um incidente.','Isso vai pra retro.','Grosseria.','Revidando em 3, 2…']},
low:{en:["It's just one endpoint, folks.",'I did this in a side project in 20 minutes.','We already have a library for this.','Ship the simple version first.'],pt:['É só um endpoint, gente.','Já fiz isso num side project em 20 minutos.','Já existe uma biblioteca pra isso.','Entrega a versão simples primeiro.']},
high:{en:['What about tests? Legacy? The migration?','Every time someone says "it\'s simple" a bug is born.','I counted the time to understand the old code.','Nobody has asked QA yet.'],pt:['E os testes? E o legado? E a migração?','Toda vez que alguém diz "é simples" nasce um bug.','Contei o tempo de entender o código antigo.','Ninguém perguntou para o QA ainda.']}
};
const MOVES={low:['YAGNI Beam','Happy-Path Dash','Copy-Paste Blitz','MVP Slash','Ship-It Rush','One-Liner Jab'],high:['Legacy Quake','Edge-Case Storm','Test-Coverage Wall','Migration Meteor','Tech-Debt Avalanche','Scope-Creep Fog']};
const EMO_ALL=['🍅','🥚','🐛','🦆','🍕','☕','🔥','👏','❤️','🎉','💩','🧨','🎯','🍩','🥑','🌮','🍿','🧀','🦖','🐙','🐢','⚡','💧','❄️','🌋','💥','⭐','🍀','🎈','🧠','🤖','👾','🛸','🧯','📎','🔨','🧲','🥊','🛡️','🏆'];
const EMO_DEF=EMO_ALL.slice(0,10);
const ARENAS=['felt','field','lava','ice','city'];
const COLORS=['#7c5cff','#ff8a3d','#36b9f0','#ff5fa2','#7fcf4a','#d9a95f','#1fb6a6','#e85d3f','#9a7bff','#f2b705'];
const PENS=['#ff4d6d','#ffcf3f','#7c5cff','#1fb6a6','#1b1b29'];
const DECKS={
fib:{n:'Fibonacci',v:['0','1','2','3','5','8','13','21','?','☕']},
mfib:{n:{en:'Modified Fibonacci',pt:'Fibonacci modificado'},v:['0','½','1','2','3','5','8','13','20','40','100','?','☕']},
shirt:{n:{en:'T-shirts',pt:'Camisetas'},v:{en:['XS','S','M','L','XL','XXL','?','☕'],pt:['PP','P','M','G','GG','XG','?','☕']}},
pow:{n:{en:'Powers of 2',pt:'Potências de 2'},v:['1','2','4','8','16','32','?','☕']},
custom:{n:{en:'Custom',pt:'Personalizado'}}
};
const STORIES=[
{id:'DEV-101',title:{en:'Sign in with a Microsoft account',pt:'Login com a conta da Microsoft'},desc:{en:'As a dev, I want to sign in with my work account so I stop memorizing yet another password.',pt:'Como dev, quero entrar com a conta do trabalho para não decorar mais uma senha.'},f:.4,sp:1},
{id:'DEV-102',title:{en:'Export to PDF button',pt:'Botão de exportar para PDF'},desc:{en:'The manager wants the report as a PDF "exactly like the screen".',pt:'O gerente quer o relatório em PDF "igualzinho à tela".'},f:.3,sp:.15},
{id:'DEV-103',title:{en:'Dark mode (again)',pt:'Modo escuro (de novo)'},desc:{en:'Redo the dark mode that broke when they changed the logo.',pt:'Refazer o modo escuro que quebrou quando trocaram o logo.'},f:.5,sp:.8}
];
const BOTS=[
{id:'me',name:{en:'You',pt:'Você'},role:'',color:'#7c5cff',acc:'cap',ang:90,bias:0},
{id:'ana',name:'Ana',role:'Backend',color:'#ff8a3d',acc:'glasses',ang:160,bias:-.3},
{id:'bru',name:'Bruno',role:'QA',color:'#36b9f0',acc:'headset',ang:213,bias:.32},
{id:'car',name:'Carla',role:'PO',color:'#ff5fa2',acc:'bun',ang:270,bias:.02},
{id:'dav',name:'Davi',role:'Front',color:'#7fcf4a',acc:'beanie',ang:327,bias:.06},
{id:'edu',name:'Edu',role:'DevOps',color:'#d9a95f',acc:'beard',ang:20,bias:.1,afk:true}
];
let P=ONLINE?[]:clone(BOTS);
let S={lang:'en',deck:'fib',custom:'1, 2, 3, 5, 8, 13, ?',gap:3,sound:true,story:0,stories:[],done:{}};
let R={votes:{},flipped:{}};
const t=(k,a,b)=>String(T[S.lang][k]??T.en[k]??k).replace('{a}',a??'').replace('{b}',b??'');
const L=o=>o==null?'':(typeof o==='string'||Array.isArray(o))?o:(o[S.lang]??o.en);
const pl=id=>P.find(p=>p.id===id);
const bot=id=>BOTS.find(p=>p.id===id);
const seatEl=id=>$('#seat-'+id);
const nameOf=id=>L(pl(id)?.name||'?');

/* ---------- decks ---------- */
function cards(){
  if(S.deck==='custom'){const c=String(S.custom).split(',').map(s=>s.trim().slice(0,6)).filter(Boolean).slice(0,16);return c.length>1?c:DECKS.fib.v}
  return L((DECKS[S.deck]||DECKS.fib).v);
}
const scored=()=>cards().filter(c=>c!=='?'&&c!=='☕');
const num=c=>c==='½'?.5:(c.trim()!==''&&isFinite(+c)?+c:null);
const fmt=n=>(Math.round(n*10)/10).toLocaleString(S.lang==='pt'?'pt-BR':'en-US');

/* ---------- small hash + blob cache (avatars, card sounds) ---------- */
function hash(str){let h1=0xdeadbeef,h2=0x41c6ce57,h3=0x1b873593;for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677);h3=Math.imul(h3^c,2246822507)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h3^(h3>>>13),3266489909);h3=Math.imul(h3^(h3>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return [h1,h2,h3].map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
const okHash=h=>typeof h==='string'&&/^[0-9a-f]{24}$/.test(h);
const okBlob=d=>typeof d==='string'&&d.length<262000&&/^data:(audio\/wav|image\/(png|jpeg|webp));base64,[A-Za-z0-9+/=]+$/.test(d);
const blobs=new Map(),pending=new Map(),sentAt=new Map(),buffers=new Map();
let dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise(res=>{try{const r=indexedDB.open('pointless',1);r.onupgradeneeded=()=>r.result.createObjectStore('b');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}});return dbp}
async function idbGet(k){if(ST)return ST.blobs.get(k);const d=await db();if(!d)return null;return new Promise(r=>{try{const q=d.transaction('b').objectStore('b').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)}catch(e){r(null)}})}
async function idbSet(k,v){if(ST)return ST.blobs.put(k,v);const d=await db();if(!d)return;try{d.transaction('b','readwrite').objectStore('b').put(v,k)}catch(e){}}
const BLOB_PART=48000,parts=new Map();
function sendBlob(h,d){const n=Math.ceil(d.length/BLOB_PART);if(n<=1){bcast('blob',{h,d});return}
  for(let i=0;i<n;i++)setTimeout(()=>bcast('blob',{h,i,n,d:d.slice(i*BLOB_PART,(i+1)*BLOB_PART)}),i*150)}
function putBlob(d){const h=hash(d);blobs.set(h,d);idbSet(h,d);return h}
function want(h){
  if(!okHash(h)||blobs.has(h))return;const now=Date.now();if(now-(pending.get(h)||0)<8000)return;pending.set(h,now);
  idbGet(h).then(d=>{if(okBlob(d)&&hash(d)===h)gotBlob(h,d);else if(ONLINE)bcast('blobq',{h})});
}
function gotBlob(h,d){if(blobs.has(h))return;blobs.set(h,d);pending.delete(h);P.forEach(p=>{if(p.av===h){p._afk=null;updateSeat(p)}});if(R.after)renderAfter()}

/* ---------- faces ---------- */
const ACC={
glasses:'<g fill="rgba(255,255,255,.25)" stroke="#1b1b29" stroke-width="2.4"><circle cx="21" cy="28" r="6"/><circle cx="35" cy="28" r="6"/><path d="M27 28h2" fill="none"/></g>',
headset:'<path d="M9 29a19 19 0 0 1 38 0" fill="none" stroke="#1b1b29" stroke-width="3.4"/><rect x="5" y="26" width="8" height="12" rx="3.5" fill="#1b1b29"/><rect x="43" y="26" width="8" height="12" rx="3.5" fill="#1b1b29"/>',
beanie:'<path d="M8 22a20 15 0 0 1 40 0z" fill="#1b1b29"/><rect x="7" y="19" width="42" height="6" rx="3" fill="#ff4d6d"/><circle cx="28" cy="5" r="4.5" fill="#ff4d6d"/>',
bun:'<circle cx="28" cy="6" r="7" fill="#1b1b29"/><path d="M9 24q4-15 19-15t19 15q-9-7-19-7t-19 7z" fill="#1b1b29"/>',
cap:'<path d="M8 22q20-20 40 0z" fill="#1b1b29"/><path d="M40 20.5h13" stroke="#1b1b29" stroke-width="4.5" stroke-linecap="round"/>',
beard:'<path d="M11 33q2 18 17 18t17-18q-4 7-17 7t-17-7z" fill="#5a3a1c"/>'
};
const okColor=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#7c5cff';
function face(p,afk){
  const d=p&&p.av&&blobs.get(p.av);
  if(d)return `<img class="pic${p.avk==='free'?' free':''}" src="${esc(d)}" alt="">`;
  const eyes=afk?'<path d="M18 29h6M32 29h6" stroke="#1b1b29" stroke-width="2.6" stroke-linecap="round"/>':'<circle cx="21" cy="28" r="2.8" fill="#1b1b29"/><circle cx="35" cy="28" r="2.8" fill="#1b1b29"/>';
  const mouth=afk?'<ellipse cx="28" cy="40" rx="3" ry="2.4" fill="#1b1b29"/>':'<path d="M21 38q7 7 14 0" fill="none" stroke="#1b1b29" stroke-width="2.6" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="30" r="23" fill="${okColor(p.color)}"/>${eyes}${mouth}${ACC[p.acc]||''}</svg>`;
}

/* ---------- sound ---------- */
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(f,d,type,v,f2,delay){const a=S.sound&&ac();if(!a)return;const s=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v||.15,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d+.03)}
function noise(d,v,delay,freq){const a=S.sound&&ac();if(!a)return;const s=a.currentTime+(delay||0),b=a.createBuffer(1,Math.ceil(a.sampleRate*d),a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;const n=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();n.buffer=b;f.type='lowpass';f.frequency.value=freq||1500;g.gain.setValueAtTime(v||.2,s);g.gain.exponentialRampToValueAtTime(.001,s+d);n.connect(f).connect(g).connect(a.destination);n.start(s)}
const sfx={
pop:()=>tone(520,.12,'sine',.18,900),
whoosh:()=>noise(.3,.07,0,3000),
splat:()=>{noise(.2,.35,0,700);tone(200,.18,'triangle',.18,60)},
buzz:()=>{for(let i=0;i<6;i++)tone(88,.085,'sawtooth',.1,70,i*.09)},
flip:()=>noise(.05,.2,0,4500),
drum:()=>{for(let i=0;i<11;i++)noise(.05,.13+i*.01,i*.065,900)},
wah:()=>{tone(392,.32,'sawtooth',.08,370);tone(370,.32,'sawtooth',.08,349,.36);tone(349,.9,'sawtooth',.08,290,.72)},
yay:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.16,null,i*.1)),
tick:()=>tone(1300,.04,'square',.03),
fight:()=>{[196,196,262,330,392].forEach((f,i)=>tone(f,.16,'square',.07,null,i*.12));noise(.4,.15,.62,1200)}
};
/* default card sounds: synthesized, one character per card */
function synthCard(label){
  const cs=cards(),i=Math.max(0,cs.indexOf(label)),p=1+i*.09;
  if(label==='?'){tone(440,.12,'sine',.15,520);tone(560,.18,'sine',.15,760,.14);return}
  if(label==='☕'){noise(.5,.12,0,900);tone(300,.4,'sine',.05,180,.05);return}
  switch(i%6){
    case 0:tone(880*p,.25,'square',.07,220*p);break;
    case 1:noise(.35,.3,0,500);tone(110*p,.35,'triangle',.2,40);break;
    case 2:[0,1,2,3].forEach(k=>tone(660*p*(1+k*.25),.12,'triangle',.1,null,k*.06));break;
    case 3:tone(200*p,.3,'sawtooth',.07,1400*p);break;
    case 4:tone(140*p,.25,'triangle',.25,60);noise(.12,.2,0,300);break;
    default:[0,1].forEach(k=>tone(990*p*(k?1.5:1),.5,'sine',.08,null,k*.08));
  }
}
async function bufferFor(h){
  if(buffers.has(h))return buffers.get(h);const a=ac();const d=blobs.get(h);if(!a||!d)return null;
  const pr=fetch(d).then(r=>r.arrayBuffer()).then(b=>new Promise((res,rej)=>a.decodeAudioData(b,res,rej))).catch(()=>null);
  buffers.set(h,pr);return pr;
}
async function playCard(label,vol){
  if(!S.sound)return;const h=(Rm&&Rm.sounds||{})[label];
  if(h&&blobs.has(h)){const a=ac(),b=await bufferFor(h);if(a&&b){const s=a.createBufferSource(),g=a.createGain();g.gain.value=vol??.8;s.buffer=b;s.connect(g).connect(a.destination);s.start();return}}
  if(h)want(h);synthCard(label);
}
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- small helpers ---------- */
let TM=[];
const later=(ms,fn)=>{TM.push(setTimeout(fn,ms))};
const clearTimers=()=>{TM.forEach(clearTimeout);TM=[]};
let toastT;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2800)}
function say(id,text,ms,nolog){if(!ONLINE&&id!=='me'&&!nolog&&typeof addChat==='function')addChat(id,{t:String(text)});const el=seatEl(id);if(!el)return;el.querySelector('.bubble')?.remove();const b=document.createElement('span');b.className='bubble';b.textContent=text;el.append(b);setTimeout(()=>b.remove(),ms||3400)}
const gifOk=u=>typeof u==='string'&&u.length<400&&/^https:\/\/(media\d?\.giphy\.com|i\.giphy\.com|media\.tenor\.com|c\.tenor\.com)\/[A-Za-z0-9_.\/%-]+$/.test(u)&&!/\.\./.test(u);
function gifFromLink(s){s=String(s||'').trim();const g=s.match(/^https:\/\/giphy\.com\/(?:gifs|stickers)\/(?:[^\/?#]*-)?([A-Za-z0-9]+)\/?(?:[?#].*)?$/);if(g)return 'https://media.giphy.com/media/'+g[1]+'/giphy.gif';return gifOk(s)?s:null}
function sayGif(id,u){const el=seatEl(id);if(!el)return;el.querySelector('.bubble')?.remove();const b=document.createElement('span');b.className='bubble gif';const i=document.createElement('img');i.alt='GIF';i.referrerPolicy='no-referrer';i.src=u;b.append(i);el.append(b);setTimeout(()=>b.remove(),6000)}
const CAN_NET=!/claude/.test(location.hostname);
let lastSay=0,chat=[],unread=0,chatOpen=false;
const giphyKey=()=>store.get('giphy')||'';
const hhmm=ts=>new Date(ts).toLocaleTimeString(S.lang==='pt'?'pt-BR':'en-US',{hour:'2-digit',minute:'2-digit'});
const wide=()=>matchMedia('(min-width:1000px)').matches;
function addChat(id,m){
  const p=pl(id);chat.push({id,name:p?L(p.name):'?',...m,ts:Date.now()});chat=chat.slice(-80);
  if(id!=='me'&&!chatOpen)unread++;
  renderChat(true);feedPush(id,m);
}
function renderChat(scroll){
  const log=$('#chatLog');if(!log)return;
  log.innerHTML=chat.length?chat.slice().reverse().map(m=>{const p=pl(m.id);return `<div class="msg ${m.id==='me'?'mine':''}"><span class="av mini">${p?face(p):''}</span><div class="mb"><div class="mh"><b>${esc(p?L(p.name):m.name)}</b><time>${hhmm(m.ts)}</time></div>${m.u?`<img class="gifm" src="${esc(m.u)}" alt="GIF" loading="lazy" referrerpolicy="no-referrer">`:`<p>${esc(m.t)}</p>`}</div></div>`}).join(''):`<p class="hl empty">${t('chatEmpty')}</p><div class="chips">${T[S.lang].quick.map(x=>`<button class="chip qs">${esc(x)}</button>`).join('')}</div>`;
  $$('#chatLog .qs').forEach(b=>b.onclick=()=>sendSay(b.textContent));
  if(scroll)log.scrollTop=0;
  const u=$('#unread');u.hidden=!unread;u.textContent=unread>9?'9+':unread;
}
function setChatOpen(on){dockSize();chatOpen=on;$('#chat').classList.toggle('open',on);$('#bChat').setAttribute('aria-expanded',on);if(on){unread=0;renderChat(true)}}
function sendSay(text){const n=Date.now();if(n-lastSay<700)return;lastSay=n;text=String(text).trim().slice(0,80);if(!text)return;sfx.pop();say('me',text,4500);sendFx({k:'say',t:text});addChat('me',{t:text});
  if(!ONLINE&&Math.random()<.6){const b=pick(P.filter(p=>p.id!=='me'&&!p.afk));b&&later(rand(900,1800),()=>{say(b.id,pick(L(LINES.hit)))})}}
function sendGif(u){const n=Date.now();if(n-lastSay<700)return;lastSay=n;if(!gifOk(u)){toast(t('gifBad'));return}sfx.pop();sayGif('me',u);sendFx({k:'gif',u});addChat('me',{u});closeSheet()}
function gifUrls(j){return(j&&j.data||[]).map(g=>g&&g.images&&g.images.fixed_height_small&&g.images.fixed_height_small.url).map(u=>u&&u.split('?')[0]).filter(gifOk)}
function saveGiphy(v){v=String(v||'').trim();if(!/^[A-Za-z0-9]{8,64}$/.test(v)){toast(t('keyBad'));return false}store.set('giphy',v);toast(t('keySaved'));return true}
function openGif(){
  const key=giphyKey();
  const noKey=!CAN_NET?`<p>${t('gifDemo')}</p>`:`<p>${t('gifKeyAsk')}</p><ol class="steps"><li>${t('gifStep1')} <a href="https://developers.giphy.com/dashboard/" target="_blank" rel="noopener">${t('gifDash')}</a></li><li>${t('gifStep2')}</li><li>${t('gifStep3')}</li></ol><div class="addrow2"><input type="text" id="gk" autocomplete="off" spellcheck="false" maxlength="64" placeholder="GIPHY API key" aria-label="GIPHY API key"><button class="btn sun" id="gkSave">${t('save')}</button></div>`;
  openSheet(`<h3>${t('gifs')}</h3>${key&&CAN_NET?`<input type="search" id="gifQ" placeholder="${esc(t('gifSearch'))}" aria-label="${esc(t('gifSearch'))}" autocomplete="off"><p class="hl" id="gifH">${t('trending')}</p><div class="gifgrid" id="gifR"></div><p class="powered">Powered by GIPHY · <button class="lnk sm" id="gkForget">${t('keyForget')}</button></p>`:noKey}
    ${CAN_NET?`<details class="paste"><summary>${t('gifPaste')}</summary><div class="addrow2"><input type="text" id="gifL" inputmode="url" placeholder="https://giphy.com/gifs/…" aria-label="${esc(t('gifPaste'))}"><button class="btn ghost" id="gifGo">${t('send')}</button></div></details>`:''}`,()=>{
    $('#gkSave')&&($('#gkSave').onclick=()=>{if(saveGiphy($('#gk').value))setTimeout(openGif,150)});
    $('#gkForget')&&($('#gkForget').onclick=()=>{store.set('giphy','');toast(t('keyGone'));openGif()});
    $('#gifGo')&&($('#gifGo').onclick=()=>{const u=gifFromLink($('#gifL').value);if(!u){toast(t('gifBad'));return}sendGif(u)});
    const q=$('#gifQ');if(!q)return;let tm,seq=0;
    const load=async term=>{const my=++seq;$('#gifH').textContent=term?t('results'):t('trending');
      try{const base='https://api.giphy.com/v1/gifs/'+(term?'search':'trending')+'?api_key='+encodeURIComponent(key)+'&limit=24&rating=pg-13'+(term?'&q='+encodeURIComponent(term):'');
        const r=await fetch(base);if(!r.ok)throw new Error(r.status);const urls=gifUrls(await r.json());if(my!==seq)return;
        $('#gifR').innerHTML=urls.length?urls.map(u=>`<button class="gb" data-u="${esc(u)}"><img src="${esc(u)}" alt="GIF" loading="lazy" referrerpolicy="no-referrer"></button>`).join(''):`<p class="hl">${t('gifNone')}</p>`;
        $$('#gifR .gb').forEach(b=>b.onclick=()=>sendGif(b.dataset.u));
      }catch(e){const m=String(e.message);if(my===seq)$('#gifR').innerHTML=`<p class="hl">${t(m==='429'?'gifLimit':m==='403'||m==='401'?'keyBad':'gifNone')}</p>`}};
    q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>load(q.value.trim()),350)};
    load('');
  });
}
function placeComposer(){dockSize()}
function feedPush(id,m){
  const f=$('#feed');if(!f)return;const p=pl(id);
  const el=document.createElement('div');el.className='fm'+(id==='me'?' mine':'');
  el.innerHTML=`<span class="av mini">${p?face(p):''}</span><b>${esc(p?L(p.name):m.name||'?')}</b>${m.u?`<img src="${esc(m.u)}" alt="GIF" referrerpolicy="no-referrer">`:`<span>${esc(m.t)}</span>`}`;
  el.onclick=()=>setChatOpen(true);
  f.prepend(el);[...f.children].slice(3).forEach(x=>x.remove());
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)},m.u?8000:6500);
}
function dockSize(){const h=$('.hand');if(h)document.documentElement.style.setProperty('--dockH',h.getBoundingClientRect().height+'px')}
if(window.ResizeObserver&&$('.hand'))new ResizeObserver(()=>dockSize()).observe($('.hand'));setTimeout(dockSize,0);
const joinNames=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' '+t('and')+' '+a[a.length-1];
const guideOn=()=>false;
const avatarRect=id=>seatEl(id)?.querySelector('.av').getBoundingClientRect();
function shakeMe(){document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake');setTimeout(()=>document.body.classList.remove('shake'),600);vib([120,60,120,60,200])}

/* ---------- room state (shared live, or local in the demo) ---------- */
let ch=null,Rm=null,net='connecting',people=[],lastRoomAt=0,missed=[],seatKey='';
let mine={vote:null};
let myId='me';
if(ONLINE){try{myId=sessionStorage.getItem('pointless_id')}catch(e){}if(!myId||myId==='me'){myId=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('pointless_id',myId)}catch(e){}}}
let prof=ONLINE?store.get('prof'):store.get('demoprof');
const idIn=x=>x===myId?'me':x,idOut=x=>x==='me'?myId:x;
const isHost=()=>!!Rm&&Rm.owner===myId;
const hostHere=()=>!Rm||!Rm.owner||Rm.owner===myId||P.some(p=>idOut(p.id)===Rm.owner);
const defaultRoom=()=>({v:0,by:'',owner:ONLINE?'':'me',deck:'fib',custom:'1, 2, 3, 5, 8, 13, ?',gap:3,stories:clone(STORIES).map(s=>{if(ONLINE){delete s.f;delete s.sp}return s}),story:0,done:{},round:1,revealed:false,arena:'field',emos:EMO_DEF.slice(),sounds:{},giphy:'',hist:[],battle:null});
const meta=()=>({name:prof?.name||'…',role:prof?.role||'',acc:prof?.acc||'cap',color:prof?.color||'#7c5cff',av:prof?.av||'',avk:prof?.avk||'',joined:prof?.joined||0,away:document.hidden,vote:mine.vote});
function track(){if(ch&&net==='live')try{ch.track(meta())}catch(e){}}
function bcast(event,payload){if(!ch)return;try{ch.send(event,payload)}catch(e){}}
function setNet(s){const was=net;net=s;renderTop();if(s==='off'&&was==='live')toast(t('lostConn'))}
function connect(){
  if(ch)return;
  try{ch=PointlessRealtime.create(RT_CFG,{room:ROOM,id:myId})}catch(e){setNet('off');return}
  ch.connect({
    status:st=>{if(st==='live'){setNet('live');track();bcast('syncq',{});setTimeout(claimRoom,1600)}else setNet('off')},
    presence:onPresence,
    event:onNet,
  });
}
function onNet(event,payload){
  if(event==='room'){lastRoomAt=Date.now();applyRoom(payload)}
  else if(event==='syncq'){if(!Rm.v)return;const asked=Date.now();setTimeout(()=>{if(lastRoomAt>asked)return;lastRoomAt=Date.now();bcast('room',Rm)},rand(40,500))}
  else if(event==='fx')onFx(payload);
  else if(event==='blobq'){const h=payload&&payload.h;if(!okHash(h)||!blobs.has(h))return;const asked=Date.now();setTimeout(()=>{if((sentAt.get(h)||0)>asked)return;sentAt.set(h,Date.now());sendBlob(h,blobs.get(h))},rand(30,600))}
  else if(event==='blob'){const h=payload&&payload.h;let d=payload&&payload.d;if(!okHash(h)||typeof d!=='string')return;sentAt.set(h,Date.now());if(blobs.has(h))return;
    const n=payload.n,i=payload.i;
    if(Number.isInteger(n)&&n>1){if(n>8||!Number.isInteger(i)||i<0||i>=n||d.length>BLOB_PART)return;
      let pc=parts.get(h);if(!pc||pc.n!==n){pc={n,got:new Array(n),at:Date.now()};parts.set(h,pc)}pc.got[i]=d;
      if(pc.got.filter(x=>typeof x==='string').length<n)return;parts.delete(h);d=pc.got.join('')}
    if(!okBlob(d)||hash(d)!==h)return;idbSet(h,d);gotBlob(h,d)}
}
/* first one in an empty room becomes host; with a storage backend, the last saved room comes back */
function claimRoom(){
  if(Rm.owner)return;
  const fresh=!Rm.v;
  const go=saved=>{if(Rm.owner)return;pushRoom(r=>{if(saved&&typeof saved==='object'&&fresh&&!Rm.v){const c=cleanRoom(saved);['deck','custom','gap','stories','story','done','arena','emos','sounds'].forEach(k=>{r[k]=c[k]})}r.owner=myId})};
  if(fresh&&ST)ST.rooms.load(ROOM).then(go,()=>go(null));else go(null);
}
let saveT=0;
function saveRoomSoon(){if(!ST||!ONLINE||!isHost())return;clearTimeout(saveT);saveT=setTimeout(()=>{if(!isHost())return;const o=clone(Rm);delete o.battle;delete o.giphy;delete o.v;delete o.by;ST.rooms.save(ROOM,o)},1500)}
function recordEstimate(v){if(!ST||!ONLINE)return;const i=Rm.story,s=Rm.stories[i];if(!s)return;ST.rooms.estimate(ROOM,{storyId:s.id,title:typeof s.title==='string'?s.title:(s.title&&s.title.en)||'',index:i,value:String(v),round:Rm.round,at:new Date().toISOString(),by:myId})}
function onPresence(raw){
  const list=[];
  for(const e of raw||[]){const m=e&&e.meta;if(!m||typeof m!=='object'||!m.name)continue;list.push({...m,id:idIn(String(e.id).slice(0,40))})}
  people=list;buildPlayers();
}
function buildPlayers(){
  const list=people.filter(m=>m.id!=='me');list.push({...meta(),id:'me'});
  list.sort((a,b)=>a.id==='me'?-1:b.id==='me'?1:((+a.joined||0)-(+b.joined||0))||(a.id<b.id?-1:1));
  const n=list.length;
  P=list.map((m,j)=>({id:m.id,name:String(m.name).slice(0,24),role:String(m.role||'').slice(0,20),color:okColor(m.color),acc:ACC[m.acc]?m.acc:'cap',av:okHash(m.av)?m.av:'',avk:m.avk==='free'?'free':'round',ang:90+360*j/n,afk:!!m.away}));
  P.forEach(p=>p.av&&want(p.av));
  const votes={},cs=cards();
  list.forEach(m=>{const v=m.vote;if(v&&v.r===Rm.round&&Number.isInteger(v.i)&&v.i>=0&&v.i<cs.length)votes[m.id]=v.i});
  R.votes=R.revealed?R.frozen:votes;
  const key=P.map(p=>p.id).join();
  if(key!==seatKey){seatKey=key;renderSeats()}else P.forEach(updateSeat);
  renderPot();
}
function cleanBattle(b){
  if(!b||typeof b!=='object'||!b.sides)return null;
  const side=s=>({ids:(Array.isArray(s&&s.ids)?s.ids:[]).slice(0,12).map(x=>String(x).slice(0,40)),v:String(s&&s.v||'').slice(0,8),hp:Math.max(0,Math.min(100,parseInt(s&&s.hp)||0))});
  const e=b.end;
  return{round:parseInt(b.round)||0,sides:{low:side(b.sides.low),high:side(b.sides.high)},turn:b.turn==='high'?'high':'low',
    log:(Array.isArray(b.log)?b.log:[]).slice(-14).map(x=>({s:x&&x.s==='high'?'high':'low',id:String(x&&x.id||'').slice(0,40),m:String(x&&x.m||'').slice(0,40),t:String(x&&x.t||'').slice(0,200),d:Math.max(0,Math.min(100,parseInt(x&&x.d)||0)),c:!!(x&&x.c)})),
    end:e&&typeof e==='object'?{w:e.w==='high'?'high':e.w==='low'?'low':'',how:['agree','ko','stop'].includes(e.how)?e.how:'stop',by:String(e.by||'').slice(0,40)}:null};
}
function cleanRoom(r){
  const o=defaultRoom();
  o.v=Number.isInteger(r.v)?r.v:0;o.by=String(r.by||'').slice(0,40);o.owner=String(r.owner??o.owner).slice(0,40);
  o.deck=DECKS[r.deck]?r.deck:'fib';o.custom=String(r.custom??o.custom).slice(0,120);
  o.gap=Math.min(8,Math.max(1,parseInt(r.gap)||3));
  if(Array.isArray(r.stories)&&r.stories.length)o.stories=r.stories.slice(0,60).map(s=>{
    const tx=(x,m)=>typeof x==='string'?x.slice(0,m):(x&&typeof x==='object'?{en:String(x.en??'').slice(0,m),pt:String(x.pt??x.en??'').slice(0,m)}:'');
    const c={id:String(s&&s.id||'').slice(0,16),title:tx(s&&s.title,140),desc:tx(s&&s.desc,600)};
    if(s&&typeof s.f==='number'){c.f=s.f;c.sp=+s.sp||1}return c});
  o.story=Math.min(o.stories.length,Math.max(0,parseInt(r.story)||0));
  o.done={};if(r.done&&typeof r.done==='object')for(const [k,v] of Object.entries(r.done))if(/^\d+$/.test(k))o.done[k]=String(v).slice(0,8);
  o.round=Number.isInteger(r.round)?r.round:1;o.revealed=!!r.revealed;
  o.arena=ARENAS.includes(r.arena)?r.arena:'felt';
  if(Array.isArray(r.emos)){const e=r.emos.filter(x=>typeof x==='string'&&x.length<=8&&!/[<>&"']/.test(x)).slice(0,12);if(e.length)o.emos=e}
  o.sounds={};if(r.sounds&&typeof r.sounds==='object')for(const [k,v] of Object.entries(r.sounds))if(String(k).length<=6&&okHash(v))o.sounds[k]=v;
  o.giphy='';
  o.hist=Array.isArray(r.hist)?r.hist.slice(-60).map(cleanHist).filter(Boolean):[];
  o.battle=cleanBattle(r.battle);
  return o;
}
function cleanHist(h){
  if(!h||typeof h!=='object'||!Number.isInteger(h.i))return null;const st=x=>String(x??'').slice(0,140);
  const o={i:h.i,id:String(h.id||'').slice(0,16),title:st(h.title),v:String(h.v??'').slice(0,8),at:+h.at||0,r:Number.isInteger(h.r)?h.r:1,
    votes:Array.isArray(h.votes)?h.votes.slice(0,30).map(x=>Array.isArray(x)?[String(x[0]).slice(0,24),String(x[1]).slice(0,8)]:null).filter(Boolean):[],avg:h.avg==null?null:+h.avg,agree:+h.agree||0,b:null};
  if(h.b&&typeof h.b==='object')o.b={lo:String(h.b.lo).slice(0,8),hi:String(h.b.hi).slice(0,8),low:st(h.b.low).slice(0,80),high:st(h.b.high).slice(0,80),w:['low','high',''].includes(h.b.w)?h.b.w:'',how:['ko','agree','stop','host'].includes(h.b.how)?h.b.how:'stop',n:+h.b.n||0,by:st(h.b.by).slice(0,24)};
  return o;
}
function histEntry(v){
  const st=S.stories[S.story];if(!st)return null;const a=R.an||{},b=curBattle(),nm=ids=>joinNames(ids.map(x=>nameOf(idIn(x))));
  return cleanHist({i:S.story,id:st.id,title:L(st.title),v,at:Date.now(),r:Rm.round,votes:(a.v||[]).map(x=>[nameOf(x.id),cards()[R.votes[x.id]]]).concat(Object.keys(R.votes).filter(id=>!(a.v||[]).some(x=>x.id===id)).map(id=>[nameOf(id),cards()[R.votes[id]]])),avg:a.avg??null,agree:a.agree||0,
    b:b?{lo:b.sides.low.v,hi:b.sides.high.v,low:nm(b.sides.low.ids),high:nm(b.sides.high.ids),w:b.end?b.end.w:(String(v)===String(b.sides.low.v)?'low':String(v)===String(b.sides.high.v)?'high':''),how:b.end?b.end.how:'host',n:b.log.length,by:b.end&&b.end.by?nameOf(idIn(b.end.by)):''}:null});
}
function allowed(prev,next){
  if(!ONLINE||!prev.owner||next.by===prev.owner)return true;
  if(!hostHere()&&next.owner===next.by)return true;
  const strip=r=>{const o={...r};delete o.v;delete o.by;delete o.battle;return JSON.stringify(o)};
  if(strip(prev)!==strip(next))return false;
  const b=prev.battle;if(!b||b.end)return false;
  return b.sides.low.ids.concat(b.sides.high.ids).includes(next.by);
}
function applyRoom(raw){
  if(!raw||typeof raw!=='object')return;
  const r=cleanRoom(raw);
  if(Rm&&!(r.v>Rm.v||(r.v===Rm.v&&r.by>Rm.by)))return;
  if(Rm&&!allowed(Rm,r))return;
  const prev=Rm;Rm=r;
  Object.assign(S,{deck:r.deck,custom:r.custom,gap:r.gap,stories:r.stories,story:r.story,done:r.done});
  document.getElementById('app').dataset.arena=r.arena;
  Object.values(r.sounds).forEach(want);
  if(prev&&prev.owner!==r.owner&&r.owner&&prev.owner)toast(t('nowHost',r.owner===myId?t('you'):nameOf(idIn(r.owner))));
  if(prev&&prev.story!==r.story&&r.done[prev.story]!=null&&r.round!==prev.round)toast(t('nextOk',r.done[prev.story]));
  if(!prev||prev.round!==r.round||prev.deck!==r.deck||prev.custom!==r.custom){localRound();return}
  if(r.revealed&&!R.revealed){localReveal();return}
  battleChanged(prev.battle,r.battle);
  renderAll();
  autoKey();
}
let keyTried='';
function autoKey(){}
function pushRoom(change){
  const next=clone(Rm);change(next);next.v=(Rm.v||0)+1;next.by=myId;
  lastRoomAt=Date.now();if(ONLINE)bcast('room',next);applyRoom(next);saveRoomSoon();
}
const nextRound=r=>{r.round++;r.revealed=false;r.battle=null};
function localRound(){
  clearTimers();
  R={votes:{},revealed:false,after:false,flipped:{}};mine={vote:null};
  $$('.ping').forEach(e=>e.classList.remove('ping'));
  if(ONLINE){track();buildPlayers()}
  renderAll();
  if(!ONLINE){
    P.filter(p=>p.id!=='me'&&!p.afk).forEach(b=>later(rand(1800,8000),()=>botVote(b)));
    later(rand(6500,11000),botDoodle);
    R.lastBot=Date.now();R.lastNudge=0;R.nudged=0;R.eduHint=false;
    TM.push(setInterval(roundWatch,2000));
  }
}
function localReveal(){
  R.revealed=true;R.frozen={...R.votes};R.votes=R.frozen;R.an=analyze();closeTray();sfx.drum();renderPot();renderHand();
  flipAll();
}
function sendFx(o){if(ONLINE)bcast('fx',{...o,from:myId})}
function onFx(f){
  if(!f||typeof f!=='object')return;
  const from=idIn(String(f.from||'')),to=idIn(String(f.to||''));
  if(!pl(from))return;
  if(f.k==='throw'&&Rm.emos.includes(f.e)&&pl(to))throwAt(from,to,f.e,true);
  else if(f.k==='nudge'&&pl(to))nudge(from,to,true);
  else if(f.k==='ink'&&Array.isArray(f.p))drawShared(f.p,f.c);
  else if(f.k==='say'&&typeof f.t==='string'&&f.t.trim()){const x=f.t.slice(0,80);say(from,x,4500);addChat(from,{t:x})}
  else if(f.k==='gif'&&gifOk(f.u)){sayGif(from,f.u);addChat(from,{u:f.u})}
}

/* ---------- actions ---------- */
const hostOnly=()=>{if(isHost())return true;toast(t('onlyHost'));return false};
const act={
  vote(i){
    if(R.revealed)return;
    if(R.votes.me===i)delete R.votes.me;else R.votes.me=i;
    if(ONLINE){mine.vote=R.votes.me!=null?{r:Rm.round,i}:null;track()}
    if(R.votes.me!=null)playCard(cards()[i],.5);else sfx.pop();
    updateSeat(pl('me'));renderHand();renderPot();
  },
  reveal(){if(!hostOnly())return;if(!Object.keys(R.votes).length){toast(t('noVotes'));return}pushRoom(r=>{r.revealed=true})},
  revote(){if(!hostOnly())return;sfx.pop();pushRoom(nextRound)},
  accept(v){if(!hostOnly()||v==null)return;recordEstimate(v);sfx.yay();toast(t('nextOk',v));const h=histEntry(v);pushRoom(r=>{r.done[r.story]=v;if(h){r.hist=(r.hist||[]).filter(x=>x.i!==h.i).concat(h).slice(-60)}r.story=Math.min(r.stories.length,r.story+1);nextRound(r)})},
  editStory(i,title,desc){if(hostOnly())pushRoom(r=>{const s=r.stories[i];if(!s)return;s.title=String(title).slice(0,140);s.desc=String(desc).slice(0,600)})},
  deck(k){if(hostOnly())pushRoom(r=>{r.deck=k;nextRound(r)})},
  custom(v){if(hostOnly())pushRoom(r=>{r.custom=v;nextRound(r)})},
  gap(g){if(hostOnly())pushRoom(r=>{r.gap=g})},
  story(i){if(hostOnly())pushRoom(r=>{r.story=i;nextRound(r)})},
  addStory(s){if(hostOnly())pushRoom(r=>{r.stories.push(s)})},
  addStories(list){if(hostOnly())pushRoom(r=>{r.stories=r.stories.concat(list).slice(0,60)})},
  arena(a){if(hostOnly())pushRoom(r=>{r.arena=a})},
  emos(list){if(hostOnly())pushRoom(r=>{r.emos=list})},
  sound(label,h){if(hostOnly())pushRoom(r=>{if(h)r.sounds[label]=h;else delete r.sounds[label]})},
  makeHost(id){if(hostOnly())pushRoom(r=>{r.owner=idOut(id)})},
  takeOver(){if(!hostHere())pushRoom(r=>{r.owner=myId})},
  giphy(){}
};

/* ---------- argument battle ---------- */
const otherSide=s=>s==='low'?'high':'low';
const curBattle=()=>Rm&&Rm.battle&&Rm.battle.round===Rm.round?Rm.battle:null;
function sideOf(b,id){return b.sides.low.ids.includes(id)?'low':b.sides.high.ids.includes(id)?'high':null}
function startBattle(){
  const a=R.an;if(!a||!a.disp||curBattle()||!isHost())return;
  const low=a.v.filter(x=>x.s===a.loS).map(x=>idOut(x.id)),high=a.v.filter(x=>x.s===a.hiS).map(x=>idOut(x.id));
  pushRoom(r=>{r.battle={round:r.round,sides:{low:{ids:low,v:a.lo,hp:100},high:{ids:high,v:a.hi,hp:100}},turn:Math.random()<.5?'low':'high',log:[],end:null}});
}
function attackAs(id,text){
  const b=curBattle();if(!b||b.end)return;const side=sideOf(b,id);if(!side||side!==b.turn)return;
  const crit=Math.random()<.2,d=Math.round(22+(text.length>60?10:0)+(crit?15:0)+rand(0,6)),o=otherSide(side),move=pick(MOVES[side]);
  pushRoom(r=>{const B=r.battle;B.sides[o].hp=Math.max(0,B.sides[o].hp-d);B.log.push({s:side,id,m:move,t:text.slice(0,200),d,c:crit});B.log=B.log.slice(-14);B.turn=o});
}
function concedeAs(id){const b=curBattle();if(!b||b.end)return;const side=sideOf(b,id);if(!side)return;pushRoom(r=>{r.battle.end={w:otherSide(side),how:'agree',by:id}})}
function stopBattle(){if(hostOnly())pushRoom(r=>{if(r.battle)r.battle.end={w:'',how:'stop',by:myId}})}
function battleChanged(pb,nb){
  if(!nb||nb.round!==Rm.round)return;
  const team=s=>joinNames(nb.sides[s].ids.map(x=>nameOf(idIn(x))));
  if(!pb||pb.round!==nb.round){sfx.fight();toast(t('bStart',team('low'),team('high')));later(300,()=>{const a=$('#after');a&&a.scrollIntoView&&a.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'})});later(50,botBattle);return}
  const fresh=nb.log.slice(pb.log.length);
  fresh.forEach((x,k)=>later(80+k*500,()=>{playCard(nb.sides[x.s].v);const el=$('#ft-'+otherSide(x.s));if(el){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}
    const fx=$('#ft-'+otherSide(x.s)+' .dmg');if(fx){fx.textContent='−'+x.d;fx.classList.remove('on');void fx.offsetWidth;fx.classList.add('on')}}));
  if(!nb.end&&pb.turn!==nb.turn&&sideOf(nb,myId)===nb.turn)later(700,()=>{toast(t('yourTurnT'));vib([40,30,40]);const a=$('#after');!matchMedia('(min-width:1000px)').matches&&a&&a.scrollIntoView&&a.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'})});
  if(nb.end&&!pb.end){
    const my=sideOf(nb,myId);
    if(nb.end.w&&my===nb.end.w)later(500,()=>{sfx.yay();confetti()});else if(nb.end.w)later(500,sfx.wah);
  }
  later(50,botBattle);
}
function botBattle(){
  if(ONLINE)return;const b=curBattle();if(!b||b.end)return;
  const side=b.turn,ids=b.sides[side].ids.filter(id=>id!=='me');if(!ids.length||b.sides[side].ids.includes('me'))return;
  const id=pick(ids);
  later(rand(2600,4200),()=>{const c=curBattle();if(!c||c.end||c.turn!==side)return;
    if(c.sides[side].hp<=0||(c.sides[side].hp<40&&Math.random()<.5)){say(id,t('botAgree'),0,1);concedeAs(id)}
    else{const line=pick(L(LINES[side]));say(id,line,3000,1);attackAs(id,line)}});
}
function hpCls(h){return h<30?'low':h<60?'mid':''}
function renderBattle(b){
  const my=sideOf(b,myId),team=s=>b.sides[s].ids.map(x=>idIn(x));
  const fighter=s=>{const ids=team(s),sd=b.sides[s];
    return `<div class="ft ${b.turn===s&&!b.end?'turn':''} ${b.end&&b.end.w===s?'won':''}" id="ft-${s}"><span class="dmg"></span><div class="fav">${ids.slice(0,3).map(id=>`<span class="av mini">${pl(id)?face(pl(id)):''}</span>`).join('')}</div>
      <b>${esc(joinNames(ids.map(nameOf)))}</b><span class="mcard">${esc(sd.v)}</span>
      <div class="hp" role="img" aria-label="${sd.hp}% ${t('hp')}"><i class="${hpCls(sd.hp)}" style="width:${sd.hp}%"></i></div><small>${sd.hp} ${t('hp')}</small></div>`};
  let log=b.log.slice(-3).map(x=>`<p><b>${esc(t('bUsed',nameOf(idIn(x.id)),x.m))}</b> “${esc(x.t)}”${x.c?` <em>${t('bCrit')}</em>`:''}</p>`).join('');
  if(!log)log=`<p><b>${esc(t('bStart',joinNames(team('low').map(nameOf)),joinNames(team('high').map(nameOf))))}</b></p>`;
  if(b.end){
    if(b.end.how==='ko')log+=`<p><b>${esc(t('bKO',joinNames(team(otherSide(b.end.w)).map(nameOf))))}</b> ${esc(t('bWins',b.sides[b.end.w].v))}</p>`;
    else if(b.end.how==='agree')log+=`<p><b>${esc(t('bAgreed',nameOf(idIn(b.end.by))))}</b> ${esc(t('bWins',b.sides[b.end.w].v))}</p>`;
  }
  if(!b.end)['low','high'].filter(x=>b.sides[x].hp<=0).forEach(x=>{log+=`<p><b>${esc(t('bZero',joinNames(team(x).map(nameOf))))}</b> ${esc(t('bZeroHint'))}</p>`});
  let ctl='';
  if(!b.end){
    if(my&&b.turn===my)ctl=`<p class="bl">${t('bYourTurn')}</p><textarea id="myArg" maxlength="200" placeholder="${esc(t('bPh',b.sides[my].v))}"></textarea><p class="bl">${t('bQuick')}</p><div class="chips">${L(LINES[my]).map(x=>`<button class="chip qa">${esc(x)}</button>`).join('')}</div><div class="row"><button class="btn coral" id="bAtk">${t('bAttack')}</button><button class="btn ghost light" id="bAgr">${t('bAgree')}</button></div>`;
    else if(my)ctl=`<p class="bl">${t('bThinking',joinNames(team(b.turn).map(nameOf)))}</p><div class="row"><button class="btn ghost light" id="bAgr">${t('bAgree')}</button></div>`;
    else ctl=`<p class="bl">${t('bTurn',joinNames(team(b.turn).map(nameOf)))}. ${t('bSpect')}</p>`;
  }
  return `<div class="panel bt"><h3>${t('bTitle')}</h3><div class="fts">${fighter('low')}<span class="vs">VS</span>${fighter('high')}</div><div class="blog">${log}</div>${ctl}</div>`;
}

/* ---------- render ---------- */
function renderTop(){
  document.documentElement.lang=S.lang==='pt'?'pt-BR':'en';
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('#roomName').innerHTML=ONLINE?`<i class="net ${net}"></i>${esc(ROOM)} · ${esc(t(net==='live'?'live':net==='off'?'offline':'connecting'))}`:esc(t('demoRoom'));
  ['bDeck','bPen','bSound'].forEach(i=>$('#'+i).setAttribute('aria-label',t({bDeck:'deck',bPen:'pen',bSound:'sound'}[i])));
  $('#bSound').setAttribute('aria-pressed',S.sound);
  $('#snd').style.display=S.sound?'':'none';
  $('#chatLbl').textContent=t('chat');$('#chatTitle').textContent=t('chat');$('#chatIn').placeholder=t('chatPh');$('#chatIn').setAttribute('aria-label',t('chatPh'));$('#bSend').textContent=t('send');$('#bGif').setAttribute('aria-label',t('gifs'));$('#bChat').setAttribute('aria-label',t('chat'));renderChat();
}
let shownStory=null;
function renderStory(){
  const st=S.stories[S.story],box=$('#story'),key=st?S.story+'|'+st.id+'|'+L(st.title):'none';
  if(key!==shownStory){
    const old=box.querySelector('.crit');
    if(old&&shownStory!==null&&!reduced){
      const r=old.getBoundingClientRect(),tb=$('#table').getBoundingClientRect(),g=old.cloneNode(true);
      const prevI=+shownStory.split('|')[0],est=S.done[prevI];
      g.classList.add('ghost',est!=null?'cheer':'shy');g.removeAttribute('id');g.style.cssText=`left:${r.left-tb.left}px;top:${r.top-tb.top}px;width:${r.width}px;height:${r.height}px`;
      if(est!=null)g.insertAdjacentHTML('beforeend',`<span class="estb">${esc(est)}</span>`);
      $('#table').append(g);setTimeout(()=>g.remove(),1700);
    }
    const first=shownStory===null;shownStory=key;
    box.innerHTML=st?`<button class="crit ${first?'':'enter'}" id="crit" aria-label="${esc(t('openStory',st.id))}">${critter(st)}</button>
      <button class="plate" id="plate"><span class="sid">${esc(st.id)}</span><b>${esc(L(st.title))}</b><small>${t('storyOf',S.story+1,S.stories.length)} · ${t('tapMore')}</small></button>`
      :`<div class="plate none"><b>${t('allDone')}</b><small>${t('allDoneHint')}</small></div>`;
    $('#crit')&&($('#crit').onclick=()=>{ac();openStory(S.story)});
    $('#plate')&&($('#plate').onclick=()=>{ac();openStory(S.story)});
  }
  critMood();
}
function critMood(){
  const c=$('#crit');if(!c)return;const b=curBattle(),a=R.an;
  c.dataset.mood=!R.revealed?(R.votes.me!=null?'curious':'calm'):!R.after?'wow':b&&!b.end?'nervous':a&&a.cons&&a.n>1?'happy':a&&a.disp?'nervous':'happy';
}
const compact=()=>Q.has('compact')||innerWidth<=360||((Q.has('teams')||Q.has('inTeams'))&&innerWidth<=480);
function layoutCompact(tb,W,H,n){
  const me=P.find(p=>p.id==='me'),order=[...(me?[me]:[]),...P.filter(p=>p.id!=='me')];
  let av=Math.round(Math.max(34,Math.min(60,W/Math.min(n,4)-30))),cols=Math.max(1,Math.min(n,Math.floor((W-8)/(av+26)))),rows=Math.ceil(n/cols);
  while(rows>3&&av>34){av-=4;cols=Math.max(1,Math.min(n,Math.floor((W-8)/(av+26))));rows=Math.ceil(n/cols)}
  tb.style.setProperty('--av',av+'px');
  const rowH=av+30,top=av*.5+10;
  order.forEach((p,j)=>{const r=Math.floor(j/cols),inRow=Math.min(cols,n-r*cols),c=j%cols,gap=W/(inRow+1);
    const el=seatEl(p.id);if(el){el.style.left=gap*(c+1)+'px';el.style.top=(top+r*rowH)+'px';el.classList.remove('side')}});
  const midTop=Math.round(top+rows*rowH-av*.3),midH=Math.max(110,H-midTop-6),md=$('.mid');
  if(md){md.style.top=midTop+'px';md.style.height=midH+'px'}
  tb.style.setProperty('--crit',Math.round(Math.max(48,Math.min(120,Math.min(W*.34,midH*.38))))+'px');
  tb.classList.toggle('tight',midH<260);
}
function layoutSeats(){
  const tb=$('#table');if(!tb)return;const W=tb.clientWidth,H=tb.clientHeight;if(!W||!H)return;
  const n=Math.max(1,P.length);
  const cm=compact();document.body.classList.toggle('compact',cm);
  if(cm){layoutCompact(tb,W,H,n);return}
  const av=Math.round(Math.max(38,Math.min(124,Math.min(W/(n<=2?3.2:n<=4?4.6:n<=6?5.6:n<=9?7:8.6),H/(n<=4?3.6:n<=8?5:6)))));
  tb.style.setProperty('--av',av+'px');
  const lx=Math.max(av*.75,W*.08),rx=W-lx,ty=Math.max(av*.95,H*.16),by=H-Math.max(av*.95,H*.13);
  const midTop=8,midH=Math.max(120,by-av*.75-midTop),md=$('.mid');
  if(md){md.style.top=midTop+'px';md.style.height=midH+'px'}
  tb.style.setProperty('--crit',Math.round(Math.max(56,Math.min(180,Math.min(W*.3,midH*.42))))+'px');
  tb.classList.toggle('tight',midH<300);
  const s1=by-ty,s2=rx-lx,L=2*s1+s2,others=P.filter(p=>p.id!=='me'),me=P.find(p=>p.id==='me');
  const half=Math.floor(others.length/2),order=[...others.slice(0,half),...(me?[me]:[]),...others.slice(half)];
  const step=Math.min(av*1.75,L/n),mid=s1+s2/2;
  const mi=me?half:(n-1)/2,shift=Math.max(0,Math.min(L-mid-(n-1-mi)*step-step/2,0))||0;
  order.forEach((p,j)=>{
    let d=Math.min(L-step*.3,Math.max(step*.3,mid+(j-mi)*step+shift)),x,y;
    if(d<s1){x=lx;y=ty+d}else if(d<s1+s2){x=lx+(d-s1);y=by}else{x=rx;y=by-(d-s1-s2)}
    const el=seatEl(p.id);if(el){el.style.left=x+'px';el.style.top=y+'px';el.classList.toggle('side',d<s1||d>s1+s2)}
  });
  const bench=$('.bench');if(bench)Object.assign(bench.style,{left:lx-av*.55+'px',right:W-rx-av*.55+'px',top:ty-av*.2+'px',bottom:H-by-av*.55+'px'});
}
function renderSeats(){
  $$('#table .seat').forEach(e=>e.remove());
  P.forEach(p=>{
    const el=document.createElement('button');
    el.className='seat'+(p.id==='me'?' me':'');el.id='seat-'+p.id;
    el.innerHTML='<span class="hb"></span><span class="av"></span><span class="vc"><b></b></span><span class="nm"></span><span class="zz">zzz</span>';
    el.onclick=()=>seatTap(p.id);
    $('#table').append(el);p._afk=null;updateSeat(p);
  });
  layoutSeats();
}
function updateSeat(p){
  if(!p)return;const el=seatEl(p.id);if(!el)return;const v=R.votes[p.id];
  el.classList.toggle('voted',v!=null);el.classList.toggle('afk',!!p.afk);
  el.classList.toggle('rev',!!R.revealed&&!!R.flipped?.[p.id]);
  const b=curBattle();el.classList.toggle('out',!!R.after&&!!b&&!b.end&&!!sideOf(b,idOut(p.id)));
  el.classList.toggle('host',!!Rm&&idOut(p.id)===Rm.owner);
  const pic=!!(p.av&&blobs.has(p.av)),fk=p.color+p.acc+!!p.afk+(pic?p.av:'');
  if(p._afk!==fk){const av=el.querySelector('.av');av.innerHTML=face(p,p.afk);av.classList.toggle('free',pic&&p.avk==='free');p._afk=fk}
  el.querySelector('.vc b').textContent=R.flipped?.[p.id]&&v!=null?cards()[v]:'';
  el.querySelector('.nm').innerHTML=esc(L(p.name))+(p.role?`<small>${esc(p.role)}</small>`:'');
  el.querySelector('.hb').textContent=t('host');
  el.setAttribute('aria-label',L(p.name)+(Rm&&idOut(p.id)===Rm.owner?' ('+t('host')+')':'')+(p.afk?' (AFK)':'')+(v!=null?(S.lang==='pt'?', votou':', voted'):''));
}
function placeActs(){
  const ac=$('#acts'),sd=$('#side');if(!ac||!sd)return;const ph=!wide()&&!!R.after;
  sd.classList.toggle('show',!!R.after);
  if(ph&&ac.parentNode!==sd)sd.prepend(ac);else if(!ph&&ac.parentNode!==$('.mid'))$('.mid').append(ac);
}
function renderPot(){
  critMood();placeActs();
  const pot=$('#pot'),acts=$('#acts');
  const n=P.filter(p=>R.votes[p.id]!=null).length,host=isHost(),hostName=Rm&&Rm.owner?nameOf(idIn(Rm.owner)):'';
  $('#room').classList.toggle('battle',!!curBattle());
  if(!R.revealed){
    const lazy=P.filter(p=>p.id!=='me'&&R.votes[p.id]==null).length;
    const take=!hostHere()?`<button class="btn sun" id="bTake">${t('takeOver')}</button>`:'';
    if(ONLINE&&P.length<2)pot.innerHTML=`<p class="cnt">${t('alone')}</p><button class="btn sun" id="bInv2">${t('invite')}</button>${n&&host?`<button class="btn ghost light" id="bReveal">${t('reveal')}</button>`:''}`;
    else if(host)pot.innerHTML=`<p class="cnt">${t('voted',n,P.length)}</p><button class="btn sun big ${n&&n===P.length?'pulse':''}" id="bReveal" ${n?'':'disabled'}>${t('reveal')}</button><p class="cnt">${n===P.length?t('allIn'):esc(waitOn())}</p>`;
    else pot.innerHTML=`<p class="cnt">${t('voted',n,P.length)}</p>${take?`<p class="cnt">${t('hostGone')}</p>${take}`:n<P.length?`<p class="cnt">${esc(waitOn())}</p>`:hostName?`<p class="cnt">${esc(t('waitHost',hostName))}</p>`:''}`;
    $('#bInv2')&&($('#bInv2').onclick=openInvite);$('#bReveal')&&($('#bReveal').onclick=act.reveal);$('#bTake')&&($('#bTake').onclick=act.takeOver);
    acts.innerHTML=n&&lazy?`<button class="btn ghost" id="bNudgeAll">${t('nudgeAll')}</button>`:'';
    $('#bNudgeAll')&&($('#bNudgeAll').onclick=()=>P.filter(p=>p.id!=='me'&&R.votes[p.id]==null).forEach((p,k)=>setTimeout(()=>nudge('me',p.id),k*250)));
    return;
  }
  if(!R.after){pot.innerHTML=`<p class="cnt flipping">${t('flipping')}</p>`;acts.innerHTML='';return}
  const a=R.an,b=curBattle();
  if(!a.n){pot.innerHTML=`<p class="cnt">${t('pass')}</p>`}
  else pot.innerHTML=`<p class="lbl">${t('suggest')}</p><div class="big">${esc(a.sug)}</div><div class="meter" aria-hidden="true"><i style="width:${a.agree}%"></i></div><p class="cnt">${a.avg!=null?t('avg')+' '+fmt(a.avg)+' · ':''}${a.agree}% ${t('cons')}</p>`;
  if(!host){acts.innerHTML=hostHere()?'':`<button class="btn sun" id="bTake">${t('takeOver')}</button>`;$('#bTake')&&($('#bTake').onclick=act.takeOver);return}
  const win=b&&b.end&&b.end.w?b.sides[b.end.w].v:null,val=win??(a.n?a.sug:null);
  const live=b&&!b.end,opts=live?[...new Set([b.sides.low.v,b.sides.high.v])]:[];
  acts.innerHTML=(live?`<button class="btn ghost" id="bStop">${t('bStop')}</button>`:'')+`<button class="btn ghost ${b&&b.end?'glow':''}" id="bRevote">${t('revote')}</button>`
    +(live?opts.map(v=>`<button class="btn sun pick" data-v="${esc(v)}">${t('accept',esc(v))}</button>`).join(''):val!=null?`<button class="btn sun" id="bAccept">${t('accept',esc(val))}</button>`:'');
  $('#bRevote').onclick=act.revote;$('#bStop')&&($('#bStop').onclick=stopBattle);
  $('#bAccept')&&($('#bAccept').onclick=()=>act.accept(val));
  $$('#acts .pick').forEach(x=>x.onclick=()=>act.accept(x.dataset.v));
}
function waitOn(){const w=P.filter(p=>R.votes[p.id]==null).map(p=>p.id==='me'?(S.lang==='pt'?'você':'you'):L(p.name));return t('waitOn',w.length>3?w.slice(0,3).join(', ')+' '+t('andMore',w.length-3):joinNames(w))}
function renderHand(){
  const cs=cards(),hd=$('.hand');
  $('#handLbl').textContent=t(R.revealed?'handDone':R.votes.me!=null?'yourHand':'pickCard');
  hd&&hd.classList.toggle('done',!!R.revealed);$('#hand').style.setProperty('--n',cs.length);dockSize();
  $('#hand').innerHTML=cs.map((c,i)=>`<button class="pc ${R.votes.me===i?'on':''}" data-i="${i}" ${R.revealed?'disabled':''} aria-pressed="${R.votes.me===i}">${esc(c)}</button>`).join('');
}
function renderAfter(){
  const box=$('#after');
  const keep=$('#myArg')?.value,foc=document.activeElement?.id==='myArg';
  if(!R.after){box.innerHTML='';renderQueue();return}
  const a=R.an,b=curBattle();let h='';
  if(b)h+=renderBattle(b);
  else if(a.disp)h+=`<div class="panel bt"><h3>${t('bTitle')}</h3><p>${t('bStarting')}</p></div>`;
  if(a.cons&&a.n>1)h+=`<div class="panel"><h3>${t('consensus',esc(a.sug))}</h3></div>`;
  if(a.n){
    const max=Math.max(...Object.values(a.cnt));
    h+=`<div class="panel"><h3>${t('dist')}</h3><div class="bars">${scored().map((c,s)=>{const ids=a.v.filter(x=>x.s===s&&pl(x.id)).map(x=>nameOf(x.id));if(!ids.length)return'';const o=a.disp&&(s===a.loS||s===a.hiS);return`<div class="bar ${o?'o':''}"><span class="v">${esc(c)}</span><div class="tr"><i style="width:${Math.max(18,ids.length/max*100)}%"></i><span>${esc(ids.join(', '))}</span></div></div>`}).join('')}</div>${a.skip?`<p style="margin:10px 0 0;font-size:14px;color:var(--mut)">${t('pass')}</p>`:''}</div>`;
  }
  box.innerHTML=h;renderQueue();
  if(keep!=null&&$('#myArg')){$('#myArg').value=keep;if(foc)$('#myArg').focus()}
  $$('#after .qa').forEach(x=>x.onclick=()=>{$('#myArg').value=x.textContent;sfx.tick()});
  $('#bAtk')&&($('#bAtk').onclick=()=>{const v=$('#myArg').value.trim();if(!v){toast(t('bEmpty'));return}attackAs(myId,v)});
  $('#bAgr')&&($('#bAgr').onclick=()=>concedeAs(myId));
}
function renderAll(){renderTop();renderStory();P.forEach(updateSeat);renderPot();renderHand();renderAfter()}

/* ---------- round flow ---------- */
function botIdx(b){
  const st=S.stories[S.story]||{f:.4,sp:1},sc=scored(),cs=cards();
  if(Math.random()<.05&&cs.includes('?'))return cs.indexOf('?');
  let x=(st.f??.4)+b.bias*(st.sp??1)+rand(-.06,.06);x=Math.max(0,Math.min(1,x));
  return cs.indexOf(sc[Math.round(x*(sc.length-1))]);
}
function botVote(b){
  if(R.revealed||b.afk)return;
  R.votes[b.id]=botIdx(b);R.lastBot=Date.now();sfx.tick();updateSeat(b);renderPot();
}
function roundWatch(){
  if(R.revealed||guideOn()||document.hidden)return;
  const bots=P.filter(p=>p.id!=='me'&&!p.afk),botsDone=bots.every(p=>R.votes[p.id]!=null),now=Date.now();
  if(R.votes.me==null&&botsDone&&now-R.lastBot>8000&&R.nudged<3&&now-R.lastNudge>12000){
    R.nudged++;R.lastNudge=now;nudge('car','me');say('car',t('nudgeMe'));
  }else if(R.votes.me!=null&&botsDone&&pl('edu').afk&&!R.eduHint){
    R.eduHint=true;later(1200,()=>{if(R.revealed||!pl('edu').afk)return;say('car',t('eduHint'));seatEl('edu').classList.add('ping')});
  }
}
function analyze(){
  const cs=cards(),sc=scored();
  const all=Object.entries(R.votes).filter(([id])=>pl(id)).map(([id,i])=>({id,c:cs[i],s:sc.indexOf(cs[i])}));
  const v=all.filter(x=>x.s>=0);
  const res={n:v.length,disp:false,v,cnt:{},skip:all.length>v.length};
  if(!v.length)return res;
  const ss=v.map(x=>x.s).sort((a,b)=>a-b),lo=ss[0],hi=ss[ss.length-1];
  ss.forEach(s=>res.cnt[s]=(res.cnt[s]||0)+1);
  const mode=+Object.keys(res.cnt).sort((a,b)=>res.cnt[b]-res.cnt[a]||a-b)[0];
  const nums=v.map(x=>num(x.c));
  Object.assign(res,{lo:sc[lo],hi:sc[hi],loS:lo,hiS:hi,cons:lo===hi,agree:Math.round(res.cnt[mode]/ss.length*100),
    sug:sc[ss[Math.floor((ss.length-1)/2)]],avg:nums.every(n=>n!=null)?nums.reduce((a,b)=>a+b,0)/nums.length:null,
    disp:v.length>1&&hi-lo>=S.gap});
  return res;
}
function flipAll(){
  $$('.ping').forEach(e=>e.classList.remove('ping'));
  const cs=cards(),ids=P.map(p=>p.id).filter(id=>R.votes[id]!=null),wait=reduced?0:750,gap=reduced?0:(Object.keys(Rm.sounds).length?520:170);
  ids.forEach((id,k)=>later(wait+k*gap,()=>{R.flipped[id]=1;sfx.flip();playCard(cs[R.votes[id]],.55);updateSeat(pl(id))}));
  later(wait+ids.length*gap+350,afterReveal);
}
function afterReveal(){
  R.after=true;R.an=analyze();const a=R.an;P.forEach(updateSeat);renderPot();renderAfter();
  if(a.cons&&a.n>1){sfx.yay();confetti()}
  else if(a.disp){vib([60,40,60]);if(!curBattle()&&isHost())later(1300,startBattle)}
}

/* ---------- throwing & nudging ---------- */
function center(id){const r=avatarRect(id);return r?[r.left+r.width/2,r.top+r.height/2]:null}
function throwAt(from,to,emo,remote){
  if(!remote&&from==='me')sendFx({k:'throw',to:idOut(to),e:emo});
  if(guideOn())return;
  const a=center(from),b=center(to);if(!a||!b)return;
  const s=document.createElement('span');s.className='fly';s.textContent=emo;$('#fx').append(s);
  const dx=b[0]-a[0],dy=b[1]-a[1],h=Math.min(170,60+Math.hypot(dx,dy)*.35),fr=[];
  for(let k=0;k<=14;k++){const u=k/14;fr.push({transform:`translate(${a[0]+dx*u}px,${a[1]+dy*u-4*h*u*(1-u)}px) translate(-50%,-50%) rotate(${u*600}deg) scale(${1+.5*Math.sin(Math.PI*u)})`})}
  sfx.whoosh();
  const an=s.animate(fr,{duration:reduced?1:680,easing:'linear',fill:'forwards'});
  an.onfinish=()=>{s.remove();land(from,to,emo)};
}
function land(from,to,emo){
  const el=seatEl(to);if(!el)return;sfx.splat();
  el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),500);
  const st=document.createElement('span');st.className='stuck';st.textContent=emo;
  st.style.left=(el.offsetWidth/2-14+rand(-14,14))+'px';st.style.top=(rand(4,24))+'px';el.append(st);setTimeout(()=>st.remove(),2900);
  if(to==='me')vib(40);
  if(!ONLINE&&from==='me'&&to!=='me'){
    const p=pl(to);
    if(p.afk){if(Math.random()<.5)later(500,()=>say(to,t('sleep')))}
    else{if(Math.random()<.55)later(400,()=>say(to,pick(L(LINES.hit))));if(Math.random()<.3)later(1300,()=>throwAt(to,'me',pick(Rm.emos)))}
  }
}
function nudge(from,to,remote){
  if(!remote&&from==='me')sendFx({k:'nudge',to:idOut(to)});
  const who=nameOf(from);
  if(to==='me'){
    if(ONLINE&&document.hidden){missed.push(who);return}
    sfx.buzz();shakeMe();if(ONLINE)toast(t('nudgedYou',who));return;
  }
  sfx.buzz();
  const el=seatEl(to);if(!el)return;el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),500);
  if(ONLINE||from!=='me')return;
  const p=pl(to);
  if(p.afk){p.nudges=(p.nudges||0)+1;
    if(p.nudges>=2){p.afk=false;p.nudges=0;el.classList.remove('ping');updateSeat(p);later(300,()=>say(to,t('wake')));later(rand(2200,3600),()=>botVote(p));renderTray()}
    else later(300,()=>say(to,t('sleep')));
  }else later(300,()=>say(to,t('here')));
}
let trayTo=null,lastNudge=0;
function seatTap(id){
  ac();
  if(document.body.classList.contains('pen'))return;
  if(id==='me'){openProfile(false);return}
  if(!pl(id))return;
  trayTo=id;renderTray();$('#tray').hidden=false;sfx.pop();
}
function renderTray(){
  if(!trayTo)return;const p=pl(trayTo);if(!p){closeTray();return}
  const mk=ONLINE&&isHost()?`<button class="btn ghost" id="trH">${t('makeHost')}</button>`:'';
  $('#tray').innerHTML=`<div class="trh"><span class="av mini">${face(p,p.afk)}</span><b>${t('aim',esc(L(p.name)))}</b><button class="btn ghost" id="trX">${t('close')}</button></div><div class="emos">${Rm.emos.map(e=>`<button class="emo" data-e="${esc(e)}" aria-label="${esc(e)}">${esc(e)}</button>`).join('')}</div><div class="trf"><button class="btn coral" id="trN">${t('nudge')}</button>${mk}${p.afk?`<small>${t(ONLINE?'awayNow':'afk')}</small>`:''}</div>`;
  $('#trX').onclick=closeTray;
  $('#trN').onclick=()=>{if(!trayTo)return;const n=Date.now();if(n-lastNudge<700)return;lastNudge=n;nudge('me',trayTo)};
  $('#trH')&&($('#trH').onclick=()=>{act.makeHost(trayTo);closeTray()});
  $$('#tray .emo').forEach(b=>b.onclick=()=>{if(trayTo)throwAt('me',trayTo,b.dataset.e)});
}
function closeTray(){$('#tray').hidden=true;trayTo=null}

/* ---------- ambient bot mischief (demo only) ---------- */
let ambT;
function ambient(){
  clearTimeout(ambT);
  ambT=setTimeout(()=>{
    if(!guideOn()&&!document.hidden&&!document.body.classList.contains('pen')){
      const awake=P.filter(p=>p.id!=='me'&&!p.afk),from=pick(awake);
      if(from){const targets=P.filter(p=>p.id!==from.id),to=Math.random()<.45?'me':pick(targets).id;
        throwAt(from.id,to,pick(Rm.emos));if(Math.random()<.5)say(from.id,pick(L(LINES.throw)));
        if(to!=='me'&&!pl(to).afk&&Math.random()<.4)setTimeout(()=>say(to,pick(L(LINES.hit))),900);}
    }
    ambient();
  },rand(9000,17000));
}

/* ---------- doodles ---------- */
const cv=$('#ink'),cx=cv.getContext('2d');let strokes=[],drawing=null,raf=0,penColor='#ff4d6d';
function sizeCanvas(){const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)}
function loop(){
  const now=Date.now();cx.clearRect(0,0,innerWidth,innerHeight);
  strokes=strokes.filter(s=>!s.end||now-s.end<4500);
  strokes.forEach(s=>{const al=s.end?Math.min(1,Math.max(0,1-(now-s.end-3000)/1500)):1;cx.globalAlpha=al;cx.strokeStyle=s.c;cx.lineWidth=s.w;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();s.p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke()});
  cx.globalAlpha=1;raf=strokes.length?requestAnimationFrame(loop):0;
}
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
cv.addEventListener('pointerdown',e=>{drawing={p:[[e.clientX,e.clientY]],c:penColor,w:5,end:0};strokes.push(drawing);try{cv.setPointerCapture(e.pointerId)}catch(_){}kick()});
cv.addEventListener('pointermove',e=>{if(drawing){drawing.p.push([e.clientX,e.clientY]);kick()}});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>{if(drawing){drawing.end=Date.now();shareStroke(drawing);drawing=null;kick()}}));
function shareStroke(s){
  if(!ONLINE||s.p.length<2)return;const r=$('#table').getBoundingClientRect();if(!r.width)return;
  const step=Math.ceil(s.p.length/120),pts=s.p.filter((_,i)=>i%step===0||i===s.p.length-1);
  sendFx({k:'ink',c:s.c,p:pts.map(([x,y])=>[+((x-r.left)/r.width).toFixed(3),+((y-r.top)/r.height).toFixed(3)])});
}
function drawShared(p,c){
  if(guideOn())return;const r=$('#table').getBoundingClientRect();
  const pts=p.slice(0,200).filter(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])&&Math.abs(q[0])<5&&Math.abs(q[1])<5).map(([x,y])=>[r.left+x*r.width,r.top+y*r.height]);
  if(pts.length>1)botStroke(pts,PENS.includes(c)?c:'#ff4d6d');
}
function botStroke(pts,color){const s={p:[],c:color,w:5,end:0};strokes.push(s);let i=0;const step=()=>{s.p.push(...pts.slice(i,i+3));i+=3;kick();if(i<pts.length)setTimeout(step,16);else s.end=Date.now()};step()}
function botDoodle(){
  if(R.revealed||guideOn()||document.hidden)return;
  const r=Math.random()<.5?avatarRect('me'):null;
  if(r){const c=[r.left+r.width/2,r.top+r.height*.66],k=r.width/56,L1=[],R1=[];
    for(let i=0;i<=20;i++){const u=i/20,y=c[1]+(5*Math.sin(Math.PI*u)-9*u*u*u)*k;L1.push([c[0]-20*u*k,y]);R1.push([c[0]+20*u*k,y])}
    botStroke(L1,'#1b1b29');setTimeout(()=>botStroke(R1,'#1b1b29'),380);
  }else{const e=$('#stTitle');if(!e)return;const q=e.getBoundingClientRect(),pts=[];
    const ccx=q.left+Math.min(q.width,e.scrollWidth)/2,ccy=q.top+q.height/2,rx=Math.min(q.width,innerWidth*.45)/2+16,ry=q.height/2+12;
    for(let i=0;i<=46;i++){const a=-.4+i/46*(Math.PI*2+.6),w=1+.05*Math.sin(5*a);pts.push([ccx+Math.cos(a)*rx*w,ccy+Math.sin(a)*ry*w])}
    botStroke(pts,'#ff4d6d');
  }
  say('dav',t('art'));
}
function setPen(on){
  document.body.classList.toggle('pen',on);$('#bPen').setAttribute('aria-pressed',on);
  const b=$('#penbar');b.hidden=!on;if(on){closeTray();
    b.innerHTML=`<small>${t(ONLINE?'penOnLive':'penOn')}</small>${PENS.slice(0,4).map(c=>`<button class="sw" style="background:${c}" data-c="${c}" aria-label="${c}" aria-pressed="${c===penColor}"></button>`).join('')}<button class="btn sun" id="penX">${t('done')}</button>`;
    $$('#penbar .sw').forEach(s=>s.onclick=()=>{penColor=s.dataset.c;$$('#penbar .sw').forEach(x=>x.setAttribute('aria-pressed',x===s))});
    $('#penX').onclick=()=>setPen(false);
  }
}

/* ---------- confetti ---------- */
function confetti(){
  if(reduced)return;const cols=['#ffcf3f','#ff4d6d','#7c5cff','#1fb6a6','#ffffff'];
  for(let i=0;i<70;i++){const d=document.createElement('i');d.className='conf';d.style.left=rand(0,100)+'vw';d.style.background=pick(cols);$('#fx').append(d);
    d.animate([{transform:`translate(0,0) rotate(0)`},{transform:`translate(${rand(-80,80)}px,${innerHeight+60}px) rotate(${rand(360,900)}deg)`}],{duration:rand(1500,2700),delay:rand(0,400),easing:'cubic-bezier(.3,.6,.6,1)',fill:'forwards'}).onfinish=()=>d.remove()}
}

/* ---------- media: audio trim to wav, photo crop ---------- */
async function audioToWav(file){
  if(file.size>15e6)throw new Error('big');
  const a=ac()||new(window.AudioContext||window.webkitAudioContext)();
  const src=await new Promise((res,rej)=>file.arrayBuffer().then(b=>a.decodeAudioData(b,res,rej)).catch(rej));
  const sr=22050,len=Math.min(src.duration,2.5),off=new OfflineAudioContext(1,Math.max(1,Math.ceil(sr*len)),sr);
  const s=off.createBufferSource(),g=off.createGain();s.buffer=src;s.connect(g).connect(off.destination);
  g.gain.setValueAtTime(1,Math.max(0,len-.08));g.gain.linearRampToValueAtTime(0,len);s.start();
  const out=await off.startRendering(),d=out.getChannelData(0),n=d.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
  const w=(o,str)=>{for(let i=0;i<str.length;i++)v.setUint8(o+i,str.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){const x=Math.max(-1,Math.min(1,d[i]));v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true)}
  let bin='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=0x8000)bin+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));
  return 'data:audio/wav;base64,'+btoa(bin);
}
function hasAlpha(img){try{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(img,0,0,64,64);const d=x.getImageData(0,0,64,64).data;for(let i=3;i<d.length;i+=4)if(d[i]<250)return true}catch(e){}return false}
function openCrop(file,draft,first){
  if(!file||file.size>15e6||!/^image\//.test(file.type)){toast(t('photoBad'));return}
  const url=URL.createObjectURL(file),img=new Image();
  img.onerror=()=>{toast(t('photoBad'));URL.revokeObjectURL(url)};
  img.onload=()=>{
    let mode=/png|webp|gif/.test(file.type)&&hasAlpha(img)?'free':'round',z=1,ox=0,oy=0;const W=260;
    const place=size=>{const s0=mode==='round'?Math.max(size/img.width,size/img.height):Math.min(size/img.width,size/img.height),s=s0*z,k=size/W;return{s,x:(size-img.width*s)/2+ox*k,y:(size-img.height*s)/2+oy*k}};
    const draw=()=>{const c=$('#cc');if(!c)return;const x=c.getContext('2d');x.clearRect(0,0,W,W);
      if(mode==='free'){for(let i=0;i<W;i+=20)for(let j=0;j<W;j+=20){x.fillStyle=((i+j)/20)%2?'#ddd':'#fff';x.fillRect(i,j,20,20)}}
      const q=place(W);x.drawImage(img,q.x,q.y,img.width*q.s,img.height*q.s);
      if(mode==='round'){x.save();x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.rect(0,0,W,W);x.arc(W/2,W/2,W/2-4,0,Math.PI*2,true);x.fill('evenodd');x.restore()}
      $('#cmR').setAttribute('aria-pressed',mode==='round');$('#cmF').setAttribute('aria-pressed',mode==='free')};
    openSheet(`<h3>${t('cropTitle')}</h3><div class="crop"><canvas id="cc" width="${W}" height="${W}"></canvas></div><label for="cz">${t('zoom')}</label><input type="range" id="cz" min="1" max="4" step="0.01" value="1"><div class="chips"><button class="chip" id="cmR">${t('cropRound')}</button><button class="chip" id="cmF">${t('keepPng')}</button></div><p class="hl">${t('cropHint')}</p><p class="row"><button class="btn sun" id="cOk">${t('usePhoto')}</button><button class="btn ghost" id="cNo">${t('cancel')}</button></p>`,()=>{
      const c=$('#cc');let drag=null;
      c.onpointerdown=e=>{drag=[e.clientX,e.clientY,ox,oy];try{c.setPointerCapture(e.pointerId)}catch(_){}};
      c.onpointermove=e=>{if(!drag)return;ox=drag[2]+e.clientX-drag[0];oy=drag[3]+e.clientY-drag[1];draw()};
      c.onpointerup=c.onpointercancel=()=>{drag=null};
      $('#cz').oninput=e=>{z=+e.target.value;draw()};
      $('#cmR').onclick=()=>{mode='round';draw()};$('#cmF').onclick=()=>{mode='free';draw()};
      $('#cNo').onclick=()=>{URL.revokeObjectURL(url);openProfile(first,draft)};
      $('#cOk').onclick=()=>{
        let out='';for(const size of [160,128,96]){const o=document.createElement('canvas');o.width=o.height=size;const x=o.getContext('2d');
          if(mode==='round'){x.fillStyle='#fff';x.fillRect(0,0,size,size)}const q=place(size);x.drawImage(img,q.x,q.y,img.width*q.s,img.height*q.s);
          out=mode==='round'?o.toDataURL('image/jpeg',.85):o.toDataURL('image/png');if(out.length<200000)break}
        URL.revokeObjectURL(url);if(!okBlob(out)){toast(t('photoBad'));return}
        draft.av=putBlob(out);draft.avk=mode;openProfile(first,draft);
      };
      draw();
    },true);
  };
  img.src=url;
}

/* ---------- sheets ---------- */
function openSheet(html,mount,noClose){const s=$('#sheet');$('.sbox',s).innerHTML=html+(noClose?'':`<button class="btn ghost x" id="shX">${t('close')}</button>`);s.hidden=false;s.dataset.lock=noClose?'1':'';$('#shX')&&($('#shX').onclick=closeSheet);mount&&mount();($('#shX')||$('.sbox input',s))?.focus()}
function closeSheet(){$('#sheet').hidden=true}
$('.sbg').onclick=()=>{if(!$('#sheet').dataset.lock)closeSheet()};
function openRoom(){
  const draw=()=>{
    const h=isHost(),dis=h?'':'disabled',hostName=Rm.owner?nameOf(idIn(Rm.owner)):'';
    const labels=[...new Set(cards())];
    openSheet(`<h3>${t('roomTitle')}</h3>
    <p>${h?t('youHost'):esc(t('hostIs',hostName))} ${h?'':t('onlyHost')}</p>${!hostHere()?`<p><button class="btn sun" id="rTake">${t('takeOver')}</button></p>`:''}
    <label>${t('deckLbl')}</label><div class="chips">${Object.keys(DECKS).map(k=>`<button class="chip dk" data-k="${k}" aria-pressed="${S.deck===k}" ${dis}>${esc(L(DECKS[k].n))}</button>`).join('')}</div>
    ${S.deck==='custom'?`<label for="cust">${t('customLabel')}</label><input type="text" id="cust" maxlength="120" value="${esc(S.custom)}" ${dis}>`:''}
    <label>${t('gapLabel')}</label><div class="step"><button id="gm" aria-label="-" ${dis}>−</button><b id="gv">${S.gap}</b><button id="gp" aria-label="+" ${dis}>+</button><span>${t('gapCards')}</span></div>
    <label>${t('arena')}</label><div class="arenas">${ARENAS.map(a=>`<button class="arn" data-a="${a}" data-arena="${a}" aria-pressed="${Rm.arena===a}" ${dis}><i></i><span>${esc(T[S.lang].arenas[a])}</span></button>`).join('')}</div>
    <label>${t('emojis')}</label><p class="hl">${t('emojiHint')}</p><div class="emgrid">${EMO_ALL.map(e=>`<button class="emo sm" data-e="${e}" aria-pressed="${Rm.emos.includes(e)}" ${dis}>${e}</button>`).join('')}</div>
    <label>${t('sounds')}</label><p class="hl">${t('soundsHint')}</p><div class="snds">${labels.map(c=>`<div class="sndrow"><span class="pc sm">${esc(c)}</span><button class="btn ghost" data-play="${esc(c)}">${t('play')}</button>${h?`<label class="btn ghost up">${t('upload')}<input type="file" accept="audio/*" data-up="${esc(c)}" hidden></label>${Rm.sounds[c]?`<button class="btn ghost" data-rs="${esc(c)}">${t('resetSnd')}</button>`:''}`:''}${Rm.sounds[c]?(blobs.has(Rm.sounds[c])?`<small class="hl snd-ok">${t('sndReady')}</small>`:`<small class="hl">${t('sndLoading')}</small>`):''}</div>`).join('')}</div>`,()=>{
      $('#rTake')&&($('#rTake').onclick=()=>{act.takeOver();draw()});

      $$('.dk').forEach(b=>b.onclick=()=>{sfx.pop();act.deck(b.dataset.k);draw()});
      const ci=$('#cust');if(ci)ci.onchange=()=>{act.custom(ci.value);draw()};
      $('#gm').onclick=()=>{act.gap(Math.max(1,S.gap-1));$('#gv').textContent=S.gap};
      $('#gp').onclick=()=>{act.gap(Math.min(8,S.gap+1));$('#gv').textContent=S.gap};
      $$('.arn').forEach(b=>b.onclick=()=>{act.arena(b.dataset.a);draw()});
      $$('.emgrid .emo').forEach(b=>b.onclick=()=>{const e=b.dataset.e;let l=Rm.emos.slice();if(l.includes(e)){if(l.length<2)return;l=l.filter(x=>x!==e)}else{if(l.length>=12){toast(t('emojiHint'));return}l.push(e)}act.emos(l);b.setAttribute('aria-pressed',l.includes(e))});
      $$('[data-play]').forEach(b=>b.onclick=()=>{ac();playCard(b.dataset.play)});
      $$('[data-rs]').forEach(b=>b.onclick=()=>{act.sound(b.dataset.rs,null);draw()});
      $$('[data-up]').forEach(inp=>inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;const label=inp.dataset.up;
        try{const d=await audioToWav(f);if(!okBlob(d))throw new Error('size');const hh=putBlob(d);act.sound(label,hh);toast(t('sndSaved',label));playCard(label);draw()}catch(e){toast(t('sndBad'))}});
    });
  };
  draw();
}
function openStories(){
  const h=isHost(),dis=h?'':'disabled';
  const draw=()=>openSheet(`<h3>${t('storiesTitle')}</h3>${h?'':`<p>${t('onlyHost')}</p>`}<ul class="slist">${S.stories.map((s,i)=>`<li><button data-i="${i}" aria-current="${i===S.story}" ${dis}><b>${esc(s.id)} · ${esc(L(s.title))}</b><small>${S.done[i]!=null?t('est',esc(S.done[i])):i===S.story?t('current'):t('wait')}</small></button></li>`).join('')}</ul>
    ${h?`<label for="nt">${t('newTitle')}</label><div class="addrow"><input type="text" id="nid" placeholder="${t('newId')}" aria-label="${t('newId')}" maxlength="12"><input type="text" id="nt" maxlength="80"></div><p><button class="btn sun" id="nAdd">${t('add')}</button></p>`:''}`,()=>{
      $$('.slist button').forEach(b=>b.onclick=()=>{closeSheet();act.story(+b.dataset.i)});
      $('#nAdd')&&($('#nAdd').onclick=()=>{const ti=$('#nt').value.trim();if(!ti)return $('#nt').focus();
        const s={id:$('#nid').value.trim()||'DEV-'+(101+S.stories.length),title:ti,desc:''};if(!ONLINE){s.f=rand(.2,.6);s.sp=rand(.3,1)}
        act.addStory(s);sfx.pop();renderStory();draw()});
    });
  draw();
}
function shareLink(){return location.origin+location.pathname+(ROOM==='main'?'':'?room='+ROOM)}
function openInvite(){
  const link=shareLink();
  openSheet(`<h3>${t('invite')}</h3><p>${t('inviteText')}</p><input type="text" id="invL" readonly value="${esc(link)}"><p class="row" style="margin-top:12px"><button class="btn sun" id="invC">${t('copy')}</button><button class="btn ghost" id="invN">${t('newRoom')}</button></p><p class="hl">${t('newRoomHint')}</p>`,()=>{
    $('#invC').onclick=async()=>{try{await navigator.clipboard.writeText(link);toast(t('copied'))}catch(e){const i=$('#invL');i.focus();i.select();toast(t('copyManual'))}};
    $('#invN').onclick=()=>{location.search='?room='+Math.random().toString(36).slice(2,8)};
  });
}
function openProfile(first,draft){
  const p=draft||{name:prof?.name||'',role:prof?.role||'',acc:prof?.acc||(ONLINE?pick(Object.keys(ACC)):'cap'),color:prof?.color||(ONLINE?pick(COLORS):'#7c5cff'),av:prof?.av||'',avk:prof?.avk||'round'};
  openSheet(`<h3>${t(first?'joinTitle':'editMe')}</h3><div class="prof"><span class="av big ${p.av&&p.avk==='free'?'free':''}" id="pfFace">${face(p)}</span></div>
    <p class="row" style="justify-content:center"><label class="btn ghost up">${t('photo')}<input type="file" id="pfPic" accept="image/*" hidden></label>${p.av?`<button class="btn ghost" id="pfNoPic">${t('removePhoto')}</button>`:''}</p>
    <label for="pfName">${t('yourName')}</label><input type="text" id="pfName" maxlength="24" autocomplete="nickname" value="${esc(p.name)}">
    <label for="pfRole">${t('yourRole')}</label><input type="text" id="pfRole" maxlength="20" value="${esc(p.role)}">
    <label>${t('look')}</label><div class="chips">${Object.keys(ACC).map(a=>`<button class="chip pa" data-a="${a}" aria-label="${a}" aria-pressed="${p.acc===a}">${face({color:p.color,acc:a})}</button>`).join('')}</div>
    <div class="chips">${COLORS.map(c=>`<button class="sw pk" data-c="${c}" style="background:${c}" aria-label="${c}" aria-pressed="${p.color===c}"></button>`).join('')}</div>
    <p><button class="btn sun big" id="pfGo">${t(first?'join':'save')}</button></p>`,()=>{
      const keep=()=>{p.name=$('#pfName').value;p.role=$('#pfRole').value};
      const redraw=()=>{$('#pfFace').innerHTML=face(p);$('#pfFace').classList.toggle('free',!!(p.av&&p.avk==='free'));$$('.pa').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.a===p.acc);b.innerHTML=face({color:p.color,acc:b.dataset.a})});$$('.pk').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===p.color))};
      $$('.pa').forEach(b=>b.onclick=()=>{p.acc=b.dataset.a;p.av='';redraw()});
      $$('.pk').forEach(b=>b.onclick=()=>{p.color=b.dataset.c;redraw()});
      $('#pfPic').onchange=e=>{keep();openCrop(e.target.files&&e.target.files[0],p,first)};
      $('#pfNoPic')&&($('#pfNoPic').onclick=()=>{keep();p.av='';openProfile(first,p)});
      const go=()=>{ac();keep();prof={...p,name:p.name.trim().slice(0,24)||(ONLINE?'Dev '+Math.floor(rand(10,99)):''),role:p.role.trim().slice(0,20),joined:prof?.joined||Date.now()};
        store.set(ONLINE?'prof':'demoprof',prof);closeSheet();sfx.pop();
        if(ONLINE){track();buildPlayers();renderAll();loadLib()}else{const me=pl('me');Object.assign(me,{av:prof.av,avk:prof.avk,color:prof.color,acc:prof.acc,role:prof.role});me.name=prof.name||BOTS[0].name;me._afk=null;updateSeat(me)}};
      $('#pfGo').onclick=go;$('#pfName').onkeydown=e=>{if(e.key==='Enter')go()};
    },first);
}
function loadLib(){connect()}

/* ---------- style guide ---------- */
const G=(pt,en)=>S.lang==='pt'?pt:en;
function route(){
  renderTop();
}


/* ---------- story creatures (original designs, generated from the story) ---------- */
const CR_COL=[['#ff8a3d','#c95f1a'],['#36b9f0','#1f84b5'],['#7fcf4a','#4f9a25'],['#ff5fa2','#c7336f'],['#b388ff','#7c52d6'],['#ffcf3f','#c99a12'],['#4dd0c4','#23948a'],['#ff6b6b','#c23c3c']];
function critter(st){
  const h=parseInt(hash(String(st.id)+'|'+L(st.title)).slice(0,8),16);
  const [c,d]=CR_COL[h%8],body=(h>>>3)%3,eyes=(h>>>6)%3,top=(h>>>9)%5,mark=(h>>>12)%3,tail=(h>>>15)%2;
  const B=[{cx:60,cy:70,rx:38,ry:34},{cx:60,cy:66,rx:31,ry:41},{cx:60,cy:76,rx:45,ry:28}][body];
  const hy=B.cy-B.ry,ey=B.cy-B.ry*.28,ex=Math.min(15,B.rx*.42);
  const tops=['',
    `<path d="M${60-B.rx*.5} ${hy+10}l-6-20 16 12zM${60+B.rx*.5} ${hy+10}l6-20-16 12z" fill="${d}"/>`,
    `<path d="M60 ${hy+2}q4-14 12-18" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="73" cy="${hy-16}" r="5" fill="#ffcf3f" stroke="${d}" stroke-width="2"/>`,
    `<path d="M60 ${hy+3}q-2-12 6-16q4 10-6 16z" fill="#7fcf4a" stroke="#4f9a25" stroke-width="2"/>`,
    `<circle cx="${60-B.rx*.62}" cy="${hy+8}" r="11" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="${60+B.rx*.62}" cy="${hy+8}" r="11" fill="${c}" stroke="${d}" stroke-width="3"/>`][top];
  const eye=x=>eyes===0?`<ellipse cx="${x}" cy="${ey}" rx="7" ry="8.5" fill="#fff"/><circle class="pu" cx="${x+1}" cy="${ey+1.5}" r="4" fill="#1b1b29"/><circle cx="${x+2.5}" cy="${ey-1}" r="1.4" fill="#fff"/>`
    :eyes===1?`<path class="lid" d="M${x-7} ${ey+1}q7 6 14 0" stroke="#1b1b29" stroke-width="3" fill="none" stroke-linecap="round"/>`
    :`<circle cx="${x}" cy="${ey}" r="9" fill="#1b1b29"/><circle cx="${x+3}" cy="${ey-3}" r="3" fill="#fff"/><circle cx="${x-3}" cy="${ey+3}" r="1.5" fill="#fff"/>`;
  const marks=['',`<circle cx="${60-B.rx*.55}" cy="${B.cy+6}" r="4" fill="${d}" opacity=".5"/><circle cx="${60+B.rx*.6}" cy="${B.cy-4}" r="3" fill="${d}" opacity=".5"/><circle cx="${60+B.rx*.35}" cy="${B.cy+14}" r="2.5" fill="${d}" opacity=".5"/>`,
    `<path d="M${60-10} ${hy+4}q10 8 20 0" stroke="${d}" stroke-width="4" fill="none" opacity=".6"/>`][mark];
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse class="sh" cx="60" cy="112" rx="34" ry="6" fill="rgba(0,0,0,.25)"/>
    <g class="cb">${tail?`<path d="M${60+B.rx-4} ${B.cy+8}q20 0 18-18q8 14-4 26" fill="${c}" stroke="${d}" stroke-width="3"/>`:''}
    <ellipse cx="46" cy="104" rx="10" ry="7" fill="${d}"/><ellipse cx="74" cy="104" rx="10" ry="7" fill="${d}"/>
    ${top===4?tops:''}<ellipse cx="${B.cx}" cy="${B.cy}" rx="${B.rx}" ry="${B.ry}" fill="${c}" stroke="${d}" stroke-width="3"/>${top!==4?tops:''}
    <ellipse cx="60" cy="${B.cy+B.ry*.42}" rx="${B.rx*.5}" ry="${B.ry*.34}" fill="#fff" opacity=".35"/>${marks}
    <g class="eyes">${eye(60-ex)}${eye(60+ex)}</g>
    <circle cx="${60-ex-8}" cy="${ey+11}" r="4.5" fill="#ff5fa2" opacity=".45"/><circle cx="${60+ex+8}" cy="${ey+11}" r="4.5" fill="#ff5fa2" opacity=".45"/>
    <path class="mo" d="M53 ${ey+13}q7 6 14 0" stroke="#1b1b29" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M${60-B.rx*.85} ${B.cy+4}q-10 4-8 12M${60+B.rx*.85} ${B.cy+4}q10 4 8 12" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`;
}

/* ---------- story details ---------- */
function histFor(i){return(Rm.hist||[]).filter(h=>h.i===i).slice(-1)[0]}
function histHtml(h,full){
  if(!h)return '';
  const when=h.at?new Date(h.at).toLocaleString('en',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'';
  const vs=h.votes.length?`<div class="hv">${h.votes.map(([n,c])=>`<span><b>${esc(c)}</b>${esc(n)}</span>`).join('')}</div>`:'';
  const b=h.b?`<p class="hb2">${h.b.how==='ko'?esc(t('hKO',h.b.w==='low'?h.b.low:h.b.high,h.b.w==='low'?h.b.lo:h.b.hi,h.b.w==='low'?h.b.high:h.b.low)):h.b.how==='agree'?esc(t('hAgree',h.b.by||'?',h.b.w==='low'?h.b.lo:h.b.hi)):h.b.how==='host'?esc(t('hHost',h.b.low+' ('+h.b.lo+')',h.b.high+' ('+h.b.hi+')')):esc(t('hStop',h.b.low+' ('+h.b.lo+')',h.b.high+' ('+h.b.hi+')'))}${h.b.n?' · '+esc(t('hMoves',h.b.n)):''}</p>`:'';
  return `<div class="hist ${full?'full':''}"><div class="hrow2"><span class="est">${esc(h.v)}</span><div><b>${esc(h.id)} · ${esc(h.title)}</b><small>${esc(when)}${h.avg!=null?' · '+t('avg')+' '+fmt(h.avg):''}${h.agree?' · '+h.agree+'% '+t('cons'):''}${h.r>1?' · '+esc(t('hRounds',h.r)):''}</small></div></div>${full?vs+b:''}</div>`;
}
function openStory(i){
  const st=S.stories[i];if(!st)return;const h=isHost(),hs=histFor(i),cur=i===S.story;
  openSheet(`<div class="sd"><div class="sdc">${critter(st)}</div><div><span class="sid">${esc(st.id)}</span><p class="hl">${t('storyOf',i+1,S.stories.length)} · ${S.done[i]!=null?esc(t('est',S.done[i])):cur?t('current'):t('wait')}</p></div></div>
    <h3 class="sdt">${esc(L(st.title))}</h3>${L(st.desc)?`<p class="sdd">${esc(L(st.desc))}</p>`:`<p class="hl">${t('noDesc')}</p>`}
    ${hs?`<h4>${t('lastVote')}</h4>${histHtml(hs,true)}`:''}
    ${h?`<details class="paste"><summary>${t('editStory')}</summary><label for="eT">${t('titleL')}</label><input type="text" id="eT" maxlength="140" value="${esc(L(st.title))}"><label for="eD">${t('descL')}</label><textarea id="eD" maxlength="600">${esc(L(st.desc))}</textarea><p><button class="btn sun" id="eSave">${t('save')}</button></p></details>`:''}
    <div class="row">${i>0?`<button class="btn ghost" id="sPrev">← ${t('prev')}</button>`:''}${h&&!cur?`<button class="btn sun" id="sGo">${t('voteThis')}</button>`:''}${i<S.stories.length-1?`<button class="btn ghost" id="sNext">${t('next')} →</button>`:''}</div>`,()=>{
    $('#sPrev')&&($('#sPrev').onclick=()=>openStory(i-1));$('#sNext')&&($('#sNext').onclick=()=>openStory(i+1));
    $('#sGo')&&($('#sGo').onclick=()=>{closeSheet();act.story(i)});
    $('#eSave')&&($('#eSave').onclick=()=>{const ti=$('#eT').value.trim();if(!ti)return $('#eT').focus();act.editStory(i,ti,$('#eD').value.trim());sfx.pop();toast(t('saved'));setTimeout(()=>openStory(i),100)});
  });
}

/* ---------- stories: up next + history ---------- */
function storyRow(s,i){return `<li><button data-i="${i}" aria-current="${i===S.story}"><span class="mc">${critter(s)}</span><span class="st"><b>${esc(s.id)} · ${esc(L(s.title))}</b><small>${S.done[i]!=null?esc(t('est',S.done[i])):i===S.story?t('current'):t('wait')}</small></span>${S.done[i]!=null?`<span class="est sm">${esc(S.done[i])}</span>`:''}</button></li>`}
function openStories(tab){
  tab=tab||'next';const h=isHost(),hist=(Rm.hist||[]).slice().reverse();
  const next=S.stories.map((s,i)=>[s,i]).filter(([s,i])=>S.done[i]==null);
  openSheet(`<h3>${t('stories')}</h3><div class="tabs" role="tablist"><button role="tab" class="chip" id="tN" aria-pressed="${tab==='next'}">${t('upNext')} (${next.length})</button><button role="tab" class="chip" id="tH" aria-pressed="${tab==='hist'}">${t('history')} (${hist.length})</button></div>
    ${tab==='next'?(next.length?`<ul class="slist">${next.map(([s,i])=>storyRow(s,i)).join('')}</ul>`:`<p class="hl">${t('allDone')}</p>`)+
      (h?`<label for="nt">${t('newTitle')}</label><div class="addrow"><input type="text" id="nid" placeholder="${t('newId')}" aria-label="${t('newId')}" maxlength="12"><input type="text" id="nt" maxlength="140"></div><textarea id="nd" maxlength="600" placeholder="${esc(t('descL'))}" aria-label="${esc(t('descL'))}"></textarea><p><button class="btn sun" id="nAdd">${t('add')}</button></p>
      <details class="paste" id="impBox"><summary>${t('impTitle')}</summary><p class="hl">${t('impHint')}</p><textarea id="impT" placeholder="${esc(t('impPh'))}" aria-label="${esc(t('impTitle'))}"></textarea><div class="row"><label class="btn ghost">${t('impFile')}<input type="file" id="impF" accept=".csv,.txt,text/csv,text/plain" hidden></label><button class="btn sun" id="impGo" disabled>${t('impAdd')}</button></div><p class="hl" id="impInfo"></p></details>`:`<p class="hl">${t('onlyHost')}</p>`)
    :(hist.length?`<div class="hlist">${hist.map(x=>histHtml(x,true)).join('')}</div><p><button class="btn ghost" id="hCopy">${t('copyCsv')}</button></p>`:`<p class="hl">${t('noHist')}</p>`)}`,()=>{
    $('#tN').onclick=()=>openStories('next');$('#tH').onclick=()=>openStories('hist');
    $$('.slist button').forEach(b=>b.onclick=()=>openStory(+b.dataset.i));
    $('#nAdd')&&($('#nAdd').onclick=()=>{const ti=$('#nt').value.trim();if(!ti)return $('#nt').focus();
      const s={id:$('#nid').value.trim()||'DEV-'+(101+S.stories.length),title:ti,desc:$('#nd').value.trim()};if(!ONLINE){s.f=rand(.2,.6);s.sp=rand(.3,1)}
      act.addStory(s);sfx.pop();setTimeout(()=>openStories('next'),80)});
    if($('#impT')){let found=[];
      const upd=()=>{found=parseStories($('#impT').value,S.stories.length);const room=60-S.stories.length;$('#impGo').disabled=!found.length||room<=0;
        $('#impInfo').textContent=!$('#impT').value.trim()?'':found.length?t('impFound',found.length,found.slice(0,3).map(x=>x.id+' '+x.title).join(' · '))+(found.length>room?' '+t('impCap',room):''):t('impNone');
        $('#impGo').textContent=t('impAdd')+(found.length?' ('+Math.min(found.length,Math.max(0,room))+')':'')};
      $('#impT').oninput=upd;
      $('#impF').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>2e6){toast(t('impBig'));return}f.text().then(x=>{$('#impT').value=x;upd()})};
      $('#impGo').onclick=()=>{const room=60-S.stories.length;if(!found.length||room<=0)return;const list=found.slice(0,room);if(!ONLINE)list.forEach(x=>{x.f=rand(.2,.6);x.sp=rand(.3,1)});act.addStories(list);sfx.yay();toast(t('impDone',list.length));setTimeout(()=>openStories('next'),80)};}
    $('#hCopy')&&($('#hCopy').onclick=()=>{const q=x=>'"'+String(x).replace(/"/g,'""')+'"';
      const csv=['story,title,estimate,average,agreement,votes,battle,settled'].concat((Rm.hist||[]).map(x=>[x.id,x.title,x.v,x.avg??'',x.agree+'%',x.votes.map(v=>v[0]+'='+v[1]).join(' '),x.b?(x.b.lo+' vs '+x.b.hi+' '+x.b.how):'',x.at?new Date(x.at).toISOString():''].map(q).join(','))).join('\n');
      navigator.clipboard?.writeText(csv).then(()=>toast(t('copied')),()=>toast(t('copyFail')))});
  });
}
function csvRows(text){
  const first=text.split(/\r?\n/)[0]||'',cnt=ch=>first.split(ch).length,dl=[',',';','\t'].sort((x,y)=>cnt(y)-cnt(x))[0];
  const rows=[];let row=[],f='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"'&&!f)q=true;else if(c===dl){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(x=>x.trim()));
}
const plain=x=>String(x||'').replace(/<br\s*\/?>|<\/p>|<\/div>|<\/li>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\n{3,}/g,'\n\n').trim();
function parseStories(text,start){
  text=String(text||'').replace(/^\ufeff/,'');if(!text.trim())return[];
  const rows=csvRows(text),head=(rows[0]||[]).map(h=>h.trim().toLowerCase());
  const col=names=>head.findIndex(h=>names.includes(h));
  const ci=col(['id','key','issue key','work item id','issue id','#']),ct=col(['title','summary','name','issue summary']),cd=col(['description','desc','details','acceptance criteria']);
  let out=[];
  if(ct>=0&&rows.length>1)out=rows.slice(1).map((r,k)=>({id:(ci>=0?String(r[ci]||'').trim():'')||'DEV-'+(101+start+k),title:plain(r[ct]).slice(0,140),desc:cd>=0?plain(r[cd]).slice(0,600):''}));
  else out=text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map((l,k)=>{const m=l.match(/^([A-Za-z][A-Za-z0-9]*-\d+|#?\d+)[\s:.\-–—]+(.+)$/);return{id:m?m[1].replace(/^#/,''):'DEV-'+(101+start+k),title:(m?m[2]:l).slice(0,140),desc:''}});
  return out.filter(x=>x.title).map(x=>({id:x.id.slice(0,16),title:x.title,desc:x.desc}));
}
function renderQueue(){
  const q=$('#queue');if(!q)return;
  if(!wide()||R.after){q.innerHTML='';return}
  const next=S.stories.map((s,i)=>[s,i]).filter(([s,i])=>S.done[i]==null&&i!==S.story).slice(0,4),hist=(Rm.hist||[]).slice(-4).reverse();
  q.innerHTML=`<div class="panel"><div class="hrow"><h3>${t('upNext')}</h3><button class="lnk" id="qAll">${t('seeAll')}</button></div>${next.length?`<ul class="slist">${next.map(([s,i])=>storyRow(s,i)).join('')}</ul>`:`<p class="hl">${t('nothingNext')}</p>`}</div>
    <div class="panel"><div class="hrow"><h3>${t('history')}</h3>${hist.length?`<button class="lnk" id="qHist">${t('seeAll')}</button>`:''}</div>${hist.length?hist.map(x=>histHtml(x,false)).join(''):`<p class="hl">${t('noHist')}</p>`}</div>`;
  $$('#queue .slist button').forEach(b=>b.onclick=()=>openStory(+b.dataset.i));
  $('#qAll').onclick=()=>openStories('next');$('#qHist')&&($('#qHist').onclick=()=>openStories('hist'));
}

/* ---------- rooms ---------- */
const slug=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
function recentRooms(){const l=store.get('rooms');return Array.isArray(l)?l.filter(x=>x&&typeof x.r==='string'&&/^[a-z0-9-]{1,40}$/.test(x.r)):[]}
function rememberRoom(){if(!ONLINE)return;const l=recentRooms().filter(x=>x.r!==ROOM);l.unshift({r:ROOM,at:Date.now()});store.set('rooms',l.slice(0,12))}
function roomUrl(r){return location.pathname+(r==='main'?'':'?room='+encodeURIComponent(r))}
function openRooms(){
  const l=recentRooms().filter(x=>!ONLINE||x.r!==ROOM);
  openSheet(`<h3>${t('rooms')}</h3>
    ${ONLINE?`<div class="panel in"><p class="hl">${t('thisRoom')}</p><p class="rn">${esc(ROOM)} <small>${P.length} ${t(P.length===1?'person':'people')}</small></p><div class="row"><button class="btn sun" id="rInv">${t('invite')}</button><button class="btn ghost" id="rStories">${t('stories')}</button></div></div>`:`<p>${t('sample')}</p>`}
    <label for="rNew">${t('roomGoLbl')}</label><div class="addrow2"><input type="text" id="rNew" maxlength="40" placeholder="${esc(t('newRoomPh'))}" autocomplete="off"><button class="btn sun" id="rGo">${t('create')}</button></div>
    <p class="hl">${t('roomHint')}</p>
    ${l.length?`<h4>${t('recent')}</h4><ul class="rlist">${l.map(x=>`<li><a class="btn ghost" href="${esc(roomUrl(x.r))}">${esc(x.r)}<small>${esc(new Date(x.at).toLocaleDateString('en',{month:'short',day:'numeric'}))}</small></a></li>`).join('')}</ul>`:''}
    <p class="hl">${ONLINE?`<a href="?demo">${t('demoLink')}</a>`:`<a href="./">${t('liveLink')}</a>`}</p>`,()=>{
    $('#rInv')&&($('#rInv').onclick=openInvite);$('#rStories')&&($('#rStories').onclick=()=>openStories());
    const go=()=>{const r=slug($('#rNew').value);if(!r){toast(t('roomBad'));return $('#rNew').focus()}location.href=roomUrl(r)};
    $('#rGo').onclick=go;$('#rNew').onkeydown=e=>{if(e.key==='Enter')go()};
  });
}

/* ---------- events ---------- */
$('#hand').addEventListener('click',e=>{
  const b=e.target.closest('.pc');if(!b||R.revealed)return;ac();act.vote(+b.dataset.i);
});
$('#bDeck').onclick=()=>{ac();openRoom()};
$('#composer').onsubmit=e=>{e.preventDefault();ac();const i=$('#chatIn');if(i.value.trim()){sendSay(i.value);i.value=''}};
$('#bGif').onclick=()=>{ac();openGif()};
$('#bChat').onclick=()=>setChatOpen(!chatOpen);
$('#chatX').onclick=()=>setChatOpen(false);
matchMedia('(min-width:1000px)').addEventListener?.('change',()=>{renderAfter();placeActs();layoutSeats()});
matchMedia('(min-width:1000px)').addEventListener?.('change',placeComposer);
addEventListener('resize',dockSize);
if(window.ResizeObserver)new ResizeObserver(()=>layoutSeats()).observe($('#table'));else addEventListener('resize',layoutSeats);
$('#bPen').onclick=()=>{ac();setPen(!document.body.classList.contains('pen'))};
$('#bSound').onclick=()=>{S.sound=!S.sound;store.set('sound',S.sound);if(S.sound){ac();sfx.pop()}renderTop()};
$('#roomBtn').onclick=()=>{ac();openRooms()};
$('#bStories').onclick=()=>{ac();openStories()};
addEventListener('resize',sizeCanvas);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#sheet').dataset.lock)closeSheet();closeTray();setPen(false)}});
document.addEventListener('pointerdown',()=>ac(),{once:true});
document.addEventListener('visibilitychange',()=>{
  if(!ONLINE)return;track();
  if(!document.hidden&&missed.length){const n=[...new Set(missed)];missed=[];sfx.buzz();shakeMe();toast(t('nudgedAway',joinNames(n)))}
});

/* ---------- boot ---------- */
function start(){
  S.lang='en';S.sound=store.get('sound')!==false;
  Rm=cleanRoom(defaultRoom());Object.assign(S,{deck:Rm.deck,custom:Rm.custom,gap:Rm.gap,stories:Rm.stories,story:0,done:Rm.done});
  document.getElementById('app').dataset.arena=Rm.arena;
  if(prof&&prof.av)want(prof.av);
  sizeCanvas();placeComposer();rememberRoom();
  if(ONLINE){
    buildPlayers();renderAll();route();
    if(prof)loadLib();else openProfile(true);
    return;
  }
  if(prof){const me=pl('me');Object.assign(me,{av:prof.av||'',avk:prof.avk||'round',color:prof.color||me.color,acc:prof.acc||me.acc,role:prof.role||''});if(prof.name)me.name=prof.name}
  renderSeats();localRound();route();ambient();
}
start();
}
