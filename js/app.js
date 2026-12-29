{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<b class="en" lang="en">$1</b>');
const main = $('#main');
const POS = {n:'danh từ', v:'động từ', adj:'tính từ', adv:'trạng từ', prep:'giới từ'};
const posVi = p => p.split(', ').map(x => POS[x] || x).join(', '), noteVi = w => w.note ? `<p class="wn">${md(w.note)}</p>` : '';
const WORDS = Object.fromEntries(TOPICS.flatMap(t => t.words.map(w => [w.id, w])));
const byId = (arr, id) => arr.find(x => x.id === id);
const seq = (n, f) => Array.from({length: n}, (_, i) => f(i));

/* ---------- ngày tháng (giờ địa phương) ---------- */
const ymd = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const plus = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate()+n); return ymd(d); };

/* ---------- lưu tiến độ: máy này (localStorage) + tài khoản (db riêng của người học) ---------- */
const KEY = 'vuon-toeic', SESS = 'vuon-toeic-session';
const blank = () => ({e:0, done:{}, words:{}, wrong:{}, star:{}, days:{}, pref:{}, say:{}, wr:{}});
// mỗi ngăn trong tài khoản chứa tối đa 256 KB, nên tiến độ chia làm bốn ngăn: bài và từ, sổ tay, điểm nói, bài viết
const BOX = {noi:['say'], viet:['wr'], so:['wrong','star'], progress:['done','words','days','pref']};
const boxOf = (s, n) => Object.fromEntries([['e', s.e || 0], ...BOX[n].map(k => [k, s[k] || {}])]);
let S = blank(), docs = null, known = {}, inAccount = false, fresh = false, saving = false, again = false, timer = 0, settled = !window.claude; // settled: đã biết chắc tài khoản có tiến độ hay không
try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch {}
const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);
function merge(a, b) { // giống nhau dù gộp theo chiều nào, nên hai máy không ghi đè lẫn nhau
  b = {...blank(), ...b};
  if (a.e !== b.e) return a.e > b.e ? a : b;
  const o = blank(); o.e = a.e;
  for (const k of ['done','words','wrong','star','pref','say','wr']) for (const id of new Set([...Object.keys(a[k]), ...Object.keys(b[k])])) {
    const x = a[k][id], y = b[k][id];
    if (k === 'wr' && x && y) { o.wr[id] = x.s !== y.s ? x.s > y.s ? x : y : x.t !== y.t ? x.t > y.t ? x : y : canon(x) > canon(y) ? x : y; continue; } // giữ trọn bản điểm cao nhất, để bài viết và điểm luôn đi đôi
    o[k][id] = !x ? y : !y ? x : x.t > y.t ? x : y.t > x.t ? y : canon(x) > canon(y) ? x : y;
    if ((k === 'done' || k === 'say') && x && y) o[k][id] = {...o[k][id], s: Math.max(x.s, y.s)};
  }
  for (const d of new Set([...Object.keys(a.days), ...Object.keys(b.days)])) o.days[d] = Math.max(a.days[d]||0, b.days[d]||0);
  return o;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  clearTimeout(timer); timer = setTimeout(push, 1200);
}
async function push() { // chỉ ghi ngăn nào có thay đổi; ngăn progress ghi cuối, để bản cũ (gộp chung một ngăn) chỉ bị thay khi các ngăn kia đã an toàn
  if (!docs || !fresh) return;
  if (saving) { again = true; return; }
  saving = true;
  try { for (const n in BOX) { const o = JSON.parse(JSON.stringify(boxOf(S, n))), c = canon(o); if (known[n] === c || !known[n] && n !== 'progress' && !BOX[n].some(k => Object.keys(o[k]).length)) continue; await docs[n].set(o); known[n] = c; } inAccount = true; } catch { inAccount = false; }
  saving = false; if (again) { again = false; push(); }
}
async function sync() {
  try {
    const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    const id = db && user && await user.id(); if (!id) { settled = true; return; }
    docs = Object.fromEntries(Object.keys(BOX).map(n => [n, db.doc('data/users/' + id + '/' + n)])); const came = new Set();
    for (const n in BOX) docs[n].onSnapshot(sn => {
      const remote = sn.exists ? JSON.parse(JSON.stringify(sn.data())) : null, before = canon(S);
      if (remote) S = merge(S, remote);
      if (canon(S) !== before) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} if (!busy) render(true); else chrome(); }
      if (sn.metadata?.fromCache) return;
      known[n] = remote ? canon(remote) : ''; came.add(n); if (remote) inAccount = true;
      if (came.size === Object.keys(BOX).length) { fresh = settled = true; if (inAccount || Object.keys(S.days).length || Object.keys(S.pref).length) push(); }
    }, () => { docs = null; inAccount = false; settled = true; });
  } catch { settled = true; }
}
const pref = (k, d) => S.pref[k]?.v ?? d;
const setPref = (k, v) => { S.pref[k] = {v, t: Date.now()}; save(); };
const studied = () => { const d = ymd(); S.days[d] = (S.days[d]||0) + 1; save(); };
const nDays = () => Object.keys(S.days).length;
function streak() { let n = 0, i = S.days[ymd()] ? 0 : -1; while (S.days[plus(i - n)]) n++; return n; }
const friendsIn = () => Object.keys(PETS).filter(k => PETS[k].after <= nDays());

/* ---------- ôn từ theo hộp nhớ: càng nhớ lâu, càng lâu mới gặp lại ---------- */
const GAP = [0, 1, 3, 7, 14, 30, 60];
const setBox = (id, box) => { box = Math.max(0, Math.min(6, box)); S.words[id] = {b: box, d: plus(GAP[box]), t: Date.now()}; };
const due = () => Object.keys(S.words).filter(id => WORDS[id] && S.words[id].d <= ymd()).sort((a,b) => S.words[a].b - S.words[b].b);
const learned = t => t.words.filter(w => S.words[w.id]).length;

/* ---------- âm thanh ---------- */
let tts = null, token = 0, voices = [];
const synth = window.speechSynthesis;
const loadVoices = () => { try { voices = synth.getVoices().filter(v => /^en/i.test(v.lang)); } catch {} };
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }
Promise.resolve(window.claude?.use('tts')).then(t => { tts = t || null; }).catch(() => {});
/* giọng thu sẵn: các gói MP3 nằm cạnh trang, mỗi câu là một khúc của gói. 96 byte = 24 ms, nên cắt và nối được bằng số byte */
const FR = 96, CLIP = new Map(), PACK = new Map(), SIL = Uint8Array.from(atob(typeof SILENT === 'undefined' ? '' : SILENT), c => c.charCodeAt(0));
for (const [p, l] of Object.entries(typeof AUD === 'undefined' ? {} : AUD)) { let at = 0; for (const x of l.split(' ')) { const [k, n] = x.split(':'), z = parseInt(n, 36) * FR; CLIP.set(k, [p, at, z]); at += z; } PACK.set(p, {size: at}); }
const deck = new Audio(), amb = new Audio(); amb.loop = true; let unlocked = false;
const clipKey = l => vHash(l[2] ? l[2] + '|' + l[1] : l[1]), hasClips = lines => SIL.length > 0 && lines.every(l => !l[1] || CLIP.has(clipKey(l)));
function getPack(p) { // tải một gói, giữ lại để lần sau khỏi tải
  const o = PACK.get(p); o.t = Date.now(); if (o.buf) return o.buf;
  const get = c => fetch(`am/${p}.mp3`, {cache: c}).then(x => { if (!x.ok) throw new Error('pack'); return x.arrayBuffer(); });
  o.buf = get('default').then(b => b.byteLength === o.size ? b : get('reload')).then(b => { if (b.byteLength !== o.size) throw new Error('size'); return b; }); o.buf.catch(() => { o.buf = null; });
  const l = [...PACK.values()].filter(x => x.buf).sort((a, b) => b.t - a.t); l.slice(14).forEach(x => { x.buf = null; }); return o.buf;
}
const silence = ms => { const n = Math.max(0, Math.round(ms / 24)), a = new Uint8Array(n * FR); for (let i = 0; i < n; i++) a.set(SIL, i * FR); return a; };
async function track(lines) { // [ai đọc, chữ, giọng, nghỉ sau câu (ms)] → một tệp âm thanh liền mạch
  const parts = [], at = []; let n = 0; const add = b => { parts.push(b); n += b.byteLength; };
  await Promise.all([...new Set(lines.filter(l => l[1]).map(l => CLIP.get(clipKey(l))[0]))].map(getPack));
  for (const l of lines) { at.push(n / 4000); if (l[1]) { const [p, o, z] = CLIP.get(clipKey(l)); add(new Uint8Array(await getPack(p), o, z)); } add(silence(l[3] ?? 320)); }
  return {blob: new Blob(parts, {type: 'audio/mpeg'}), at, dur: n / 4000};
}
const unlock = () => { if (unlocked || !SIL.length) return; unlocked = true; deck.src = URL.createObjectURL(new Blob([silence(48)], {type: 'audio/mpeg'})); deck.play().catch(() => { unlocked = false; }); }; // điện thoại chỉ cho phát tiếng sau một lần chạm
const NOISE = {off: 'Không có', office: 'Văn phòng', cafe: 'Quán ăn', station: 'Nhà ga'};
const noiseOn = on => { const k = pref('noise', 'off'); if (on && k !== 'off' && NOISE[k]) { if (!amb.src.endsWith(`nen-${k}.mp3`)) amb.src = `am/nen-${k}.mp3`; amb.play().catch(() => {}); } else amb.pause(); };
const hushFile = () => { deck.onended = deck.ontimeupdate = null; deck.pause(); amb.pause(); };
async function viaFile(lines, rate, tk, onAt) { // onAt(i): báo đang đọc tới dòng nào
  const t = await track(lines); if (tk !== token) return;
  const url = URL.createObjectURL(t.blob); deck.src = url; deck.defaultPlaybackRate = deck.playbackRate = rate; if (lines.some(l => VOX[l[2]])) noiseOn(true);
  try { await new Promise((ok, no) => { deck.onended = ok; deck.onpause = () => { if (!deck.ended && tk !== token) ok(); }; deck.onerror = () => no(new Error('play')); if (onAt) deck.ontimeupdate = () => { let i = t.at.length - 1; while (i > 0 && t.at[i] > deck.currentTime + .02) i--; onAt(i, t); }; deck.play().catch(no); }); }
  finally { URL.revokeObjectURL(url); if (tk === token) amb.pause(); }
}
const isF = v => /female|samantha|zira|aria|jenny|susan|karen|victoria|moira|tessa|michelle|google us/i.test(v.name), isM = v => !isF(v) && /male|david|guy|mark|daniel|alex|fred|ryan|christopher/i.test(v.name);
function voiceFor(who) {
  const us = voices.filter(v => /en[-_]US/i.test(v.lang)), pool = us.length ? us : voices;
  return (who[0] === 'M' ? pool.find(isM) || voices.find(isM) : pool.find(isF) || voices.find(isF)) || pool[0];
}
const viaBrowser = (lines, rate, tk) => new Promise((ok, no) => {
  if (!synth) return no(new Error('none'));
  synth.cancel(); let i = 0;
  const next = () => {
    if (tk !== token) return ok(); if (i >= lines.length) return ok();
    const [who, text] = lines[i++]; if (!text) return next(); const u = new SpeechSynthesisUtterance(text), v = voiceFor(who);
    u.lang = 'en-US'; if (v) { u.voice = v; u.lang = v.lang; } u.rate = rate; u.pitch = who[0] === 'M' ? (v && isM(v) ? 1 : .75) : 1.05;
    const wd = setTimeout(() => { synth.cancel(); no(new Error('silent')); }, 4000);
    u.onstart = () => clearTimeout(wd); u.onend = () => { clearTimeout(wd); setTimeout(next, 260); };
    u.onerror = e => { clearTimeout(wd); tk !== token ? ok() : no(e); };
    window.__u = u; synth.speak(u);
  };
  setTimeout(next, 60);
});
const viaClaude = (lines, rate) => tts.speak(lines.filter(l => l[1]).map(([who, text]) => ({text, voice: {W:'airy', M:'buttery'}[who[0]] || 'glassy'})), {rate: Math.max(.7, rate), language: 'en'});
async function say(lines, btn, slow, quiet) {
  if (typeof lines === 'string') lines = [['W', lines]];
  const plain = lines.map(([who, t]) => [who, t.replace(/(?<!\b(?:will|to|can) )\bresume\b/g, 'résumé')]); // viết có dấu để giọng của máy nói đúng danh từ, không đọc thành động từ "tiếp tục"
  const was = btn?.classList.contains('on'), tk = ++token;
  $$('.on[data-say],.on[data-qsay],.on[data-voice],.on[data-act]').forEach(b => b.classList.remove('on'));
  hushFile(); try { synth?.cancel(); tts?.stop(); } catch {}
  if (was) return;
  btn?.classList.add('on');
  const rate = slow ? .7 : pref('rate', .9), src = pref('voice', 'auto');
  const order = [...(src === 'auto' && hasClips(lines) ? ['f'] : []), ...(src === 'claude' || (src === 'auto' && (lines.length > 1 || !voices.length)) ? ['c','b'] : ['b','c'])];
  let ok = false;
  for (const o of order) {
    if (o === 'c' && !tts) continue;
    try { await (o === 'f' ? viaFile(lines, slow ? .75 : rate / .9, tk) : o === 'c' ? viaClaude(plain, rate) : viaBrowser(plain, rate, tk)); ok = true; break; }
    catch (e) { if (tk !== token || /stop/i.test(e?.code || '')) { ok = true; break; } if (e?.code === 'not_granted') tts = null; }
  }
  if (tk === token) { btn?.classList.remove('on'); if (!ok && !quiet) toast('Thiết bị này chưa phát được giọng đọc tiếng Anh. Bạn thử mở trang bằng Chrome hoặc Edge nhé.'); }
}
const sayBtn = (text, cls = '') => `<button class="say ${cls}" data-say="${esc(text)}" aria-label="Nghe: ${esc(text)}">${icon('speak')}</button>`;
let toastT; const toast = (m, k) => { const t = $('#toast'); t.innerHTML = (k ? petFace(k) : '') + `<span>${esc(m)}</span>`; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3800); };

/* ---------- lộ trình 60 ngày ---------- */
const STAGES = [
 {id:1, vi:'Làm quen lại', pet:'bunny', pals:['bunny','hamster','chick'], c:'pink', d:'Phát âm, câu đơn giản với to be và hiện tại đơn, 72 từ gần gũi nhất.', days:`guide s-alphabet v-greet-1|s-short-long v-greet-2|g-be v-time-1|s-e-ae-uh v-time-2|g-noun d-greet|s-diphthong v-people-1|g-article v-people-2|s-consonant v-home-1|g-poss v-home-2|s-ending d-people|g-present v-verbs-1|s-s-ed v-verbs-2|g-dodoes v-num-1|s-stress v-num-2|d-verbs c-1`},
 {id:2, vi:'Ghép câu và mở tai', pet:'frog', pals:['frog','puppy','pig'], c:'mint', d:'Các thì cơ bản, giới từ, câu hỏi. Bắt đầu nghe Part 1 và Part 2.', days:`g-there v-adj-1|v-adj-2 v-say-1 p1-1|g-cont v-food-1|v-food-2 v-say-2 p1-2|v-daily-1 d-adj p2-1|g-prep v-city-1|g-objpro v-city-2 p2-2|g-wh v-jobs-1|v-jobs-2 v-daily-2 p2-3|s-tone d-food p2-4|g-past v-office-1|v-office-2 v-feel-1 d-city|g-future v-work-1|v-work-2 v-feel-2 d-office|d-work c-2`},
 {id:3, vi:'Vào nhịp TOEIC', pet:'bear', pals:['bear','fox','koala'], c:'butter', d:'Từ loại, so sánh, bị động. Làm Part 5, thử Part 3, 4 và 7.', days:`g-wordform v-meeting-1|v-meeting-2 v-good-1 p5-1|g-modal v-shop-1|v-shop-2 v-good-2 p5-2|g-pastcont d-meeting p3-1|g-compare v-travel-1 v-often-1|v-travel-2 v-often-2 p5-3|g-perfect v-hotel-1 v-mind-1|v-hotel-2 v-mind-2 p3-2|s-weak d-travel p4-1|g-passive v-hr-1 v-move-1|v-hr-2 v-move-2 p5-4|v-order-1 v-folks-1 p7-1|v-order-2 v-folks-2 p7-2|d-hotel c-3`},
 {id:4, vi:'Ghép thành bài thi', pet:'cat', pals:['cat','capy','unicorn'], c:'lilac', d:'Câu phức, từ nối, đủ cả 7 Part, kết thúc bằng một đề mini.', days:`g-toving v-finance-1 v-enjoy-1|v-finance-2 v-enjoy-2 p5-5|g-conj v-market-1 v-place-1|v-market-2 v-place-2 p6-1|g-timecl d-finance p3-3|g-relative v-contract-1 v-dates-1|v-contract-2 v-dates-2 p4-2|g-cond v-tech-1 v-stuff-1|v-tech-2 v-stuff-2 p6-2|v-happen-1 p3-4 p7-3|g-agree v-event-1 v-happen-2|v-event-2 v-thing-1 p4-3|v-health-1 v-thing-2 p5-6|v-health-2 p7-4|c-4 test-1`}
];
/* vòng 2: 100 ngày tiếp theo. Mỗi ngày vài nhóm từ mới cộng một bài ngữ pháp, một bộ luyện hoặc một đề */
const ofStage = id => TOPICS.filter(t => t.stage === id).sort((a, b) => id > 4 ? (b.top || 0) - (a.top || 0) : 0); // vòng 2 học nhóm từ thông dụng trước
const FSETS = {1:[[0,6]], 2:[[0,8],[8,16],[16,25]], 3:[[0,3],[3,6],[6,9],[9,13]], 4:[[0,3],[3,6],[6,10]], 5:[[0,10],[10,20],[20,30]], 6:[[0,2],[2,4]], 7:[[0,3],[3,6],[6,8],[8,10],[10,12],[12,15]]}; // cách chia một đề 200 câu thành bộ nhỏ theo Part
const fsets = (n, ...ps) => ps.flatMap(p => FSETS[p].map((_, i) => `fp-${n}-${p}-${i+1}`));
function weave(id, n, more, last) { // rải từ vựng của chặng cho đều, xen kẽ bài ngữ pháp với bộ luyện
  const v = ofStage(id).flatMap(t => [`v-${t.id}-1`, `v-${t.id}-2`]), g = GRAMMAR.filter(x => x.stage === id).map(x => 'g-' + x.id), m = n - last.length, mix = [];
  const d = ofStage(id).map(t => 'd-' + t.id), rest = [...more, ...d].slice(0, m - g.length);
  for (let i = 0, a = 0, b = 0; i < m; i++) mix.push(a < g.length && (i * g.length / m >= a || b >= rest.length) ? g[a++] : rest[b++]);
  return [...seq(m, i => [...v.slice(Math.round(i * v.length / m), Math.round((i+1) * v.length / m)), mix[i]].join(' ')), ...last].join('|');
}
STAGES.push(
 {id:5, vi:'Tiếng Anh công sở', pet:'panda', pals:['panda','penguin','chick'], c:'sky', d:'Từ vựng văn phòng, mua bán, đi lại. Luyện Part 1, 2 và 5 theo đề đầy đủ số 1.', days:weave(5, 25, ['p1-3', ...fsets(1,2), 'p1-4', ...fsets(1,1,5)], ['c-5'])},
 {id:6, vi:'Nghe dài, đọc dài', pet:'fox', pals:['fox','koala','puppy'], c:'peach', d:'Hội thoại, bài nói, email và bài đọc nhiều văn bản. Luyện Part 3, 4, 6 và 7.', days:weave(6, 25, fsets(1,3,6,4,7), ['c-6'])},
 {id:7, vi:'Lên trung cấp', pet:'capy', pals:['capy','bear','hamster'], c:'mint', d:'Từ vựng kinh doanh, ngữ pháp Part 5 khó, nghe chép dày hơn. Cuối chặng thi trọn đề số 2.', days:weave(7, 25, [], ['c-7','full-2'])},
 {id:8, vi:'Nước rút', pet:'unicorn', pals:['unicorn','frog','cat'], c:'butter', d:'Chữa lại đề số 2 theo từng Part, học nốt từ vựng khó, rồi thi trọn đề số 3.', days:weave(8, 25, fsets(2,1,2,3,4,5,6,7), ['c-8','full-3'])}
);
const DAYS = STAGES.flatMap(s => s.days.split('|').map(d => ({stage: s.id, tasks: d.split(' ')})));
STAGES.forEach((s, i) => { s.at = i ? STAGES[i-1].at + STAGES[i-1].n : 0; s.n = s.days.split('|').length; });
const BASE = 60, TIERS = [['Cơ bản', 1, 4, 'Từ gần gũi hằng ngày và từ gặp nhiều nhất ở cả bảy Part'], ['Công sở', 5, 6, 'Từ dùng trong văn phòng, mua bán, đi lại, thư từ'], ['Trung và cao', 7, 8, 'Từ kinh doanh, tài chính, sản xuất và cụm từ hay ra ở Part 5, 6, 7']];
const NG0 = GRAMMAR.filter(g => g.stage < 5).length; // số bài ngữ pháp nền tảng
const tierOf = st => TIERS.findIndex(t => st <= t[2]), NW = TOPICS.length * 12, NW0 = TOPICS.filter(t => t.stage < 5).length * 12, num = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const SETS = {1:[[0,3],[3,6],[32,38],[38,44]], 2:[[0,5],[5,10],[10,15],[15,20]], 3:4, 4:3, 5:[[0,5],[5,10],[10,15],[15,20],[20,25],[25,30]], 6:2, 7:4};
const nSets = p => Array.isArray(SETS[p]) ? SETS[p].length : SETS[p];
const isDone = id => !!S.done[id], dayDone = i => DAYS[i].tasks.every(isDone);
const curDay = () => { const i = DAYS.findIndex((_, n) => !dayDone(n)); return i < 0 ? DAYS.length - 1 : i; };
const nextTask = () => { for (const d of DAYS) for (const t of d.tasks) if (!isDone(t)) return t; return null; };
function task(id) {
  const [k, a, b] = id.split('-');
  if (k === 'n') return {t:`Luyện nói: ${byId(TOPICS, a).vi}, phần ${b}`, s:'6 từ và 6 câu, khoảng 8 phút', i:'mic', c:'mint'};
  if (k === 'ns') return {t:`Luyện âm: ${byId(SOUNDS, id.slice(3)).vi}`, s:'10 từ và câu, khoảng 6 phút', i:'mic', c:'sky'};
  if (k === 'b') return {t:byId(WLESSONS, a).vi, s:'Bài học viết, khoảng 12 phút', i:'write', c:'sky'};
  if (k === 'x') return {t:`Luyện viết: ${byId(TOPICS, a).vi}, phần ${b}`, s:'6 câu, khoảng 7 phút', i:'write', c:'sky'};
  if (k[0] === 'y') return {t:`${WTASKS[k[1]].vi}, bộ ${a}`, s:'Dạng bài TOEIC Writing', i:'write', c:WTASKS[k[1]].c};
  if (k[0] === 'k') return {t:`${TALKS[k[1]].vi}, bộ ${a}`, s:'Dạng bài TOEIC Speaking', i:'mic', c:TALKS[k[1]].c};
  if (k === 'full') return {t:`Đề đầy đủ số ${a}`, s:'200 câu, 120 phút', i:'trophy', c:'butter'};
  if (k === 'fn' || k === 'fd') return {t:`Đề số ${a}, chỉ phần ${k === 'fn' ? 'Nghe' : 'Đọc'}`, s:`100 câu, ${k === 'fn' ? 45 : 75} phút`, i:'trophy', c:'butter'};
  if (k === 'fp') { const [, n, q, x] = id.split('-'), P = PARTS[q]; return {t:`Part ${q} của đề ${n}, bộ ${x}`, s:`${idsFor(id, 1).length} câu ${P.vi.toLowerCase()}, có giải thích ngay`, i:P.skill, c:q < 5 ? 'lilac' : 'peach'}; }
  if (k === 'cau') { const q = qById(cauId(id), 1); return {t:`Câu Part ${q.part}`, s:'Mở từ ô tìm kiếm', i:q.part < 5 ? 'listen' : 'read', c:q.part < 5 ? 'lilac' : 'peach'}; }
  if (k === 'week') return {t:`Đề thi tuần ${a}`, s:`${exNum(+a)} câu, ${exMin(+a)} phút`, i:'trophy', c:'butter'};
  if (id === 'guide') return {t:'Hiểu về bài thi TOEIC', s:'Đọc 5 phút', i:'guide', c:'butter'};
  if (k === 's') { const l = byId(SOUNDS, id.slice(2)); return {t:l.vi, s:'Phát âm, khoảng 10 phút', i:'sound', c:'sky'}; }
  if (k === 'g') { const l = byId(GRAMMAR, a); return {t:l.vi, s:'Ngữ pháp, khoảng 15 phút', i:'grammar', c:'mint'}; }
  if (k === 'v') { const t = byId(TOPICS, a); return {t:`${t.vi}, phần ${b}`, s:'6 từ mới, khoảng 8 phút', i:'vocab', c:'pink'}; }
  if (k === 'd') { const t = byId(TOPICS, a); return {t:`Nghe chép: ${t.vi}`, s:'6 câu, khoảng 8 phút', i:'listen', c:'lilac'}; }
  if (k === 'c') return {t:`Kiểm tra chặng ${a}`, s:'26 câu, khoảng 20 phút', i:'test', c:'peach'};
  if (k === 'test') return {t:'Đề mini 4 kỹ năng', s:'42 câu, 50 phút', i:'test', c:'peach'};
  const p = +k[1], P = PARTS[p]; return {t:`Part ${p}, bộ ${a}: ${P.vi}`, s:p === 1 && a > 2 ? '6 câu với ảnh thật, khoảng 6 phút' : p < 5 ? 'Luyện nghe, khoảng 8 phút' : 'Luyện đọc, khoảng 8 phút', i:P.skill, c:p < 5 ? 'lilac' : 'peach'};
}
/* ---------- đề thi hằng tuần ---------- */
const WEEKS = 12, exMin = k => k < 7 ? 40 : 50, exNum = k => k < 7 ? 39 : 44, exG = k => k < 3 ? 3 : 4, isWeek = k => /^([1-9]|1[0-2])$/.test(k);
const starsOf = s => s >= 80 ? 3 : s >= 50 ? 2 : s > 0 ? 1 : 0;
const wkDays = k => [0,1,2,3,4].map(i => (k-1)*5 + i), wkDone = k => wkDays(k).every(dayDone);
function wkLessons(k) { // bài học mới của tuần k
  const t = wkDays(k).flatMap(i => DAYS[i].tasks), of = p => [...new Set(t.filter(x => x.startsWith(p)).map(x => p === 'v-' ? x.split('-')[1] : x.slice(2)))];
  return {v: of('v-'), g: of('g-'), s: of('s-')};
}
// đề nên làm: tuần vừa học xong gần nhất nếu chưa thi, còn không thì tuần đang học. Đề cũ bỏ qua thì chỉ nhắc, không chặn
const curWeek = () => { const l = seq(WEEKS, i => i + 1).filter(wkDone).at(-1); return l && !S.done['week-'+l] ? l : Math.min(WEEKS, Math.floor(curDay()/5) + 1); };
const oldWeeks = () => { const now = curWeek(); return seq(WEEKS, i => i + 1).filter(k => k !== now && wkDone(k) && !S.done['week-'+k]); };
const allStars = () => seq(WEEKS, i => starsOf(S.done['week-'+(i+1)]?.s ?? 0)).reduce((a, b) => a + b, 0);
function weekIds(k, r) {
  k = +k; const now = wkLessons(k), old = {v:[], g:[], s:[]};
  for (let i = 1; i < k; i++) { const l = wkLessons(i); for (const x in old) old[x].push(...l[x]); }
  const words = now.v.map(t => shuffle(byId(TOPICS, t).words, r)), own = seq(old.v.length ? 5 : 7, i => words[i % words.length][Math.floor(i / words.length)]);
  const past = shuffle(old.v.flatMap(t => byId(TOPICS, t).words), r).slice(0, 7 - own.length);
  // mỗi bài ngữ pháp, phát âm của tuần có ít nhất một câu, phần còn lại lấy từ các tuần trước
  const pick = (kind, n) => {
    const all = l => shuffle(l.flatMap(x => seq(6, i => `${kind}-${x}.${i}`)), r), out = shuffle(now[kind], r).slice(0, n).map(x => `${kind}-${x}.${Math.floor(r()*6)}`);
    const rest = all(old[kind]), more = all(now[kind]).filter(x => !out.includes(x));
    while (out.length < n) out.push(rest.length && (out.length === n-1 || !more.length) ? rest.pop() : (more.pop() || rest.pop()));
    return out;
  };
  const E = EXAM0, odd = k % 2;
  return [...shuffle([...own, ...past], r).map((w, i) => `w~${w.id}~${i%3}`), ...pick('g', exG(+k)), ...pick('s', 6 - exG(+k)),
    ...seq(2, i => `p1.${E.p1+(k-1)*2+i}`), ...seq(4, i => `p2.${E.p2+(k-1)*4+i}`), ...seq(3, i => odd ? `p3.${E.p3+(k-1)/2}.${i}` : `p4.${E.p4+k/2-1}.${i}`),
    ...seq(6, i => `p5.${E.p5+(k-1)*6+i}`), ...(k > 6 ? seq(4, i => `p6.${E.p6+k-7}.${i}`) : []), ...seq(P7[E.p7+k-1].q.length, i => `p7.${E.p7+k-1}.${i}`), ...sayWrite(now.v.flatMap(t => byId(TOPICS, t).words), r, odd ? `kr~${TALK0.read+(k-1)/2}` : k % 4 ? `kp~${TALK0.pic+(k-2)/4}` : `kq~${TALK0.ask+k/4-1}`), k < 7 ? `y1~${19 + +k}` : `y2~${1 + +k}`];
}
// phần Nói (2 từ, 2 câu, 1 bài kiểu TOEIC Speaking) và phần Viết (3 câu) của một đề, lấy từ các từ đã học; đề tuần có thêm 1 bài kiểu TOEIC Writing
function sayWrite(ws, r, ...talks) {
  const p = shuffle(ws, r), long = p.filter(w => w.ex.split(' ').length > 3);
  return [...p.slice(0,2).map(w => 'nw~' + w.id), ...long.slice(0,2).map(w => 'nc~' + w.id), ...talks, ...long.slice(2,5).map(w => 'x~' + w.id)];
}
const taskLi = id => { const t = task(id), d = isDone(id); return `<li><a href="#${id}" class="${t.c} ${d?'done':''}"><span class="dot">${icon(d?'check':t.i)}</span><span><b>${t.t}</b><small>${d ? `Đã xong${S.done[id].s >= 0 && id !== 'guide' ? ` ${mini3(starsOf(S.done[id].s))} ${S.done[id].s}%` : ''}` : t.s}</small></span>${icon('next')}</a></li>`; };

/* ---------- khung menu ---------- */
const MENU = [
 ['', [['home','Hôm nay','home'],['roadmap','Lộ trình học','road']]],
 ['Học nền tảng', [['sound','Phát âm','sound'],['vocab','Từ vựng','vocab'],['grammar','Ngữ pháp','grammar']]],
 ['Luyện theo đề thi', [['listen','Nghe: Part\u00a01\u2060–\u20604','listen'],['speak','Nói: chấm phát âm','mic'],['read','Đọc: Part\u00a05\u2060–\u20607','read'],['write','Viết: học và chấm','write'],['tests','Thi và kiểm tra','trophy']]],
 ['Góc của bạn', [['note','Sổ tay và tiến độ','note'],['chuyen','Sao lưu vườn','move'],['guide','Hiểu về TOEIC','guide']]]
];
const parentOf = r => /^(n|ns|nlai|k\d)(-|$)/.test(r) ? 'speak' : /^(b|x|xlai|y\d)(-|$)/.test(r) ? 'write' : ({t:'vocab',v:'vocab',d:'vocab',review:'vocab',mix:'vocab',g:'grammar',s:'sound',c:'tests',test:'tests',week:'tests',exam:'tests',wrong:'note',full:'tests',fn:'tests',fd:'tests',de:'tests',giong:'listen',nguon:'guide',plan:'roadmap'}[r.split('-')[0]] || (/^(fp-\d|cau-(p|f\d-))/.test(r) ? homeOf(r).slice(-1) < 5 ? 'listen' : 'read' : '') || (/^(p|part-)[1-4]/.test(r) ? 'listen' : /^(p|part-)[5-7]/.test(r) ? 'read' : r));
function chrome() {
  FX.muted = !pref('sfx', true);
  const at = parentOf(route()), a = ([h, t, i]) => `<a href="#${h}"${h===at?' aria-current="page"':''}>${icon(i)}<span>${t}</span></a>`;
  $('#nav').innerHTML = MENU.map(([g, l]) => (g ? `<h2>${g}</h2>` : '') + l.map(a).join('')).join('');
  const main4 = [['home','Hôm nay','home'],['roadmap','Lộ trình','road'],['vocab','Từ vựng','vocab'],['grammar','Ngữ pháp','grammar']];
  $('#tabs').innerHTML = main4.map(a).join('') + `<button data-act="sheet"${main4.some(m => m[0]===at)?'':' aria-current="page"'}>${icon('more')}<span>Tất cả</span></button>`;
  $('#sheet').innerHTML = `<div role="dialog" aria-label="Tất cả mục"><header><h2>Tất cả mục</h2><button class="starb" data-act="close" aria-label="Đóng">${icon('x')}</button></header>${MENU.flatMap(m => m[1]).map(a).join('')}</div>`;
  const n = streak(); $('#streak').innerHTML = `<svg viewBox="-14 -36 28 38">${flower(0,0,0)}</svg>${n} <span>ngày liên tiếp</span>`;
  $('#streak').setAttribute('aria-label', `${n} ngày học liên tiếp`);
}
const flock = (seed, first, n = 3, m = 4) => `<div class="gang" aria-hidden="true">${mos(seed, m).map((x, i) => mo(x, 'g'+(i+1))).join('')}${pickPets(seed, n, first).map((k, i) => petSvg(k, i === 1 ? {up:true, mood:'happy'} : {})).join('')}</div>`;
const head = (c, h, p, k, back) => `<div class="head ${c}"><div>${back ? `<a class="crumb" href="#${back[0]}">${icon('back')}${back[1]}</a>` : ''}<h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>${flock(h, back ? [] : [k])}</div>`;

/* ---------- các trang ---------- */
const V = {};
V.home = () => {
  const i = curDay(), d = DAYS[i], all = DAYS.every((_, n) => dayDone(n)), name = pref('name', ''), you = name ? esc(name) : 'bạn';
  const wrapped = i > 0 && dayDone(i-1) && DAYS[i-1].tasks.some(t => ymd(new Date(S.done[t].t)) === ymd()) && !d.tasks.some(isDone);
  const nx = d.tasks.find(t => !isDone(t)), left = d.tasks.filter(t => !isDone(t)).length, du = due().length;
  const title = all ? `${you[0].toUpperCase()+you.slice(1)} đã đi hết ${DAYS.length} ngày rồi!` : i === BASE && !d.tasks.some(isDone) && !wrapped ? `Xong 60 ngày nền tảng rồi! Mình vào vòng 2 nhé, ${you}.` : wrapped ? `Xong bài hôm nay rồi, ${you} giỏi quá!` : `Chào ${you}! Hôm nay học ${left} bài nhỏ nhé.`;
  const mon = (new Date().getDay() + 6) % 7, wk = ['T2','T3','T4','T5','T6','T7','CN'].map((l, n) => { const k = plus(n - mon), y = S.days[k]; return `<span class="${n===mon?'now':''}"><i>${y ? `<svg viewBox="-14 -38 28 40" aria-label="đã học">${flower(0,0,n)}</svg>` : ''}</i>${l}</span>`; }).join('');
  const nf = Object.entries(PETS).find(([, p]) => p.after > nDays()), st = streak();
  const tile = (h, c, t, p, k) => `<a class="tile ${c}" href="#${h}"><h3>${t}</h3><p>${p}</p>${petSvg(k)}${mos(h, 2).map((x, i) => mo(x, 't'+(i+1))).join('')}</a>`;
  return `<section class="hero ${wrapped ? 'won' : ''}">${garden(nDays(), friendsIn())}<div><h1>${title}</h1>
  <div class="daycard"><header><h2>${wrapped ? `Tiếp theo: ngày ${i+1}` : `Ngày ${i+1}`}</h2><span class="muted">${STAGES[d.stage-1].vi}</span></header><ul class="tasks">${d.tasks.map(taskLi).join('')}</ul>
  ${nx ? `<a class="btn" href="#${nx}">${wrapped ? 'Học trước một chút' : nDays() ? 'Học tiếp' : 'Bắt đầu bài đầu tiên'}</a>` : `<a class="btn" href="#review">Ôn lại từ vựng</a>`}</div></div></section>
  <div class="wrap">${settled && !nDays() ? moveBanner('Đã học ở trang khác?', 'Mang bài đã học, hoa và sao từ trang cũ sang đây.') : bkDue() ? moveBanner('Cất một bản sao lưu nhé', `Tiến độ chỉ nằm trong trình duyệt này. ${pref('bk', '') ? `Lần sao lưu gần nhất là ${dmy(pref('bk', ''))}.` : 'Bạn chưa sao lưu lần nào.'}`, 'Sao lưu') : ''}${curDay() >= BASE && (S.done['week-12'] || dayDone(BASE)) ? fullBanner() : examBanner()}<div class="duo">${speakBanner()}${penBanner()}</div><div class="trio">
   <div class="blk pink"><h2>${st ? `${st} ngày liên tiếp` : 'Tuần này của bạn'}</h2><div class="week">${wk}</div></div>
   <div class="blk butter"><h2>Từ cần ôn</h2><p class="big">${du}</p><p>${du ? 'Ôn vài phút cho khỏi quên.' : 'Chưa có từ nào đến hạn.'}</p>${du ? `<p style="margin-top:12px"><a class="btn alt" href="#review">Ôn ngay</a></p>` : ''}</div>
   <div class="blk sky"><h2>${nf ? 'Bạn mới sắp đến' : 'Vườn đã đông đủ'}</h2><p style="padding-right:64px">${nf ? `${nf[1].name} sẽ dọn vào vườn sau <b>${nf[1].after - nDays()} ngày học</b> nữa.` : `Cả ${PK.length} bé đều ở đây với bạn.`}</p><span class="soon">${petSvg(nf ? nf[0] : 'penguin')}</span></div></div>
  <div><h2 style="margin-bottom:14px">Muốn học riêng một phần</h2><div class="tiles">
   ${tile('sound','sky','Phát âm',`Bảng âm và ${SOUNDS.length} bài sửa lỗi người Việt hay gặp`,'puppy')}${tile('vocab','pink','Từ vựng',`${TOPICS.length} chủ đề, ${num(NW)} từ có giọng đọc và câu mẫu`,'bunny')}${tile('grammar','mint','Ngữ pháp',`${GRAMMAR.length} bài, giải thích bằng tiếng Việt`,'panda')}
   ${tile('listen','lilac','Luyện nghe','Part 1 đến Part 4, có lời thoại và bản dịch','fox')}${tile('speak','mint','Luyện nói','Đọc to vào micro, máy chấm phần trăm từng câu','frog')}${tile('read','peach','Luyện đọc','Part 5 đến Part 7, giải thích từng câu','koala')}
   ${tile('write','sky','Luyện viết','12 bài học viết, viết câu, email và bài nêu ý kiến','cat')}${tile('tests','butter','Thi và kiểm tra','Ba đề 200 câu tính giờ như thi thật, 12 đề tuần và một đề mini','unicorn')}${tile('roadmap','pink','Lộ trình học',`60 ngày nền tảng, rồi ${DAYS.length - BASE} ngày hướng tới 600–800`,'penguin')}</div></div></div>`;
};
function examBanner() {
  const k = curWeek(), d = S.done['week-'+k], ready = wkDone(k), left = wkDays(k).filter(i => !dayDone(i)).length, on = running('week-'+k);
  const p = on ? `Bài đang làm dở, còn ${Math.ceil((on.end - Date.now())/6e4)} phút.` : d ? `Lần tốt nhất ${d.s}%. ${d.s < 80 ? 'Thi lại để lấy đủ 3 sao nhé.' : 'Đủ 3 sao rồi, giỏi quá!'}` : ready ? `Bạn học xong tuần ${k} rồi. Thi để gom sao thôi!` : `Còn ${left} ngày học nữa là xong tuần ${k}. Muốn thi thử trước cũng được.`, old = oldWeeks();
  return `<a class="exb ${ready && !d ? 'ready' : ''}" href="#exam-${k}"><span class="cupic">${icon('trophy')}</span><span class="tx"><b>Đề thi tuần ${k}</b><span>${p}</span>${old.length ? `<span class="old">Bạn còn đề tuần ${old.join(', ')} chưa làm, vào mục Thi và kiểm tra để làm bù.</span>` : ''}</span>${mini3(starsOf(d?.s ?? 0))}<span class="btn">${on ? 'Làm tiếp' : d ? 'Thi lại' : 'Xem đề'}</span></a>`;
}
function fullBanner() { // từ vòng 2 thì nhắc đề đầy đủ thay cho đề tuần
  const n = [1,2,3].find(n => runningFull(n)) || (isDone('full-2') ? 3 : curDay() >= STAGES[6].at ? 2 : 1), d = S.done['full-'+n], on = runningFull(n);
  return `<a class="exb" href="#de-${n}"><span class="cupic">${icon('trophy')}</span><span class="tx"><b>Đề đầy đủ số ${n}</b><span>${on ? 'Bạn đang làm dở, bấm vào để làm tiếp.' : n === 1 ? 'Đề số 1 dùng để luyện từng Part. Đề số 2 và 3 để dành thi thử.' : d ? `Lần tốt nhất đúng ${d.s}%.` : '200 câu, nghe 45 phút rồi đọc 75 phút, đúng như thi thật.'}</span></span><span class="btn">${on ? 'Làm tiếp' : 'Xem đề'}</span></a>`;
}
/* bài nói đi theo lộ trình: học âm nào, chủ đề nào thì luyện nói phần đó */
// ngày nền tảng có hai nhóm từ: nhóm thứ hai chỉ kèm bài nói hoặc bài viết, xen kẽ, cho vừa sức. Bài còn lại để dành, trang gợi ý sau cùng
let half = 0; const LATER = new Set(DAYS.slice(0, BASE).flatMap(d => { const v = d.tasks.filter(t => /^v-/.test(t)); return v.length > 1 ? [(half++ % 2 ? 'n' : 'x') + v.at(-1).slice(1)] : []; })), dayOf = (k, i) => LATER.has(k) ? 999 : i;
const SAYSETS = [...DAYS.flatMap((d, i) => d.tasks.map(t => [t[0] === 's' && t[1] === '-' ? 'n' + t : /^v-/.test(t) ? t.replace('v', 'n') : '', i])).filter(x => x[0]).map(([k, i]) => [k, dayOf(k, i)]), ...[1,2,3,4,5].flatMap(p => seq(TALKS[p].sets, i => [`k${p}-${i+1}`, 60]))].map((x, i) => [...x, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]);
const nextSay = k => { const at = SAYSETS.findIndex(x => x[0] === k), l = [...SAYSETS.slice(at + 1), ...SAYSETS.slice(0, at + 1)]; return l.find(x => !isDone(x[0]) && x[0] !== k)?.[0]; };
const todaySay = () => (SAYSETS.find(([k, d]) => d <= curDay() && !isDone(k)) || SAYSETS.find(([k]) => !isDone(k)) || SAYSETS[0])[0];
function speakBanner() {
  const k = todaySay(), t = task(k);
  return `<a class="exb sayb" href="#${k}"><span class="cupic">${icon('mic')}</span><span class="tx"><b>Luyện nói hôm nay</b><span>${t.t.replace(/^Luyện (nói|âm): /, '')}. Đọc to, máy chấm phần trăm, đạt ${PASS}% là qua câu.</span></span><span class="btn">Luyện nói</span></a>`;
}
/* bài viết cũng đi theo lộ trình: học từ nào thì viết câu với từ đó, học ngữ pháp nào thì tới bài viết cần nó */
const PENDAY = {'b-cau':0,'b-dau':4,'b-dongtu':11,'b-tranh':18,'b-haitu':20,'y1-1':21,'b-noi':24,'y1-2':26,'b-thu':29,'y1-3':31,'b-lichsu':33,'b-traloi':36,'y2-1':37,'y1-4':39,'y2-2':40,'b-ykien':41,'b-doan':45,'y2-3':47,'b-baiviet':49,'y3-1':50,'y3-2':52,'y2-4':53,'y3-3':54,'y3-4':56,'y3-5':58,'y3-6':59};
const PENSETS = [...Object.entries(PENDAY), ...DAYS.flatMap((d, i) => d.tasks.filter(t => /^v-/.test(t)).map(t => [t.replace('v', 'x'), dayOf(t.replace('v', 'x'), i)]))].sort((a, b) => a[1] - b[1]);
const nextPen = k => { const at = PENSETS.findIndex(x => x[0] === k), l = [...PENSETS.slice(at + 1), ...PENSETS.slice(0, at + 1)]; return l.find(x => !isDone(x[0]) && x[0] !== k)?.[0]; };
const todayPen = () => (PENSETS.find(([k, d]) => d <= curDay() && !isDone(k)) || PENSETS.find(([k]) => !isDone(k)) || PENSETS[0])[0];
function penBanner() {
  const k = todayPen(), t = task(k);
  return `<a class="exb penb" href="#${k}"><span class="cupic">${icon('write')}</span><span class="tx"><b>Luyện viết hôm nay</b><span>${k[0] === 'b' ? `Bài học: ${t.t}. Đọc bài giảng rồi viết 6 câu.` : `${t.t.replace(/^Luyện viết: /, '')}. Viết xong máy chấm và chỉ chỗ sai.`}</span></span><span class="btn">Luyện viết</span></a>`;
}
const extras = i => { const l = [...SAYSETS.filter(x => x[1] === i).map(x => [x[0], 'mic']), ...PENSETS.filter(x => x[1] === i).map(x => [x[0], 'write'])]; return l.length ? `<h3 class="more">Luyện nói và viết của ngày này</h3><div class="chips">${l.map(([k, ic]) => `<a href="#${k}">${icon(isDone(k) ? 'check' : ic)}${task(k).t}</a>`).join('')}</div>` : ''; };
let selDay = null, selRound = 0;
const cup = k => { const d = S.done['week-'+k]; return `<a class="cup ${d ? 'got' : wkDone(k) ? 'ready' : ''}" href="#exam-${k}" aria-label="Đề thi tuần ${k}${d ? `, tốt nhất ${d.s}%` : ''}">${icon('trophy')}${mini3(starsOf(d?.s ?? 0))}</a>`; };
V.roadmap = () => {
  const cur = curDay(); if (selDay === null) selDay = cur; const R = selRound || (selDay >= BASE ? 2 : 1);
  const n = DAYS.filter((_, i) => dayDone(i) && (R === 1) === (i < BASE)).length;
  return head('sky','Lộ trình học', R === 1 ? `Vòng 1 là 60 ngày nền tảng. Bạn đã xong ${n} trên 60 ngày. Mỗi ngày phần chính khoảng 25 phút, làm cả bài nói và bài viết thì khoảng 45 phút, có ngày hơn một tiếng.` : `Vòng 2 là ${DAYS.length - BASE} ngày hướng tới 600–800. Bạn đã xong ${n} trên ${DAYS.length - BASE} ngày. Mỗi ngày phần chính khoảng 30 phút, làm cả nói và viết thì khoảng một tiếng. Riêng hai ngày thi trọn đề cần hai tiếng.`,'chick') + `<div class="wrap">
  <div class="tabs two" role="tablist"><button role="tab" data-round="1" aria-selected="${R === 1}">Vòng 1: 60 ngày nền tảng</button><button role="tab" data-round="2" aria-selected="${R === 2}">Vòng 2: hướng tới 600–800</button></div>
  <p class="muted">Học 5 ngày một tuần. Bấm vào viên đá để xem bài của ngày đó${R === 1 ? ', bấm vào cúp để thi cuối tuần' : ''}. <a href="#plan">Học bao lâu thì được 600–800?</a></p>
  ${STAGES.filter(s => (R === 1) === (s.at < BASE)).map(s => {
    const open = selDay >= s.at && selDay < s.at + s.n;
    return `<section class="stage ${s.c}"><div class="who"><h2>Chặng ${s.id}: ${s.vi}</h2><p>${s.d}</p>${flock('chang'+s.id, s.pals, 3, 3)}</div><div>${seq(Math.ceil(s.n / 5), w => `<div class="weekrow ${R === 1 ? '' : 'r5'}"><span>Tuần ${(s.at / 5) + w + 1}</span>${seq(5, k => { const i = s.at+w*5+k, dn = dayDone(i); return `<button class="stone ${i===cur&&!dn?'now':''}" data-day="${i}" aria-pressed="${i===selDay}" aria-label="Ngày ${i+1}${dn?', đã xong':''}">${dn ? `<svg viewBox="-14 -40 28 42">${flower(0,0,i)}</svg>` : i+1}</button>`; }).join('')}${R === 1 ? cup((s.at / 5) + w + 1) : ''}</div>`).join('')}</div>
    ${open ? `<div class="plan"><h3>Ngày ${selDay+1}</h3><ul class="tasks">${DAYS[selDay].tasks.map(taskLi).join('')}</ul>${extras(selDay)}</div>` : ''}</section>`; }).join('')}</div>`;
};
V.plan = () => { const f = DAYS.slice(BASE).flatMap(d => d.tasks).filter(t => /^(fp|p\d)-/.test(t)).length; return head('butter','Từ con số 0 tới 600–800',`Đi được, nhưng cần nhiều giờ học hơn ${DAYS.length} ngày của trang này. Xem trước để chia sức cho đúng.`,'bear',['roadmap','Lộ trình học']) + `<div class="wrap">
  <section class="panel"><h2>Bốn chặng đường</h2><div class="scroll"><table><thead><tr><th>Giai đoạn</th><th>Học gì</th><th>Xong thì</th></tr></thead><tbody>
   <tr><td><b>1. Nền tảng</b><br>60 ngày</td><td>${NW0} từ, ${NG0} bài ngữ pháp, phát âm, làm quen đủ bảy Part</td><td>Đọc hiểu câu ngắn, biết từng Part hỏi gì</td></tr>
   <tr><td><b>2. Tăng tốc</b><br>${DAYS.length - BASE} ngày</td><td>${num(NW - NW0)} từ, ${GRAMMAR.length - NG0} bài ngữ pháp Part 5–6, ${f} bộ luyện dài như đề thật, hai đề 200 câu</td><td>Quen tốc độ và độ dài của đề thật</td></tr>
   <tr><td><b>3. Đo điểm</b><br>1–2 tuần</td><td>Làm trọn một đề trong sách chính thức của ETS, có bảng quy đổi điểm</td><td>Biết mình đang ở mức nào</td></tr>
   <tr><td><b>4. Vá lỗ hổng</b><br>tới khi đạt</td><td>Mỗi tuần một đề đầy đủ, chữa kỹ từng câu sai, ôn từ hằng ngày, nghe thêm bên ngoài</td><td>Điểm đề ETS ổn định ở mức bạn cần</td></tr></tbody></table></div></section>
  <section class="panel"><h2>Cần bao nhiêu giờ?</h2><p>Một nghiên cứu năm 2022 ở Nhật ghi nhận người học cần khoảng <b>170 giờ trở lên</b> để tới mức 450 điểm, và khoảng <b>300 giờ trở lên</b> để tới mức 600 điểm. Học hết hai vòng ở đây, tính cả nói và viết, là khoảng 140–160 giờ.</p><p>Để so sánh, chương trình tiếng Anh của Đại học Florida Atlantic (Mỹ) chia sáu cấp, mỗi cấp khoảng 280–320 giờ trên lớp. Đi từ con số 0 tới hết cấp B1 là bốn cấp, hơn 1.100 giờ. Chương trình đó dạy để vào đại học chứ không phải để thi TOEIC, nhưng cho thấy bắt đầu từ số 0 thì cần nhiều thời gian.</p><p>Vì vậy hai vòng này là phần đường quan trọng, chưa phải tất cả. Muốn tới 600–800, bạn học thêm mỗi ngày: nghe tiếng Anh vừa sức, đọc email và bài báo ngắn, làm thêm đề của ETS. Mỗi người mỗi khác, nên trang không hứa điểm.</p></section>
  <section class="panel"><h2>600–800 là trình độ nào?</h2><div class="scroll"><table><thead><tr><th>Trình độ</th><th>Nghe</th><th>Đọc</th><th>Cộng lại</th></tr></thead><tbody><tr><td><b>A2</b>, sơ cấp</td><td>110</td><td>115</td><td>225</td></tr><tr><td><b>B1</b>, trung cấp</td><td>275</td><td>275</td><td>550</td></tr><tr><td><b>B2</b>, trên trung cấp</td><td>400</td><td>385</td><td>785</td></tr></tbody></table></div><p class="muted">Điểm thấp nhất ETS gợi ý cho mỗi trình độ. Đây là mức tham khảo, ETS khuyên đừng dùng như vạch cứng.</p></section>
  <section class="panel mint"><h2>Mẹo để đi được đường dài</h2><ul><li>Ôn từ trước, học bài mới sau. Quên từ là lý do chậm nhất.</li><li>Đề số 1 dùng để luyện từng Part. Đừng mở đề số 2 và 3 trước, để tới lúc thi thử còn mới.</li><li>Thi xong một đề thì dành gấp đôi thời gian để chữa. Mỗi câu sai, bạn nói được vì sao sai rồi mới qua câu khác.</li><li>Câu nghe sai thì mở lời thoại, nghe lại từng câu và đọc theo.</li></ul></section>
  <p class="muted">Nguồn: <a href="https://www.jstage.jst.go.jp/article/jsee/70/2/70_2_49/_article/-char/en">nghiên cứu 2022 trên J-STAGE</a>, <a href="https://www.fau.edu/programs/intensive-english/academic-track/">Đại học Florida Atlantic</a>, <a href="https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf">bảng trình độ của ETS</a>. Con số là mức chung trong nghiên cứu đó, không phải cam kết cho từng người.</p></div>`; };
const lessonList = (arr, pre, c) => `<ul class="lessons ${c}">${arr.map(l => { const d = isDone(pre+l.id); return `<li><a href="#${pre}${l.id}" class="${d?'ok':''}"><span class="no">${d ? icon('check') : l.no}</span><span><b>${l.vi}</b><small>${l.goal}</small></span></a></li>`; }).join('')}</ul>`;
for (const a of [GRAMMAR, SOUNDS]) [...a].sort((x, y) => x.stage - y.stage).forEach((l, i) => l.no = i+1); // số thứ tự theo chặng, vì bài thêm sau nằm ở cuối mảng
 WLESSONS.forEach((l, i) => l.no = i+1);
V.sound = () => head('sky','Phát âm','Học phần này trước, vì phát âm đúng thì tai mới nghe ra. Bấm vào một âm để nghe từ mẫu.','chick') + `<div class="wrap"><a class="exb sayb" href="#speak"><span class="cupic">${icon('mic')}</span><span class="tx"><b>Đọc thử, máy chấm điểm</b><span>Học xong bài nào thì luyện nói bài đó, để biết mình đọc đúng bao nhiêu phần trăm.</span></span><span class="btn">Luyện nói</span></a><section><h2>${SOUNDS.length} bài học</h2>${lessonList([...SOUNDS].sort((x, y) => x.stage - y.stage),'s-','sky')}</section>
  <section class="panel"><h2>Bảng âm tiếng Anh (giọng Mỹ)</h2>${Object.entries(IPA).map(([g, l], n) => `<div class="${['pink','peach','sky','mint'][n]}"><h3>${g}</h3><div class="ipas">${l.map(([s, w, d]) => `<button data-say="${w}"><b>/${s}/</b><span class="en" lang="en">${w}</span><small>${d}</small></button>`).join('')}</div></div>`).join('')}
  <p class="muted">Nhiều sách ghi 44 âm theo giọng Anh. Bảng này theo giọng Mỹ vì gặp nhiều trong tài liệu TOEIC. Đề thi thật có cả giọng Mỹ, Anh, Canada và Úc.</p></section></div>`;
V.grammar = () => head('mint','Ngữ pháp',`${GRAMMAR.length} bài xếp từ dễ đến khó. ${NG0} bài đầu là nền tảng, các bài sau là phần hay ra ở Part 5 và Part 6.`,'bear') + `<div class="wrap">${STAGES.filter(s => GRAMMAR.some(g => g.stage===s.id)).map(s => `<section><h2>Chặng ${s.id}: ${s.vi}</h2>${lessonList(GRAMMAR.filter(g => g.stage===s.id),'g-','mint')}</section>`).join('')}</div>`;
let vTier = -1; // tầng từ vựng đang xem; -1: theo ngày học
const known3 = t => TOPICS.filter(x => tierOf(x.stage) === t).reduce((n, x) => n + learned(x), 0), size3 = t => TOPICS.filter(x => tierOf(x.stage) === t).length * 12;
V.vocab = () => { const d = due().length, k = Object.keys(S.words).filter(id => WORDS[id]).length, T = vTier < 0 ? tierOf(DAYS[curDay()].stage) : vTier; return head('pink','Từ vựng',`${num(NW)} từ TOEIC trong ${TOPICS.length} chủ đề, chia ba tầng. Mỗi chủ đề 12 từ. Bạn đã học ${num(k)} từ.`,'bunny') + `<div class="wrap">
  <div class="empty"><div style="flex:1"><h3>${d ? `${d} từ đang chờ bạn ôn` : k ? 'Hôm nay không có từ nào đến hạn' : 'Từ bạn học sẽ được nhắc ôn ở đây'}</h3><p class="muted">Từ nào nhớ tốt sẽ lâu gặp lại hơn: 1 ngày, 3 ngày, 1 tuần, 2 tuần, rồi 1 tháng.</p></div>${d ? '<a class="btn" href="#review">Ôn ngay</a>' : k >= 6 ? '<a class="btn alt" href="#mix">Đố vui từ đã học</a>' : ''}</div>
  <div class="tabs three" role="tablist">${TIERS.map((x, i) => `<button role="tab" data-tier="${i}" aria-selected="${i === T}"><b>${x[0]}</b><small>${num(known3(i))} / ${num(size3(i))} từ</small></button>`).join('')}</div><p class="muted">${TIERS[T][3]}.</p>
  ${STAGES.filter(s => tierOf(s.id) === T).map(s => `<section><h2>Chặng ${s.id}: ${s.vi}</h2><div class="topics ${s.c}">${ofStage(s.id).map(t => `<a class="topic" href="#t-${t.id}">${topicIcon(t.id)}<span><b>${t.vi}</b><small>${learned(t)} trên 12 từ</small><span class="bar"><i style="width:${learned(t)/12*100}%"></i></span></span></a>`).join('')}</div></section>`).join('')}</div>`; };
const starBtn = id => `<button class="starb" data-star="${id}" aria-pressed="${!!S.star[id]?.on}" aria-label="Lưu từ này vào sổ tay">${icon('star')}</button>`;
const wordLi = (w, hit) => `<li${hit?' class="hit" id="hit"':''}>${sayBtn(w.en)}<div class="w"><b lang="en">${w.en}</b><span class="ipa">/${w.ipa}/</span> <small>${posVi(w.pos)}</small></div><div class="m"><b>${w.vi}</b><p><b class="en" lang="en" data-say="${esc(w.ex)}" role="button" tabindex="0" style="cursor:pointer">${esc(w.ex)}</b><span>${w.exVi}</span></p>${noteVi(w)}</div>${starBtn(w.id)}</li>`;
let hitWord = null, hideVi = false;
V.t = id => { const t = byId(TOPICS, id); if (!t) return V.vocab(); const s = STAGES[t.stage-1]; const h = head(s.c, t.vi, `${t.en}, 12 từ. Bấm vào câu mẫu để nghe cả câu.`, s.pet, ['vocab','Từ vựng']) + `<div class="wrap"><div class="row tbtn"><a class="btn" href="#v-${id}-1">${isDone(`v-${id}-1`)?'Học lại':'Học'} từ 1–6</a><a class="btn" href="#v-${id}-2">${isDone(`v-${id}-2`)?'Học lại':'Học'} từ 7–12</a><a class="btn alt" href="#n-${id}-1">${icon('mic')}Nói từ 1–6</a><a class="btn alt" href="#n-${id}-2">${icon('mic')}Nói từ 7–12</a><a class="btn alt" href="#x-${id}-1">${icon('write')}Viết từ 1–6</a><a class="btn alt" href="#x-${id}-2">${icon('write')}Viết từ 7–12</a><a class="btn alt" href="#d-${id}">Nghe chép câu</a><button class="btn alt" data-act="hidevi">${hideVi?'Hiện nghĩa':'Che nghĩa'}</button></div><ul class="words ${hideVi?'hidevi':''}">${t.words.map(w => wordLi(w, w.id===hitWord)).join('')}</ul></div>`; return h; };
function blocks(body) {
  let out = '', tb = [];
  const flush = () => { if (!tb.length) return; const [h, ...r] = tb; out += `<div class="scroll"><table><thead><tr>${h.map(c => `<th>${md(c)}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; tb = []; };
  for (const l of body.trim().split('\n')) {
    const k = l[0], r = l.slice(1).trim();
    if (k === '=') { tb.push(l.slice(1).split('|').map(x => x.trim())); continue; } flush();
    if (k === '#') out += `<h2>${md(r)}</h2>`;
    else if (k === '>') { const [e, v] = r.split('|').map(x => x.trim()); out += `<div class="eg">${sayBtn(e)}<span><b lang="en">${esc(e)}</b><small>${esc(v)}</small></span></div>`; }
    else if (k === '~') out += `<p class="form">${md(r)}</p>`;
    else if (k === '!') out += `<div class="note">${petFace(pickPets(r, 1)[0])}<p>${md(r)}</p></div>`;
    else out += `<p>${md(l)}</p>`;
  }
  flush(); return out;
}
const lessonView = (l, pre, c, k, back) => head(c, l.vi, l.goal, k, back) + `<div class="wrap"><article class="lesson ${c}">${l.letters ? `<div class="letters">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(x => `<button data-say="${x}.">${x}</button>`).join('')}</div>` : ''}${blocks(l.body)}</article><div class="row"><a class="btn" href="#${pre}${l.id}-quiz">${isDone(pre+l.id) ? 'Luyện lại' : 'Mình hiểu rồi, làm'} 6 câu</a>${pre === 's-' ? `<a class="btn alt" href="#ns-${l.id}">${icon('mic')}Đọc to, máy chấm điểm</a>` : ''}</div></div>`;
V.g = id => { const l = byId(GRAMMAR, id); return l ? lessonView(l,'g-','mint','bear',['grammar','Ngữ pháp']) : V.grammar(); };
V.b = id => { const l = byId(WLESSONS, id); return l ? lessonView(l,'b-','sky','cat',['write','Luyện viết']) : V.write(); };
V.s = id => { const l = byId(SOUNDS, id); return l ? lessonView(l,'s-','sky','chick',['sound','Phát âm']) : V.sound(); };
const partCard = p => { const P = PARTS[p], n = nSets(p), d = Array.from({length:n}, (_, i) => isDone(`p${p}-${i+1}`)).filter(Boolean).length; return `<section class="panel ${p<5?'lilac':'peach'}"><div class="row" style="justify-content:space-between"><h2>Part ${p}: ${P.vi}</h2><span class="muted">${P.en}, đề thật có ${P.count} câu</span></div><p>${P.what}</p><div class="row">${Array.from({length:n}, (_, i) => `<a class="btn ${isDone(`p${p}-${i+1}`)?'alt':''}" href="#p${p}-${i+1}">${isDone(`p${p}-${i+1}`)?icon('check'):''}Bộ ${i+1}</a>`).join('')}<a class="crumb" style="margin:0" href="#part-${p}">Xem cách làm và bẫy hay gặp${icon('next')}</a></div>${fpList(p)}</section>`; };
const fpList = p => `<h3 class="more">Luyện theo đề đầy đủ, độ dài như đề thật</h3>${[1,2,3].map(n => `<div class="fprow"><b>Đề ${n}${n > 1 ? '<small>để dành thi thử</small>' : ''}</b><div class="chips">${FSETS[p].map((_, i) => { const k = `fp-${n}-${p}-${i+1}`, d = S.done[k]; return `<a href="#${k}">${d ? icon('check') : ''}Bộ ${i+1}${d ? `, ${d.s}%` : ''}</a>`; }).join('')}</div></div>`).join('')}`;
const noisePick = () => `<label class="fld">Tiếng ồn nền khi nghe Part 1 đến Part 4<select id="pnoise">${Object.entries(NOISE).map(([v, t]) => `<option value="${v}"${pref('noise','off')===v?' selected':''}>${t}</option>`).join('')}</select></label>`;
V.listen = () => head('lilac','Luyện nghe','Mỗi bài nghe lại bao nhiêu lần cũng được. Làm xong sẽ có lời thoại và bản dịch.','cat') + `<div class="wrap"><a class="exb" href="#giong"><span class="cupic">${icon('listen')}</span><span class="tx"><b>Bốn giọng Mỹ, Anh, Úc, Canada</b><span>Nghe người thật đọc cùng một câu bằng bốn giọng, để vào đề không bị lạ tai.</span></span><span class="btn">Nghe thử</span></a>${[1,2,3,4].map(partCard).join('')}
  <section class="panel"><h2>Nghe trong tiếng ồn</h2><p>Khi đã nghe quen, bạn bật thêm tiếng ồn nhẹ để tập trung tốt hơn. Người mới nên để “Không có”.</p>${noisePick()}<button class="btn alt" data-act="trynoise">${icon('speak')}Nghe thử</button></section>
  <section class="panel sky"><h2>Nghe chép chính tả</h2><p>Nghe một câu rồi gõ lại. Đây là cách luyện tai nhanh nhất cho người mới, dùng chính câu mẫu của từng chủ đề từ vựng.</p>${STAGES.map(s => { const l = TOPICS.filter(t => t.stage === s.id && (learned(t) || t.stage === 1)); return l.length ? `<details class="stagebox ${s.c}" ${s.id === DAYS[curDay()].stage || s.id === 1 && !nDays() ? 'open' : ''}><summary><b>Chặng ${s.id}: ${s.vi}</b><span>${l.length} chủ đề</span></summary><div class="chips dchips">${l.map(t => `<a href="#d-${t.id}">${isDone('d-'+t.id)?icon('check'):''}${t.vi}</a>`).join('')}</div></details>` : ''; }).join('')}</section></div>`;
V.read = () => head('peach','Luyện đọc','Bắt đầu từ Part 5, vì mỗi câu chỉ có một chỗ trống. Part 7 để sau khi đã quen từ vựng.','frog') + `<div class="wrap">${[5,6,7].map(partCard).join('')}</div>`;
V.part = p => { const P = PARTS[p]; if (!P) return V.listen(); const l = P.skill==='listen'; return head(l?'lilac':'peach',`Part ${p}: ${P.vi}`,P.what,l?'cat':'frog',l?['listen','Luyện nghe']:['read','Luyện đọc']) + `<div class="wrap"><article class="lesson"><p>Trong đề thật, Part ${p} (${P.en}) có <b>${P.count} câu</b>, mỗi câu ${P.opts} lựa chọn.</p><h2>Cách làm</h2><ol>${P.how.map(h => `<li>${h}</li>`).join('')}</ol><div class="note">${petFace(pickPets(P.trap, 1)[0])}<p>${P.trap}</p></div></article>${partCard(p)}</div>`; };
V.tests = () => { const now = curWeek(), sum = allStars(); return head('butter','Thi và kiểm tra','Ba đề 200 câu tính giờ như thi thật, và các đề ngắn đủ nghe, nói, đọc, viết.','penguin') + `<div class="wrap">
  <section><h2>Đề đầy đủ 200 câu</h2><p class="muted" style="margin:6px 0 14px">Nghe 100 câu trong 45 phút, đọc 100 câu trong 75 phút. Băng nghe tự chạy một lần như phòng thi.</p><div class="exams three">${[1,2,3].map(n => { const d = S.done['full-'+n], on = runningFull(n); return `<a class="ticket ${['sky','peach','mint'][n-1]}" href="#de-${n}"><b class="wk">Đề số ${n}</b><small>${n === 1 ? 'Nên dùng để luyện từng Part' : n === 2 ? 'Để dành thi thử cuối chặng 7' : 'Để dành thi thử cuối chặng 8'}</small><span class="best">${on ? 'Đang làm dở' : d ? `Tốt nhất đúng ${d.s}%` : '200 câu, 120 phút'}</span></a>`; }).join('')}</div></section>
  <section><div class="row" style="justify-content:space-between"><h2>12 đề thi hằng tuần</h2><span class="purse">${starFace(true)}<b>${sum}</b> trên 36 sao</span></div>
  <div class="exams">${seq(WEEKS, i => { const k = i+1, d = S.done['week-'+k], l = wkLessons(k), on = running('week-'+k); return `<a class="ticket ${STAGES[Math.floor(i/3)].c} ${k===now?'now':''}" href="#exam-${k}">${k===now ? `<em>${wkDone(k) && !d ? 'Nên thi' : 'Tuần này'}</em>` : ''}<b class="wk">Tuần ${k}</b><small>${l.v.map(t => byId(TOPICS,t).vi).join(', ')}</small>${mini3(starsOf(d?.s ?? 0))}<span class="best">${on ? 'Đang làm dở' : d ? `Tốt nhất ${d.s}%` : `${exNum(k)} câu, ${exMin(k)} phút`}</span></a>`; }).join('')}</div></section>
  <section><h2>Kiểm tra theo chặng</h2><p class="muted" style="margin:6px 0 14px">Mỗi chặng có một bài 26 câu, không tính giờ. Câu hỏi được trộn mới mỗi lần làm.</p><div class="cols">${STAGES.map(s => { const d = S.done['c-'+s.id]; return `<div class="${s.c}"><h2>Chặng ${s.id}</h2><p>${s.id === 8 ? '10 câu từ vựng, 10 câu ngữ pháp ôn cả vòng 2' : '10 câu từ vựng, 10 câu ngữ pháp'}, 4 câu nói và 2 câu viết.</p>${d ? `<p>${mini3(starsOf(d.s))} Tốt nhất <b>${d.s}%</b></p>` : ''}<p style="margin-top:14px"><a class="btn ${d?'alt':''}" href="#c-${s.id}">${d?'Làm lại':'Làm bài'}</a></p></div>`; }).join('')}</div></section>
  <section class="panel"><h2>Đề mini 4 kỹ năng</h2><p>42 câu trong 50 phút: đủ bảy Part nghe và đọc, thêm 5 câu nói và 5 câu viết, trong đó có một câu tả tranh và một email. Nên làm sau khi học hết 60 ngày.</p>${S.done['test-1'] ? `<p>${mini3(starsOf(S.done['test-1'].s))} Tốt nhất <b>${S.done['test-1'].s}%</b></p>` : ''}<p class="muted">Đề mini và đề tuần ngắn, dễ hơn đề thật, nên kết quả chỉ để tham khảo, không quy đổi ra điểm TOEIC được.</p><a class="btn" href="#test-1">${running('test-1') ? 'Làm tiếp' : 'Vào làm đề'}</a></section></div>`; };
const runningFull = n => ['full','fn','fd'].map(k => `${k}-${n}`).find(k => running(k) || live(k));
V.de = n => {
  if (!/^[1-3]$/.test(n)) return V.tests();
  const on = runningFull(n), other = [1,2,3].find(m => m != n && runningFull(m)), z = on && (live(on) ? Z : running(on)), P = [1,2,3,4,5,6,7];
  const btn = (k, t, c = '') => `<button class="btn ${c}" data-act="start" data-k="${k}-${n}">${t}</button>`, best = [['full','Trọn đề'],['fn','Phần Nghe'],['fd','Phần Đọc']].filter(([k]) => S.done[`${k}-${n}`]);
  return head(['sky','peach','mint'][n-1], `Đề đầy đủ số ${n}`, n === '1' ? 'Đề này hợp để luyện từng Part trước. Đề số 2 và 3 để dành thi thử.' : 'Chọn lúc rảnh hai tiếng, chỗ yên tĩnh, có tai nghe, rồi làm một mạch như trong phòng thi.', 'penguin', ['tests','Thi và kiểm tra']) + `<div class="wrap">
  <section class="panel start"><div class="facts3"><div><b>200</b>câu hỏi</div><div><b>45</b>phút nghe</div><div><b>75</b>phút đọc</div></div>
   ${best.length ? `<p>${best.map(([k, t]) => `${t}: tốt nhất đúng <b>${S.done[`${k}-${n}`].s}%</b>`).join(', ')}.</p>` : ''}
   ${on ? `<p>Bạn đang làm dở ${on[1] === 'n' ? 'phần Nghe' : on[1] === 'd' ? 'phần Đọc' : 'đề này'}, đã trả lời ${Object.keys(z.ans).length} câu.${z.end ? z.end > Date.now() ? ` Còn ${Math.ceil((z.end - Date.now())/6e4)} phút.` : ' Đã hết giờ phần đang làm.' : ''}</p><button class="btn huge" data-act="start" data-k="${on}">Làm tiếp</button><button class="crumb" data-act="dropfull" data-k="${on}">Bỏ bài này, làm lại từ đầu</button>` : `${other ? `<p class="mverr">Bạn đang làm dở đề số ${other}. Bắt đầu đề này thì bài đó bị bỏ.</p>` : ''}${btn('full', S.done['full-'+n] ? 'Thi lại trọn đề' : 'Thi trọn đề, 120 phút', 'huge')}<div class="row" style="justify-content:center">${btn('fn', 'Chỉ phần Nghe, 45 phút', 'alt')}${btn('fd', 'Chỉ phần Đọc, 75 phút', 'alt')}</div>`}</section>
  <div class="cols even"><section class="panel"><h2>Thử loa trước</h2><p>Nghe rõ câu này thì bạn vào thi được. Nên dùng tai nghe.</p><button class="btn alt" data-say="May I have your attention, please? The train to Boston will depart from platform six.">${icon('speak')}Nghe thử</button>${noisePick()}</section>
  <section class="panel"><h2>Luật của phòng thi</h2><ul><li>Băng nghe tự chạy và chỉ phát một lần. Không quay lại câu nghe cũ được.</li><li>Đồng hồ vẫn chạy khi bạn rời trang, giống như thi thật.</li><li>Phần Đọc làm câu nào trước cũng được. Hết giờ thì trang tự nộp bài.</li><li>Không bị trừ điểm khi sai, nên câu nào không biết cứ chọn đại.</li></ul></section></div>
  <section class="panel"><h2>Luyện từng Part của đề này</h2><p>Làm từng bộ nhỏ, có giải thích ngay sau mỗi câu và nghe lại được.${n > 1 ? ' Luyện trước thì lúc thi thử điểm sẽ cao hơn sức thật của bạn.' : ''}</p>${P.map(p => `<div class="fprow"><b>Part ${p}<small>${PARTS[p].vi}</small></b><div class="chips">${FSETS[p].map((_, i) => { const k = `fp-${n}-${p}-${i+1}`, d = S.done[k]; return `<a href="#${k}">${d ? icon('check') : ''}Bộ ${i+1}${d ? `, ${d.s}%` : ''}</a>`; }).join('')}</div></div>`).join('')}</section>
  <p class="muted">Đề được viết riêng cho trang này theo cấu trúc của ETS, không phải đề thi thật. Số câu đúng ở đây không quy đổi ra điểm TOEIC được.</p></div>`;
};
V.exam = n => {
  if (!isWeek(n)) return V.tests();
  const k = +n, d = S.done['week-'+k], l = wkLessons(k), s = STAGES[Math.floor((k-1)/3)], on = running('week-'+k), left = wkDays(k).filter(i => !dayDone(i)).length;
  const chip = (h, t) => `<a href="#${h}">${t}</a>`, li = (t, c) => c.length ? `<h3>${t}</h3><div class="chips">${c.join('')}</div>` : '';
  const ps = [1,2,k%2?3:4,5,...(k>6?[6]:[]),7];
  return head(s.c, `Đề thi tuần ${k}`, left ? `Còn ${left} ngày trong tuần ${k} bạn chưa học xong. Bạn vẫn thi thử được, chưa biết câu nào thì cứ đoán.` : `Bạn đã học xong cả tuần ${k}. Hít một hơi rồi vào thi nhé!`, s.pet, ['tests','Thi và kiểm tra']) + `<div class="wrap">
  <section class="panel start"><div class="facts3"><div><b>${exNum(k)}</b>câu hỏi</div><div><b>${exMin(k)}</b>phút</div>${d ? `<div><b>${d.s}%</b>lần tốt nhất</div>` : ''}</div>
   <div class="goal">${mini3(3)}<p>Đúng từ <b>80%</b> được 3 sao, từ <b>50%</b> được 2 sao, dưới đó vẫn có 1 sao cố gắng. Đáp án và lời giải hiện sau khi nộp bài.</p></div>
   <button class="btn huge" data-act="start" data-k="${k}">${on ? `Làm tiếp, còn ${Math.ceil((on.end - Date.now())/6e4)} phút` : d ? 'Thi lại' : 'Bắt đầu thi'}</button></section>
  ${micPanel('Đề có 5 câu nói, thử micro trước khi bấm giờ nhé.')}
  <section class="panel ${s.c}"><h2>Đề này gồm những gì</h2>${li('Từ vựng: 7 câu', l.v.map(t => chip('t-'+t, byId(TOPICS,t).vi)))}${li(`Ngữ pháp: ${exG(k)} câu`, l.g.map(t => chip('g-'+t, byId(GRAMMAR,t).vi)))}${li(`Phát âm: ${6-exG(k)} câu`, l.s.length ? l.s.map(t => chip('s-'+t, byId(SOUNDS,t).vi)) : [chip('sound', 'Ôn lại 8 bài phát âm')])}${li(`Nghe và đọc kiểu đề thi: ${exNum(k)-22} câu`, ps.map(p => chip('part-'+p, `Part ${p}: ${PARTS[p].vi}`)))}${li('Nói: 5 câu', [chip('speak', 'Đọc to 2 từ'), chip('speak', 'Đọc to 2 câu'), chip(`k${k%2 ? 1 : k%4 ? 2 : 3}-1`, TALKS[k%2 ? 1 : k%4 ? 2 : 3].vi)])}${li('Viết: 4 câu', [...l.v.map(t => chip(`x-${t}-1`, `Viết câu: ${byId(TOPICS,t).vi}`)), chip(k < 7 ? 'y1-1' : 'y2-1', WTASKS[k < 7 ? 1 : 2].vi)])}${k > 1 ? `<p class="muted">Có thêm vài câu ôn lại bài của ${k === 2 ? 'tuần 1' : `tuần 1 đến tuần ${k-1}`}, nên càng về sau đề càng gom đủ các bài đã học.</p>` : ''}</section></div>`;
};
V.guide = () => { const bar = p => `<a href="#part-${p}"><span>Part ${p}: ${PARTS[p].vi}<small>${PARTS[p].en}</small></span><i style="width:${PARTS[p].count/54*100}%;background:var(--${p<5?'lilac':'peach'})">${PARTS[p].count} câu</i></a>`;
  return head('butter','Hiểu về TOEIC','Năm phút đọc trước khi bắt đầu, để biết mình đang học vì cái gì.','penguin') + `<div class="wrap">
  <section class="panel"><h2>TOEIC là gì?</h2><p>TOEIC là bài thi tiếng Anh trong môi trường làm việc, do tổ chức ETS của Mỹ ra đề. Bài phổ biến nhất ở Việt Nam là <b>Listening &amp; Reading</b>: chỉ nghe và đọc, toàn trắc nghiệm. Điểm từ 10 đến 990, mỗi kỹ năng từ 5 đến 495. Không có đậu hay rớt.</p><p>Mỗi trường và công ty yêu cầu mức điểm khác nhau. Nếu bạn thi để tốt nghiệp hoặc xin việc, hãy hỏi nơi đó cần bao nhiêu điểm, có cần thêm Speaking &amp; Writing không và chứng chỉ còn hạn bao lâu.</p><p>Speaking &amp; Writing là bài thi riêng, đăng ký riêng. Phần nói có 11 câu trong khoảng 20 phút, điểm từ 0 đến 200. Phần viết có 8 câu trong khoảng 60 phút, điểm cũng từ 0 đến 200. Trang này cho bạn làm quen ở mục <a href="#speak"><b>Nói</b></a> và <a href="#write"><b>Viết</b></a>.</p></section>
  <section class="panel"><h2>200 câu, 120 phút, 7 Part</h2><h3>Nghe: 100 câu, 45 phút</h3><div class="exam">${[1,2,3,4].map(bar).join('')}</div><h3>Đọc: 100 câu, 75 phút</h3><div class="exam">${[5,6,7].map(bar).join('')}</div><p class="muted">Một số nơi có bản thi rút gọn trên máy khoảng một giờ. Hãy hỏi nơi bạn đăng ký thi.</p></section>
  <div class="cols"><div class="mint"><h2>Học ở trang này thế nào</h2><ol><li>Mỗi ngày mở trang <b>Hôm nay</b>, làm các bài trong thẻ từ trên xuống.</li><li>Làm thêm <b>Luyện nói hôm nay</b> và <b>Luyện viết hôm nay</b> để đủ bốn kỹ năng.</li><li>Nghe câu mẫu rồi đọc to theo ít nhất hai lần.</li><li>Có từ cần ôn thì ôn trước khi học bài mới.</li><li>Học đủ 5 ngày thì vào <b>Thi và kiểm tra</b> làm đề của tuần đó.</li><li>Sai không sao. Câu sai được cất vào Sổ tay để luyện lại.</li><li>Ngày bận quá thì chỉ ôn từ 5 phút, vườn vẫn nở hoa.</li></ol></div>
  <div class="sky"><h2>Khi vào phòng thi</h2><ul><li>Không bị trừ điểm khi sai, nên đừng bỏ trống câu nào.</li><li>Bài nghe chỉ phát một lần. Lỡ một câu thì bỏ qua, nghe câu tiếp.</li><li>Phần đọc: cố xong Part 5 và 6 trong khoảng 20 phút để dành giờ cho Part 7.</li></ul></div></div>
  <section class="panel"><h2>Sau 60 ngày thì sao?</h2><p>Bạn sẽ có nền ngữ pháp, khoảng ${NW0} từ thông dụng và quen mặt cả bảy Part. Tiếp theo là vòng 2: ${DAYS.length - BASE} ngày với ${num(NW - NW0)} từ mới, ngữ pháp Part 5–6 và các đề 200 câu tính giờ. Muốn biết điểm thật, bạn làm thêm một đề trong sách chính thức của ETS. <a href="#plan">Xem đường tới 600–800</a>.</p><button class="btn" data-act="readguide">${isDone('guide')?'Đã đọc, về trang Hôm nay':'Mình đọc xong rồi'}</button></section>
  <section class="panel"><h2>Bài học được đối chiếu với đâu?</h2><ul><li><b>Ngữ pháp và phát âm:</b> chuẩn đầu ra lớp tiếng Anh của ba trường đại học Mỹ là <a href="https://www.k-state.edu/elp/academics/136-slos.html">Kansas State</a>, <a href="https://www.fau.edu/programs/intensive-english/academic-track/level-1/">Florida Atlantic</a> và <a href="https://hilo.hawaii.edu/academics/eli/GrammarCourses.php">Hawaii at Hilo</a>.</li><li><b>Chủ đề:</b> đủ 13 nhóm bối cảnh trong <a href="https://www.fr.ets.org/pdfs/toeic/toeic-listening-reading-test-examinee-handbook.pdf">sổ tay thí sinh của ETS</a>.</li><li><b>Từ vựng:</b> hai danh sách của các nhà nghiên cứu, <a href="https://www.newgeneralservicelist.com/toeic-service-list">TOEIC Service List</a> và <a href="https://www.newgeneralservicelist.com/new-general-service-list">New General Service List</a> (Browne, Culligan và Phillips, CC BY-SA 4.0). 300 từ ở các chủ đề thông dụng được chọn theo tần suất trong hai danh sách này. Trang có ${num(NW)} từ, khoảng một phần ba của hai danh sách, nên bạn vẫn cần học thêm từ bên ngoài.</li></ul><p class="muted">Các trường và ETS không tham gia làm trang này và không xác nhận nội dung ở đây.</p></section>
  <section><h2>Tham khảo khi làm trang</h2><p style="margin-top:8px"><a href="#nguon">Nguồn giọng đọc, ảnh và tiếng ồn dùng trong trang</a></p><ul class="muted" style="margin-top:10px"><li>Cấu trúc đề: <a href="https://www.ets.org/toeic/about/listening-reading.html">ETS</a>, <a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html">IIBC</a>, <a href="https://prepedu.com/vi/blog/cau-truc-de-thi-toeic">PREP</a></li><li>Thứ tự lộ trình cho người mất gốc: <a href="https://pasal.edu.vn/lo-trinh-hoc-toeic-cho-nguoi-mat-goc.html">Pasal</a>, <a href="https://www.anhngumshoa.com/tin-tuc/lo-trinh-hoc-toeic-cho-nguoi-mat-goc-34807.html">Ms Hoa</a>, <a href="https://prepedu.com/vi/blog/lo-trinh-hoc-toeic-cho-nguoi-moi-bat-dau">PREP</a></li><li>Cách chia theo Part, flashcard, nghe chép: <a href="https://study4.com/tests/toeic/">STUDY4</a></li></ul><p class="muted" style="margin-top:10px">Bài học và câu hỏi trên trang này được viết riêng, không lấy từ đề thi thật.</p></section></div>`; };
let noteTab = 'progress';
V.note = () => {
  const T = [['progress','Tiến độ'],['saved','Từ đã lưu'],['wrong','Câu đã sai'],['prefs','Tùy chỉnh']]; let b = '';
  if (noteTab === 'progress') { const now = new Date(), y = now.getFullYear(), m = now.getMonth(), off = (new Date(y,m,1).getDay()+6)%7, n = new Date(y,m+1,0).getDate();
    b = `<div class="facts"><div class="pink"><b>${nDays()}</b>ngày đã học</div><div class="butter"><b>${streak()}</b>ngày liên tiếp</div><div class="mint"><b>${Object.keys(S.words).length}</b>từ đã học</div><div class="lilac"><b>${Object.keys(S.done).length}</b>bài đã xong</div></div>
    <section class="panel"><h2>Tháng ${m+1} năm ${y}</h2><div class="cal">${'<i></i>'.repeat(off)}${Array.from({length:n}, (_, i) => { const k = ymd(new Date(y,m,i+1)); return `<span class="${S.days[k]?'y':''} ${k===ymd()?'now':''}">${S.days[k] ? `<svg viewBox="-14 -40 28 42" aria-label="Ngày ${i+1} đã học">${flower(0,0,i)}</svg>` : i+1}</span>`; }).join('')}</div></section>
    <section class="panel"><h2>Các bạn trong vườn</h2><div class="friends">${Object.entries(PETS).map(([k, p]) => `<div class="${p.after<=nDays()?'':'lock'}">${petSvg(k)}${p.after<=nDays() ? p.name : `Còn ${p.after-nDays()} ngày học`}</div>`).join('')}</div></section>${moveBanner('Sao lưu và chuyển vườn', 'Tải tiến độ thành một tệp để cất, hoặc mang sang máy khác.', 'Mở')}`; }
  if (noteTab === 'saved') { const l = Object.keys(S.star).filter(k => S.star[k].on && WORDS[k]).sort((a,c) => S.star[c].t - S.star[a].t); b = l.length ? `<ul class="words">${l.map(k => wordLi(WORDS[k])).join('')}</ul>` : empty('Chưa có từ nào được lưu', 'Khi học từ vựng, bấm vào ngôi sao cạnh từ khó để cất vào đây.', 'chick', '#vocab', 'Đi học từ vựng'); }
  if (noteTab === 'wrong') { const l = wrongIds(); b = l.length ? `<div class="row"><a class="btn" href="#wrong">Luyện lại ${Math.min(l.length,20)} câu</a><span class="muted">Làm đúng thì câu đó tự biến mất khỏi sổ.</span></div><ul class="wrongs">${l.slice(0,40).map(id => { const q = qById(id, 1); return `<li><p>${qLabel(q)}</p><p class="a">${md(q.opts[q.a])}</p><p class="muted">${md(q.ex)}</p></li>`; }).join('')}</ul>` : empty('Sổ câu sai đang trống', 'Câu nào làm sai trong bài luyện sẽ nằm ở đây kèm lời giải.', 'frog', '#grammar', 'Đi luyện ngữ pháp'); }
  if (noteTab === 'prefs') b = `<section class="panel"><label class="fld">Các bé gọi bạn là gì?<input id="pname" maxlength="24" value="${esc(pref('name',''))}" placeholder="Tên của bạn"></label>
    <label class="fld">Tốc độ đọc<select id="prate">${[[.75,'Chậm, cho người mới'],[.9,'Vừa, gần tốc độ đề thi'],[1,'Nhanh hơn một chút']].map(([v,t]) => `<option value="${v}"${pref('rate',.9)==v?' selected':''}>${t}</option>`).join('')}</select></label>
    <label class="fld">Giọng đọc<select id="pvoice">${[['auto','Giọng thu sẵn của trang'],['browser','Giọng của máy bạn'],...(window.claude ? [['claude','Giọng Claude']] : [])].map(([v,t]) => `<option value="${v}"${pref('voice','auto')===v?' selected':''}>${t}</option>`).join('')}</select></label>
    <label class="fld">Âm thanh hiệu ứng<select id="psfx"><option value="1"${pref('sfx',true)?' selected':''}>Bật</option><option value="0"${pref('sfx',true)?'':' selected'}>Tắt</option></select></label>${noisePick()}
    <button class="btn alt" data-say="Hello! Welcome to your English garden.">${icon('speak')}Nghe thử</button>
    <p class="muted">${inAccount ? 'Tiến độ được lưu vào tài khoản của bạn, mở ở máy khác vẫn còn.' : 'Tiến độ đang được lưu trên trình duyệt này. Hãy luôn mở bằng cùng một máy và trình duyệt, và lâu lâu tải một tệp sao lưu.'} Xem ở mục <a href="#chuyen">Sao lưu vườn</a>.</p></section>
    <section class="panel"><h2>Bắt đầu lại từ đầu</h2><p>Xóa toàn bộ tiến độ, từ đã học và hoa trong vườn. Không lấy lại được.</p><button class="btn alt" data-act="reset">Xóa tiến độ</button></section>`;
  return head('lilac','Sổ tay và tiến độ','Từ đã lưu, câu đã sai và khu vườn của bạn.','cat') + `<div class="wrap"><div class="tabs" role="tablist">${T.map(([k,t]) => `<button role="tab" data-tab="${k}" aria-selected="${k===noteTab}">${t}</button>`).join('')}</div>${b}</div>`;
};

/* ---------- bốn giọng do người thật đọc ---------- */
let AQ = null; // câu đố đoán giọng: {k: vùng, v: người, c: câu, a: bạn chọn, n, ok}
const newAQ = o => { const k = Object.keys(NGUOI)[Math.floor(Math.random()*4)], l = NGUOI[k].l, c = Math.floor(Math.random()*CAU.length); AQ = {k, v: l[Math.floor(Math.random()*l.length)][0], c, a: '', n: o?.n || 0, ok: o?.ok || 0}; };
const aqBox = () => { if (!AQ) newAQ(); const q = AQ; return `<div class="listenbox"><button class="say big" data-act="aqplay" aria-label="Nghe giọng bí mật">${icon('speak')}</button><p>${q.a ? `${q.a === q.k ? 'Đúng rồi!' : 'Chưa đúng.'} Đây là giọng <b>${NGUOI[q.k].vi}</b>: <span class="en" lang="en">${esc(CAU[q.c][0])}</span>` : 'Bấm loa để nghe, rồi đoán người đọc nói giọng nước nào.'}</p></div><div class="row">${Object.entries(NGUOI).map(([k, x]) => `<button class="btn alt ${q.a ? k === q.k ? 'yes' : k === q.a ? 'no' : '' : ''}" data-aq="${k}" ${q.a ? 'disabled' : ''}>${x.vi}</button>`).join('')}${q.a ? '<button class="btn" data-act="aqnext">Câu khác</button>' : ''}</div><p class="muted" role="status">${q.n ? `Bạn đoán đúng ${q.ok} trên ${q.n} lần.` : 'Đoán sai không sao, chỉ để làm quen tai.'}</p>`; };
V.giong = () => head('lilac','Bốn giọng Mỹ, Anh, Úc, Canada','Đề TOEIC có cả bốn giọng. Ở đây người thật đọc cùng một câu, bạn nghe để thấy chỗ khác nhau.','fox',['listen','Luyện nghe']) + `<div class="wrap">
  <section class="panel"><h2>Khác nhau ở đâu?</h2><ul>${Object.values(NGUOI).map(x => `<li><b>${x.vi}:</b> ${md(x.d)}</li>`).join('')}</ul></section>
  <section><h2>Nghe cùng một câu</h2><ul class="accents">${CAU.map(([t, vi]) => `<li><p><b class="en" lang="en">${esc(t)}</b><small>${esc(vi)}</small></p><div>${Object.values(NGUOI).flatMap(x => x.l.map(([v, g]) => `<button class="acc" data-voice="${v}" data-t="${esc(t)}">${icon('speak')}${x.vi}, ${g}${x.l[0][1] === x.l[1][1] ? ' ' + (x.l.findIndex(y => y[0] === v) + 1) : ''}</button>`)).join('')}</div></li>`).join('')}</ul></section>
  <section class="panel sky"><h2>Đoán xem giọng nước nào</h2><div id="aq">${aqBox()}</div></section>
  <p class="muted">Các câu này lấy từ bộ thu âm dùng cho nghiên cứu nên hơi lạ, bạn chỉ cần để ý cách đọc. Trong bài luyện, giọng đọc là giọng máy theo bốn vùng này. <a href="#nguon">Xem nguồn</a>.</p></div>`;
V.nguon = () => head('butter','Nguồn giọng đọc và hình ảnh','Cảm ơn những người đã chia sẻ để trang này có tiếng và có hình.','chick',['guide','Hiểu về TOEIC']) + `<div class="wrap">
  <section class="panel"><h2>Giọng đọc</h2><ul><li>Giọng Mỹ và Anh trong bài học, bài luyện: giọng máy <a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro-82M</a>, giấy phép Apache 2.0.</li><li>Giọng Canada và Úc trong bài luyện: giọng máy <a href="https://github.com/rhasspy/piper">Piper</a>, bản en_GB-vctk, học từ giọng thật trong VCTK Corpus. Chưa có giọng nữ người Úc.</li><li>Người thật ở trang Bốn giọng: <a href="https://datashare.ed.ac.uk/handle/10283/3443">VCTK Corpus</a>, Đại học Edinburgh, giấy phép CC BY 4.0. Trang có cắt khoảng lặng, chỉnh độ to và nén lại.</li></ul></section>
  <section class="panel"><h2>Tiếng ồn nền</h2><p><a href="https://zenodo.org/records/1227121">DEMAND</a> của Joachim Thiemann, Nobutaka Ito và Emmanuel Vincent, giấy phép CC BY-SA 3.0. Trang cắt mỗi nơi 24 giây, vặn nhỏ và nối vòng. Ba đoạn này dùng lại được theo cùng giấy phép.</p></section>
  <section class="panel"><h2>Ảnh Part 1</h2><p>Ảnh từ <a href="https://storage.googleapis.com/openimages/web/index.html">Open Images</a>, giấy phép <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Trang chỉ thu nhỏ ảnh, không sửa nội dung. Tranh vẽ do trang tự vẽ.</p><ul class="credits">${Object.entries(PHOTOS).map(([k, [a, u]]) => `<li><img src="anh/${k}.jpg" alt="" width="76" height="57" loading="lazy" decoding="async"><a href="${u}" rel="noopener">${esc(a)}</a></li>`).join('')}</ul></section>
  <section class="panel"><h2>Từ điển</h2><p>Phát âm để chấm nói: <a href="https://github.com/cmusphinx/cmudict">CMU Pronouncing Dictionary</a>. Chính tả để chấm viết: <a href="http://wordlist.aspell.net/">SCOWL</a>.</p></section></div>`;

/* ---------- chuyển vườn: gói tiến độ thành một đoạn mã, dán ở trang khác thì gộp vào ---------- */
let MV = null, mvTurn = 0;
const mv = () => MV ||= {code:'', sum:'', part:false, said:'', paste:'', got:null, err:'', done:''};
const moveBanner = (t, p, cta = 'Chuyển vườn') => `<a class="exb mvb" href="#chuyen"><span class="cupic">${icon('move')}</span><span class="tx"><b>${t}</b><span>${p}</span></span><span class="btn">${cta}</span></a>`;
const dmy = k => k.split('-').reverse().join('/'), bkDue = () => settled && !inAccount && nDays() >= 5 && (!pref('bk', '') || pref('bk', '') < plus(-14)); // 14 ngày chưa sao lưu thì nhắc
const hasGarden = s => ['done','words','star','say','wr','days'].some(k => Object.keys(s[k]).length);
const sumOf = s => `<b>${Object.keys(s.days).length}</b> ngày học, <b>${Object.keys(s.words).length}</b> từ, <b>${Object.keys(s.done).length}</b> bài đã xong, <b>${Object.keys(s.say).length}</b> câu đã luyện nói, <b>${Object.keys(s.wr).length}</b> câu đã luyện viết`;
function pack(s) { // giờ lưu theo phút cho mã ngắn lại
  const f = (o, g) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, [Math.floor((x.t || 0) / 6e4), ...g(x)]]));
  return {e: s.e, done: f(s.done, x => [x.s]), words: f(s.words, x => [x.b, x.d]), wrong: f(s.wrong, x => [+!!x.on]), star: f(s.star, x => [+!!x.on]), say: f(s.say, x => [x.s]), wr: f(s.wr, x => x.x ? [x.s, x.x] : [x.s]), pref: f(s.pref, x => [x.v]), days: s.days};
}
function unpack(o) { // mã do người dùng dán vào nên không tin gì cả: chỉ nhận đúng mã bài, đúng kiểu, đúng khoảng
  const s = blank(), now = Date.now(), pct = v => Number.isFinite(v) ? Math.round(Math.max(0, Math.min(100, v))) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, day = /^\d{4}-\d\d-\d\d$/;
  const rows = (k, good, make) => { for (const [id, x] of Object.entries(obj(o[k]))) if (Array.isArray(x) && Number.isFinite(x[0]) && id.length < 80 && good(id)) { const y = make(x[1], x[2], id); if (y) s[k][id] = {...y, t: Math.max(0, Math.min(now, x[0] * 6e4))}; } };
  const word = id => Object.hasOwn(WORDS, id), q = (id, say) => { try { const x = qById(id, 1); return !!x && !!x.say === say && (say || x.opts.length > 1 && x.a >= 0); } catch { return false; } };
  s.e = Number.isFinite(o.e) ? Math.max(0, Math.min(now, o.e)) : 0;
  rows('done', id => id === 'guide' || !/^(mix|wrong|nlai|xlai)$/.test(id) && (isQuiz(id) || isQuiz(id + '-quiz')) && valid(id), v => ({s: pct(v)}));
  rows('words', word, (b, d) => Number.isInteger(b) && b >= 0 && b <= 6 && day.test(d) && {b, d});
  rows('star', word, on => ({on: !!on})); rows('wrong', id => q(id, false), on => ({on: !!on})); rows('say', id => q(id, true), v => ({s: pct(v)}));
  rows('wr', penId, (v, x) => ({s: pct(v), ...(typeof x === 'string' && x ? {x: x.slice(0, 2000)} : {})}));
  rows('pref', id => /^(name|rate|voice|sfx|noise|bk)$/.test(id), (v, _, id) => ({name: typeof v === 'string', rate: [.75,.9,1].includes(v), voice: ['auto','browser','claude'].includes(v), sfx: typeof v === 'boolean', noise: Object.hasOwn(NOISE, v), bk: day.test(v)})[id] && {v: id === 'name' ? v.slice(0, 24) : v});
  for (const [d, n] of Object.entries(obj(o.days))) if (day.test(d) && !isNaN(new Date(d)) && d <= plus(1) && Number.isFinite(n) && n > 0) s.days[d] = Math.min(99, Math.ceil(n));
  return s;
}
const sum32 = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
async function flow(bytes, through) {
  const r = new Blob([bytes]).stream().pipeThrough(through).getReader(), out = []; let n = 0, at = 0;
  for (;;) { const {done, value} = await r.read(); if (done) break; n += value.length; if (n > 4e6) { r.cancel(); throw new Error('big'); } out.push(value); }
  const a = new Uint8Array(n); for (const x of out) { a.set(x, at); at += x.length; } return a;
}
async function toCode(s) {
  let b = new TextEncoder().encode(JSON.stringify(pack(s))), z = 'p', t = '';
  try { b = await flow(b, new CompressionStream('deflate')); z = 'z'; } catch {}
  for (let i = 0; i < b.length; i += 8192) t += String.fromCharCode(...b.subarray(i, i + 8192));
  t = btoa(t).replace(/=+$/, ''); return `VUON1${z}=${t}=${sum32(z + t)}=`;
}
async function fromCode(raw) { // trả về {got} hoặc {err}; bỏ qua khoảng trắng và xuống dòng do ứng dụng nhắn tin thêm vào
  const t = raw.replace(/[\s\u200b-\u200d\u2060\ufeff]+/g, ''), at = t.indexOf('VUON'); if (!t) return {};
  if (at < 0) return {err: 'Đây chưa phải mã chuyển vườn. Mã luôn bắt đầu bằng chữ VUON.'};
  if (/^VUON([2-9]|1\d)/.test(t.slice(at))) return {err: 'Mã này lấy từ bản mới hơn của trang. Bạn tải lại trang này rồi dán lại nhé.'};
  const m = t.slice(at).match(/^VUON1([zp])=([A-Za-z0-9+/]+)=([a-z0-9]+)=/);
  if (!m || sum32(m[1] + m[2]) !== m[3]) return {err: 'Mã bị thiếu hoặc bị đổi vài chữ. Bạn về trang cũ, bấm sao chép lần nữa rồi dán lại cả đoạn nhé.'};
  if (m[1] === 'z' && !window.DecompressionStream) return {err: 'Trình duyệt này hơi cũ nên chưa mở được mã. Bạn dùng Chrome hoặc Edge bản mới nhé.'};
  try {
    let b = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0)); if (m[1] === 'z') b = await flow(b, new DecompressionStream('deflate'));
    const got = unpack(JSON.parse(new TextDecoder().decode(b))); return hasGarden(got) ? {got} : {err: 'Trong mã này chưa có bài học nào.'};
  } catch { return {err: 'Mình không đọc được mã này. Bạn về trang cũ lấy mã mới nhé.'}; }
}
const mvSee = m => m.err ? `<p class="mverr">${m.err}</p>` : m.got ? `<div class="mvgot"><p>${m.got.pref.name?.v ? `Vườn của <b>${esc(m.got.pref.name.v)}</b> có ` : `${m.from === 'file' ? 'Trong tệp' : 'Trong mã'} có `}${sumOf(m.got)}.</p><button class="btn" data-act="mvtake">Nhận vườn này</button></div>` : '';
V.chuyen = () => {
  const m = mv();
  return head('butter','Sao lưu, chuyển vườn','Cất bài đã học, hoa, sao, điểm nói và bài viết thành một tệp, hoặc mang sang trang khác, máy khác.','bunny') + `<div class="wrap">
  ${m.done ? `<section class="panel mvok"><h2>${m.done === 'new' ? 'Vườn đã sang tới nơi!' : 'Vườn này đã có đủ rồi'}</h2><p>${m.done === 'new' ? 'Bây giờ vườn ở đây có ' : 'Mọi thứ trong bản này đều đã có sẵn ở đây. Vườn có '}${sumOf(S)}.</p><a class="btn" href="#home">Về vườn học tiếp</a></section>` : ''}
  <section class="panel sky"><h2>Vườn đang lưu ở đâu?</h2><p>${inAccount ? 'Trong <b>tài khoản Claude</b> của bạn, và một bản trên trình duyệt này. Đăng nhập ở máy khác vẫn thấy.' : 'Chỉ trong <b>trình duyệt này, trên máy này</b>. Xóa dữ liệu duyệt web, dùng cửa sổ ẩn danh, đổi máy hay đổi trình duyệt thì sẽ không thấy vườn nữa.'}</p><p>Vườn có ${sumOf(S)}.</p></section>
  <section class="panel"><h2>Sao lưu thành tệp</h2><p>Tải tệp JSON về rồi cất vào Google Drive hay gửi cho chính mình. Nên làm hai tuần một lần.${pref('bk', '') ? ` Lần gần nhất: <b>${dmy(pref('bk', ''))}</b>.` : ''}</p><div class="row"><button class="btn" data-act="bksave">Tải tệp sao lưu</button><label class="btn alt" for="bkfile">Mở tệp sao lưu</label><input id="bkfile" type="file" accept=".json,application/json" class="skip"></div><p id="bksaid" class="muted" role="status"></p><div id="bksee" aria-live="polite">${m.from === 'file' ? mvSee(m) : ''}</div></section>
  <h2>Chuyển sang trang khác bằng mã</h2>
  <section class="panel"><h2>Bước 1: lấy mã ở trang cũ</h2><p>Mở trang cũ, vào mục này rồi bấm nút dưới đây. Vườn ở trang cũ vẫn còn nguyên.</p>
   ${m.code ? `<p>Trong mã có ${m.sum}.${m.part ? ' <b class="mverr">Chưa tải được tiến độ trong tài khoản, nên mã chỉ có phần lưu trên máy này. Bạn tải lại trang rồi lấy mã lần nữa nhé.</b>' : ''}</p><textarea id="mvcode" class="mvbox" readonly rows="4" spellcheck="false" aria-label="Mã chuyển vườn">${m.code}</textarea><div class="row"><button class="btn" data-act="mvcopy">Sao chép mã</button><span id="mvsaid" class="muted" role="status">${m.said}</span></div>` : `<button class="btn" data-act="mvgive">Lấy mã chuyển vườn</button>`}</section>
  <section class="panel"><h2>Bước 2: dán mã vào trang mới</h2><p>Mở trang mới, vào mục Sao lưu vườn, dán mã vào ô này rồi bấm nhận.</p>
   <textarea id="mvpaste" class="mvbox" rows="4" spellcheck="false" autocomplete="off" placeholder="Dán mã vào đây" aria-label="Dán mã chuyển vườn">${esc(m.paste)}</textarea><div id="mvsee" aria-live="polite">${m.from === 'file' ? '' : mvSee(m)}</div></section>
  <section class="panel"><h2>Cần biết trước khi chuyển</h2><ul><li>Hai vườn được gộp lại, không mất gì. Bài nào làm ở cả hai trang thì giữ điểm cao hơn.</li><li>Sau khi chuyển, hai trang không tự cập nhật theo nhau. Học thêm ở trang cũ thì bạn lấy mã mới và dán lại.</li><li>Bài đang làm dở không đi theo. Bạn làm xong rồi hãy lấy mã.</li><li>Tệp và mã có tên cùng bài học của bạn, nên chỉ mở trong vườn của mình.</li></ul></section></div>`;
};
async function mvGive(b) {
  b.disabled = true; b.textContent = 'Đang gói vườn...';
  for (let i = 0; i < 25 && !settled; i++) await new Promise(ok => setTimeout(ok, 200)); // chờ tiến độ trong tài khoản về máy
  if (route() !== 'chuyen') return; const m = mv();
  if (!hasGarden(S)) { paint(V.chuyen()); toast(settled ? 'Vườn này chưa có bài nào để chuyển.' : 'Chưa tải được tiến độ. Bạn tải lại trang rồi thử lại nhé.'); return; }
  const code = await toCode(S); if (route() !== 'chuyen') return;
  m.code = code; m.sum = sumOf(S); m.part = !settled; m.said = ''; const y = scrollY; paint(V.chuyen()); scrollTo(0, y); mvCopy();
}
async function mvCopy() {
  const m = mv(), a = $('#mvcode'); let ok = false; if (!a) return;
  try { await navigator.clipboard.writeText(m.code); ok = true; } catch { a.focus({preventScroll:true}); a.select(); try { ok = document.execCommand('copy'); } catch {} }
  m.said = ok ? 'Đã sao chép. Bạn sang trang mới và dán ở bước 2 nhé.' : 'Máy chưa tự sao chép được. Bạn bấm vào ô mã, nhấn Ctrl + A rồi Ctrl + C nhé.';
  if ($('#mvsaid')) $('#mvsaid').textContent = m.said; if (ok) FX.play('right');
}
async function mvRead(v) {
  const m = mv(), n = ++mvTurn; m.paste = v; m.from = 'code'; if ($('#bksee')) $('#bksee').innerHTML = ''; const x = await fromCode(v); if (n !== mvTurn || MV !== m) return; // chữ dán sau thắng chữ dán trước
  m.err = x.err || ''; m.got = x.got || null; if ($('#mvsee')) { $('#mvsee').innerHTML = mvSee(m); $('#mvsee>*')?.scrollIntoView({block:'center'}); }
}
/* tệp sao lưu: cùng nội dung với mã chuyển vườn, nhưng để dạng JSON cho dễ cất */
let dl = null; window.claude?.use('downloads').then(x => { dl = x; }, () => {});
async function bkSave(b) {
  const said = t => { if ($('#bksaid')) $('#bksaid').textContent = t; };
  if (!hasGarden(S)) return said('Vườn chưa có bài nào để sao lưu.');
  const name = `vuon-toeic-${ymd()}.json`, data = JSON.stringify({app: 'vuon-toeic', v: 1, at: ymd(), data: pack(S)}); b.disabled = true;
  try {
    if (window.claude) { if (!dl) { said('Nơi này không cho tải tệp. Bạn dùng mã ở bên dưới, sao chép rồi dán vào ghi chú để cất nhé.'); return; } await dl.save({filename: name, data}); }
    else { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([data], {type: 'application/json'})); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }
    setPref('bk', ymd()); said(`Đã tải ${name}. Bạn cất tệp này vào nơi an toàn nhé.`); FX.play('right');
  } catch (e) { said(e?.code === 'declined' ? 'Bạn chưa đồng ý tải nên chưa có tệp nào được lưu.' : 'Chưa tải được tệp. Bạn thử lại, hoặc dùng mã ở bên dưới nhé.'); }
  finally { b.disabled = false; }
}
async function bkRead(inp) {
  const f = inp.files?.[0], m = mv(), n = ++mvTurn; if (!f) return; m.from = 'file'; m.got = null; m.err = '';
  try { if (f.size > 8e6) throw 0; const o = JSON.parse(await f.text()); if (o?.app !== 'vuon-toeic' || !o.data) throw 0; if (o.v > 1) m.err = 'Tệp này lấy từ bản mới hơn của trang. Bạn tải lại trang rồi mở lại nhé.'; else { const got = unpack(o.data); if (hasGarden(got)) m.got = got; else m.err = 'Trong tệp này chưa có bài học nào.'; } }
  catch { m.err = 'Đây không phải tệp sao lưu của Vườn TOEIC, hoặc tệp đã bị hỏng.'; }
  if (n !== mvTurn || MV !== m) return; inp.value = ''; if ($('#mvsee')) $('#mvsee').innerHTML = ''; if ($('#bksee')) { $('#bksee').innerHTML = mvSee(m); $('#bksee>*')?.scrollIntoView({block:'center'}); }
}
function mvTake() {
  const m = mv(); if (!m.got) return;
  const e = Math.max(S.e, m.got.e), mine = {...S, e}, all = merge(mine, {...m.got, e}); // cùng mốc e thì merge() gộp cả hai bên
  m.done = canon(all) === canon(mine) ? 'same' : 'new'; S = all; m.got = null; m.paste = m.err = m.code = ''; mvTurn++; save(); paint(V.chuyen()); chrome(); scrollTo(0, 0);
  if (m.done === 'new') { FX.play('win'); FX.rain(2600); }
}
const empty = (h, p, k, href, cta) => `<div class="empty">${petSvg(k)}<div style="flex:1"><h3>${h}</h3><p class="muted" style="margin-bottom:12px">${p}</p><a class="btn" href="${href}">${cta}</a></div></div>`;

/* ---------- câu hỏi: mọi câu dựng lại được từ mã id + seed ---------- */
function rng(str) { let h = 1779033703; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
const shuffle = (a, r) => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(r()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const L4 = 'ABCD';
// các nghĩa của một từ, bỏ phần trong ngoặc; hai từ trùng dù chỉ một nghĩa thì không đứng chung một câu hỏi
const senses = w => w.vi.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;]/).map(x => x.trim()).filter(Boolean), clash = (a, b) => { const l = senses(b); return senses(a).some(m => l.includes(m)); };
function qById(id, seed) {
  const r = rng(seed + ':' + id), mix = (o, why) => { const c = optsOf(o), s = /^\[\d\]$/.test(c[0]) ? [...c].sort() : shuffle(c, r); return {opts: s, a: s.indexOf(c[0]), ...(why ? {why: s.map(x => why[c.indexOf(x)] || '')} : {})}; }; // câu chèn vào chỗ [1]…[4] thì giữ thứ tự
  if (/^f\d/.test(id)) return fullQ(id, mix);
  if (id[0] === 'n' || id[0] === 'k') return sayQ(id);
  if (/^[xby]/.test(id)) return penQ(id, r);
  if (id[0] === 'w') { // từ vựng
    const [, wid, ty] = id.split('~'), w = WORDS[wid], T = byId(TOPICS, w.topic), pool = shuffle(T.words.filter(x => x.id !== wid && !clash(x, w)), r).reduce((l, x) => l.length < 3 && !l.some(y => clash(x, y)) ? [...l, x] : l, []), f = ty === '1' ? 'en' : 'vi';
    return {id, w, ...mix([w[f], ...pool.map(x => x[f])], ['', ...pool.map(x => ty === '1' ? `\`${x.en}\` nghĩa là "${x.vi}"` : `đó là nghĩa của \`${x.en}\``)]), sub: ['Từ này nghĩa là gì?','Chọn từ tiếng Anh đúng','Nghe và chọn nghĩa'][ty], ask: ty === '2' ? '' : ty === '1' ? esc(w.vi) : `<span class="en" lang="en">${w.en}</span>`, audio: ty === '1' ? null : [['W', w.en]], hint: ty === '2', ex: `\`${w.en}\` /${w.ipa}/: ${w.vi}.`, tr: `${w.ex} (${w.exVi})`, after: w.en};
  }
  if (id[0] === 'd') { const w = WORDS[id.slice(2)]; return {id, dict: w.ex, tr: w.exVi, audio: [['W', w.ex]], sub: 'Nghe rồi gõ lại câu bạn nghe được', opts: [], ex: ''}; }
  if (/^[gs]-/.test(id)) { const n = id.lastIndexOf('.'), l = byId(id[0]==='g'?GRAMMAR:SOUNDS, id.slice(2,n)), q = l.q[+id.slice(n+1)];
    return id[0] === 'g' ? {id, ask: md(q[0]).replace('___','<u>&emsp;&emsp;</u>'), sub: /___/.test(q[0]) ? 'Chọn từ điền vào chỗ trống' : '', ...mix(q[1]), ex: q[2], fill: q[0]} : {id, sub: q[3] || 'Nghe và chọn từ bạn nghe được', audio: [['W', q[0].length === 1 ? q[0] + '.' : q[0]]], hint: true, ...mix(q[1]), ex: q[2]}; }
  const [pp, a, b] = id.split('.'), p = +pp[1], i = +a, base = {id, part: p};
  if (p === 1) return pic1(base, P1[i], vox1(i), mix);
  if (p === 2) return ask2(base, P2[i], DUO[i % 12], mix, ['', ...WHY2[i]]);
  if (p === 3 || p === 4) { const g = (p===3?P3:P4)[i], q = g.q[+b]; return {...base, group: pp+a, ask: esc(q[0]), sub: `${g.t}, câu ${+b+1} trên 3`, ...mix(q[1]), ...talkOf(g, voxWho('', i)), ex: q[2]}; }
  if (p === 5) { const q = P5[i]; return {...base, ask: md(q[0]).replace('___','<u>&emsp;&emsp;</u>'), sub: 'Chọn từ điền vào chỗ trống', ...mix(q[1], ['', ...WHY5[i]]), ex: q[2], tr: q[3], fill: q[0], gram: GR5[i]}; }
  if (p === 6) { const g = P6[i], q = g.q[+b]; return {...base, group: pp+a, passage: esc(g.text).replace(/\[\[(\d)\]\]/g, (_, n) => `<span class="gap ${n==+b+1?'now':''}">(${n})</span>`), pvi: g.vi, ask: `Chọn đáp án cho chỗ trống (${+b+1})`, sub: `${g.kind}: ${g.t}`, ...mix(q[0]), ex: q[1]}; }
  const g = P7[i], q = g.q[+b]; return {...base, group: pp+a, passage: esc(g.text), pvi: g.vi, ask: esc(q[0]), sub: `${g.kind}, câu ${+b+1} trên ${g.q.length}`, ...mix(q[1]), ex: q[2]};
}
const sexOf = v => VOX[v][1] === 'nữ' ? 'W' : 'M', voxVi = l => [...new Set(l)].map(v => `${VOX[v][1]} ${VOX[v][0]}`).join(', ');
const pic1 = (base, q, v, mix) => { const m = mix(q.o, q.vis?.map((x, i) => i ? `nghĩa là "${x}"` : '')); return {...base, img: q.img, sub: 'Nghe bốn câu và chọn câu tả đúng tranh', ...m, audio: m.opts.flatMap((o, n) => [[sexOf(v), L4[n] + '.', v, 120], [sexOf(v), o, v, 650]]), blind: true, vox: [v], ex: q.ex, tr: q.vi}; };
const ask2 = (base, q, [x, y], mix, why) => { const m = mix(q[1], why); return {...base, sub: 'Nghe câu hỏi và chọn câu trả lời phù hợp', ...m, audio: [[sexOf(x), q[0], x, 900], ...m.opts.flatMap((o, n) => [[sexOf(y), L4[n] + '.', y, 120], [sexOf(y), o, y, 650]])], blind: true, heard: q[0], vox: [x, y], ex: q[2], tr: q[3]}; };
const talkOf = (g, w) => ({audio: g.lines.map(l => [l[0], l[1], w[l[0]], 380]), lines: g.lines, vox: g.lines.map(l => w[l[0]]), graph: g.graph || null});
const gapText = (t, now) => esc(t).replace(/\[\[(\d)\]\]/g, (_, n) => `<span class="gap ${+n === now ? 'now' : ''}">(${n})</span>`);
const FNO = {1:1, 2:7, 3:32, 4:71, 5:101, 6:131, 7:147};
function fullQ(id, mix) { // câu của đề đầy đủ: f<đề>.<part>.<bài>.<câu>
  const [n, p, a, b = 0] = id.slice(1).split('.').map(Number), F = readFull(n), list = F['p' + p], g = list[a], grp = p === 3 || p > 5 || p === 4;
  const no = FNO[p] + (grp ? list.slice(0, a).reduce((t, x) => t + x.q.length, 0) + b : a), base = {id, part: p, full: n, no};
  if (p === 1) return pic1(base, g, vox1(a + n), mix);
  if (p === 2) return ask2(base, g, DUO[(a + n * 5) % 12], mix);
  if (p === 5) return {...base, ask: md(g[0]).replace('___','<u>&emsp;&emsp;</u>'), sub: 'Chọn từ điền vào chỗ trống', ...mix(g[1]), ex: g[2], tr: g[3], fill: g[0], gram: GRF[n][a]};
  const q = g.q[b]; if (!q) throw new Error('id');
  if (p < 5) return {...base, group: `f${n}.${p}.${a}`, ask: esc(q[0]), qvi: q[3], sub: `${g.t}, câu ${b+1} trên ${g.q.length}`, ...mix(q[1]), ...talkOf(g, voxWho(g.voice.split('-').at(-1), a + n)), ex: q[2]};
  const docs = g.docs.map(d => [g.docs.length > 1 || p === 7 ? d.k : '', p === 6 ? gapText(d.x, b + 1) : esc(d.x)]);
  if (p === 6) return {...base, group: `f${n}.6.${a}`, docs, pvi: g.vi, ask: `Chọn đáp án cho chỗ trống (${b+1})`, sub: `${g.kind}: ${g.t}`, ...mix(q[0]), ex: q[1]};
  return {...base, group: `f${n}.7.${a}`, docs, pvi: g.vi, ask: esc(q[0]), qvi: q[3], sub: `${g.t}, câu ${b+1} trên ${g.q.length}`, ...mix(q[1]), ex: q[2]};
}
const cauId = k => k.slice(4).replace(/-/g, '.');
const papers = q => q.docs ? q.docs.map(([k, x]) => `<div class="paper ${q.part===6?'mint':'peach'}" lang="en">${k ? `<b class="dk" lang="vi">${k}</b>` : ''}${x}</div>`).join('') : q.passage ? `<div class="paper ${q.part===6?'mint':'peach'}" lang="en">${q.passage}</div>` : '';
const graphTable = q => q.graph ? `<div class="scroll graph"><table lang="en"><thead><tr>${q.graph[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${q.graph.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const picOf = (q, cls = '') => q.img.startsWith('anh:') ? `<img class="scene photo ${cls}" src="anh/${q.img.slice(4)}.jpg" alt="Ảnh Part 1" width="760" height="570" decoding="async">` : scene(q.img);
const photoBy = q => { const c = q.img?.startsWith('anh:') && PHOTOS[q.img.slice(4)]; return c ? `<p class="by">Ảnh: <a href="${c[1]}" rel="noopener">${esc(c[0])}</a>, CC BY 2.0</p>` : ''; };
const qLabel = q => q.pen ? penLabel(q) : q.say ? `<b class="en" lang="en">${esc(q.say === 'free' ? q.img ? 'Describe the picture.' : q.q.q : q.text)}</b>` : q.img ? `<span class="muted">Part 1</span> ${esc(q.tr)}` : q.heard ? `<b class="en" lang="en">${esc(q.heard)}</b>` : q.dict ? `<b class="en" lang="en">${esc(q.dict)}</b>` : q.ask || (q.audio ? `Nghe: <b class="en" lang="en">${esc(q.w ? q.w.en : q.audio[0][1])}</b>` : '');
const wrongIds = () => Object.keys(S.wrong).filter(k => S.wrong[k].on).sort((a,b) => S.wrong[b].t - S.wrong[a].t);
const fids = (n, p, from = 0, to = 99) => readFull(n)['p' + p].flatMap((g, i) => i < from || i >= to ? [] : g.q ? seq(g.q.length, j => `f${n}.${p}.${i}.${j}`) : [`f${n}.${p}.${i}`]);
function idsFor(key, seed) {
  const r = rng(seed + key), [k, a, b] = key.split('-');
  if (k === 'g' || k === 's') return seq(6, i => `${key}.${i}`);
  if (k === 'v') { const ws = byId(TOPICS, a).words.slice((b-1)*6, b*6); return shuffle(ws, r).map((w, i) => `w~${w.id}~${i%3}`); }
  if (k === 'd') return shuffle(byId(TOPICS, a).words, r).slice(0,6).map(w => 'd~' + w.id);
  if (k === 'n') return byId(TOPICS, a).words.slice((b-1)*6, b*6).flatMap(w => ['nw~' + w.id, 'nc~' + w.id]);
  if (k === 'ns') return DRILLS[key.slice(3)].map((_, i) => `nd~${key.slice(3)}~${i}`);
  if (k === 'nlai') return weakSay().slice(0,12);
  if (k === 'xlai') return weakPen().slice(0,10);
  if (k === 'b') return byId(WLESSONS, a).q.map((_, i) => `b~${a}~${i}`);
  if (k === 'x') return byId(TOPICS, a).words.slice((b-1)*6, b*6).map(w => 'x~' + w.id);
  if (k[0] === 'y') { const n = WTASKS[k[1]].n; return seq(n, i => `${k}~${(a-1)*n+i}`); }
  if (k[0] === 'k') { const g = a - 1; return [seq(2, i => `kr~${g*2+i}`), seq(2, i => `kp~${g*2+i}`), seq(3, i => `kq~${g*3+i}`), seq(3, i => `ki~${g}~${i}`), seq(2, i => `ko~${g*2+i}`)][k[1]-1]; }
  if (k === 'mix') return shuffle(Object.keys(S.words).filter(w => WORDS[w]), r).slice(0,12).map((w, i) => `w~${w}~${i%3}`);
  if (k === 'c') { const ws = TOPICS.filter(t => t.stage == a).flatMap(t => t.words), gs = GRAMMAR.filter(g => a == 8 ? g.stage > 4 : g.stage == a).flatMap(g => seq(6, i => `g-${g.id}.${i}`)); return [...shuffle(ws, r).slice(0,10).map((w, i) => `w~${w.id}~${i%3}`), ...shuffle(gs, r).slice(0,10), ...sayWrite(ws, r).slice(0,6)]; }
  if (k === 'wrong') return wrongIds().slice(0,20);
  if (k === 'cau') { const id = cauId(key), g = id.split('.'), n = /^f/.test(id) ? 4 : 3; if (g.length < n) return [id]; const f = /^f/.test(id) ? readFull(+id[1])['p' + g[1]][g[2]] : {3:P3, 4:P4, 6:P6, 7:P7}[id[1]][g[1]]; return seq(f.q.length, i => [...g.slice(0, -1), i].join('.')); }
  if (k === 'full' || k === 'fn' || k === 'fd') return (k === 'fn' ? [1,2,3,4] : k === 'fd' ? [5,6,7] : [1,2,3,4,5,6,7]).flatMap(p => fids(+a, p));
  if (k === 'fp') { const [, n, p, x] = key.split('-').map(Number); return fids(n, p, ...FSETS[p][x-1]); }
  if (k === 'week') return weekIds(a, r);
  if (k === 'test') return ['p1.6','p1.7', ...seq(6, i => `p2.${20+i}`), ...seq(3, i => `p3.4.${i}`), ...seq(3, i => `p4.3.${i}`), ...seq(8, i => `p5.${30+i}`), ...seq(4, i => `p6.2.${i}`), ...seq(3, i => `p7.4.${i}`), ...seq(3, i => `p7.5.${i}`), 'nc~meeting.0', 'kr~14', 'kp~11', 'kq~15', 'ki~2~0', 'x~office.1', 'x~travel.2', 'x~hotel.3', 'y1~26', 'y2~14'];
  const p = +k[1], st = SETS[p];
  if (Array.isArray(st)) return seq(st[a-1][1]-st[a-1][0], i => `p${p}.${st[a-1][0]+i}`);
  return seq({3:P3,4:P4,6:P6,7:P7}[p][a-1].q.length, i => `p${p}.${a-1}.${i}`);
}

/* ---------- phần Nói: đọc to, máy nghe, chấm % ---------- */
const PASS = 80, TRIES = 3; // từ 80% là đạt; đọc 3 lần chưa đạt thì được để dành, qua câu tiếp
const isSay = k => /^(n-|ns-|k\d-|nlai$)/.test(k);
let mic = null, miss = '', last = null, blocked = false; // mic: đang nghe; miss: vì sao chưa nghe được; last: lần đọc vừa xong; blocked: máy không cho dùng micro
function sayQ(id) {
  const [k, a, b] = id.split('~'), base = {id, opts: [], ex: ''}, w = WORDS[a], free = (q, x) => ({...base, say: 'free', q, audio: q.q ? [['M', q.q]] : null, sec: q.sec || 30, ...x}), read = (say, text, vi, sec, x) => ({...base, say, text, vi, sec, audio: [['W', text]], ...x});
  if (k === 'nw') return read('word', w.en, w.vi, 7, {ipa: w.ipa, topic: w.topic, sub: 'Đọc to từ này'});
  if (k === 'nc') return read('sent', w.ex, w.exVi, 14, {sub: 'Đọc to cả câu'});
  if (k === 'nd') { const d = DRILLS[a][b], s = /[.?!]$/.test(d.en); return read(s ? 'sent' : 'word', d.en, d.vi, s ? 14 : 7, {ipa: s ? '' : d.ipa || EAR.ipa(EAR.words(d.en).map(x => x.p).join('')), sub: s ? 'Đọc to cả câu' : 'Đọc to từ này'}); }
  if (k === 'kr') { const p = READS[a]; return read('read', p.x, p.vi, 45, {t: p.t, sub: `Đọc to đoạn văn: ${p.t}`}); }
  if (k === 'kp') return free(PICS[a], {img: PICS[a].img, sub: 'Nhìn tranh và nói những gì bạn thấy, ít nhất hai câu'});
  if (k === 'kq') return free(ASKS[a], {sub: `Trả lời câu hỏi: ${ASKS[a].t}`});
  if (k === 'ki') return free(INFOS[a].q[b], {info: INFOS[a], sub: 'Xem bảng rồi trả lời câu hỏi'});
  return free(OPINIONS[a], {sub: `Nêu ý kiến: ${OPINIONS[a].t}`});
}
const weakSay = () => Object.keys(S.say).filter(id => S.say[id].s < PASS && (/^n[wc]~/.test(id) ? WORDS[id.slice(3)] : /^nd~/.test(id) ? DRILLS[id.split('~')[1]] : true)).sort((a, b) => S.say[b].t - S.say[a].t);
const grade = (q, a) => q.say === 'free' ? EAR.free(q.q, [{t: a.h}]) : EAR.readOne(q.text, a.h, a.c, a.k); // chấm lại từ chữ đã lưu, dùng sau khi tải lại trang
const band = s => s === null ? '' : s >= PASS ? 'g' : s >= 40 ? 'm' : 'r';
const paintWords = (q, r) => EAR.marks(q.text, r.R).map(m => `<span class="${band(m.s)}">${esc(m.t)}</span>`).join(' ');
const NOMIC = /none|not-allowed|network|audio-capture|language/;
const mayPass = i => right(Z.qs[i], i) || (Z.tr[i] || 0) >= TRIES || !Z.qs[i].pen && (!EAR.engine() || blocked);
const OPEN = 'Bạn mở trang này bằng <b>Chrome</b> hoặc <b>Edge</b> trên máy tính, hoặc Chrome trên điện thoại Android. Trong ứng dụng Claude trên điện thoại, micro chưa dùng được.';
const whyMiss = c => ({
  none: `Trình duyệt này chưa có phần nghe giọng nói nên chưa chấm được. ${OPEN}`,
  'not-allowed': EAR.other ? 'Mình đổi sang cách nghe khác. Bạn bấm micro thêm một lần nữa nhé.' : `Micro chưa được bật. Nếu bạn vừa bấm cho phép, trang có thể tự tải lại, rồi bạn bấm micro lần nữa. Nếu lỡ bấm chặn, hãy bấm biểu tượng cạnh địa chỉ trang web và cho phép Micro. ${OPEN}`,
  'audio-capture': 'Không tìm thấy micro. Bạn kiểm tra tai nghe hoặc micro đã cắm chưa rồi thử lại.',
  network: EAR.other ? 'Mình đổi sang cách nghe khác. Bạn bấm micro thêm một lần nữa nhé.' : `Phần nghe giọng nói không kết nối được. Kiểm tra mạng rồi thử lại. ${OPEN}`,
  dismissed: 'Bạn chưa cho phép dùng micro. Bấm micro lần nữa rồi chọn cho phép nhé.', busy: 'Micro đang bận. Bạn đợi vài giây rồi thử lại nhé.'
}[c] || 'Mình chưa nghe thấy gì. Bạn nói to hơn, gần micro hơn rồi thử lại nhé.');
const quitMic = () => { if (mic) { mic.abort(); mic = null; } clearInterval(micT); };
const hush = () => { token++; hushFile(); $$('.on[data-say],.on[data-qsay],.on[data-voice],.on[data-act]').forEach(b => b.classList.remove('on')); try { synth?.cancel(); tts?.stop(); } catch {} };
let micT = 0;
function hear(o, box, label) { // bật micro, hiện chữ máy đang nghe ngay trên trang
  let ended = false; const b = $(box), say = t => { const l = $(label); if (l) l.textContent = t; }, off = f => x => { ended = true; mic = null; clearInterval(micT); f(x); };
  hush(); b.classList.add('on'); b.setAttribute('aria-label', 'Bấm khi đọc xong'); say('Đang bật micro...');
  const c = EAR.listen({long: o.long, sec: o.sec, live: () => say(o.long ? 'Đang nghe. Nói xong thì bấm nút vuông.' : 'Đang nghe, bạn đọc đi...'), text: t => { if (t) say(t); }, done: off(o.done), fail: off(o.fail)});
  if (ended) return; mic = c;
  const t0 = Date.now(), f = () => { const l = $('#mleft'); if (l) l.textContent = `Còn ${Math.max(0, Math.ceil(o.sec - (Date.now() - t0) / 1000))} giây`; }; if (o.long) { f(); micT = setInterval(f, 500); }
}
function talk() {
  if (mic) return mic.stop();
  const i = Z.i, q = Z.qs[i], long = q.say === 'read' || q.say === 'free'; miss = '';
  if (Z.test && (Z.tr[i] || 0) >= 2) return;
  hear({long, sec: long ? (Z.test ? q.sec : Math.min(90, q.sec * 2)) : q.sec, done: alts => {
    blocked = false;
    const r = q.say === 'free' ? EAR.free(q.q, alts) : EAR.read(q.text, alts), a = Z.ans[i], was = right(q, i);
    last = {id: q.id, i, r}; Z.tr[i] = (Z.tr[i] || 0) + 1;
    if (!a || r.s >= a.s) Z.ans[i] = {s: r.s, h: r.h, c: r.c || 0, k: r.k || 0};
    const o = S.say[q.id]; S.say[q.id] = {s: Math.max(r.s, o?.s || 0), t: Date.now()}; save(); keep(); drawQuiz();
    if (Z.test) { FX.play('tap'); return; }
    if (r.s >= PASS) { FX.play('right', was ? 0 : combo(i)); FX.at($('.bigpct'), r.s >= 95 ? 24 : 14, 260); } else FX.play('wrong');
    $('.sayres').scrollIntoView({block: 'nearest', behavior: FX.calm() ? 'auto' : 'smooth'}); $('.sayres h3').focus({preventScroll: true});
  }, fail: c => { miss = c || 'no-speech'; blocked = NOMIC.test(miss) && !EAR.other; drawQuiz(); $('.missed')?.scrollIntoView({block: 'nearest'}); }}, '#micb', '#live');
}
function micTest() {
  if (mic) return mic.stop();
  const out = h => { const l = $('#mtx'); if (l) l.innerHTML = h; $('#mtb')?.classList.remove('on'); };
  hear({sec: 6, done: a => { out(`<b>Micro chạy tốt!</b> Máy nghe được: “${esc(a[0].t)}”.`); FX.play('right'); FX.at($('#mtb'), 12, 220); }, fail: c => out(whyMiss(c))}, '#mtb', '#mtx');
}
const micPanel = p => `<section class="panel mictest"><button id="mtb" class="micb sm" data-act="mictest" aria-label="Thử micro">${icon('mic')}<i></i></button><div><h2>Thử micro</h2><p id="mtx" role="status">${EAR.engine() || window.claude ? `${p} Bấm micro rồi nói “Hello”.` : whyMiss('none')}</p></div></section>`;
let player = null;
function replay(b) { try { player?.pause(); hush(); player = new Audio(EAR.voice); b.classList.add('on'); player.onended = player.onpause = () => b.classList.remove('on'); player.play().catch(() => b.classList.remove('on')); } catch {} }
const talkBar = s => `<div class="pct"><div class="track ${band(s)}" role="img" aria-label="${s} phần trăm"><i style="width:${s}%"></i></div><div class="marks"><span style="left:${PASS}%">${PASS}% là đạt</span></div></div>`;
function sayView(q, i) {
  const A = Z.ans[i], n = Z.tr[i] || 0, T = Z.test, r = last?.id === q.id && last.i === i ? last.r : A ? grade(q, A) : null, ok = right(q, i), free = q.say === 'free', show = r && !T, F = q.q;
  const ear = T && !free ? '' : `<button class="say" data-qsay aria-label="Nghe mẫu">${icon('speak')}</button><button class="say" data-qsay="slow" aria-label="Nghe mẫu thật chậm">${icon('slow')}</button>`;
  let h = `<p class="sub">${esc(q.sub)}</p>`;
  if (T && Z.nosay) return h + `<div class="empty"><div style="flex:1"><h3>Đang bỏ qua phần Nói</h3><p class="muted" style="margin-bottom:12px">Các câu nói không tính vào điểm của đề này.</p><button class="btn alt" data-act="nosay">Làm lại phần Nói</button></div></div>`;
  if (q.say === 'word') h += `<div class="card slim">${q.topic ? topicIcon(q.topic) : ''}<h1 lang="en">${esc(q.text)}</h1><div class="row" style="justify-content:center">${ear}${T ? '' : `<span class="ipa" style="font-size:18px">/${esc(q.ipa)}/</span>`}</div><p class="mean">${esc(q.vi)}</p></div>`;
  else if (q.say === 'sent') h += `<div class="card slim"><p class="bigline" lang="en">${show ? paintWords(q, r) : esc(q.text)}</p><div class="row" style="justify-content:center">${ear}</div><p class="muted">${esc(q.vi)}</p></div>`;
  else if (q.say === 'read') h += `<div class="paper mint readme" lang="en">${show ? paintWords(q, r) : esc(q.text)}</div>${T ? '' : `<div class="row">${ear}<span class="muted">Nghe mẫu trước, rồi đọc theo từng cụm.</span></div><details><summary>Xem bản dịch</summary><p>${esc(q.vi)}</p></details>`}`;
  else {
    if (q.img) h += scene(q.img).replace('Tranh Part 1', 'Tranh để tả');
    if (q.info) h += `<div class="paper lilac info" lang="en"><b>${esc(q.info.title)}</b><span>${esc(q.info.place)}</span><table><tbody>${q.info.rows.map(x => `<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join('')}</tbody></table></div>`;
    if (F.q) h += `<div class="listenbox">${ear}<p><span class="en" lang="en">${esc(F.q)}</span>${T ? '' : `<br><small>${esc(F.qvi)}</small>`}</p></div>`;
    if (!T) h += `<div class="ideas"><p><b>Nói được ${F.need} ý trong các ý này là đủ</b>, và dùng ít nhất ${F.min} từ.</p><ul>${F.ideas.map((x, j) => `<li class="${r ? r.hit[j] ? 'g' : 'o' : ''}">${icon(r?.hit[j] ? 'check' : 'next')}<span>${esc(x[0])} <b class="en" lang="en">${esc(x[1])}</b></span></li>`).join('')}</ul></div>`;
  }
  // kết quả lần đọc vừa xong
  if (show) {
    const t = free ? [] : EAR.tips(r.R), good = r.s >= PASS, v = r.s >= 95 ? 'Tuyệt vời, rõ từng âm!' : good ? t.length ? 'Đạt rồi! Sửa thêm chỗ này nữa nhé' : 'Đạt rồi, bạn đọc rõ lắm!' : r.s >= 40 ? 'Gần được rồi, đọc lại nhé' : 'Chưa rõ, nghe mẫu rồi thử lại';
    const v2 = free ? good ? 'Đạt rồi, đủ ý và dễ hiểu!' : r.s >= 40 ? 'Gần đủ rồi, thêm ý nữa nhé' : 'Còn ít quá, thử theo câu mẫu nhé' : v;
    h += `<div class="sayres ${band(r.s)} pop" role="status">${petSvg(PK[(Z.seed + i*7 + n) % PK.length], {mood: good ? 'happy' : 'smile', up: good})}<div><h3 tabindex="-1">${v2}</h3><p class="bigpct"><b>${r.s}%</b> / 100%</p></div>${talkBar(r.s)}<div class="say2">
     <p>Máy nghe được: <b class="en" lang="en">“${esc(r.h)}”</b>${free ? ` <span class="muted">(${r.n} từ, ${r.hit.filter(Boolean).length} ý)</span>` : ''}</p>${t.length ? `<ul class="tips">${t.map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
     ${n === 1 || r.s < PASS ? '<p class="by">Điểm này do máy nhận giọng nói chấm. Máy có lúc nghe nhầm và chưa chấm trọng âm, ngữ điệu.</p>' : ''}${EAR.voice && last ? `<button class="btn alt" data-act="playme">${icon('listen')}Nghe lại giọng mình</button>` : ''}</div></div>`;
  }
  if (free && !T) h += `<details ${show ? 'open' : ''}><summary>Xem câu trả lời mẫu</summary><div class="eg">${sayBtn(F.a)}<span><b lang="en">${esc(F.a)}</b><small>${esc(F.vi)}</small></span></div></details>`;
  if (miss) h += `<div class="note missed" role="alert">${petFace('bear')}<p>${whyMiss(miss)}</p></div>`;
  if (T && A) h += `<div class="fb" role="status"><div><h3>Đã ghi lại câu nói của bạn</h3><p>Máy nghe được: <b class="en" lang="en">“${esc(r.h)}”</b></p></div></div>`;
  // nút micro
  const used = T && n >= 2, eng = EAR.engine() || window.claude;
  if (eng && !used) h += `<div class="micbox ${ok && !T ? 'done' : ''}"><button id="micb" class="micb" data-act="mic" aria-label="${A ? 'Đọc lại' : 'Bấm để nói'}">${icon('mic')}<i></i></button><p id="live">${T ? A ? 'Bấm micro để nói lại, còn 1 lần. Mình lấy lần tốt hơn.' : 'Bấm micro rồi nói. Mỗi câu được nói 2 lần.' : ok ? 'Muốn điểm cao hơn thì đọc lại nhé.' : A ? 'Nghe mẫu, rồi bấm micro đọc lại.' : 'Bấm micro rồi đọc to.'}</p>${free || q.say === 'read' ? `<span id="mleft">${T ? q.sec : Math.min(90, q.sec * 2)} giây</span>` : ''}</div>`;
  else if (!eng && !miss) h += `<div class="note missed">${petFace('bear')}<p>${whyMiss('none')}</p></div>`;
  if (T) return h + (Object.keys(Z.ans).some(j => Z.qs[j].say) ? '' : `<button class="crumb" data-act="nosay">Không có micro? Bỏ phần Nói, không tính điểm</button>`);
  const end = i === Z.qs.length - 1, nx = end ? 'Xem kết quả' : 'Câu tiếp theo';
  if (!Z.gate) return h + (A ? `<div class="passrow"><button class="btn" data-act="next" id="nextb">${nx}</button></div>` : `<button class="crumb" data-act="nosay">Không có micro? Bỏ phần Nói, không tính điểm</button>`);
  return h + '<div class="passrow">' + (ok ? `<button class="btn" data-act="next" id="nextb">${nx}</button>` : mayPass(i) ? `<button class="btn alt" data-act="next" id="nextb">${n >= TRIES ? 'Để dành luyện sau, ' + (end ? 'xem kết quả' : 'qua câu tiếp') : end ? 'Kết thúc' : 'Qua câu tiếp, không chấm điểm'}</button>` : `<button class="btn" disabled>${nx}</button><p class="muted">Đạt ${PASS}% để qua câu tiếp. ${n ? `Bạn đã đọc ${n} lần, sau ${TRIES} lần chưa đạt thì được để dành luyện sau.` : ''}</p>`) + '</div>';
}
function sayScores() { // bảng điểm từng câu nói ở màn kết quả
  const l = Z.qs.map((q, i) => [q, Z.ans[i]]).filter(([q]) => q.say); if (!l.length || Z.nosay) return '';
  const a = l.filter(x => x[1]), avg = a.length ? Math.round(a.reduce((x, y) => x + y[1].s, 0) / a.length) : 0;
  return `<section class="panel"><h2>Điểm phát âm và nói</h2>${Z.gate ? '' : `<p>Trung bình <b>${avg}%</b> trên 100%. Từ ${PASS}% là đạt.</p>`}<ul class="scores">${l.map(([q, r]) => `<li>${sayBtn(q.say === 'free' ? q.q.a : q.text)}<span>${qLabel(q)}</span><b class="badge ${band(r ? r.s : null)}">${r ? r.s + '%' : 'Chưa nói'}</b></li>`).join('')}</ul></section>`;
}
function sayFix(q, i) { // lời giải cho câu nói chưa đạt
  const a = Z.ans[i], r = a && grade(q, a), free = q.say === 'free', t = r && !free ? EAR.tips(r.R) : [];
  return `<li><p>${Z.test ? '<span class="muted">Nói.</span> ' : ''}${qLabel(q)}</p><p class="y">${a ? `${a.s}%. Máy nghe được: “${esc(a.h)}”` : 'Bạn chưa nói câu này'}</p>${free ? `<p class="a">Câu mẫu: <span lang="en">${esc(q.q.a)}</span></p><p class="muted">${esc(q.q.vi)}</p>` : `<p class="muted">${esc(q.vi)}</p>`}${t.length ? `<ul class="tips">${t.map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}</li>`;
}
function typed(d) { Z.typed = d.value; if (Z.test) { const v = d.value.trim(); if (v) Z.ans[Z.i] = v; else delete Z.ans[Z.i]; keep(); $('#nums').innerHTML = nums(); } }
const byStage = f => { const now = DAYS[curDay()].stage; return STAGES.map(s => `<details class="stagebox ${s.c}" ${s.id === now ? 'open' : ''}><summary><b>Chặng ${s.id}: ${s.vi}</b><span>${TOPICS.filter(t => t.stage === s.id).length} chủ đề</span></summary><div class="saytopics">${TOPICS.filter(t => t.stage === s.id).map(t => `<div class="${s.c}">${topicIcon(t.id)}<div><b>${t.vi}</b><p>${f(t)}</p></div></div>`).join('')}</div></details>`).join(''); }; // hơn trăm chủ đề nên chỉ mở sẵn chặng đang học
V.speak = () => {
  const ids = Object.keys(S.say), good = ids.filter(k => S.say[k].s >= PASS).length, weak = weakSay(), pill = (k, t) => { const d = S.done[k]; return `<a href="#${k}" class="${d ? 'ok' : ''}">${t}${d ? ` <b>${d.s}%</b>` : ''}</a>`; };
  return head('mint', 'Luyện nói', `Đọc to vào micro, máy nghe và chấm từ 0 đến 100%. Đạt ${PASS}% thì qua câu tiếp theo.${ids.length ? ` Bạn đã đạt ${good} trên ${ids.length} câu từng đọc.` : ''}`, 'fox') + `<div class="wrap">${speakBanner()}
  <div class="cols even">${micPanel('Lần đầu trình duyệt sẽ hỏi, bạn chọn cho phép.')}<section class="panel"><h2>Thang điểm</h2><div class="scale"><span class="r" style="flex:40">Dưới 40%<small>chưa rõ</small></span><span class="m" style="flex:40">40–79%<small>gần được</small></span><span class="g" style="flex:30">Từ 80%<small>đạt</small></span></div><p class="muted">Đọc ${TRIES} lần chưa đạt thì được để dành câu đó, học tiếp câu khác.</p></section></div>
  ${weak.length ? `<div class="empty">${petSvg('puppy')}<div style="flex:1"><h3>${weak.length} câu cần luyện lại</h3><p class="muted" style="margin-bottom:12px">Đạt ${PASS}% thì câu đó tự rời khỏi đây.</p><a class="btn" href="#nlai">Luyện lại ${Math.min(12, weak.length)} câu</a></div></div>` : ''}
  <section><h2>Luyện từng âm</h2>${lessonList(SOUNDS, 'ns-', 'sky')}</section>
  <section><h2>Từ và câu theo chủ đề</h2>${byStage(t => `${pill(`n-${t.id}-1`, 'Từ 1–6')}${pill(`n-${t.id}-2`, 'Từ 7–12')}`)}</section>
  <section><h2>Làm quen bài thi TOEIC Speaking</h2><p class="muted" style="margin:6px 0 14px">Bài thi thật có 11 câu trong khoảng 20 phút. Ở đây là năm dạng câu đó, viết ngắn và dễ hơn cho người mới.</p><div class="talks">${Object.entries(TALKS).map(([p, x]) => `<div class="panel ${x.c}"><div class="row" style="justify-content:space-between"><h3>${x.vi}</h3><span class="muted">${x.q}</span></div><p>${x.d}</p><p class="how">${md(x.how)}</p><div class="chips">${seq(x.sets, i => { const k = `k${p}-${i+1}`, d = S.done[k]; return `<a href="#${k}">${d ? icon('check') : ''}Bộ ${i+1}${d ? `, ${d.s}%` : ''}</a>`; }).join('')}</div></div>`).join('')}</div></section>
  <section class="panel"><h2>Máy chấm thế nào?</h2><p>Trình duyệt chuyển giọng bạn thành chữ, rồi trang so từng âm với bài mẫu. Âm nào bị nghe thành âm khác thì bị trừ điểm, kèm lời chỉ cách đặt miệng. Phần trả lời tự do chấm theo số ý và số từ nói được.</p><ul><li>Điểm cho biết người nghe có hiểu bạn không. Trang chưa chấm được trọng âm và ngữ điệu, nên hãy nghe mẫu và bắt chước theo.</li><li>Trong câu dài, máy hay đoán giúp từ bị đọc sai. Muốn sửa kỹ một âm thì luyện từng từ.</li><li>Máy cũng có lúc nghe nhầm. Ngồi chỗ yên, nói gần micro, và đọc lại nếu thấy oan nhé.</li><li>Trang không lưu giọng nói, chỉ lưu điểm và chữ máy nghe được. Trình duyệt có thể gửi âm thanh tới dịch vụ nhận giọng nói của hãng.</li></ul>
  <p class="muted">Mốc ${PASS}% theo cách chia của <a href="https://elsaschool-support.freshdesk.com/en/support/solutions/articles/31000177613-faq-about-elsa-s-speech-analysis-technology">ELSA</a> (80–100% là vùng xanh) và cao hơn mốc 70 điểm cho một từ của <a href="https://api-docs.speechace.com/api-reference/score-word/interpreting-api-response">Speechace</a>. Dạng câu hỏi theo <a href="https://www.ets.org/toeic/about/speaking-writing.html">ETS</a> và <a href="https://www.iibc-global.org/english/toeic/test/speaking/about/format.html">IIBC</a>.</p></section></div>`;
};
addEventListener('ear', () => { if (isQuiz(route()) && Z && !Z.over && Z.qs[Z.i].say && !mic && !$('#micb')) drawQuiz(); });

/* ---------- phần Viết: học cách viết, viết câu, viết email và bài nêu ý kiến, máy chấm % ---------- */
const isPen = k => /^(b-|x-|y\d-|xlai$)/.test(k), WT = {1: WPICS, 2: WMAILS, 3: WESSAYS};
let lastPen = null, saidPen = ''; // lastPen: bài vừa chấm; saidPen: lời báo sau khi sao chép
const NAMES = new Set(TOPICS.flatMap(t => t.words.flatMap(w => w.ex.split(' ').slice(1).filter((x, i, l) => /^[A-Z]/.test(x) && !/[.?!]$/.test(w.ex.split(' ')[i])).map(x => x.replace(/[^\w']/g, '')))));
const penId = id => { const m = id.match(/^(?:x~([a-z]+\.\d+)|b~([a-z]+)~(\d)|y([123])~(\d{1,2}))$/); return !!m && (m[1] ? Object.hasOwn(WORDS, m[1]) : m[2] ? !!byId(WLESSONS, m[2])?.q[+m[3]] : !!WT[m[4]][+m[5]]); };
function bankOf(s, r) { // các từ để bấm: chữ đầu câu để thường cho khỏi lộ, dấu cuối câu nằm riêng
  const end = s.match(/[.?!]$/)?.[0] || '.', w = s.replace(/[.?!]$/, '').split(' '), f = w[0].replace(/[^\w']/g, ''); if (!/^(I('.*)?|Mrs?|Ms|Dr)$/.test(f) && !NAMES.has(f)) w[0] = w[0][0].toLowerCase() + w[0].slice(1);
  return [...shuffle(w, r), end];
}
function penQ(id, r) {
  const [k, a, b] = id.split('~'), base = {id, write: true, opts: [], ex: ''}, SUB = 'Viết câu này bằng tiếng Anh';
  if (k === 'x') { const w = WORDS[a]; return {...base, pen: 'ord', list: [w.ex], vi: w.exVi, sub: `${SUB}, bấm vào từ bên dưới hoặc tự gõ`, bank: bankOf(w.ex, r), hide: byId(TOPICS, w.topic).stage > 2}; }
  if (k === 'b') { const q = byId(WLESSONS, a).q[b];
    return q[0] === 'ord' ? {...base, pen: 'ord', list: [q[1]], vi: q[2], ex: q[3], sub: 'Xếp các từ thành câu đúng', bank: bankOf(q[1], r)} : q[0] === 'vi' ? {...base, pen: 'vi', list: q[2].split('|'), vi: q[1], ex: q[3], sub: SUB} : {...base, pen: 'fix', wrong: q[1], list: q[2].split('|'), vi: q[3], ex: q[4], sub: 'Câu này có lỗi, bạn sửa lại cho đúng'}; }
  const n = +k[1], q = WT[n][a]; return {...base, pen: 'free', kind: n, q, sub: ['', 'Viết một câu tả tranh, có đủ hai từ này', 'Đọc email rồi viết thư trả lời', 'Viết một bài nêu ý kiến của bạn'][n]};
}
const penLabel = q => !q.kind ? `<b class="en" lang="en">${esc(q.list[0])}</b>` : q.kind === 1 ? `Tả tranh với <b class="en" lang="en">${esc(q.q.w.join(', '))}</b>` : q.kind === 2 ? `Trả lời email <b class="en" lang="en">${esc(q.q.subj)}</b>` : esc(q.q.t);
const penMemo = new Map();
function penR(q, text, strict = Z && !Z.test) { // chấm một bài viết; strict: đang luyện nên chép bài mẫu thì không tính đạt
  const k = `${q.id}|${+!!strict}|${text}`; if (penMemo.has(k)) return penMemo.get(k);
  const r = q.kind ? PEN.free(q.kind, q.q, text) : PEN.near(q.list, text, q.wrong), low = t => PEN.sentences(t).map(x => x.t.toLowerCase().replace(/[^a-z]+/g, '')).filter(x => x.length > 18);
  if (strict && q.kind > 1) { const mine = low(text), theirs = new Set(low(q.q.a)); if (mine.length > 2 && mine.filter(x => theirs.has(x)).length / mine.length > .6) { r.s = Math.min(r.s, 60); r.copy = true; } }
  if (penMemo.size > 200) penMemo.clear(); penMemo.set(k, r); return r;
}
const penS = i => Z.ans[i] === undefined ? 0 : penR(Z.qs[i], Z.ans[i]).s;
const weakPen = () => Object.keys(S.wr).filter(id => S.wr[id].s < PASS && penId(id)).sort((a, b) => S.wr[b].t - S.wr[a].t);
function savePen(q, text, s) { const o = S.wr[q.id]; S.wr[q.id] = {s: Math.max(s, o?.s || 0), t: Date.now()}; if (q.kind > 1) S.wr[q.id].x = s >= (o?.s || 0) || !o.x ? text.slice(0, 2000) : o.x; save(); }
function penInput(d) { const i = Z.i, v = d.value; Z.dr[i] = v; if (Z.test) { if (v.trim()) Z.ans[i] = v.trim(); else delete Z.ans[i]; $('#nums').innerHTML = nums(); } keep(); penSync(); }
const bits = v => v.match(/[^\s.?!]+(?:[.?!](?=\S)[^\s.?!]+)*|[.?!]/g) || [], bare = s => s.toLowerCase().replace(/,$/, '').replace(/[’‘]/g, "'");
function penSync() { // số từ đang viết và các từ đã dùng
  const d = $('#pen'), q = Z?.qs[Z.i], c = $('#pcount'); if (!d || !q?.pen) return;
  if (c) { const n = PEN.count(d.value), m = q.q.min; c.textContent = m ? `${n} / ${m} từ` : `${n} từ`; c.classList.toggle('g', !!m && n >= m); }
  const l = bits(d.value).map(bare); $$('.bank [data-act=chip]').forEach(b => { const j = l.indexOf(bare(b.textContent)); b.disabled = j >= 0; if (j >= 0) l.splice(j, 1); });
}
function penReady() { const d = $('#pen'); if (!d) return; penSync(); if (!d.dataset.long && !d.closest('details') && !$('.sayres') && matchMedia('(pointer:fine)').matches) { d.focus({preventScroll:true}); d.setSelectionRange(d.value.length, d.value.length); } }
function penSet(v, k) { const d = $('#pen'); d.value = v; penInput(d); FX.play(k); }
function penChip(b) { const v = $('#pen').value.trimEnd(), w = b.textContent, up = !v || /[.?!]$/.test(v); penSet(/^[.?!]$/.test(w) ? v + w : (v ? v + ' ' : '') + (up ? w[0].toUpperCase() + w.slice(1) : w), 'tap'); }
function penUnchip() { const v = $('#pen').value.trimEnd(); penSet(/[.?!]$/.test(v) ? v.slice(0, -1) : v.replace(/\s*\S+$/, ''), 'flip'); }
function penAdd(t) { const v = $('#pen').value.trimEnd(), line = /^(Dear|Thank you for|First|Second|In conclusion|Best|Please let)/.test(t); penSet((v ? v + (line ? '\n' + (/^Thank/.test(t) || /^Best/.test(t) ? '\n' : '') : ' ') : '') + t + (/,$/.test(t) && /^(Dear|Best)/.test(t) ? '\n' : ' '), 'tap'); const d = $('#pen'); d.focus({preventScroll:true}); d.setSelectionRange(d.value.length, d.value.length); }
function grade1() { // bấm "Chấm điểm"
  const i = Z.i, q = Z.qs[i], v = $('#pen').value.trim(); if (!v) return toast('Bạn viết thử vài chữ trước nhé.');
  if (lastPen?.i === i && lastPen.text === v || !lastPen && Z.ans[i] === v) return toast('Bài chưa đổi gì. Bạn sửa rồi hãy chấm lại nhé.');
  const r = penR(q, v), was = right(q, i); lastPen = {id: q.id, i, text: v}; saidPen = ''; Z.tr[i] = (Z.tr[i] || 0) + 1; Z.dr[i] = v;
  if (Z.ans[i] === undefined || r.s >= penS(i)) Z.ans[i] = v;
  savePen(q, v, r.s); keep(); drawQuiz();
  if (r.s >= PASS) { FX.play('right', was ? 0 : combo(i)); FX.at($('.bigpct'), r.s >= 95 ? 24 : 14, 260); } else FX.play('wrong');
  $('.sayres').scrollIntoView({block: 'nearest', behavior: FX.calm() ? 'auto' : 'smooth'}); (r.s >= PASS && !q.kind ? $('#nextb') : $('.sayres h3')).focus({preventScroll: true});
}
const PHRASES = {2: ['Dear Ms.','Thank you for your email.','I would like to','Could you please','Please let me know if you have any questions.','Best regards,'], 3: ['I think','I prefer','First,','This is because','For example,','Second,','In conclusion,']};
const penMark = (text, hits) => PEN.paint(text, hits).map(x => x.bad ? `<mark>${esc(x.t)}</mark>` : esc(x.t)).join('');
const critLi = c => `<ul class="crit">${c.map(([t, ok, a, b]) => `<li class="${ok ? 'g' : 'o'}">${icon(ok ? 'check' : 'x')}<span>${md(t)}</span>${b ? `<b>${a}/${b}</b>` : a < 0 ? `<b>−${-a}</b>` : ''}</li>`).join('')}</ul>`;
const mailBox = m => `<div class="paper lilac mail" lang="en"><p><b>From:</b> ${esc(m.from)}<br><b>Subject:</b> ${esc(m.subj)}</p>${esc(m.text)}</div>`;
function penModel(q, open) {
  if (!q.kind) return `<details ${open ? 'open' : ''}><summary>Xem câu mẫu</summary><div class="eg">${sayBtn(q.list[0])}<span><b lang="en">${esc(q.list[0])}</b><small>${esc(q.pen === 'fix' ? q.vi : q.vi.replace(/ \(.*\)$/, ''))}</small></span></div>${q.list.length > 1 ? `<p class="muted" style="margin-top:8px">Viết thế này cũng đúng: ${q.list.slice(1, 4).map(x => `<b class="en" lang="en">${esc(x)}</b>`).join(' ')}</p>` : ''}</details>`;
  if (q.kind === 1) return `<details ${open ? 'open' : ''}><summary>Xem câu mẫu</summary>${q.q.a.map((x, j) => `<div class="eg">${sayBtn(x)}<span><b lang="en">${esc(x)}</b><small>${j ? 'Câu dài hơn, thêm chi tiết' : esc(q.q.vi)}</small></span></div>`).join('')}</details>`;
  return `<details ${open ? 'open' : ''}><summary>Xem bài mẫu và bản dịch</summary><div class="paper sky model" lang="en">${esc(q.q.a)}</div><p class="muted" style="margin-top:10px">${esc(q.q.avi)}</p></details>`;
}
function penView(q, i) {
  const T = Z.test, F = q.q, K = q.kind || 0, long = K > 1, n = Z.tr[i] || 0, was = !T && Z.ans[i] !== undefined, text = T ? '' : lastPen?.id === q.id && lastPen.i === i ? lastPen.text : Z.ans[i], r = was ? penR(q, text) : null, ok = right(q, i), v = Z.dr[i] ?? (T ? Z.ans[i] : undefined) ?? q.wrong ?? '';
  let h = `<p class="sub">${esc(q.sub)}</p>`;
  if (q.pen === 'fix') h += `<div class="paper butter fixme" lang="en">${esc(q.wrong)}</div><p class="muted">Ý muốn nói: ${esc(q.vi)}</p>`;
  else if (!K) h += `<p class="ask">${esc(q.vi)}</p>`;
  else if (K === 1) h += scene(F.img).replace('Tranh Part 1', 'Tranh để tả') + `<div class="twow" lang="en">${F.w.map(x => `<span class="${r ? r.crit[F.w.indexOf(x)][1] ? 'g' : 'o' : ''}">${esc(x)}</span>`).join('')}</div>${T || r ? '' : `<p class="muted">${md(WTASKS[1].how)} Được đổi dạng từ và đổi thứ tự.</p>`}`;
  else if (K === 2) h += mailBox(F) + (T ? '' : `<details><summary>Xem bản dịch</summary><p>${esc(F.vi)}</p></details>`) + `<p class="ask">${esc(F.ask)}</p>`;
  else h += `<div class="paper mint" lang="en">${esc(F.q)}</div>${T ? '' : `<p class="muted">${esc(F.qvi)}</p>`}`;
  if (long && !T && !r) h += `<div class="ideas"><p><b>${K === 2 ? 'Thư cần có đủ các ý này' : 'Gợi ý, chọn một bên rồi viết'}</b>, và dài ít nhất ${F.min} từ.</p><ul>${(K === 2 ? F.need : F.idea).map(x => `<li>${icon('next')}<span>${esc(x[0])} <b class="en" lang="en">${esc(x[1])}</b></span></li>`).join('')}</ul><p class="muted" style="margin-top:8px">${md(WTASKS[K].how)}</p></div>`;
  if (r) { // kết quả lần chấm vừa xong
    const good = r.s >= PASS, msg = r.copy ? 'Bài này giống bài mẫu quá' : r.s >= 98 ? q.kind ? 'Đủ ý rồi, chưa thấy lỗi nào!' : 'Chính xác, viết rất tốt!' : good ? 'Đạt rồi! Sửa thêm chỗ nhỏ này nhé' : r.s >= 40 ? 'Gần được rồi, sửa lại rồi chấm tiếp nhé' : 'Chưa đúng, xem lời nhắc rồi viết lại nhé';
    h += `<div class="sayres ${band(r.s)} pop" role="status">${petSvg(PK[(Z.seed + i*7 + n) % PK.length], {mood: good ? 'happy' : 'smile', up: good})}<div><h3 tabindex="-1">${msg}</h3><p class="bigpct"><b>${r.s}%</b> / 100%</p></div>${talkBar(r.s)}<div class="say2">
     <div class="marked"><small>Bạn viết${r.hits.length ? ', chỗ gạch dưới cần sửa' : ''}</small><p lang="en">${penMark(text, r.hits)}</p></div>
     ${r.copy ? '<ul class="tips"><li>Bạn thử viết lại theo ý và chuyện của mình, chỉ mượn khung câu thôi. Chép bài mẫu thì chưa tính là đạt.</li></ul>' : ''}${r.tips.length ? `<ul class="tips">${r.tips.slice(0, long ? 8 : 5).map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
     ${K ? critLi(r.crit) : ''}${q.ex && (good || n >= TRIES) ? `<p>${md(q.ex)}</p>` : ''}
     ${long ? `<button class="btn alt" data-act="penask" data-id="${q.id}">${icon('note')}Sao chép, nhờ Claude chữa</button>` : ''}</div></div>`;
  }
  const lab = T || ok ? '' : was ? 'Sửa lại ở đây' : 'Viết ở đây'; let w = `<label class="penlab">${lab ? `<span>${lab}</span>` : ''}<textarea id="pen" class="penbox" ${long ? 'data-long="1"' : ''} rows="${K === 3 ? 12 : K === 2 ? 10 : 2}" maxlength="${long ? 3000 : 300}" lang="en" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="${long ? 'sentences' : 'off'}" placeholder="${K === 2 ? 'Dear ...,' : K === 3 ? 'I think ...' : 'Gõ câu tiếng Anh vào đây'}" aria-label="Bài viết của bạn">${esc(v)}</textarea></label>`;
  if (long) w += `<p id="pcount" class="pcount"></p>`;
  const bank = q.bank ? `<div class="bank" lang="en">${q.bank.map(w => `<button data-act="chip" class="${/^[.?!]$/.test(w) ? 'dot' : ''}">${esc(w)}</button>`).join('')}<button class="del" data-act="unchip">${icon('back')}Xóa từ cuối</button></div>` : '';
  if (bank) w += q.hide && !T ? `<details ${n ? 'open' : ''}><summary>Khó quá? Xem các từ gợi ý</summary>${bank}</details>` : bank;
  if (long && !T) w += `<div class="bank phr" lang="en">${PHRASES[K].map(x => `<button data-act="penadd" data-add="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  if (T) return h + w;
  w += `<div class="passrow"><button class="btn ${ok ? 'alt' : ''}" data-act="pen">${was ? 'Chấm lại' : 'Chấm điểm'}</button></div>`;
  if (ok) h += penModel(q, true); else { h += w; if (was || long) h += penModel(q, was && n >= TRIES); }
  const end = i === Z.qs.length - 1, nx = end ? 'Xem kết quả' : 'Câu tiếp theo';
  const go = `<div class="passrow"><button class="btn" data-act="next" id="nextb">${nx}</button></div>`;
  if (ok) return h + go + `<details class="redo"${r.s < PASS ? ' open' : ''}><summary>Muốn điểm cao hơn? Sửa rồi chấm lại</summary>${w}</details>`; // đạt rồi thì nút đi tiếp nằm ngay dưới kết quả
  if (!Z.gate) return h + (was ? go : '');
  return h + '<div class="passrow">' + (mayPass(i) ? `<button class="btn alt" data-act="next" id="nextb">Để dành luyện sau, ${end ? 'xem kết quả' : 'qua câu tiếp'}</button>` : `<button class="btn" disabled>${nx}</button><p class="muted">Đạt ${PASS}% để qua câu tiếp. ${n ? `Bạn đã chấm ${n} lần, sau ${TRIES} lần chưa đạt thì được để dành luyện sau.` : ''}</p>`) + '</div>';
}
function penScores() { // bảng điểm từng câu viết ở màn kết quả
  const l = Z.qs.map((q, i) => [q, i]).filter(([q]) => q.pen); if (!l.length) return '';
  const a = l.filter(([, i]) => Z.ans[i] !== undefined), avg = a.length ? Math.round(a.reduce((x, [, i]) => x + penS(i), 0) / a.length) : 0;
  return `<section class="panel"><h2>Điểm viết</h2>${Z.gate ? '' : `<p>Trung bình <b>${avg}%</b> trên 100%. Từ ${PASS}% là đạt.</p>`}<ul class="scores pens">${l.map(([q, i]) => { const d = Z.ans[i] !== undefined; return `<li><span>${penLabel(q)}</span><b class="badge ${band(d ? penS(i) : null)}">${d ? penS(i) + '%' : 'Chưa viết'}</b></li>`; }).join('')}</ul></section>`;
}
function penFix(q, i) { // lời giải cho câu viết chưa đạt
  const v = Z.ans[i], r = v === undefined ? null : penR(q, v);
  return `<li><p>${Z.test ? '<span class="muted">Viết.</span> ' : ''}${q.kind ? penLabel(q) : esc(q.vi)}</p>${r ? `<p class="y">${r.s}%. Bạn viết: <span class="marked" lang="en">${penMark(v, r.hits)}</span></p>` : '<p class="y">Bạn chưa viết câu này</p>'}${q.kind > 1 ? '' : `<p class="a">Câu mẫu: <span lang="en">${esc(q.kind ? q.q.a[0] : q.list[0])}</span></p>`}${r?.tips.length ? `<ul class="tips">${r.tips.slice(0, 6).map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}${r && q.kind ? critLi(r.crit.filter(c => !c[1] && c[3])) : ''}${q.kind > 1 ? penModel(q) : ''}</li>`;
}
async function penAsk(b) { // gói bài viết kèm lời nhờ, để dán vào một đoạn chat với Claude
  const q = penQ(b.dataset.id, Math.random), v = (isQuiz(route()) && Z && !Z.over && lastPen?.id === q.id ? lastPen.text : isQuiz(route()) && Z && !Z.over ? Z.ans[Z.i] : S.wr[q.id]?.x) || '';
  const t = `Bạn là giáo viên tiếng Anh. Mình mới học và đang luyện TOEIC Writing. Hãy chữa bài viết dưới đây: chỉ ra từng lỗi, giải thích bằng tiếng Việt thật dễ hiểu, rồi viết lại một bản tốt hơn nhưng vẫn giữ ý của mình.\n\nĐề bài:\n${q.kind === 2 ? `${q.q.text}\n\nYêu cầu: ${q.q.ask}` : q.q.q}\n\nBài của mình:\n${v}`;
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch {} a.remove(); }
  toast(ok ? 'Đã sao chép. Bạn mở một đoạn chat với Claude rồi dán vào nhé.' : 'Máy chưa tự sao chép được. Bạn bôi đen bài viết rồi chép tay nhé.'); if (ok) FX.play('right');
}
V.write = () => {
  const ids = Object.keys(S.wr).filter(penId), good = ids.filter(k => S.wr[k].s >= PASS).length, weak = weakPen(), mine = ids.filter(k => S.wr[k].x).sort((a, b) => S.wr[b].t - S.wr[a].t), pill = (k, t) => { const d = S.done[k]; return `<a href="#${k}" class="${d ? 'ok' : ''}">${t}${d ? ` <b>${d.s}%</b>` : ''}</a>`; };
  return head('sky', 'Luyện viết', `Học cách viết từng bước, rồi viết câu, viết email và viết bài nêu ý kiến. Máy chấm từ 0 đến 100%, đạt ${PASS}% thì qua câu tiếp theo.${ids.length ? ` Bạn đã đạt ${good} trên ${ids.length} câu từng viết.` : ''}`, 'cat') + `<div class="wrap">${penBanner()}
  ${weak.length ? `<div class="empty">${petSvg('puppy')}<div style="flex:1"><h3>${weak.length} câu cần viết lại</h3><p class="muted" style="margin-bottom:12px">Đạt ${PASS}% thì câu đó tự rời khỏi đây.</p><a class="btn" href="#xlai">Viết lại ${Math.min(10, weak.length)} câu</a></div></div>` : ''}
  <section><h2>12 bài học viết</h2><p class="muted" style="margin-top:6px">Học theo thứ tự. Mỗi bài có bài giảng tiếng Việt, câu mẫu và 6 câu để viết.</p>${lessonList(WLESSONS, 'b-', 'sky')}</section>
  <section><h2>Viết câu theo chủ đề từ vựng</h2>${byStage(t => `${pill(`x-${t.id}-1`, 'Từ 1–6')}${pill(`x-${t.id}-2`, 'Từ 7–12')}`)}</section>
  <section><h2>Làm quen bài thi TOEIC Writing</h2><p class="muted" style="margin:6px 0 14px">Bài thi thật có 8 câu trong khoảng 60 phút, điểm từ 0 đến 200. Ở đây là ba dạng bài đó, viết ngắn và dễ hơn cho người mới.</p><div class="talks">${Object.entries(WTASKS).map(([p, x]) => `<div class="panel ${x.c}"><div class="row" style="justify-content:space-between"><h3>${x.vi}</h3><span class="muted">${x.q}</span></div><p>${x.d}</p><p class="how">${md(x.how)}</p><div class="chips">${seq(x.sets, i => { const k = `y${p}-${i+1}`, d = S.done[k]; return `<a href="#${k}">${d ? icon('check') : ''}${p === '3' ? WESSAYS[i].t : `Bộ ${i+1}`}${d ? `, ${d.s}%` : ''}</a>`; }).join('')}</div></div>`).join('')}</div></section>
  ${mine.length ? `<section class="panel"><h2>Bài bạn đã viết</h2><p class="muted">Trang giữ bản được điểm cao nhất của mỗi email và bài nêu ý kiến.</p>${mine.map(k => { const q = penQ(k, Math.random); return `<details class="mywr"><summary><span>${penLabel(q)}</span><b class="badge ${band(S.wr[k].s)}">${S.wr[k].s}%</b></summary><div class="paper sky" lang="en">${esc(S.wr[k].x)}</div><button class="btn alt" style="margin-top:12px" data-act="penask" data-id="${k}">${icon('note')}Sao chép, nhờ Claude chữa</button></details>`; }).join('')}</section>` : ''}
  <section class="panel"><h2>Máy chấm thế nào?</h2><p>Câu ngắn thì trang so với các cách viết đúng, rồi chỉ ra từ thiếu, từ thừa, từ sai dạng, chữ hoa và dấu câu. Câu tả tranh, email và bài nêu ý kiến thì chấm theo đủ ý, bố cục, số từ và các lỗi người Việt mới học hay gặp.</p><ul><li>Máy bắt được lỗi thường gặp, chưa bắt được hết mọi lỗi ngữ pháp và cũng chưa hiểu bạn viết có hợp lý không. Điểm này để luyện tập, không phải điểm TOEIC Writing.</li><li>Nếu bạn viết một câu khác câu mẫu mà vẫn đúng, máy có thể chấm thấp. Bạn xem câu mẫu, viết lại, hoặc để dành sau ${TRIES} lần.</li><li>Muốn được chữa kỹ như có giáo viên, viết xong email hay bài nêu ý kiến, bạn bấm <b>Sao chép, nhờ Claude chữa</b> rồi dán vào một đoạn chat.</li><li>Bài viết được chấm ngay trên máy bạn. Đừng ghi địa chỉ, số điện thoại thật vào bài tập.</li></ul>
  <p class="muted">Dạng câu hỏi và cách chấm dựa theo <a href="https://www.ets.org/toeic/about/speaking-writing.html">ETS</a> và <a href="https://www.iibc-global.org/english/toeic/test/sw/about/format.html">IIBC</a>.</p></section></div>`;
};

/* ---------- làm bài ---------- */
let Z = null, busy = false, clock = 0;
const isFull = k => /^(full|fn|fd)-\d$/.test(k), timed = k => /^(test|week)-/.test(k) || isFull(k), sess = k => SESS + (isFull(k) ? '-full' : timed(k) ? '-exam' : ''); // đề 200 câu có chỗ lưu riêng, không bị đề tuần ghi đè
const read = k => { try { return JSON.parse(localStorage.getItem(sess(k)) || 'null'); } catch { return null; } };
const running = k => { const o = read(k); return o && o.key === k && Date.now() - o.at < (isFull(k) ? 3 : 1)*864e5 && (isFull(k) || !o.end || o.end > Date.now()) ? o : null; }; // đề đầy đủ hết giờ khi đang tắt trang thì vẫn giữ để chấm
const keep = () => { if (Z) try { Z.over ? localStorage.removeItem(sess(Z.key)) : localStorage.setItem(sess(Z.key), JSON.stringify({key:Z.key, seed:Z.seed, ids:Z.ids, i:Z.i, ans:Z.ans, learn:Z.learn, end:Z.end, tr:Z.tr, dr:Z.dr, nosay:Z.nosay, st:Z.st, lp:Z.lp, at:Date.now()})); } catch {} };
const live = k => Z && Z.key === k && !Z.over && (isFull(k) || !Z.end || Z.end > Date.now());
function open(key) {
  if (live(key)) return;
  let o = running(key);
  if (!o) { const seed = Math.floor(Math.random()*1e9); o = {key, seed, ids: idsFor(key, seed), i:0, ans:{}, learn: key[0]==='v' && key[1]==='-' ? 0 : null, end: timed(key) ? Date.now() + (key[0]==='w' ? exMin(+key.slice(5)) : isFull(key) ? key.startsWith('fd') ? 75 : 45 : 50)*6e4 : 0, ...(isFull(key) ? {st: key.startsWith('fd') ? 'R' : 'L', lp: 0} : {})}; if (key.startsWith('cau-')) o.i = Math.max(0, o.ids.indexOf(cauId(key))); }
  Z = {tr:{}, dr:{}, ...o, test: timed(key), real: isFull(key), gate: isSay(key) || isPen(key), over:false}; miss = ''; last = null; lastPen = null; Z.qs = Z.ids.map(id => qById(id, Z.seed)); barAt = 0; keep();
}
const homeOf = k => { const p = k.split('-'); return isFull(k) ? 'de-'+p[1] : p[0]==='fp' ? 'part-'+p[2] : p[0]==='cau' ? 'part-'+cauId(k).match(/^(?:f\d\.|p)(\d)/)[1] : isSay(k) ? 'speak' : p[0]==='b' ? k : isPen(k) ? 'write' : p[0]==='v'||p[0]==='d' ? 't-'+p[1] : p[0]==='g'||p[0]==='s' ? k : /^p\d/.test(k) ? 'part-'+k[1] : p[0]==='week' ? 'exam-'+p[1] : p[0]==='c'||p[0]==='test' ? 'tests' : k==='wrong' ? 'note' : 'vocab'; };
let barAt = 0; // thanh tiến độ chạy tiếp từ chỗ cũ, có bé thú ngồi trên
const muteBtn = () => `<button data-act="mute" aria-pressed="${FX.muted}" aria-label="${FX.muted ? 'Bật' : 'Tắt'} âm thanh hiệu ứng">${icon(FX.muted ? 'mute' : 'sfx')}</button>`;
const topBar = (n, t, label) => { const w = n/t*100, w0 = barAt; barAt = w; return `<div class="ptop"><a href="#${homeOf(Z.key)}" aria-label="Thoát bài">${icon('x')}</a><span class="lane" style="--w:${w}%;--w0:${w0}%"><span class="bar"><i></i></span><span class="run">${petFace(friendsIn()[Z.seed % friendsIn().length])}</span></span><b id="clock">${label || `${Math.min(n+1,t)} / ${t}`}</b>${muteBtn()}</div>`; };
function learnView() {
  const [, a, b] = Z.key.split('-'), T = byId(TOPICS, a), ws = T.words.slice((b-1)*6, b*6), i = Z.learn, w = ws[i];
  return `<div class="play">${topBar(i, 6, `Từ ${i+1} / 6`)}<div class="card deal">${starBtn(w.id)}${topicIcon(T.id)}<h1 lang="en">${w.en}</h1><div class="row" style="justify-content:center">${sayBtn(w.en)}<span class="ipa" style="font-size:18px">/${w.ipa}/</span><span class="muted">${posVi(w.pos)}</span></div><p class="mean">${w.vi}</p><div class="ex row">${sayBtn(w.ex)}<p style="text-align:left"><b class="en" lang="en">${esc(w.ex)}</b><span>${w.exVi}</span></p></div>${noteVi(w)}</div>
  <div class="two"><button class="btn alt" data-act="lprev" ${i?'':'disabled'}>Từ trước</button><button class="btn" data-act="lnext">${i<5?'Từ tiếp theo':'Làm 6 câu đố'}</button></div><p class="muted" style="text-align:center">Nghe, đọc to theo hai lần rồi hãy bấm tiếp.</p></div>`;
}
const norm = s => s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(Boolean);
function lcs(a, b) { // từ nào của câu gốc đã được gõ đúng
  const m = a.map(() => Array(b.length+1).fill(0)); m.push(Array(b.length+1).fill(0));
  for (let i = a.length-1; i >= 0; i--) for (let j = b.length-1; j >= 0; j--) m[i][j] = a[i]===b[j] ? 1+m[i+1][j+1] : Math.max(m[i+1][j], m[i][j+1]);
  const hit = new Set(); let i = 0, j = 0; while (i < a.length && j < b.length) if (a[i]===b[j]) { hit.add(i); i++; j++; } else m[i+1][j] >= m[i][j+1] ? i++ : j++;
  return hit;
}
const dictHit = q => { const src = q.dict.split(' '), hit = lcs(src.map(w => norm(w).join('')), norm(Z.ans[Z.qs.indexOf(q)] || '')); return {src, hit}; };
const right = (q, i) => { if (q.say) return (Z.ans[i]?.s || 0) >= PASS; if (q.pen) return penS(i) >= PASS; if (q.dict) { const {src, hit} = dictHit(q); return hit.size >= Math.ceil(src.length*.8); } return Z.ans[i] === q.a; };
const SEC = [['Ôn bài','butter'],['Nghe','lilac'],['Đọc','peach'],['Nói','mint'],['Viết','sky']], secOf = q => q.say ? 3 : q.write ? 4 : !q.part ? 0 : q.part < 5 ? 1 : 2;
const counted = () => Z.qs.map((q, i) => [q, i]).filter(([q]) => !(q.say && Z.nosay)); // bỏ phần Nói thì không tính vào điểm
const combo = i => { let n = 0; while (i-n >= 0 && Z.ans[i-n] !== undefined && right(Z.qs[i-n], i-n)) n++; return n; };
const nums = () => SEC.map(([t], g) => { const l = Z.qs.map((q, k) => [q, k]).filter(([q]) => secOf(q) === g && !(Z.real && g < 2)); return Z.real && l.length ? [5,6,7].map(p => `<div class="nums"><span>Part ${p}</span>${l.filter(([q]) => q.part === p).map(([q, k]) => `<button data-go="${k}" class="${k===Z.i?'c':''} ${Z.ans[k]!==undefined?'f':''}" aria-label="Câu ${q.no}${Z.ans[k]!==undefined?', đã làm':''}">${q.no}</button>`).join('')}</div>`).join('') : l.length ? `<div class="nums"><span>${t}</span>${l.map(([, k]) => `<button data-go="${k}" class="${k===Z.i?'c':''} ${Z.ans[k]!==undefined?'f':''}" aria-label="Câu ${k+1}${Z.ans[k]!==undefined?', đã làm':''}">${k+1}</button>`).join('')}</div>` : ''; }).join('');
const whoVi = w => ({W:'Nữ', M:'Nam', W2:'Nữ 2', M2:'Nam 2'})[w] || 'Nam';
/* giải thích: bạn chọn gì, vì sao sai, các câu còn lại sai ở đâu, nên xem lại bài nào */
const dot = t => /[.?!]["”’)]*(?:<\/\w+>)*$/.test(t) ? t : t + '.'; // khỏi thành hai dấu chấm
const whyLine = (q, a) => a === undefined || q.a === a ? '' : `<p class="why"><b>Bạn chọn <span class="en" lang="en">“${esc(q.opts[a])}”</span></b>${q.why?.[a] ? `: ${dot(md(q.why[a]))}` : '.'} Đáp án đúng là <b class="en" lang="en">“${esc(q.opts[q.a])}”</b>${/[.?!]$/.test(q.opts[q.a]) ? '' : '.'}</p>`;
const moreWhy = (q, a) => { const l = (q.why || []).map((x, k) => x && k !== a ? `<li><b class="en" lang="en">${esc(q.opts[k])}</b>: ${md(x)}.</li>` : '').join(''); return l && !q.w ? `<details class="mini"><summary>${a === q.a ? 'Vì sao các câu kia sai?' : 'Các lựa chọn còn lại'}</summary><ul>${l}</ul></details>` : ''; };
const lessonLink = (q, ok) => { const g = q.gram && q.gram !== '-' && byId(GRAMMAR, q.gram); return g && !ok ? `<p class="by">Nên xem lại bài: <a href="#g-${g.id}">${g.vi}</a></p>` : ''; };
function quizView() {
  if (Z.real && Z.st !== 'R') return Z.st === 'L' ? listenView() : breakView();
  const i = Z.i, q = Z.qs[i], n = Z.qs.length, picked = Z.ans[i] !== undefined, show = picked && !Z.test, ok = show && right(q, i);
  const blind = q.blind && !show && !Z.peek;
  let h = topBar(Z.real ? Z.qs.filter((x, k) => x.part > 4 && Z.ans[k] !== undefined).length : Z.test ? Object.keys(Z.ans).length : i + ((q.say || q.pen ? right(q, i) : show)?1:0), Z.real ? 100 : n, Z.test ? '' : `Câu ${i+1} / ${n}`);
  if (Z.test) h += `<p class="sec ${SEC[secOf(q)][1]}">${q.part ? `${q.no ? `Câu ${q.no}. ` : ''}Part ${q.part}: ${PARTS[q.part].vi}` : q.say ? 'Nói' : q.write ? 'Viết' : 'Ôn bài đã học'}</p>`;
  if (q.say) return `<div class="play">${h}${sayView(q, i)}${Z.test ? testNav(i, n) : ''}</div>`;
  if (q.pen) return `<div class="play">${h}${penView(q, i)}${Z.test ? testNav(i, n) : ''}</div>`;
  if (q.sub) h += `<p class="sub">${esc(q.sub)}</p>`;
  if (q.img) h += picOf(q);
  h += papers(q);
  if (q.audio) h += `<div class="listenbox"><button class="say big" data-qsay aria-label="Nghe">${icon('speak')}</button><p>${q.lines ? 'Bấm để nghe cả đoạn. Đọc câu hỏi trước rồi hãy nghe.' : q.hint || q.dict || q.blind ? 'Bấm để nghe, nghe lại bao nhiêu lần cũng được.' : 'Nghe cách đọc'}</p><button class="say" data-qsay="slow" aria-label="Nghe chậm">${icon('slow')}</button></div>`;
  h += graphTable(q);
  if (q.ask) h += `<p class="ask">${q.ask}</p>`;
  if (q.dict) {
    if (!show) h += `<input id="dict" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en" placeholder="Gõ câu tiếng Anh vào đây" aria-label="Câu bạn nghe được" value="${esc(Z.test ? Z.ans[i]||'' : Z.typed||'')}">${Z.test ? '' : (Z.hint ? `<p class="muted" lang="en">${q.dict.split(' ').map(w => w[0] + '_'.repeat(Math.max(0, w.replace(/[^\w]/g,'').length-1))).join(' &nbsp; ')}</p>` : '') + `<div class="two"><button class="btn alt" data-act="hint">Gợi ý chữ đầu</button><button class="btn" data-act="dict">Kiểm tra</button></div>`}`;
  } else h += `<div class="opts ${blind?`abc short ${q.opts.length===3?'three':''}`:''}">${q.opts.map((o, k) => `<button data-pick="${k}" ${show?'disabled':''} class="${show ? k===q.a ? 'good' : k===Z.ans[i] ? 'bad' : '' : Z.ans[i]===k ? 'pick' : ''}"><i>${L4[k]}</i>${blind ? '' : `<span>${esc(o)}</span>`}</button>`).join('')}</div>`;
  if (blind && !Z.test) h += `<button class="crumb" data-act="peek">Khó quá hoặc không nghe được? Hiện chữ</button>`;
  if (!Z.test && q.lines) h += `<details class="talk"><summary>Xem lời thoại và bản dịch</summary>${q.lines.map(l => `<p><b class="en" lang="en">${whoVi(l[0])}: ${esc(l[1])}</b><span>${esc(l[2])}</span></p>`).join('')}</details>`;
  if (!Z.test && q.pvi) h += `<details><summary>Xem bản dịch</summary><p>${esc(q.pvi)}</p></details>`;
  if (show) {
    const praise = ['Đúng rồi!','Giỏi quá!','Chính xác!','Tuyệt vời!'][i%4], cb = combo(i);
    let body = (ok || q.dict ? '' : whyLine(q, Z.ans[i])) + (q.ex ? `<p>${md(q.ex)}</p>` : '');
    if (q.dict) { const {src, hit} = dictHit(q); body = `<p class="diff" lang="en">${src.map((w, k) => `<span class="${hit.has(k)?'g':'r'}">${esc(w)}</span>`).join(' ')}</p><p>${esc(q.tr)}</p>`; }
    else if (q.heard) body += `<p class="en" lang="en" style="margin-top:6px">${esc(q.heard)}</p><p class="muted">${esc(q.tr)}</p>`;
    else if (q.tr) body += `<p class="muted" style="margin-top:4px">${esc(q.tr)}</p>`;
    if (q.qvi) body += `<p class="muted" style="margin-top:4px">Câu hỏi: ${esc(q.qvi)}</p>`;
    body += moreWhy(q, Z.ans[i]) + lessonLink(q, ok) + (q.vox ? `<p class="by">Giọng đọc: ${voxVi(q.vox)}</p>` : '') + photoBy(q);
    h += `<div class="fb ${ok?'':'bad'} pop" role="status">${petSvg(PK[(Z.seed + i*7) % PK.length], {mood: ok?'happy':'smile', ...(ok ? {up:true} : {})})}<div><h3>${ok ? praise + (cb > 1 ? ` <span class="combo">${cb} câu đúng liền</span>` : '') : q.dict ? 'Gần được rồi, xem chữ gạch dưới nhé' : 'Chưa đúng, không sao cả'}</h3>${body}</div></div><button class="btn" data-act="next" id="nextb">${i<n-1?'Câu tiếp theo':'Xem kết quả'}</button>`;
  }
  if (Z.test) h += testNav(i, n);
  return `<div class="play">${h}</div>`;
}
const testNav = (i, n) => `<div class="two"><button class="btn alt" data-act="tprev" ${i && !(Z.real && Z.qs[i-1].part < 5) ?'':'disabled'}>Câu trước</button>${i<n-1 ? `<button class="btn" data-act="tnext">Câu sau</button>` : `<button class="btn" data-act="submit">Nộp bài</button>`}</div><div id="nums" aria-label="Danh sách câu">${nums()}</div>${i<n-1?`<button class="crumb" data-act="submit">Nộp bài sớm</button>`:''}`;
function record(i) { // ghi lại đúng sai của một câu
  const q = Z.qs[i], ok = Z.ans[i] !== undefined && right(q, i); if (q.say || Z.real && Z.ans[i] === undefined) return; // câu nói đã ghi ngay lúc đọc
  if (q.pen) { if (Z.test && Z.ans[i] !== undefined) savePen(q, Z.ans[i], penS(i)); return; } // bài luyện đã ghi lúc bấm chấm
  if (q.w) { const c = S.words[q.w.id]; if (Z.key[0]==='v' && !c) setBox(q.w.id, ok ? 1 : 0); else if (c && !ok) setBox(q.w.id, 0); }
  else if (!q.dict && (!ok || S.wrong[q.id]?.on)) S.wrong[q.id] = {on: !ok, t: Date.now()};
  save();
}
function finish() {
  if (Z.over) return; quitMic(); hush();
  if (Z.gate && !Object.keys(Z.ans).length) { const e = SESS; Z = null; try { localStorage.removeItem(e); } catch {} toast('Chưa có câu nào được chấm. Bạn mở trang bằng Chrome hoặc Edge để máy nghe và chấm nhé.'); location.hash = 'speak'; return; }
  if (Z.test) Z.qs.forEach((_, i) => record(i));
  const C = counted(), ok = C.filter(([q, i]) => right(q, i)).length, k = Z.key, said = Object.keys(Z.ans).map(i => Z.qs[i].pen ? penS(i) : Z.ans[i].s);
  const s = Z.gate ? Math.round(said.reduce((a, x) => a + x, 0) / said.length) : Math.round(ok / C.length * 100);
  const fr = friendsIn().length, di = DAYS.findIndex(d => d.tasks.includes(k)), was = di >= 0 && dayDone(di), wk = di >= 0 && di < BASE ? Math.floor(di/5) + 1 : 0;
  Z.best = S.done[k]?.s;
  if (!/^(wrong|mix|nlai|xlai|cau-.*)$/.test(k)) S.done[k] = {t: Date.now(), s: Math.max(s, S.done[k]?.s || 0)};
  Z.dayEnd = di >= 0 && !was && dayDone(di) ? di + 1 : 0; Z.weekEnd = Z.dayEnd && wk && wkDone(wk) && !S.done['week-'+wk] ? wk : 0;
  studied(); Z.over = true; Z.ok = ok; Z.score = s; Z.newFriend = friendsIn().length > fr ? friendsIn().at(-1) : null; keep(); clearInterval(clock); busy = false; paint(resultView(true)); chrome(); celebrate();
}
const RAYS = `<svg class="rays" viewBox="-100 -100 200 200" aria-hidden="true">${seq(12, i => `<path d="M0 0L-13 -100H13Z" fill="#fff" transform="rotate(${i*30})"/>`).join('')}</svg>`;
const groupOf = q => q.say ? 'Nói' : q.write ? 'Viết' : q.part ? `Part ${q.part}: ${PARTS[q.part].vi}` : q.w ? 'Từ vựng' : q.id[0] === 'g' ? 'Ngữ pháp' : 'Phát âm';
function badLi(q, i, first = true) { // một câu sai trong danh sách xem lại; first: câu đầu của nhóm thì kèm lời thoại hoặc bài đọc
  if (q.say) return sayFix(q, i); if (q.pen) return penFix(q, i); const a = Z.ans[i];
  return `<li>${q.img && Z.test ? picOf(q, 'small') : ''}<p>${Z.test && q.part ? `<span class="muted">${q.no ? `Câu ${q.no}, ` : ''}Part ${q.part}.</span> ` : ''}${qLabel(q)}</p>${q.dict ? `<p class="y">Bạn gõ: ${esc(a||'(để trống)')}</p><p class="muted">${esc(q.tr)}</p>` : `${q.qvi ? `<p class="muted">${esc(q.qvi)}</p>` : ''}<p class="y">${a===undefined ? 'Bạn bỏ trống' : `Bạn chọn: ${esc(q.opts[a])}`}</p>${a !== undefined && q.why?.[a] ? `<p class="muted">${/^nghĩa là/.test(q.why[a]) ? 'Câu bạn chọn' : 'Chưa đúng vì'} ${dot(md(q.why[a]))}</p>` : ''}<p class="a">Đáp án: ${esc(q.opts[q.a])}</p><p class="muted">${md(q.ex)}</p>${q.tr && Z.test ? `<p class="muted">${esc(q.tr)}</p>` : ''}${lessonLink(q)}`}${Z.test && first ? graphTable(q) : ''}${q.lines && Z.test && first ? `<details class="talk"><summary>Lời thoại và bản dịch</summary>${q.lines.map(l => `<p><b class="en" lang="en">${whoVi(l[0])}: ${esc(l[1])}</b><span>${esc(l[2])}</span></p>`).join('')}</details>` : ''}${q.pvi && Z.test && first ? `<details><summary>Bài đọc và bản dịch</summary>${papers(q)}<p>${esc(q.pvi)}</p></details>` : ''}</li>`;
}
document.addEventListener('toggle', e => { // mở Part nào mới dựng danh sách Part đó, vì đề có thể sai cả trăm câu
  const d = e.target; if (!d.dataset?.bad || !d.open || d.dataset.full) return; d.dataset.full = 1; const seen = new Set();
  $('ul', d).innerHTML = Z.qs.map((q, i) => [q, i]).filter(([q, i]) => q.part === +d.dataset.bad && !right(q, i)).map(([q, i]) => { const f = !q.group || !seen.has(q.group); seen.add(q.group); return badLi(q, i, f); }).join('');
}, true);
function resultView(show) {
  const C = counted(), n = C.length, st = starsOf(Z.score), bad = C.filter(([q, i]) => !right(q, i)), nx = !Z.gate ? nextTask() : isPen(Z.key) ? nextPen(Z.key) : nextSay(Z.key), fr = friendsIn();
  let need = Z.ok; while (Math.round(need / n * 100) < 80) need++;
  const msg = Z.score === 100 ? 'Hoàn hảo, đúng hết luôn!' : st === 3 ? 'Xuất sắc! Đủ 3 sao rồi!' : st === 2 ? 'Làm tốt lắm!' : 'Bạn đã cố gắng rồi!';
  const tip = st === 3 ? (Z.best !== undefined && Z.score > Z.best ? `Kỷ lục mới, lần trước là ${Z.best}%.` : '') : Z.gate ? 'Luyện lại các câu chưa đạt để kéo điểm trung bình lên 80%.' : `Đúng thêm ${need - Z.ok} câu nữa là được 3 sao. Xem lại câu sai rồi thử lại nhé.`;
  const g = new Map(); if (Z.test) C.forEach(([q, i]) => { const k = groupOf(q), v = g.get(k) || [0,0]; v[1]++; if (right(q, i)) v[0]++; g.set(k, v); });
  const rawR = Z.real ? `<p class="late">${[['Nghe', 1, 4], ['Đọc', 5, 7]].map(([t, a, b]) => { const l = C.filter(([q]) => q.part >= a && q.part <= b); return l.length ? `${t} đúng <b>${l.filter(([q, i]) => right(q, i)).length} / ${l.length}</b>` : ''; }).filter(Boolean).join(', ')}.</p><p class="muted late">Đây là số câu đúng, không phải điểm TOEIC. ETS quy đổi điểm riêng cho từng đề nên trang không đoán điểm thay bạn.</p>` : '';
  const sk = SEC.map(([t], x) => [t, C.filter(([q]) => secOf(q) === x)]).filter(x => x[1].length), skills = Z.test ? `<div class="skills">${sk.map(([t, l]) => { const p = Math.round(l.filter(([q, i]) => right(q, i)).length / l.length * 100), k = SEC.findIndex(x => x[0] === t); return `<div class="${SEC[k][1]}"><b>${p}%</b><span>${t}</span><span class="bar"><i style="width:${p}%"></i></span></div>`; }).join('')}${Z.nosay ? '<div class="mint"><b>–</b><span>Nói, chưa chấm</span></div>' : ''}</div>` : '';
  const parts = g.size ? `<div class="pbars">${[...g].map(([t, [a, b]]) => `<div><span>${t}</span><span class="bar"><i style="width:${a/b*100}%"></i></span><span>${a} / ${b}</span></div>`).join('')}</div>` : '';
  const redo = Z.real ? `<a class="btn alt" href="#de-${Z.key.slice(-1)}">Luyện lại từng Part</a>` : /^[gsb]-/.test(Z.key) ? `<a class="btn alt" href="#${Z.key}">Xem lại bài giảng</a>` : '', news = [];
  if (Z.newFriend) news.push(`<div class="newpal">${petSvg(Z.newFriend, {mood:'happy', up:true})}<p><b>Bạn mới: ${PETS[Z.newFriend].name}!</b><br>Bé vừa dọn vào vườn của bạn.</p></div>`);
  if (Z.dayEnd) news.push(`<p class="tag">Xong hết bài của ngày ${Z.dayEnd}!</p>`); else if (!Z.newFriend && S.days[ymd()] === 1) news.push('<p class="tag">Vườn vừa nở thêm một bông hoa.</p>');
  const go = Z.weekEnd ? `<a class="btn" href="#exam-${Z.weekEnd}">${icon('trophy')}Thi đề tuần ${Z.weekEnd}</a>` : nx ? `<a class="btn ${Z.test && st < 3 ? 'alt' : ''}" href="#${nx}">${Z.gate ? '' : 'Học tiếp: '}${task(nx).t}</a>` : '', first = Z.test && st < 3 && !Z.weekEnd;
  const again = `<button class="btn ${go && !first ? 'alt' : ''}" data-act="again">${timed(Z.key) ? 'Thi lại' : 'Làm lại'}</button>`;
  return `<div class="play"><div class="res s${st} ${show?'show':''}" style="--n:${st}"><div class="stage3">${RAYS}<div class="stars3" role="img" aria-label="${st} trên 3 sao">${[0,1,2].map(i => `<span style="--i:${i}">${starFace(false)}${i < st ? `<span class="on">${starFace(true)}</span>` : ''}</span>`).join('')}</div></div>
  <h1 tabindex="-1" class="late">${msg}</h1>
  <p class="score"><b id="cnt">${Z.ok}</b><span>/ ${n} câu ${Z.gate ? `đạt từ ${PASS}%` : 'đúng'}</span></p>
  <div class="pct"><b><span id="pctn">${Z.score}</span>% <small>/ 100%${Z.gate ? ', trung bình cả bài' : ''}</small></b><div class="track" role="img" aria-label="${Z.gate ? 'Trung bình' : 'Đúng'} ${Z.score} phần trăm"><i style="width:${Z.score}%"></i></div><div class="marks"><span style="left:50%">${mini3(2)}50%</span><span style="left:80%">${mini3(3)}80%</span></div></div>
  ${rawR}${tip ? `<p class="late">${tip}</p>` : ''}${news.length ? `<div class="news late">${news.join('')}</div>` : ''}
  <div class="pets ${st===3?'dance':''}">${fr.slice(-6).map(k => petSvg(k, {mood: st > 1 ? 'happy' : 'smile', up: st > 1})).join('')}</div>
  <div class="row">${first ? again + go : go + again}${redo}<a class="btn alt" href="#home">Về vườn</a></div></div>
  ${parts ? `<section class="panel"><h2>Kết quả theo kỹ năng</h2>${skills}<h3>Chi tiết từng phần</h3>${parts}</section>` : ''}${sayScores()}${penScores()}
  ${!bad.length ? '' : `<h2>Xem lại ${bad.length} câu chưa đúng</h2>` + (Z.real ? `<p class="muted">Bấm vào từng Part để xem đáp án và lời giải. Xem xong thì vào luyện từng Part để làm lại.</p>${[1,2,3,4,5,6,7].map(p => { const l = bad.filter(([q]) => q.part === p); return l.length ? `<details class="panel badpart" data-bad="${p}"><summary><b>Part ${p}: ${PARTS[p].vi}</b><span>${l.length} câu</span></summary><ul class="wrongs"></ul></details>` : ''; }).join('')}` : `<ul class="wrongs">${bad.map(([q, i]) => badLi(q, i)).join('')}</ul>`)}</div>`;
}
/* màn chấm điểm: thanh % chạy, số nhảy, từng ngôi sao bật ra rồi pháo giấy */
let party = 0, startKey = '', cheered = '';
function celebrate() {
  const tk = ++party, st = starsOf(Z.score), ok = Z.ok, sc = Z.score, pal = Z.newFriend, at = (ms, f) => setTimeout(() => { if (tk === party && $('.res')) f(); }, ms);
  $('.res h1')?.focus({preventScroll:true});
  if (FX.calm()) { FX.play(st === 3 ? 'win' : 'done'); return; }
  const c = $('#cnt'), p = $('#pctn'), t0 = performance.now() + 350; let last = -1;
  c.textContent = p.textContent = 0;
  const step = now => { if (tk !== party || !c.isConnected) return; const k = Math.max(0, Math.min(1, (now - t0) / 1200)), e = 1 - (1-k)**3, v = Math.round(ok*e); p.textContent = Math.round(sc*e); if (v !== last) { c.textContent = v; if (last >= 0 && k < .92) FX.play('fill', e*sc/100); last = v; } if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); at(1700, () => { c.textContent = ok; p.textContent = sc; });
  for (let i = 0; i < st; i++) at(1780 + i*430, () => { FX.play('star', i); FX.at($$('.stars3>span')[i], 16 + i*6, 300 + i*50, ['star','star','heart'], ['#FFCB45','#FFE79C','#F0708E','#FFFFFF']); });
  const end = 1780 + st*430 + 160;
  at(end, () => { if (st === 3) { FX.play('win'); FX.rain(sc === 100 ? 5200 : 3400); } else FX.play('done'); });
  if (pal) at(end + 900, () => { FX.play('bloom'); FX.at($('.newpal'), 22, 280, ['heart','petal']); });
}
const drawQuiz = () => { if (Z.real && Z.end && Z.end < Date.now()) return outOfTime(); quitMic(); paint(Z.learn !== null && Z.learn !== undefined && Z.learn < 6 ? learnView() : quizView()); if (Z.test && Z.st !== 'M') tick(); if (Z.real && Z.st === 'L') runListen(); const d = $('#dict'); if (d) d.focus({preventScroll:true}); penReady(); };
const left = () => { const l = Math.max(0, Z.end - Date.now()); return `Còn ${Math.floor(l/6e4)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`; };
function tick() { clearInterval(clock); const f = () => { const l = Math.max(0, Z.end - Date.now()), c = $('#clock'); if (c) c.textContent = left(); if (!l && !Z.over) { if (Z.real) return outOfTime(); toast('Hết giờ rồi, mình chấm bài nhé.'); finish(); } }; f(); clock = setInterval(f, 1000); }

/* ---------- thi đề đầy đủ: phần Nghe tự phát một lần, có khoảng nghỉ như đề thật, rồi nghỉ giữa giờ, rồi phần Đọc ---------- */
const DIRS = {1: 'Mỗi tranh nghe bốn câu tả, chọn câu đúng nhất. Các câu không in trên màn hình.', 2: 'Nghe một câu hỏi và ba câu trả lời, chọn câu trả lời hợp nhất. Không có chữ trên màn hình.', 3: 'Nghe một hội thoại rồi trả lời ba câu hỏi. Đọc trước câu hỏi khi băng chưa chạy.', 4: 'Nghe một bài nói rồi trả lời ba câu hỏi. Đọc trước câu hỏi khi băng chưa chạy.'};
let on = false, nowUnit = -1, stuck = false; // on: băng đang chạy; stuck: máy không phát được tiếng
function units() { // từng đoạn băng của phần Nghe
  if (Z.un) return Z.un; const u = []; let p = 0;
  Z.qs.forEach((q, i) => { if (q.part > 4) return; if (q.part !== p) { p = q.part; u.push({dir: p, qs: [], lines: [['M', '', '', p > 2 ? 20000 : 10000]]}); }
    const N = (n, g) => ['M', `Number ${n}.`, 'c', g];
    if (p < 3) { u.push({part: p, qs: [i], lines: [N(q.no, 500), ...q.audio.slice(0, -1), [...q.audio.at(-1).slice(0, 3), 5000]]}); return; }
    let g = u.at(-1); if (g.group !== q.group) { const l = q.audio, a = q.no, F = readFull(q.full)['p' + p][+q.group.split('.')[2]]; g = {part: p, group: q.group, qs: [], lines: [['M', talkIntro(F, a, a + F.q.length - 1, p), 'c', 1000], ...l.slice(0, -1), [...l.at(-1).slice(0, 3), 1400]]}; g.head = g.lines.length; u.push(g); }
    g.qs.push(i); g.lines.push(N(q.no, 250), ['M', readFull(q.full)['p' + p][+q.group.split('.')[2]].q[+q.id.split('.')[3]][0], 'c', q.graph ? 12000 : 8000]);
  });
  return Z.un = u;
}
const optBtns = (q, i, bare) => `<div class="opts ${bare ? `abc short ${q.opts.length===3?'three':''}` : ''}">${q.opts.map((o, k) => `<button data-mark="${i}:${k}" class="${Z.ans[i]===k ? 'pick' : ''}" aria-pressed="${Z.ans[i]===k}" aria-label="Câu ${q.no}, ${L4[k]}"><i>${L4[k]}</i>${bare ? '' : `<span>${esc(o)}</span>`}</button>`).join('')}</div>`;
function listenView() {
  const U = units(), u = U[Z.lp], done = u.qs[0] ?? U.slice(Z.lp).find(x => x.qs.length)?.qs[0] ?? 0, p = u.dir || u.part;
  let h = topBar(done, 100, left()) + `<p class="sec lilac">Phần Nghe. Part ${p}: ${PARTS[p].vi}</p>`;
  const state = `<div class="tape" role="status"><span class="wave ${on ? 'on' : ''}" aria-hidden="true"><i></i><i></i><i></i><i></i></span><p id="tapesay">${stuck ? 'Máy chưa phát được băng nghe.' : on ? 'Băng đang chạy, mỗi câu chỉ phát một lần.' : 'Băng đang dừng.'}</p>${on ? '' : `<button class="btn" data-act="tape">${stuck ? 'Thử lại' : 'Nghe tiếp'}</button>`}</div>`;
  if (u.dir) return `<div class="play">${h}<section class="panel lilac dirs"><h2>Part ${p}: ${PARTS[p].vi}</h2><p>${DIRS[p]}</p><p class="muted">${PARTS[p].count} câu. Băng tự chạy sau <b id="dleft">${p > 2 ? 20 : 10}</b> giây.</p><button class="btn alt" data-act="tapeskip">Nghe luôn</button></section>${on ? '' : state}</div>`;
  if (p < 3) { const i = u.qs[0], q = Z.qs[i]; h += `<h1 class="qno">Câu ${q.no}</h1>${q.img ? picOf(q) : ''}${state}${optBtns(q, i, true)}`; }
  else h += `<h1 class="qno">Câu ${Z.qs[u.qs[0]].no}–${Z.qs[u.qs.at(-1)].no}</h1>${state}${graphTable(Z.qs[u.qs[0]])}${u.qs.map((i, n) => `<section class="tri" id="tri${n}"><p class="ask">${Z.qs[i].no}. ${Z.qs[i].ask}</p>${optBtns(Z.qs[i], i)}</section>`).join('')}`;
  return `<div class="play">${h}<button class="crumb" data-act="endlisten">Kết thúc phần Nghe sớm</button></div>`;
}
async function runListen() { // phát hết đoạn này thì tự sang đoạn sau
  if (nowUnit === Z.lp && on) return; const u = units()[Z.lp], z = Z, tk = ++token; hushFile(); on = true; stuck = false; nowUnit = Z.lp;
  const mark = $('.tape'); if (mark) { mark.outerHTML = mark.outerHTML; $('.wave')?.classList.add('on'); if ($('#tapesay')) $('#tapesay').textContent = 'Băng đang chạy, mỗi câu chỉ phát một lần.'; $('.tape .btn')?.remove(); }
  const nx = units()[Z.lp + 1]; if (nx && hasClips(nx.lines)) nx.lines.forEach(l => { if (l[1]) getPack(CLIP.get(clipKey(l))[0]).catch(() => {}); });
  const at = (i, t) => { if (u.dir) { const d = $('#dleft'); if (d) d.textContent = Math.max(0, Math.ceil(t.dur - deck.currentTime)); return; } if (u.head) { const n = Math.floor((i - u.head) / 2); $$('.tri').forEach((x, k) => x.classList.toggle('now', k === n)); } };
  let ok = false;
  try { if (hasClips(u.lines)) { await viaFile(u.lines, 1, tk, at); ok = true; } } catch (e) { if (e?.name === 'NotAllowedError' && tk === token) { on = false; nowUnit = -1; paint(listenView()); return; } } // vừa tải lại trang: trình duyệt đợi một lần chạm
  if (!ok && tk === token) ok = await slowTape(u, tk);
  if (tk !== token || Z !== z || Z.over || Z.st !== 'L') return;
  on = false; if (!ok) { stuck = true; paint(listenView()); return; }
  nextUnit();
}
async function slowTape(u, tk) { // không tải được gói giọng thì dùng giọng của máy, vẫn giữ khoảng nghỉ
  for (const l of u.lines) { if (tk !== token) return true; if (l[1]) { try { await viaBrowser([[l[0], l[1]]], 1, tk); } catch { return false; } } const end = Date.now() + l[3]; while (Date.now() < end && tk === token) { const d = $('#dleft'); if (d) d.textContent = Math.ceil((end - Date.now()) / 1000); await new Promise(f => setTimeout(f, 200)); } }
  return true;
}
function nextUnit() { if (Z.lp < units().length - 1) { Z.lp++; keep(); drawQuiz(); scrollTo(0, 0); } else endListen(); }
function endListen() { hush(); on = false; nowUnit = -1; clearInterval(clock); if (Z.key.startsWith('fn')) { finish(); scrollTo(0, 0); return; } Z.st = 'M'; Z.end = 0; keep(); drawQuiz(); scrollTo(0, 0); }
const breakView = () => { const n = Z.qs.filter((q, i) => q.part < 5 && Z.ans[i] !== undefined).length; return `<div class="play">${topBar(n, 100, 'Nghỉ')}<section class="panel start mint"><h1>Xong phần Nghe rồi!</h1><p>Bạn đã trả lời ${n} trên 100 câu. Đáp án hiện sau khi nộp cả đề.</p><p>Phần Đọc có 100 câu trong 75 phút. Đồng hồ chỉ chạy khi bạn bấm nút. Đề thật không có giờ nghỉ giữa hai phần, nên muốn giống thi thật thì bạn vào luôn nhé.</p><button class="btn huge" data-act="goread">Bắt đầu phần Đọc</button></section></div>`; };
function outOfTime() { if (Z.st === 'L') { toast('Hết 45 phút phần Nghe rồi.'); endListen(); } else { toast('Hết giờ rồi, mình chấm bài nhé.'); finish(); scrollTo(0, 0); } }

/* ---------- ôn từ bằng thẻ lật ---------- */
let RV = null;
V.review = () => {
  if (!RV) RV = {q: due().slice(0,30), i:0, flip:false, ok:0};
  if (!RV.q.length) { RV = null; return head('butter','Ôn từ','','chick',['vocab','Từ vựng']) + `<div class="wrap">${empty('Hôm nay không có từ nào đến hạn', 'Từ vừa học sẽ xuất hiện ở đây vào ngày mai. Bạn có thể học thêm từ mới.', 'cat', '#vocab', 'Chọn chủ đề')}</div>`; }
  if (RV.i >= RV.q.length) { const n = RV.ok; RV = null; busy = false; setTimeout(() => { FX.play('win'); FX.at($('.res .pets'), 30, 340, ['star','heart','petal']); }, 60); return `<div class="play"><div class="res mint pop"><div class="pets">${friendsIn().slice(-6).map(k => petSvg(k,{mood:'happy',up:true})).join('')}</div><h1>Ôn xong rồi!</h1><p>Bạn nhớ ngay ${n} từ. Từ chưa nhớ sẽ gặp lại vào ngày mai.</p><div class="row"><a class="btn" href="#home">Về vườn</a></div></div></div>`; }
  busy = true; const w = WORDS[RV.q[RV.i]];
  return `<div class="play"><div class="ptop"><a href="#vocab" aria-label="Thoát">${icon('x')}</a><span class="bar"><i style="width:${RV.i/RV.q.length*100}%"></i></span><b>${RV.i+1} / ${RV.q.length}</b></div>
  <div class="card ${RV.flip?'turn':'deal'}">${starBtn(w.id)}${topicIcon(w.topic)}<h1 lang="en">${w.en}</h1><div class="row" style="justify-content:center">${sayBtn(w.en)}<span class="ipa" style="font-size:18px">/${w.ipa}/</span></div>${RV.flip ? `<p class="mean">${w.vi}</p><div class="ex row">${sayBtn(w.ex)}<p style="text-align:left"><b class="en" lang="en">${esc(w.ex)}</b><span>${w.exVi}</span></p></div>${noteVi(w)}` : '<p class="muted">Bạn còn nhớ nghĩa không? Đoán xong hãy lật thẻ.</p>'}</div>
  ${RV.flip ? '<div class="two"><button class="btn alt" data-act="rno">Mình quên mất</button><button class="btn" data-act="ryes">Mình nhớ</button></div>' : '<button class="btn" data-act="flip">Lật thẻ</button>'}</div>`;
};

/* ---------- điều hướng ---------- */
const route = () => { const h = location.hash.slice(1); return /^[a-z0-9-]+$/.test(h) ? h : 'home'; };
const paint = h => { main.innerHTML = h; decorate(); };
function decorate() { // rải họa tiết: mỗi trang một bộ khác nhau nhưng không đổi giữa các lần vẽ lại
  const r = route(), hs = $$('.wrap h2').filter(h => !h.closest('.stage,.blk,.cols')), a = mos(r, hs.length, mosAll);
  hs.forEach((h, i) => h.insertAdjacentHTML('afterbegin', mo(a[i], 'hm')));
  const put = (q, n, w) => $$(q).forEach((x, i) => x.insertAdjacentHTML('beforeend', mos(r + q, 40, w ? mosAll : MK).slice(i*n % 32, i*n % 32 + n).map((k, j) => mo(k, 'stk s'+(j+1))).join('')));
  put('.ticket', 1); put('.cols>div', 2); put('.blk:not(.sky)', 1); put('.facts>div', 1); put('.lessons a', 1, 1); put('.card:not(.slim)', 3, 1); $$('.card:not(.slim)').forEach(x => x.insertAdjacentHTML('beforeend', `<span class="cardpal">${petSvg(pickPets($('h1', x).textContent, 1)[0])}</span>`)); put('.panel.start', 4, 1);
}
const isQuiz = r => /^(v-\w+-[12]|d-\w+|p[1-7]-\d|c-[1-8]|(?:full|fn|fd)-[1-3]|fp-[1-3]-[1-7]-\d|cau-(?:p[1-7]|f[1-3]-[1-7])-\d+(?:-\d)?|test-1|week-([1-9]|1[0-2])|mix|wrong|n-\w+-[12]|ns-[a-z-]+|k[1-5]-\d|nlai|x-\w+-[12]|xlai|y[123]-\d|[gsb]-.+-quiz)$/.test(r);
function valid(r) { const k = r.replace(/-quiz$/,''), p = k.split('-'); if (p[0]==='fp') return p[3]>=1 && p[3]<=FSETS[p[2]].length; if (p[0]==='cau') { try { return !!qById(cauId(k), 1).opts.length; } catch { return false; } } if (p[0]==='v'||p[0]==='d'||p[0]==='n'||p[0]==='x') return !!byId(TOPICS,p[1]); if (p[0]==='b') return !!byId(WLESSONS,k.slice(2)); if (/^y\d/.test(k)) return p[1]>=1 && p[1]<=WTASKS[k[1]].sets; if (k==='xlai') return weakPen().length>0 || Z?.key==='xlai'; if (p[0]==='ns') return !!DRILLS[k.slice(3)]; if (/^k\d/.test(k)) return p[1]>=1 && p[1]<=TALKS[k[1]].sets; if (k==='nlai') return weakSay().length>0 || Z?.key==='nlai'; if (p[0]==='g') return !!byId(GRAMMAR,p[1]); if (p[0]==='s') return !!byId(SOUNDS,k.slice(2)); if (/^p\d/.test(k)) return p[1]>=1 && p[1]<=nSets(k[1]); if (k==='wrong') return wrongIds().length>0 || (Z && Z.key==='wrong'); if (k==='mix') return Object.keys(S.words).length>=6; return true; }
function render(soft) {
  const r = route(); if (soft && Z?.real && !Z.over && r === Z.key) { chrome(); return; } // đang thi thì không vẽ lại khi tiến độ từ tài khoản về
  clearInterval(clock); busy = false; quitMic(); if (!soft) { on = false; nowUnit = -1; }
  if (soft && Z?.over && isQuiz(r) && r.replace(/-quiz$/,'') === Z.key) { chrome(); return; } // đang xem kết quả, đừng đổi màn hình
  if (!soft) { party++; FX.stop(); hush(); RV = MV = null; }
  if (isQuiz(r) && valid(r)) { const k = r.replace(/-quiz$/,''); if (Z?.over && !soft) Z = null;
    if ((k.startsWith('week-') || isFull(k)) && k !== startKey && !running(k) && !live(k)) { location.replace(isFull(k) ? '#de-' + k.slice(-1) : '#exam-' + k.slice(5)); return; } // tải lại trang thì về bìa đề, không tự bấm giờ
    startKey = ''; open(k); busy = true; drawQuiz(); }
  else { const [a, ...b] = r.split('-'), f = V[a]; paint(r === 'nlai' || r.startsWith('ns-') ? V.speak() : r === 'xlai' || /^(x|y\d)-/.test(r) ? V.write() : f && !(f.length && !b.length) ? f(b.join('-')) : V.home()); }
  chrome();
  if (!soft && $('.hero.won') && cheered !== ymd()) { cheered = ymd(); FX.play('win'); FX.rain(2600); } // xong bài hôm nay: mưa cánh hoa, mỗi ngày một lần
  if (!soft) { scrollTo(0,0); const h = $('#hit'); if (h) { h.scrollIntoView({block:'center'}); hitWord = null; } }
}
addEventListener('hashchange', () => { if (route() !== 'roadmap') { selDay = null; selRound = 0; } $('#sheet').hidden = true; hits(''); render(); });

/* ---------- tìm kiếm: không cần gõ dấu ---------- */
const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const body3 = g => flat([g.goal, g.body.replace(/[*`#>=~!|]/g, ' '), ...g.q.map(q => q[0])].join(' '));
const INDEX = [
 ...TOPICS.flatMap(t => t.words.map(w => ({k:flat(w.en), k2:flat(w.vi), h:'t-'+t.id, w, t:`<span lang="en">${w.en}</span> <span class="ipa">/${w.ipa}/</span>`, s:w.vi}))),
 ...TOPICS.map(t => ({k:flat(t.vi), k2:flat(t.en), h:'t-'+t.id, t:t.vi, s:'Chủ đề từ vựng'})),
 ...GRAMMAR.map(g => ({k:flat(g.vi), k2:flat(g.goal), k3:body3(g), h:'g-'+g.id, t:g.vi, s:'Ngữ pháp'})),
 ...SOUNDS.map(g => ({k:flat(g.vi), k2:flat(g.goal), h:'s-'+g.id, t:g.vi, s:'Phát âm'})),
 ...TOPICS.flatMap(t => [1,2].map(n => ({k:'luyen noi ' + flat(t.vi), k2:'phat am speaking noi ' + flat(t.en), h:`n-${t.id}-${n}`, t:`Luyện nói: ${t.vi}, phần ${n}`, s:'Đọc to, máy chấm phần trăm'}))),
 ...SOUNDS.map(g => ({k:'luyen noi ' + flat(g.vi), k2:'phat am speaking noi', h:'ns-'+g.id, t:`Luyện âm: ${g.vi}`, s:'Đọc to, máy chấm phần trăm'})),
 ...Object.entries(TALKS).map(([p, T]) => ({k:'speaking ' + flat(T.vi), k2:'noi toeic ' + flat(T.en), h:`k${p}-1`, t:`TOEIC Speaking: ${T.vi}`, s:T.en})),
 ...WLESSONS.map(g => ({k:flat(g.vi), k2:'bai hoc viet writing ' + flat(g.goal), h:'b-'+g.id, t:g.vi, s:'Bài học viết'})),
 ...TOPICS.flatMap(t => [1,2].map(n => ({k:'luyen viet ' + flat(t.vi), k2:'writing viet cau ' + flat(t.en), h:`x-${t.id}-${n}`, t:`Luyện viết: ${t.vi}, phần ${n}`, s:'Viết câu, máy chấm phần trăm'}))),
 ...Object.entries(WTASKS).map(([p, T]) => ({k:'writing ' + flat(T.vi), k2:'viet toeic ' + flat(T.en), h:`y${p}-1`, t:`TOEIC Writing: ${T.vi}`, s:T.en})),
 ...Object.entries(PARTS).map(([p, P]) => ({k:`part ${p} ${flat(P.vi)}`, k2:flat(P.en), h:'part-'+p, t:`Part ${p}: ${P.vi}`, s:P.en})),
 ...[1,2,3].map(n => ({k:`de day du so ${n}`, k2:'full test 200 cau de thi thu', h:'de-'+n, t:`Đề đầy đủ số ${n}`, s:'200 câu, 120 phút'})),
 {k:'giong my anh uc canada', k2:'accent giong doc nguoi that', h:'giong', t:'Bốn giọng Mỹ, Anh, Úc, Canada', s:'Luyện nghe'}, {k:'600 800 diem', k2:'lo trinh muc tieu bao lau', h:'plan', t:'Từ con số 0 tới 600–800', s:'Lộ trình học'}, {k:'sao luu json', k2:'export import backup tai tep', h:'chuyen', t:'Sao lưu thành tệp JSON', s:'Góc của bạn'},
 ...seq(WEEKS, i => ({k:`de thi tuan ${i+1}`, k2:'kiem tra', h:'exam-'+(i+1), t:`Đề thi tuần ${i+1}`, s:`${exNum(i+1)} câu, ${exMin(i+1)} phút`})),
 ...MENU.flatMap(m => m[1]).map(m => ({k:flat(m[1]), k2:'', h:m[0], t:m[1], s:'Mục trong trang'}))
];
let QX = null; // câu hỏi trong mọi bộ luyện và đề, chỉ dựng khi có người tìm
function quizIndex() {
  if (QX) return QX; const out = [], put = (id, p, src, en, vi, full) => out.push({h: 'cau-' + id.replace(/\./g, '-'), p, src, en, k: flat(en), k2: flat(vi || ''), k3: flat(full || '')}); // full: câu đã điền đáp án, để tìm ra nhưng không hiện lên màn hình
  const from = src => (L, id) => { const {p1, p2, p3, p4, p5, p6, p7} = L, op = o => [...optsOf(o)].sort().join(' / '); // xếp theo chữ cái cho khỏi lộ đáp án
    p1.forEach((q, i) => put(id(1, i), 1, src, op(q.o), q.vi)); p2.forEach((q, i) => put(id(2, i), 2, src, `${q[0]} ${op(q[1])}`, q[3]));
    [[3, p3], [4, p4]].forEach(([p, l]) => l.forEach((g, i) => { put(id(p, i, 0), p, src, g.lines.map(x => x[1]).join(' '), `${g.t} ${g.lines.map(x => x[2]).join(' ')}`); g.q.forEach((q, j) => put(id(p, i, j), p, src, `${q[0]} ${op(q[1])}`, q[3])); }));
    p5.forEach((q, i) => put(id(5, i), 5, src, `${q[0]} (${op(q[1])})`, q[3], q[0].replace('___', optsOf(q[1])[0])));
    p6.forEach((g, i) => { const t = g.docs ? g.docs.map(d => d.x).join(' ') : g.text; put(id(6, i, 0), 6, src, t.replace(/\[\[(\d)\]\]/g, '($1)'), `${g.t} ${g.vi}`, t.replace(/\[\[(\d)\]\]/g, (_, n) => optsOf(g.q[n-1][0])[0])); });
    p7.forEach((g, i) => { put(id(7, i, 0), 7, src, g.docs ? g.docs.map(d => d.x).join(' ') : g.text, `${g.t || g.kind} ${g.vi}`); g.q.forEach((q, j) => put(id(7, i, j), 7, src, `${q[0]} ${op(q[1])}`, q[3])); }); };
  from('bộ luyện')({p1: P1, p2: P2, p3: P3, p4: P4, p5: P5, p6: P6, p7: P7}, (p, i, j) => `p${p}.${i}${j === undefined ? '' : '.' + j}`);
  [1,2,3].forEach(n => from(`đề ${n}`)(readFull(n), (p, i, j) => `f${n}.${p}.${i}${j === undefined ? '' : '.' + j}`));
  return QX = out;
}
function snip(x, q) { // cắt đoạn quanh chữ tìm được và tô đậm chữ đó
  const t = x.en.replace(/\s+/g, ' '), at = flat(t).indexOf(q); if (at < 0) return esc(t.slice(0, 90)) + (t.length > 90 ? '…' : '');
  const a = Math.max(0, t.lastIndexOf(' ', Math.max(0, at - 28)) + (at > 28 ? 1 : 0)), b = Math.min(t.length, at + q.length + 50); return (a ? '…' : '') + esc(t.slice(a, at)) + `<mark>${esc(t.slice(at, at + q.length))}</mark>` + esc(t.slice(at + q.length, b)) + (b < t.length ? '…' : '');
}
let more = false;
function hits(v, all) {
  const box = $('#hits'), q = flat(v.trim()).replace(/\s+/g, ' '); more = !!all; if (!q) { box.hidden = true; if (!v) $('#q').value = ''; return; }
  const sc = x => x.k===q ? 0 : x.k.startsWith(q) ? 1 : (' '+x.k).includes(' '+q) ? 2 : (' '+x.k2).includes(' '+q) ? 3 : q.length>2 && (x.k.includes(q)||x.k2.includes(q)) ? 4 : q.length>3 && x.k3?.includes(q) ? 5 : 9;
  const l = INDEX.map(x => [sc(x), x]).filter(x => x[0]<9).sort((a,b) => a[0]-b[0]).slice(0,14);
  const wd = new RegExp('(^|[^a-z0-9])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), qs = q.length > 2 ? quizIndex().filter(x => wd.test(x.k) || wd.test(x.k2) || wd.test(x.k3)) : [], n = more ? 60 : 6;
  box.innerHTML = l.length || qs.length ? l.map(([, x]) => `<div><a href="#${x.h}"${x.w?` data-word="${x.w.id}"`:''}><b>${x.t}</b><small>${esc(x.s)}</small></a>${x.w?sayBtn(x.w.en):''}</div>`).join('') + (qs.length ? `<h3>Trong câu hỏi luyện thi: ${qs.length} chỗ</h3>${qs.slice(0, n).map(x => `<div><a href="#${x.h}"><b lang="en" class="qs">${snip(x, q)}</b><small>Part ${x.p}, ${x.src}</small></a></div>`).join('')}${qs.length > n ? `<button class="btn alt" data-act="morehits">Xem thêm</button>` : ''}` : '') : `<p>Chưa có mục nào khớp với “${esc(v)}”. Thử gõ ngắn hơn nhé.</p>`;
  box.hidden = false;
}
$('#q').addEventListener('input', e => hits(e.target.value));
$('#q').addEventListener('keydown', e => { if (e.key==='Escape') { hits(''); e.target.blur(); } if (e.key==='Enter') $('#hits a')?.click(); if (e.key==='ArrowDown') { e.preventDefault(); $('#hits a')?.focus(); } });
$('#hits').addEventListener('keydown', e => { const l = $$('#hits a'), i = l.indexOf(document.activeElement); if (e.key==='ArrowDown') { e.preventDefault(); l[i+1]?.focus(); } if (e.key==='ArrowUp') { e.preventDefault(); (l[i-1]||$('#q')).focus(); } if (e.key==='Escape') { hits(''); $('#q').focus(); } });

/* ---------- thao tác ---------- */
let armed = 0;
const ACT = {
  mute: b => { const on = FX.muted; setPref('sfx', on); FX.muted = !on; FX.play('right'); b.outerHTML = muteBtn(); $('[data-act=mute]').focus(); },
  start: b => { startKey = b.dataset.k > 0 ? 'week-' + b.dataset.k : b.dataset.k; if (isFull(startKey)) { on = false; nowUnit = -1; } location.hash = startKey; },
  aqplay: b => say([['W', CAU[AQ.c][0], AQ.v]], b), aqnext: () => { newAQ(AQ); $('#aq').innerHTML = aqBox(); $('#aq .say').click(); },
  trynoise: b => say([['W', 'May I have your attention, please? The train to Boston will depart from platform six.', 'a']], b), dropfull: b => { if (Date.now() - armed > 5000) { armed = Date.now(); return toast('Bài đang làm dở sẽ mất. Bấm thêm lần nữa nếu chắc chắn.'); } if (Z?.key === b.dataset.k) Z = null; try { localStorage.removeItem(sess(b.dataset.k)); } catch {} render(); },
  morehits: () => { const b = $('#hits'), y = b.scrollTop; hits($('#q').value, true); b.scrollTop = y; }, bksave: b => bkSave(b), tape: () => { nowUnit = -1; runListen(); }, tapeskip: () => { token++; hushFile(); on = false; nextUnit(); }, endlisten: () => { if (Date.now() - armed > 5000) { armed = Date.now(); return toast('Bạn sẽ không quay lại phần Nghe được. Bấm thêm lần nữa nếu chắc chắn.'); } endListen(); },
  goread: () => { Z.st = 'R'; Z.end = Date.now() + 75*6e4; Z.i = Z.qs.findIndex(q => q.part > 4); keep(); drawQuiz(); scrollTo(0, 0); },
  sheet: () => { $('#sheet').hidden = false; $('#sheet button').focus(); }, close: () => { $('#sheet').hidden = true; },
  hidevi: () => { hideVi = !hideVi; const y = scrollY; render(true); scrollTo(0,y); },
  readguide: () => { if (!isDone('guide')) { S.done.guide = {t:Date.now(), s:100}; studied(); } location.hash = 'home'; },
  lprev: () => { Z.learn--; keep(); drawQuiz(); }, lnext: () => { Z.learn++; keep(); drawQuiz(); scrollTo(0,0); if (Z.learn < 6) $('.card .say')?.click(); },
  hint: () => { Z.hint = true; drawQuiz(); }, peek: () => { Z.peek = true; drawQuiz(); },
  dict: () => { const v = $('#dict').value.trim(); if (!v) return toast('Bạn gõ thử vài chữ nghe được trước nhé.'); Z.ans[Z.i] = v; Z.typed = ''; record(Z.i); keep(); drawQuiz(); cheer($('.diff')); $('#nextb').focus({preventScroll:true}); },
  mic: () => talk(), mictest: () => micTest(), playme: b => replay(b), nosay: () => { Z.nosay = !Z.nosay; keep(); if (!Z.test && Z.nosay) { const j = Z.qs.findIndex((q, i) => i > Z.i && !q.say); if (j < 0) { finish(); scrollTo(0,0); return; } Z.i = j; } drawQuiz(); },
  pen: () => grade1(), chip: b => penChip(b), unchip: () => penUnchip(), penadd: b => penAdd(b.dataset.add), penask: b => penAsk(b),
  next: () => { miss = ''; if (Z.gate && !mayPass(Z.i)) return toast(`Đạt ${PASS}% rồi mình qua câu tiếp nhé.`); Z.hint = Z.peek = false; if (Z.i < Z.qs.length-1) { Z.i++; keep(); drawQuiz(); scrollTo(0,0); } else { finish(); scrollTo(0,0); } },
  tprev: () => { Z.i--; keep(); drawQuiz(); scrollTo(0,0); }, tnext: () => { Z.i++; keep(); drawQuiz(); scrollTo(0,0); },
  submit: () => { const m = counted().filter(([, i]) => Z.ans[i] === undefined).length; if (m && Date.now() - armed > 5000) { armed = Date.now(); return toast(`Còn ${m} câu chưa làm. Bấm nộp thêm lần nữa nếu bạn chắc chắn.`); } finish(); scrollTo(0,0); },
  again: () => { const k = Z.key; party++; FX.stop(); Z = null; if (k==='wrong' && !wrongIds().length) { location.hash = 'note'; return; } if (k==='nlai' && !weakSay().length) { location.hash = 'speak'; return; } if (k==='xlai' && !weakPen().length) { location.hash = 'write'; return; } open(k); busy = true; drawQuiz(); scrollTo(0,0); },
  mvgive: b => mvGive(b), mvcopy: () => mvCopy(), mvtake: () => mvTake(),
  flip: () => { RV.flip = true; FX.play('flip'); paint(V.review()); }, rno: () => rate(false), ryes: () => rate(true),
  reset: b => { if (Date.now() - armed > 5000) { armed = Date.now(); b.textContent = 'Bấm lần nữa để xóa hết'; return; } S = {...blank(), e: Date.now()}; Z = null; selDay = null; selRound = 0; vTier = -1; try { localStorage.removeItem(SESS); localStorage.removeItem(SESS+'-exam'); localStorage.removeItem(SESS+'-full'); } catch {} save(); render(); toast('Đã xóa. Vườn mới bắt đầu lại từ ngày 1.'); }
};
function cheer(el) { // phản hồi ngay sau mỗi câu luyện
  if (right(Z.qs[Z.i], Z.i)) { const n = combo(Z.i); FX.play('right', n); FX.at(el, 10 + Math.min(n, 6)*2, 230 + Math.min(n, 6)*18); } else FX.play('wrong');
}
function rate(ok) { if (ok) { FX.play('right', RV.ok); FX.at($('.card h1'), 12, 240, ['heart','star']); } else FX.play('tap'); const id = RV.q[RV.i], again = RV.q.indexOf(id) < RV.i; if (!again) { setBox(id, ok ? (S.words[id].b + 1) : 1); if (ok) RV.ok++; save(); } if (!ok) RV.q.push(id); RV.i++; RV.flip = false; if (RV.i === 5 || RV.i === RV.q.length) if (!S.days[ymd()]) studied(); paint(V.review()); chrome(); }
document.addEventListener('click', e => {
  unlock();
  const t = e.target, b = t.closest('[data-mark],[data-voice],[data-aq],[data-say],[data-qsay],[data-act],[data-pick],[data-go],[data-day],[data-round],[data-tier],[data-tab],[data-star],[data-word],[data-pet],.hidevi .m>b,.hidevi .m p span');
  if (!t.closest('#find')) $('#hits').hidden = true;
  if (t.id === 'sheet') $('#sheet').hidden = true;
  if (t.closest('#skip')) { e.preventDefault(); main.focus(); return; }
  if (t.closest('.btn,.stone,.cup,.tile,.topic,.ticket,.exb,[data-tab],[data-go],.tasks a,.lessons a,#nav a,#tabs a') && b?.dataset.act !== 'next') FX.play('tap');
  const pal = t.closest('.gang .pet,.friends div:not(.lock) .pet,.res .pet,.tile .pet,.empty .pet,.cardpal .pet,.fb .pet'); if (pal && !b) { pal.classList.remove('boing'); void pal.getBoundingClientRect(); pal.classList.add('boing'); FX.play('bloom'); FX.at(pal, 9, 190, ['heart','flower'], ['#F0708E','#FF9FB3','#FFCB45']); }
  if (!b) return; const d = b.dataset;
  if (d.mark) { const [i, k] = d.mark.split(':').map(Number); if (Z.st !== 'L') return; Z.ans[i] = k; keep(); $$(`[data-mark^="${i}:"]`).forEach(x => { x.classList.toggle('pick', x === b); x.setAttribute('aria-pressed', x === b); }); FX.play('tap'); return; }
  if (d.voice) return say([['W', d.t, d.voice]], b);
  if (d.aq) { if (AQ.a) return; AQ.a = d.aq; AQ.n++; if (d.aq === AQ.k) { AQ.ok++; FX.play('right', 1); } else FX.play('wrong'); $('#aq').innerHTML = aqBox(); $('#aq [data-act=aqnext]').focus({preventScroll:true}); return; }
  if (d.say) return say(d.say, b);
  if ('qsay' in d) return say(Z.qs[Z.i].audio, b, d.qsay === 'slow');
  if (d.act) return ACT[d.act](b);
  if (d.pick) { if (Z.ans[Z.i] !== undefined && !Z.test) return; Z.ans[Z.i] = +d.pick; keep();
    if (Z.test) { $$('[data-pick]').forEach(x => x.classList.toggle('pick', x === b)); $('#nums').innerHTML = nums(); const w = Object.keys(Z.ans).length/Z.qs.length*100; barAt = w; $('.lane').style.cssText = `--w:${w}%;--w0:${w}%`; FX.play('tap'); return; } // không vẽ lại để giọng đọc đang phát không bị ngắt nút
    record(Z.i); const y = scrollY; drawQuiz(); scrollTo(0,y); cheer($('.opts .good i')); { const n = $('#nextb'); n.focus({preventScroll:true}); n.scrollIntoView({block:'nearest'}); const q = Z.qs[Z.i]; if (q.after) say(q.after, null, false, true); } return; }
  if (d.go) { Z.i = +d.go; keep(); drawQuiz(); scrollTo(0,0); return; }
  if (d.round) { selRound = +d.round; paint(V.roadmap()); $(`[data-round="${d.round}"]`).focus({preventScroll:true}); return; }
  if (d.tier) { vTier = +d.tier; const y = scrollY; paint(V.vocab()); scrollTo(0, y); $(`[data-tier="${d.tier}"]`).focus({preventScroll:true}); return; }
  if (d.day) { selDay = +d.day; const y = scrollY; paint(V.roadmap()); scrollTo(0,y); $(`[data-day="${d.day}"]`).focus({preventScroll:true}); return; }
  if (d.tab) { noteTab = d.tab; paint(V.note()); $(`[data-tab="${d.tab}"]`).focus(); return; }
  if (d.star) { const on = !S.star[d.star]?.on; S.star[d.star] = {on, t:Date.now()}; save(); b.setAttribute('aria-pressed', on); if (on) { FX.play('bloom'); FX.at(b, 10, 200, ['star'], ['#FFCB45','#FFE79C']); } toast(on ? 'Đã lưu vào sổ tay.' : 'Đã bỏ khỏi sổ tay.'); return; }
  if (d.word) { hitWord = d.word; if (b.getAttribute('href') === location.hash) { hits(''); render(); } return; }
  if (d.pet) { const l = PETS[d.pet].say, s = l[Math.floor(Math.random()*l.length)]; b.classList.remove('jump'); void b.getBoundingClientRect(); b.classList.add('jump'); setTimeout(() => b.classList.remove('jump'), 650); FX.at(b, 9, 210, ['heart'], ['#F0708E','#FF9FB3']); toast(`${PETS[d.pet].name}: ${s}`, d.pet); say(s); return; }
  b.classList.toggle('see');
});
document.addEventListener('keydown', e => {
  if ((e.key==='Enter'||e.key===' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click',{bubbles:true})); return; }
  if (e.key==='Escape') $('#sheet').hidden = true;
  if (e.target.id==='dict' && e.key==='Enter') { e.preventDefault(); if (!Z.test) ACT.dict(); else if (Z.i < Z.qs.length-1) ACT.tnext(); return; }
  if (e.target.id==='pen' && e.key==='Enter' && !e.isComposing && !e.target.dataset.long) { e.preventDefault(); if (!Z.test) grade1(); else if (Z.i < Z.qs.length-1) ACT.tnext(); return; }
  if (e.target.matches('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key==='/') { e.preventDefault(); $('#q').focus(); return; }
  const n = '1234'.indexOf(e.key) >= 0 && e.key ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase()); if (busy && n >= 0 && e.key.length===1) $(`[data-pick="${n}"]:not([disabled])`)?.click();
});
document.addEventListener('input', e => { if (e.target.id==='pname') setPref('name', e.target.value.trim()); if (e.target.id==='dict') typed(e.target); if (e.target.id==='pen') penInput(e.target); if (e.target.id==='mvpaste') mvRead(e.target.value); });
document.addEventListener('change', e => { if (e.target.id==='prate') setPref('rate', +e.target.value); if (e.target.id==='pvoice') setPref('voice', e.target.value); if (e.target.id==='pnoise') { setPref('noise', e.target.value); hush(); } if (e.target.id==='bkfile') bkRead(e.target); if (e.target.id==='psfx') { setPref('sfx', e.target.value === '1'); FX.muted = e.target.value !== '1'; FX.play('right'); } });

document.body.insertAdjacentHTML('afterbegin', PATTERN); $('#side').insertAdjacentHTML('beforeend', `<div class="sidepals">${flock('menu' + Math.random(), [], 3, 3)}</div>`);
$('#logo').innerHTML = $('#logo2').innerHTML = petFace('bunny'); $('#findic').innerHTML = icon('search');
render(); sync();
if (location.protocol === 'file:' || location.hostname === 'localhost') window.__vt = {task, NW, NW0, LATER, STAGES, drawQuiz, deck, amb, CLIP, clipKey, hasClips, units, track, BOX, fpList, FSETS, quizIndex, hits, PENSETS, todayPen, nextPen, weakPen, penQ, penId, penR, penS, SAYSETS, sayQ, todaySay, nextSay, weakSay, weekIds, wkLessons, starsOf, DAYS, idsFor, qById, isQuiz, valid, V, merge, blank, toCode, fromCode, pack, unpack, canon, set S(x) { S = x; }, set settled(x) { settled = x; }, get S() { return S; }, get Z() { return Z; }};
}
