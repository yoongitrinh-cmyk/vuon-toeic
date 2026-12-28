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
let S = blank(), doc = null, inAccount = false, fresh = false, saving = false, again = false, timer = 0, settled = !window.claude; // settled: đã biết chắc tài khoản có tiến độ hay không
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
async function push() {
  if (!doc || !fresh) return;
  if (saving) { again = true; return; }
  saving = true;
  try { await doc.set(JSON.parse(JSON.stringify(S))); inAccount = true; } catch { inAccount = false; }
  saving = false; if (again) { again = false; push(); }
}
async function sync() {
  try {
    const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    const id = db && user && await user.id(); if (!id) { settled = true; return; }
    doc = db.doc('data/users/' + id + '/progress');
    doc.onSnapshot(sn => {
      const remote = sn.exists ? JSON.parse(JSON.stringify(sn.data())) : null, before = canon(S);
      if (remote) S = merge(S, remote);
      if (canon(S) !== before) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} if (!busy) render(true); else chrome(); }
      if (!sn.metadata?.fromCache) { fresh = settled = true; if (remote) inAccount = true; if (remote ? canon(merge(blank(), remote)) !== canon(S) : Object.keys(S.days).length || Object.keys(S.pref).length) push(); }
    }, () => { doc = null; inAccount = false; settled = true; });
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
const isF = v => /female|samantha|zira|aria|jenny|susan|karen|victoria|moira|tessa|michelle|google us/i.test(v.name), isM = v => !isF(v) && /male|david|guy|mark|daniel|alex|fred|ryan|christopher/i.test(v.name);
function voiceFor(who) {
  const us = voices.filter(v => /en[-_]US/i.test(v.lang)), pool = us.length ? us : voices;
  return (who === 'M' ? pool.find(isM) || voices.find(isM) : pool.find(isF) || voices.find(isF)) || pool[0];
}
const viaBrowser = (lines, rate, tk) => new Promise((ok, no) => {
  if (!synth) return no(new Error('none'));
  synth.cancel(); let i = 0;
  const next = () => {
    if (tk !== token) return ok(); if (i >= lines.length) return ok();
    const [who, text] = lines[i++], u = new SpeechSynthesisUtterance(text), v = voiceFor(who);
    u.lang = 'en-US'; if (v) { u.voice = v; u.lang = v.lang; } u.rate = rate; u.pitch = who === 'M' ? (v && isM(v) ? 1 : .75) : 1.05;
    const wd = setTimeout(() => { synth.cancel(); no(new Error('silent')); }, 4000);
    u.onstart = () => clearTimeout(wd); u.onend = () => { clearTimeout(wd); setTimeout(next, 260); };
    u.onerror = e => { clearTimeout(wd); tk !== token ? ok() : no(e); };
    window.__u = u; synth.speak(u);
  };
  setTimeout(next, 60);
});
const viaClaude = (lines, rate) => tts.speak(lines.map(([who, text]) => ({text, voice: {W:'airy', M:'buttery'}[who] || 'glassy'})), {rate: Math.max(.7, rate), language: 'en'});
async function say(lines, btn, slow, quiet) {
  if (typeof lines === 'string') lines = [['W', lines]];
  lines = lines.map(([who, t]) => [who, t.replace(/(?<!\b(?:will|to|can) )\bresume\b/g, 'résumé')]); // viết có dấu để giọng đọc nói đúng danh từ, không đọc thành động từ "tiếp tục"
  const was = btn?.classList.contains('on'), tk = ++token;
  $$('.on[data-say],.on[data-qsay]').forEach(b => b.classList.remove('on'));
  try { synth?.cancel(); tts?.stop(); } catch {}
  if (was) return;
  btn?.classList.add('on');
  const rate = slow ? .7 : pref('rate', .9), src = pref('voice', 'auto');
  const order = src === 'claude' || (src === 'auto' && (lines.length > 1 || !voices.length)) ? ['c','b'] : ['b','c'];
  let ok = false;
  for (const o of order) {
    if (o === 'c' && !tts) continue;
    try { await (o === 'c' ? viaClaude(lines, rate) : viaBrowser(lines, rate, tk)); ok = true; break; }
    catch (e) { if (tk !== token || /stop/i.test(e?.code || '')) { ok = true; break; } if (e?.code === 'not_granted') tts = null; }
  }
  if (tk === token) { btn?.classList.remove('on'); if (!ok && !quiet) toast('Thiết bị này chưa phát được giọng đọc tiếng Anh. Bạn thử mở trang bằng Chrome hoặc Edge nhé.'); }
}
const sayBtn = (text, cls = '') => `<button class="say ${cls}" data-say="${esc(text)}" aria-label="Nghe: ${esc(text)}">${icon('speak')}</button>`;
let toastT; const toast = (m, k) => { const t = $('#toast'); t.innerHTML = (k ? petFace(k) : '') + `<span>${esc(m)}</span>`; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3800); };

/* ---------- lộ trình 60 ngày ---------- */
const STAGES = [
 {id:1, vi:'Làm quen lại', pet:'bunny', pals:['bunny','hamster','chick'], c:'pink', d:'Phát âm, câu đơn giản với to be và hiện tại đơn, 72 từ gần gũi nhất.', days:`guide s-alphabet v-greet-1|s-short-long v-greet-2|g-be v-time-1|s-e-ae-uh v-time-2|g-noun d-greet|s-diphthong v-people-1|g-article v-people-2|s-consonant v-home-1|g-poss v-home-2|s-ending d-people|g-present v-verbs-1|s-s-ed v-verbs-2|g-dodoes v-num-1|s-stress v-num-2|d-verbs c-1`},
 {id:2, vi:'Ghép câu và mở tai', pet:'frog', pals:['frog','puppy','pig'], c:'mint', d:'Các thì cơ bản, giới từ, câu hỏi. Bắt đầu nghe Part 1 và Part 2.', days:`g-there v-adj-1|v-adj-2 p1-1|g-cont v-food-1|v-food-2 p1-2|d-adj p2-1|g-prep v-city-1|v-city-2 p2-2|g-wh v-jobs-1|v-jobs-2 p2-3|d-food p2-4|g-past v-office-1|v-office-2 d-city|g-future v-work-1|v-work-2 d-office|d-work c-2`},
 {id:3, vi:'Vào nhịp TOEIC', pet:'bear', pals:['bear','fox','koala'], c:'butter', d:'Từ loại, so sánh, bị động. Làm Part 5, thử Part 3, 4 và 7.', days:`g-wordform v-meeting-1|v-meeting-2 p5-1|g-modal v-shop-1|v-shop-2 p5-2|d-meeting p3-1|g-compare v-travel-1|v-travel-2 p5-3|g-perfect v-hotel-1|v-hotel-2 p3-2|d-travel p4-1|g-passive v-hr-1|v-hr-2 p5-4|v-order-1 p7-1|v-order-2 p7-2|d-hotel c-3`},
 {id:4, vi:'Ghép thành bài thi', pet:'cat', pals:['cat','capy','unicorn'], c:'lilac', d:'Câu phức, từ nối, đủ cả 7 Part, kết thúc bằng một đề mini.', days:`g-toving v-finance-1|v-finance-2 p5-5|g-conj v-market-1|v-market-2 p6-1|d-finance p3-3|g-relative v-contract-1|v-contract-2 p4-2|g-cond v-tech-1|v-tech-2 p6-2|p3-4 p7-3|g-agree v-event-1|v-event-2 p4-3|v-health-1 p5-6|v-health-2 p7-4|c-4 test-1`}
];
const DAYS = STAGES.flatMap(s => s.days.split('|').map(d => ({stage: s.id, tasks: d.split(' ')})));
const SETS = {1:[[0,3],[3,6]], 2:[[0,5],[5,10],[10,15],[15,20]], 3:4, 4:3, 5:[[0,5],[5,10],[10,15],[15,20],[20,25],[25,30]], 6:2, 7:4};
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
  if (k === 'week') return {t:`Đề thi tuần ${a}`, s:`${exNum(+a)} câu, ${exMin(+a)} phút`, i:'trophy', c:'butter'};
  if (id === 'guide') return {t:'Hiểu về bài thi TOEIC', s:'Đọc 5 phút', i:'guide', c:'butter'};
  if (k === 's') { const l = byId(SOUNDS, id.slice(2)); return {t:l.vi, s:'Phát âm, khoảng 10 phút', i:'sound', c:'sky'}; }
  if (k === 'g') { const l = byId(GRAMMAR, a); return {t:l.vi, s:'Ngữ pháp, khoảng 15 phút', i:'grammar', c:'mint'}; }
  if (k === 'v') { const t = byId(TOPICS, a); return {t:`${t.vi}, phần ${b}`, s:'6 từ mới, khoảng 8 phút', i:'vocab', c:'pink'}; }
  if (k === 'd') { const t = byId(TOPICS, a); return {t:`Nghe chép: ${t.vi}`, s:'6 câu, khoảng 8 phút', i:'listen', c:'lilac'}; }
  if (k === 'c') return {t:`Kiểm tra chặng ${a}`, s:'26 câu, khoảng 20 phút', i:'test', c:'peach'};
  if (k === 'test') return {t:'Đề mini 4 kỹ năng', s:'42 câu, 50 phút', i:'test', c:'peach'};
  const p = +k[1], P = PARTS[p]; return {t:`Part ${p}, bộ ${a}: ${P.vi}`, s:p < 5 ? 'Luyện nghe, khoảng 8 phút' : 'Luyện đọc, khoảng 8 phút', i:P.skill, c:p < 5 ? 'lilac' : 'peach'};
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
 ['', [['home','Hôm nay','home'],['roadmap','Lộ trình 60 ngày','road']]],
 ['Học nền tảng', [['sound','Phát âm','sound'],['vocab','Từ vựng','vocab'],['grammar','Ngữ pháp','grammar']]],
 ['Luyện theo đề thi', [['listen','Nghe: Part\u00a01\u2060–\u20604','listen'],['speak','Nói: chấm phát âm','mic'],['read','Đọc: Part\u00a05\u2060–\u20607','read'],['write','Viết: học và chấm','write'],['tests','Thi và kiểm tra','trophy']]],
 ['Góc của bạn', [['note','Sổ tay và tiến độ','note'],['chuyen','Chuyển vườn','move'],['guide','Hiểu về TOEIC','guide']]]
];
const parentOf = r => /^(n|ns|nlai|k\d)(-|$)/.test(r) ? 'speak' : /^(b|x|xlai|y\d)(-|$)/.test(r) ? 'write' : ({t:'vocab',v:'vocab',d:'vocab',review:'vocab',mix:'vocab',g:'grammar',s:'sound',c:'tests',test:'tests',week:'tests',exam:'tests',wrong:'note'}[r.split('-')[0]] || (/^(p|part-)[1-4]/.test(r) ? 'listen' : /^(p|part-)[5-7]/.test(r) ? 'read' : r));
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
  const title = all ? `${you[0].toUpperCase()+you.slice(1)} đã đi hết 60 ngày rồi!` : wrapped ? `Xong bài hôm nay rồi, ${you} giỏi quá!` : `Chào ${you}! Hôm nay học ${left} bài nhỏ nhé.`;
  const mon = (new Date().getDay() + 6) % 7, wk = ['T2','T3','T4','T5','T6','T7','CN'].map((l, n) => { const k = plus(n - mon), y = S.days[k]; return `<span class="${n===mon?'now':''}"><i>${y ? `<svg viewBox="-14 -38 28 40" aria-label="đã học">${flower(0,0,n)}</svg>` : ''}</i>${l}</span>`; }).join('');
  const nf = Object.entries(PETS).find(([, p]) => p.after > nDays()), st = streak();
  const tile = (h, c, t, p, k) => `<a class="tile ${c}" href="#${h}"><h3>${t}</h3><p>${p}</p>${petSvg(k)}${mos(h, 2).map((x, i) => mo(x, 't'+(i+1))).join('')}</a>`;
  return `<section class="hero ${wrapped ? 'won' : ''}">${garden(nDays(), friendsIn())}<div><h1>${title}</h1>
  <div class="daycard"><header><h2>${wrapped ? `Tiếp theo: ngày ${i+1}` : `Ngày ${i+1}`}</h2><span class="muted">${STAGES[d.stage-1].vi}</span></header><ul class="tasks">${d.tasks.map(taskLi).join('')}</ul>
  ${nx ? `<a class="btn" href="#${nx}">${wrapped ? 'Học trước một chút' : nDays() ? 'Học tiếp' : 'Bắt đầu bài đầu tiên'}</a>` : `<a class="btn" href="#review">Ôn lại từ vựng</a>`}</div></div></section>
  <div class="wrap">${settled && !nDays() ? moveBanner('Đã học ở trang khác?', 'Mang bài đã học, hoa và sao từ trang cũ sang đây.') : ''}${examBanner()}<div class="duo">${speakBanner()}${penBanner()}</div><div class="trio">
   <div class="blk pink"><h2>${st ? `${st} ngày liên tiếp` : 'Tuần này của bạn'}</h2><div class="week">${wk}</div></div>
   <div class="blk butter"><h2>Từ cần ôn</h2><p class="big">${du}</p><p>${du ? 'Ôn vài phút cho khỏi quên.' : 'Chưa có từ nào đến hạn.'}</p>${du ? `<p style="margin-top:12px"><a class="btn alt" href="#review">Ôn ngay</a></p>` : ''}</div>
   <div class="blk sky"><h2>${nf ? 'Bạn mới sắp đến' : 'Vườn đã đông đủ'}</h2><p style="padding-right:64px">${nf ? `${nf[1].name} sẽ dọn vào vườn sau <b>${nf[1].after - nDays()} ngày học</b> nữa.` : `Cả ${PK.length} bé đều ở đây với bạn.`}</p><span class="soon">${petSvg(nf ? nf[0] : 'penguin')}</span></div></div>
  <div><h2 style="margin-bottom:14px">Muốn học riêng một phần</h2><div class="tiles">
   ${tile('sound','sky','Phát âm','Bảng âm và 8 bài sửa lỗi người Việt hay gặp','puppy')}${tile('vocab','pink','Từ vựng','24 chủ đề, 288 từ có giọng đọc và câu mẫu','bunny')}${tile('grammar','mint','Ngữ pháp','22 bài, giải thích bằng tiếng Việt','panda')}
   ${tile('listen','lilac','Luyện nghe','Part 1 đến Part 4, có lời thoại và bản dịch','fox')}${tile('speak','mint','Luyện nói','Đọc to vào micro, máy chấm phần trăm từng câu','frog')}${tile('read','peach','Luyện đọc','Part 5 đến Part 7, giải thích từng câu','koala')}
   ${tile('write','sky','Luyện viết','12 bài học viết, viết câu, email và bài nêu ý kiến','cat')}${tile('tests','butter','Thi và kiểm tra','12 đề thi hằng tuần đủ nghe, nói, đọc, viết và một đề mini','unicorn')}${tile('roadmap','pink','Lộ trình 60 ngày','Xem hôm nay học gì, tuần sau học gì','penguin')}</div></div></div>`;
};
function examBanner() {
  const k = curWeek(), d = S.done['week-'+k], ready = wkDone(k), left = wkDays(k).filter(i => !dayDone(i)).length, on = running('week-'+k);
  const p = on ? `Bài đang làm dở, còn ${Math.ceil((on.end - Date.now())/6e4)} phút.` : d ? `Lần tốt nhất ${d.s}%. ${d.s < 80 ? 'Thi lại để lấy đủ 3 sao nhé.' : 'Đủ 3 sao rồi, giỏi quá!'}` : ready ? `Bạn học xong tuần ${k} rồi. Thi để gom sao thôi!` : `Còn ${left} ngày học nữa là xong tuần ${k}. Muốn thi thử trước cũng được.`, old = oldWeeks();
  return `<a class="exb ${ready && !d ? 'ready' : ''}" href="#exam-${k}"><span class="cupic">${icon('trophy')}</span><span class="tx"><b>Đề thi tuần ${k}</b><span>${p}</span>${old.length ? `<span class="old">Bạn còn đề tuần ${old.join(', ')} chưa làm, vào mục Thi và kiểm tra để làm bù.</span>` : ''}</span>${mini3(starsOf(d?.s ?? 0))}<span class="btn">${on ? 'Làm tiếp' : d ? 'Thi lại' : 'Xem đề'}</span></a>`;
}
/* bài nói đi theo lộ trình: học âm nào, chủ đề nào thì luyện nói phần đó */
const SAYSETS = [...DAYS.flatMap((d, i) => d.tasks.map(t => [t[0] === 's' && t[1] === '-' ? 'n' + t : /^v-/.test(t) ? t.replace('v', 'n') : '', i])).filter(x => x[0]), ...[1,2,3,4,5].flatMap(p => seq(TALKS[p].sets, i => [`k${p}-${i+1}`, 60]))];
const nextSay = k => { const at = SAYSETS.findIndex(x => x[0] === k), l = [...SAYSETS.slice(at + 1), ...SAYSETS.slice(0, at + 1)]; return l.find(x => !isDone(x[0]) && x[0] !== k)?.[0]; };
const todaySay = () => (SAYSETS.find(([k, d]) => d <= curDay() && !isDone(k)) || SAYSETS.find(([k]) => !isDone(k)) || SAYSETS[0])[0];
function speakBanner() {
  const k = todaySay(), t = task(k);
  return `<a class="exb sayb" href="#${k}"><span class="cupic">${icon('mic')}</span><span class="tx"><b>Luyện nói hôm nay</b><span>${t.t.replace(/^Luyện (nói|âm): /, '')}. Đọc to, máy chấm phần trăm, đạt ${PASS}% là qua câu.</span></span><span class="btn">Luyện nói</span></a>`;
}
/* bài viết cũng đi theo lộ trình: học từ nào thì viết câu với từ đó, học ngữ pháp nào thì tới bài viết cần nó */
const PENDAY = {'b-cau':0,'b-dau':4,'b-dongtu':11,'b-tranh':18,'b-haitu':20,'y1-1':21,'b-noi':24,'y1-2':26,'b-thu':29,'y1-3':31,'b-lichsu':33,'b-traloi':36,'y2-1':37,'y1-4':39,'y2-2':40,'b-ykien':41,'b-doan':45,'y2-3':47,'b-baiviet':49,'y3-1':50,'y3-2':52,'y2-4':53,'y3-3':54,'y3-4':56,'y3-5':58,'y3-6':59};
const PENSETS = [...Object.entries(PENDAY), ...DAYS.flatMap((d, i) => d.tasks.filter(t => /^v-/.test(t)).map(t => [t.replace('v', 'x'), i]))].sort((a, b) => a[1] - b[1]);
const nextPen = k => { const at = PENSETS.findIndex(x => x[0] === k), l = [...PENSETS.slice(at + 1), ...PENSETS.slice(0, at + 1)]; return l.find(x => !isDone(x[0]) && x[0] !== k)?.[0]; };
const todayPen = () => (PENSETS.find(([k, d]) => d <= curDay() && !isDone(k)) || PENSETS.find(([k]) => !isDone(k)) || PENSETS[0])[0];
function penBanner() {
  const k = todayPen(), t = task(k);
  return `<a class="exb penb" href="#${k}"><span class="cupic">${icon('write')}</span><span class="tx"><b>Luyện viết hôm nay</b><span>${k[0] === 'b' ? `Bài học: ${t.t}. Đọc bài giảng rồi viết 6 câu.` : `${t.t.replace(/^Luyện viết: /, '')}. Viết xong máy chấm và chỉ chỗ sai.`}</span></span><span class="btn">Luyện viết</span></a>`;
}
const extras = i => { const l = [...SAYSETS.filter(x => x[1] === i).map(x => [x[0], 'mic']), ...PENSETS.filter(x => x[1] === i).map(x => [x[0], 'write'])]; return l.length ? `<h3 class="more">Luyện nói và viết của ngày này</h3><div class="chips">${l.map(([k, ic]) => `<a href="#${k}">${icon(isDone(k) ? 'check' : ic)}${task(k).t}</a>`).join('')}</div>` : ''; };
let selDay = null;
const cup = k => { const d = S.done['week-'+k]; return `<a class="cup ${d ? 'got' : wkDone(k) ? 'ready' : ''}" href="#exam-${k}" aria-label="Đề thi tuần ${k}${d ? `, tốt nhất ${d.s}%` : ''}">${icon('trophy')}${mini3(starsOf(d?.s ?? 0))}</a>`; };
V.roadmap = () => {
  const cur = curDay(); if (selDay === null) selDay = cur;
  const n = DAYS.filter((_, i) => dayDone(i)).length;
  return head('sky','Lộ trình 60 ngày',`Bạn đã xong ${n} trên 60 ngày. Mỗi ngày phần chính khoảng 20 phút, làm cả bài nói và bài viết thì khoảng 40 phút, có ngày gần một tiếng. Học 5 ngày một tuần thì mất 12 tuần. Bấm vào viên đá để xem bài, bấm vào cúp để thi cuối tuần.`,'chick') + `<div class="wrap">${STAGES.map((s, si) => {
    const base = si * 15, open = selDay >= base && selDay < base + 15;
    return `<section class="stage ${s.c}"><div class="who"><h2>Chặng ${s.id}: ${s.vi}</h2><p>${s.d}</p>${flock('chang'+s.id, s.pals, 3, 3)}</div><div>${[0,1,2].map(w => `<div class="weekrow"><span>Tuần ${si*3+w+1}</span>${[0,1,2,3,4].map(k => { const i = base+w*5+k, dn = dayDone(i); return `<button class="stone ${i===cur&&!dn?'now':''}" data-day="${i}" aria-pressed="${i===selDay}" aria-label="Ngày ${i+1}${dn?', đã xong':''}">${dn ? `<svg viewBox="-14 -40 28 42">${flower(0,0,i)}</svg>` : i+1}</button>`; }).join('')}${cup(si*3+w+1)}</div>`).join('')}</div>
    ${open ? `<div class="plan"><h3>Ngày ${selDay+1}</h3><ul class="tasks">${DAYS[selDay].tasks.map(taskLi).join('')}</ul>${extras(selDay)}</div>` : ''}</section>`; }).join('')}</div>`;
};
const lessonList = (arr, pre, c) => `<ul class="lessons ${c}">${arr.map(l => { const d = isDone(pre+l.id); return `<li><a href="#${pre}${l.id}" class="${d?'ok':''}"><span class="no">${d ? icon('check') : l.no}</span><span><b>${l.vi}</b><small>${l.goal}</small></span></a></li>`; }).join('')}</ul>`;
GRAMMAR.forEach((l, i) => l.no = i+1); SOUNDS.forEach((l, i) => l.no = i+1); WLESSONS.forEach((l, i) => l.no = i+1);
V.sound = () => head('sky','Phát âm','Học phần này trước, vì phát âm đúng thì tai mới nghe ra. Bấm vào một âm để nghe từ mẫu.','chick') + `<div class="wrap"><a class="exb sayb" href="#speak"><span class="cupic">${icon('mic')}</span><span class="tx"><b>Đọc thử, máy chấm điểm</b><span>Học xong bài nào thì luyện nói bài đó, để biết mình đọc đúng bao nhiêu phần trăm.</span></span><span class="btn">Luyện nói</span></a><section><h2>8 bài học</h2>${lessonList(SOUNDS,'s-','sky')}</section>
  <section class="panel"><h2>Bảng âm tiếng Anh (giọng Mỹ)</h2>${Object.entries(IPA).map(([g, l], n) => `<div class="${['pink','peach','sky','mint'][n]}"><h3>${g}</h3><div class="ipas">${l.map(([s, w, d]) => `<button data-say="${w}"><b>/${s}/</b><span class="en" lang="en">${w}</span><small>${d}</small></button>`).join('')}</div></div>`).join('')}
  <p class="muted">Nhiều sách ghi 44 âm theo giọng Anh. Bảng này theo giọng Mỹ vì gặp nhiều trong tài liệu TOEIC. Đề thi thật có cả giọng Mỹ, Anh, Canada và Úc.</p></section></div>`;
V.grammar = () => head('mint','Ngữ pháp','22 bài xếp từ dễ đến khó. Mỗi bài có giải thích, câu mẫu để nghe và 6 câu luyện tập.','bear') + `<div class="wrap">${STAGES.map(s => `<section><h2>Chặng ${s.id}: ${s.vi}</h2>${lessonList(GRAMMAR.filter(g => g.stage===s.id),'g-','mint')}</section>`).join('')}</div>`;
V.vocab = () => { const d = due().length, k = Object.keys(S.words).length; return head('pink','Từ vựng',`24 chủ đề, mỗi chủ đề 12 từ chia làm hai phần. Bạn đã học ${k} trên 288 từ.`,'bunny') + `<div class="wrap">
  <div class="empty"><div style="flex:1"><h3>${d ? `${d} từ đang chờ bạn ôn` : k ? 'Hôm nay không có từ nào đến hạn' : 'Từ bạn học sẽ được nhắc ôn ở đây'}</h3><p class="muted">Từ nào nhớ tốt sẽ lâu gặp lại hơn: 1 ngày, 3 ngày, 1 tuần, 2 tuần, rồi 1 tháng.</p></div>${d ? '<a class="btn" href="#review">Ôn ngay</a>' : k >= 6 ? '<a class="btn alt" href="#mix">Đố vui từ đã học</a>' : ''}</div>
  ${STAGES.map(s => `<section><h2>Chặng ${s.id}: ${s.vi}</h2><div class="topics ${s.c}">${TOPICS.filter(t => t.stage===s.id).map(t => `<a class="topic" href="#t-${t.id}">${topicIcon(t.id)}<span><b>${t.vi}</b><small>${learned(t)} trên 12 từ</small><span class="bar"><i style="width:${learned(t)/12*100}%"></i></span></span></a>`).join('')}</div></section>`).join('')}</div>`; };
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
const partCard = p => { const P = PARTS[p], n = nSets(p), d = Array.from({length:n}, (_, i) => isDone(`p${p}-${i+1}`)).filter(Boolean).length; return `<section class="panel ${p<5?'lilac':'peach'}"><div class="row" style="justify-content:space-between"><h2>Part ${p}: ${P.vi}</h2><span class="muted">${P.en}, đề thật có ${P.count} câu</span></div><p>${P.what}</p><div class="row">${Array.from({length:n}, (_, i) => `<a class="btn ${isDone(`p${p}-${i+1}`)?'alt':''}" href="#p${p}-${i+1}">${isDone(`p${p}-${i+1}`)?icon('check'):''}Bộ ${i+1}</a>`).join('')}<a class="crumb" style="margin:0" href="#part-${p}">Xem cách làm và bẫy hay gặp${icon('next')}</a></div></section>`; };
V.listen = () => head('lilac','Luyện nghe','Mỗi bài nghe lại bao nhiêu lần cũng được. Làm xong sẽ có lời thoại và bản dịch.','cat') + `<div class="wrap">${[1,2,3,4].map(partCard).join('')}
  <section class="panel sky"><h2>Nghe chép chính tả</h2><p>Nghe một câu rồi gõ lại. Đây là cách luyện tai nhanh nhất cho người mới, dùng chính câu mẫu của từng chủ đề từ vựng.</p><div class="row">${TOPICS.filter(t => learned(t) || t.stage===1).map(t => `<a class="btn alt" href="#d-${t.id}">${isDone('d-'+t.id)?icon('check'):''}${t.vi}</a>`).join('')}</div></section></div>`;
V.read = () => head('peach','Luyện đọc','Bắt đầu từ Part 5, vì mỗi câu chỉ có một chỗ trống. Part 7 để sau khi đã quen từ vựng.','frog') + `<div class="wrap">${[5,6,7].map(partCard).join('')}</div>`;
V.part = p => { const P = PARTS[p]; if (!P) return V.listen(); const l = P.skill==='listen'; return head(l?'lilac':'peach',`Part ${p}: ${P.vi}`,P.what,l?'cat':'frog',l?['listen','Luyện nghe']:['read','Luyện đọc']) + `<div class="wrap"><article class="lesson"><p>Trong đề thật, Part ${p} (${P.en}) có <b>${P.count} câu</b>, mỗi câu ${P.opts} lựa chọn.</p><h2>Cách làm</h2><ol>${P.how.map(h => `<li>${h}</li>`).join('')}</ol><div class="note">${petFace(pickPets(P.trap, 1)[0])}<p>${P.trap}</p></div></article>${partCard(p)}</div>`; };
V.tests = () => { const now = curWeek(), sum = allStars(); return head('butter','Thi và kiểm tra','Mỗi đề có đủ bốn kỹ năng nghe, nói, đọc, viết. Đúng từ 80% là được đủ 3 sao.','penguin') + `<div class="wrap">
  <section><div class="row" style="justify-content:space-between"><h2>12 đề thi hằng tuần</h2><span class="purse">${starFace(true)}<b>${sum}</b> trên 36 sao</span></div>
  <div class="exams">${seq(WEEKS, i => { const k = i+1, d = S.done['week-'+k], l = wkLessons(k), on = running('week-'+k); return `<a class="ticket ${STAGES[Math.floor(i/3)].c} ${k===now?'now':''}" href="#exam-${k}">${k===now ? `<em>${wkDone(k) && !d ? 'Nên thi' : 'Tuần này'}</em>` : ''}<b class="wk">Tuần ${k}</b><small>${l.v.map(t => byId(TOPICS,t).vi).join(', ')}</small>${mini3(starsOf(d?.s ?? 0))}<span class="best">${on ? 'Đang làm dở' : d ? `Tốt nhất ${d.s}%` : `${exNum(k)} câu, ${exMin(k)} phút`}</span></a>`; }).join('')}</div></section>
  <section><h2>Kiểm tra theo chặng</h2><p class="muted" style="margin:6px 0 14px">Mỗi chặng ba tuần có một bài 26 câu, không tính giờ. Câu hỏi được trộn mới mỗi lần làm.</p><div class="cols">${STAGES.map(s => { const d = S.done['c-'+s.id]; return `<div class="${s.c}"><h2>Chặng ${s.id}</h2><p>10 câu từ vựng, 10 câu ngữ pháp, 4 câu nói và 2 câu viết.</p>${d ? `<p>${mini3(starsOf(d.s))} Tốt nhất <b>${d.s}%</b></p>` : ''}<p style="margin-top:14px"><a class="btn ${d?'alt':''}" href="#c-${s.id}">${d?'Làm lại':'Làm bài'}</a></p></div>`; }).join('')}</div></section>
  <section class="panel"><h2>Đề mini 4 kỹ năng</h2><p>42 câu trong 50 phút: đủ bảy Part nghe và đọc, thêm 5 câu nói và 5 câu viết, trong đó có một câu tả tranh và một email. Nên làm sau khi học hết 60 ngày.</p>${S.done['test-1'] ? `<p>${mini3(starsOf(S.done['test-1'].s))} Tốt nhất <b>${S.done['test-1'].s}%</b></p>` : ''}<p class="muted">Các đề ở đây ngắn và dễ hơn đề thật, nên kết quả chỉ để tham khảo, không quy đổi ra điểm TOEIC được.</p><a class="btn" href="#test-1">${running('test-1') ? 'Làm tiếp' : 'Vào làm đề'}</a></section></div>`; };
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
  <section class="panel"><h2>Sau 60 ngày thì sao?</h2><p>Bạn sẽ có nền ngữ pháp, gần 300 từ thông dụng và quen mặt cả bảy Part. Đó là điểm xuất phát tốt để luyện đề đầy đủ, chưa phải là điểm đến. Bước tiếp theo là làm trọn đề 200 câu bằng sách chính thức của ETS, và học thêm từ mỗi ngày.</p><button class="btn" data-act="readguide">${isDone('guide')?'Đã đọc, về trang Hôm nay':'Mình đọc xong rồi'}</button></section>
  <section><h2>Tham khảo khi làm trang</h2><ul class="muted" style="margin-top:10px"><li>Cấu trúc đề: <a href="https://www.ets.org/toeic/about/listening-reading.html">ETS</a>, <a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html">IIBC</a>, <a href="https://prepedu.com/vi/blog/cau-truc-de-thi-toeic">PREP</a></li><li>Thứ tự lộ trình cho người mất gốc: <a href="https://pasal.edu.vn/lo-trinh-hoc-toeic-cho-nguoi-mat-goc.html">Pasal</a>, <a href="https://www.anhngumshoa.com/tin-tuc/lo-trinh-hoc-toeic-cho-nguoi-mat-goc-34807.html">Ms Hoa</a>, <a href="https://prepedu.com/vi/blog/lo-trinh-hoc-toeic-cho-nguoi-moi-bat-dau">PREP</a></li><li>Cách chia theo Part, flashcard, nghe chép: <a href="https://study4.com/tests/toeic/">STUDY4</a></li></ul><p class="muted" style="margin-top:10px">Bài học và câu hỏi trên trang này được viết riêng, không lấy từ đề thi thật.</p></section></div>`; };
let noteTab = 'progress';
V.note = () => {
  const T = [['progress','Tiến độ'],['saved','Từ đã lưu'],['wrong','Câu đã sai'],['prefs','Tùy chỉnh']]; let b = '';
  if (noteTab === 'progress') { const now = new Date(), y = now.getFullYear(), m = now.getMonth(), off = (new Date(y,m,1).getDay()+6)%7, n = new Date(y,m+1,0).getDate();
    b = `<div class="facts"><div class="pink"><b>${nDays()}</b>ngày đã học</div><div class="butter"><b>${streak()}</b>ngày liên tiếp</div><div class="mint"><b>${Object.keys(S.words).length}</b>từ đã học</div><div class="lilac"><b>${Object.keys(S.done).length}</b>bài đã xong</div></div>
    <section class="panel"><h2>Tháng ${m+1} năm ${y}</h2><div class="cal">${'<i></i>'.repeat(off)}${Array.from({length:n}, (_, i) => { const k = ymd(new Date(y,m,i+1)); return `<span class="${S.days[k]?'y':''} ${k===ymd()?'now':''}">${S.days[k] ? `<svg viewBox="-14 -40 28 42" aria-label="Ngày ${i+1} đã học">${flower(0,0,i)}</svg>` : i+1}</span>`; }).join('')}</div></section>
    <section class="panel"><h2>Các bạn trong vườn</h2><div class="friends">${Object.entries(PETS).map(([k, p]) => `<div class="${p.after<=nDays()?'':'lock'}">${petSvg(k)}${p.after<=nDays() ? p.name : `Còn ${p.after-nDays()} ngày học`}</div>`).join('')}</div></section>${moveBanner('Chuyển vườn', 'Mang toàn bộ tiến độ sang trang khác hoặc máy khác.')}`; }
  if (noteTab === 'saved') { const l = Object.keys(S.star).filter(k => S.star[k].on && WORDS[k]).sort((a,c) => S.star[c].t - S.star[a].t); b = l.length ? `<ul class="words">${l.map(k => wordLi(WORDS[k])).join('')}</ul>` : empty('Chưa có từ nào được lưu', 'Khi học từ vựng, bấm vào ngôi sao cạnh từ khó để cất vào đây.', 'chick', '#vocab', 'Đi học từ vựng'); }
  if (noteTab === 'wrong') { const l = wrongIds(); b = l.length ? `<div class="row"><a class="btn" href="#wrong">Luyện lại ${Math.min(l.length,20)} câu</a><span class="muted">Làm đúng thì câu đó tự biến mất khỏi sổ.</span></div><ul class="wrongs">${l.slice(0,40).map(id => { const q = qById(id, 1); return `<li><p>${qLabel(q)}</p><p class="a">${md(q.opts[q.a])}</p><p class="muted">${md(q.ex)}</p></li>`; }).join('')}</ul>` : empty('Sổ câu sai đang trống', 'Câu nào làm sai trong bài luyện sẽ nằm ở đây kèm lời giải.', 'frog', '#grammar', 'Đi luyện ngữ pháp'); }
  if (noteTab === 'prefs') b = `<section class="panel"><label class="fld">Các bé gọi bạn là gì?<input id="pname" maxlength="24" value="${esc(pref('name',''))}" placeholder="Tên của bạn"></label>
    <label class="fld">Tốc độ đọc<select id="prate">${[[.75,'Chậm'],[.9,'Vừa, dễ nghe'],[1,'Bình thường']].map(([v,t]) => `<option value="${v}"${pref('rate',.9)==v?' selected':''}>${t}</option>`).join('')}</select></label>
    <label class="fld">Giọng đọc<select id="pvoice">${[['auto','Tự động chọn'],['browser','Giọng của máy'],['claude','Giọng Claude']].map(([v,t]) => `<option value="${v}"${pref('voice','auto')===v?' selected':''}>${t}</option>`).join('')}</select></label>
    <label class="fld">Âm thanh hiệu ứng<select id="psfx"><option value="1"${pref('sfx',true)?' selected':''}>Bật</option><option value="0"${pref('sfx',true)?'':' selected'}>Tắt</option></select></label>
    <button class="btn alt" data-say="Hello! Welcome to your English garden.">${icon('speak')}Nghe thử</button>
    <p class="muted">${inAccount ? 'Tiến độ được lưu vào tài khoản của bạn, mở ở máy khác vẫn còn.' : 'Tiến độ đang được lưu trên trình duyệt này. Hãy luôn mở bằng cùng một máy và trình duyệt để không mất.'} Muốn sang trang khác hoặc máy khác, bạn dùng <a href="#chuyen">Chuyển vườn</a>.</p></section>
    <section class="panel"><h2>Bắt đầu lại từ đầu</h2><p>Xóa toàn bộ tiến độ, từ đã học và hoa trong vườn. Không lấy lại được.</p><button class="btn alt" data-act="reset">Xóa tiến độ</button></section>`;
  return head('lilac','Sổ tay và tiến độ','Từ đã lưu, câu đã sai và khu vườn của bạn.','cat') + `<div class="wrap"><div class="tabs" role="tablist">${T.map(([k,t]) => `<button role="tab" data-tab="${k}" aria-selected="${k===noteTab}">${t}</button>`).join('')}</div>${b}</div>`;
};

/* ---------- chuyển vườn: gói tiến độ thành một đoạn mã, dán ở trang khác thì gộp vào ---------- */
let MV = null, mvTurn = 0;
const mv = () => MV ||= {code:'', sum:'', part:false, said:'', paste:'', got:null, err:'', done:''};
const moveBanner = (t, p) => `<a class="exb mvb" href="#chuyen"><span class="cupic">${icon('move')}</span><span class="tx"><b>${t}</b><span>${p}</span></span><span class="btn">Chuyển vườn</span></a>`;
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
  rows('pref', id => /^(name|rate|voice|sfx)$/.test(id), (v, _, id) => ({name: typeof v === 'string', rate: [.75,.9,1].includes(v), voice: ['auto','browser','claude'].includes(v), sfx: typeof v === 'boolean'})[id] && {v: id === 'name' ? v.slice(0, 24) : v});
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
const mvSee = m => m.err ? `<p class="mverr">${m.err}</p>` : m.got ? `<div class="mvgot"><p>${m.got.pref.name?.v ? `Vườn của <b>${esc(m.got.pref.name.v)}</b> có ` : 'Trong mã có '}${sumOf(m.got)}.</p><button class="btn" data-act="mvtake">Nhận vườn này</button></div>` : '';
V.chuyen = () => {
  const m = mv();
  return head('butter','Chuyển vườn','Mang bài đã học, hoa, sao, điểm nói và bài viết sang trang khác hoặc máy khác.','bunny') + `<div class="wrap">
  ${m.done ? `<section class="panel mvok"><h2>${m.done === 'new' ? 'Vườn đã sang tới nơi!' : 'Vườn này đã có đủ rồi'}</h2><p>${m.done === 'new' ? 'Bây giờ vườn ở đây có ' : 'Mọi thứ trong mã đều đã có sẵn ở đây. Vườn có '}${sumOf(S)}.</p><a class="btn" href="#home">Về vườn học tiếp</a></section>` : ''}
  <section class="panel"><h2>Bước 1: lấy mã ở trang cũ</h2><p>Mở trang cũ, vào mục Chuyển vườn này rồi bấm nút dưới đây. Vườn ở trang cũ vẫn còn nguyên.</p>
   ${m.code ? `<p>Trong mã có ${m.sum}.${m.part ? ' <b class="mverr">Chưa tải được tiến độ trong tài khoản, nên mã chỉ có phần lưu trên máy này. Bạn tải lại trang rồi lấy mã lần nữa nhé.</b>' : ''}</p><textarea id="mvcode" class="mvbox" readonly rows="4" spellcheck="false" aria-label="Mã chuyển vườn">${m.code}</textarea><div class="row"><button class="btn" data-act="mvcopy">Sao chép mã</button><span id="mvsaid" class="muted" role="status">${m.said}</span></div>` : `<button class="btn" data-act="mvgive">Lấy mã chuyển vườn</button>`}</section>
  <section class="panel"><h2>Bước 2: dán mã vào trang mới</h2><p>Mở trang mới, vào mục Chuyển vườn, dán mã vào ô này rồi bấm nhận.</p>
   <textarea id="mvpaste" class="mvbox" rows="4" spellcheck="false" autocomplete="off" placeholder="Dán mã vào đây" aria-label="Dán mã chuyển vườn">${esc(m.paste)}</textarea><div id="mvsee" aria-live="polite">${mvSee(m)}</div></section>
  <section class="panel"><h2>Cần biết trước khi chuyển</h2><ul><li>Hai vườn được gộp lại, không mất gì. Bài nào làm ở cả hai trang thì giữ điểm cao hơn.</li><li>Sau khi chuyển, hai trang không tự cập nhật theo nhau. Học thêm ở trang cũ thì bạn lấy mã mới và dán lại.</li><li>Bài đang làm dở không đi theo. Bạn làm xong rồi hãy lấy mã.</li><li>Mã có tên và bài học của bạn, nên chỉ dán vào vườn của mình.</li></ul></section></div>`;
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
  const m = mv(), n = ++mvTurn; m.paste = v; const x = await fromCode(v); if (n !== mvTurn || MV !== m) return; // chữ dán sau thắng chữ dán trước
  m.err = x.err || ''; m.got = x.got || null; if ($('#mvsee')) { $('#mvsee').innerHTML = mvSee(m); $('#mvsee>*')?.scrollIntoView({block:'center'}); }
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
function qById(id, seed) {
  const r = rng(seed + ':' + id), mix = o => { const c = Array.isArray(o) ? o : o.split('|'), s = shuffle(c, r); return {opts: s, a: s.indexOf(c[0])}; };
  if (id[0] === 'n' || id[0] === 'k') return sayQ(id);
  if (/^[xby]/.test(id)) return penQ(id, r);
  if (id[0] === 'w') { // từ vựng
    const [, wid, ty] = id.split('~'), w = WORDS[wid], T = byId(TOPICS, w.topic), pool = shuffle(T.words.filter(x => x.id !== wid), r).slice(0,3), f = ty === '1' ? 'en' : 'vi';
    return {id, w, ...mix([w[f], ...pool.map(x => x[f])]), sub: ['Từ này nghĩa là gì?','Chọn từ tiếng Anh đúng','Nghe và chọn nghĩa'][ty], ask: ty === '2' ? '' : ty === '1' ? esc(w.vi) : `<span class="en" lang="en">${w.en}</span>`, audio: ty === '1' ? null : [['W', w.en]], hint: ty === '2', ex: `\`${w.en}\` /${w.ipa}/: ${w.vi}.`, tr: `${w.ex} (${w.exVi})`, after: w.en};
  }
  if (id[0] === 'd') { const w = WORDS[id.slice(2)]; return {id, dict: w.ex, tr: w.exVi, audio: [['W', w.ex]], sub: 'Nghe rồi gõ lại câu bạn nghe được', opts: [], ex: ''}; }
  if (/^[gs]-/.test(id)) { const n = id.lastIndexOf('.'), l = byId(id[0]==='g'?GRAMMAR:SOUNDS, id.slice(2,n)), q = l.q[+id.slice(n+1)];
    return id[0] === 'g' ? {id, ask: md(q[0]).replace('___','<u>&emsp;&emsp;</u>'), sub: /___/.test(q[0]) ? 'Chọn từ điền vào chỗ trống' : '', ...mix(q[1]), ex: q[2], fill: q[0]} : {id, sub: 'Nghe và chọn từ bạn nghe được', audio: [['W', q[0].length === 1 ? q[0] + '.' : q[0]]], hint: true, ...mix(q[1]), ex: q[2]}; }
  const [pp, a, b] = id.split('.'), p = +pp[1], i = +a, base = {id, part: p};
  if (p === 1) { const q = P1[i], m = mix(q.o); return {...base, img: q.img, sub: 'Nghe bốn câu và chọn câu tả đúng tranh', ...m, audio: m.opts.map((o, n) => ['W', L4[n] + '. ' + o]), blind: true, ex: q.ex, tr: q.vi}; }
  if (p === 2) { const q = P2[i], m = mix(q[1]); return {...base, sub: 'Nghe câu hỏi và chọn câu trả lời phù hợp', ...m, audio: [['M', q[0]], ...m.opts.map((o, n) => ['W', L4[n] + '. ' + o])], blind: true, heard: q[0], ex: q[2], tr: q[3]}; }
  if (p === 3 || p === 4) { const g = (p===3?P3:P4)[i], q = g.q[+b]; return {...base, group: pp+a, ask: esc(q[0]), sub: `${g.t}, câu ${+b+1} trên 3`, ...mix(q[1]), audio: g.lines.map(l => [l[0], l[1]]), lines: g.lines, ex: q[2]}; }
  if (p === 5) { const q = P5[i]; return {...base, ask: md(q[0]).replace('___','<u>&emsp;&emsp;</u>'), sub: 'Chọn từ điền vào chỗ trống', ...mix(q[1]), ex: q[2], tr: q[3], fill: q[0]}; }
  if (p === 6) { const g = P6[i], q = g.q[+b]; return {...base, group: pp+a, passage: esc(g.text).replace(/\[\[(\d)\]\]/g, (_, n) => `<span class="gap ${n==+b+1?'now':''}">(${n})</span>`), pvi: g.vi, ask: `Chọn đáp án cho chỗ trống (${+b+1})`, sub: `${g.kind}: ${g.t}`, ...mix(q[0]), ex: q[1]}; }
  const g = P7[i], q = g.q[+b]; return {...base, group: pp+a, passage: esc(g.text), pvi: g.vi, ask: esc(q[0]), sub: `${g.kind}, câu ${+b+1} trên ${g.q.length}`, ...mix(q[1]), ex: q[2]};
}
const qLabel = q => q.pen ? penLabel(q) : q.say ? `<b class="en" lang="en">${esc(q.say === 'free' ? q.img ? 'Describe the picture.' : q.q.q : q.text)}</b>` : q.img ? `<span class="muted">Part 1</span> ${esc(q.tr)}` : q.heard ? `<b class="en" lang="en">${esc(q.heard)}</b>` : q.dict ? `<b class="en" lang="en">${esc(q.dict)}</b>` : q.ask || (q.audio ? `Nghe: <b class="en" lang="en">${esc(q.w ? q.w.en : q.audio[0][1])}</b>` : '');
const wrongIds = () => Object.keys(S.wrong).filter(k => S.wrong[k].on).sort((a,b) => S.wrong[b].t - S.wrong[a].t);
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
  if (k === 'c') { const ws = TOPICS.filter(t => t.stage == a).flatMap(t => t.words), gs = GRAMMAR.filter(g => g.stage == a).flatMap(g => seq(6, i => `g-${g.id}.${i}`)); return [...shuffle(ws, r).slice(0,10).map((w, i) => `w~${w.id}~${i%3}`), ...shuffle(gs, r).slice(0,10), ...sayWrite(ws, r).slice(0,6)]; }
  if (k === 'wrong') return wrongIds().slice(0,20);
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
const hush = () => { token++; $$('.on[data-say],.on[data-qsay]').forEach(b => b.classList.remove('on')); try { synth?.cancel(); tts?.stop(); } catch {} };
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
     ${EAR.voice && last ? `<button class="btn alt" data-act="playme">${icon('listen')}Nghe lại giọng mình</button>` : ''}</div></div>`;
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
V.speak = () => {
  const ids = Object.keys(S.say), good = ids.filter(k => S.say[k].s >= PASS).length, weak = weakSay(), pill = (k, t) => { const d = S.done[k]; return `<a href="#${k}" class="${d ? 'ok' : ''}">${t}${d ? ` <b>${d.s}%</b>` : ''}</a>`; };
  return head('mint', 'Luyện nói', `Đọc to vào micro, máy nghe và chấm từ 0 đến 100%. Đạt ${PASS}% thì qua câu tiếp theo.${ids.length ? ` Bạn đã đạt ${good} trên ${ids.length} câu từng đọc.` : ''}`, 'fox') + `<div class="wrap">${speakBanner()}
  <div class="cols even">${micPanel('Lần đầu trình duyệt sẽ hỏi, bạn chọn cho phép.')}<section class="panel"><h2>Thang điểm</h2><div class="scale"><span class="r" style="flex:40">Dưới 40%<small>chưa rõ</small></span><span class="m" style="flex:40">40–79%<small>gần được</small></span><span class="g" style="flex:30">Từ 80%<small>đạt</small></span></div><p class="muted">Đọc ${TRIES} lần chưa đạt thì được để dành câu đó, học tiếp câu khác.</p></section></div>
  ${weak.length ? `<div class="empty">${petSvg('puppy')}<div style="flex:1"><h3>${weak.length} câu cần luyện lại</h3><p class="muted" style="margin-bottom:12px">Đạt ${PASS}% thì câu đó tự rời khỏi đây.</p><a class="btn" href="#nlai">Luyện lại ${Math.min(12, weak.length)} câu</a></div></div>` : ''}
  <section><h2>Luyện từng âm</h2>${lessonList(SOUNDS, 'ns-', 'sky')}</section>
  <section><h2>Từ và câu theo chủ đề</h2><div class="saytopics">${TOPICS.map(t => `<div class="${STAGES[t.stage-1].c}">${topicIcon(t.id)}<div><b>${t.vi}</b><p>${pill(`n-${t.id}-1`, 'Từ 1–6')}${pill(`n-${t.id}-2`, 'Từ 7–12')}</p></div></div>`).join('')}</div></section>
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
  const end = s.match(/[.?!]$/)?.[0] || '.', w = s.replace(/[.?!]$/, '').split(' '), f = w[0].replace(/[^\w']/g, ''); if (!/^I('|$)/.test(f) && !NAMES.has(f)) w[0] = w[0][0].toLowerCase() + w[0].slice(1);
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
  <section><h2>Viết câu theo chủ đề từ vựng</h2><div class="saytopics">${TOPICS.map(t => `<div class="${STAGES[t.stage-1].c}">${topicIcon(t.id)}<div><b>${t.vi}</b><p>${pill(`x-${t.id}-1`, 'Từ 1–6')}${pill(`x-${t.id}-2`, 'Từ 7–12')}</p></div></div>`).join('')}</div></section>
  <section><h2>Làm quen bài thi TOEIC Writing</h2><p class="muted" style="margin:6px 0 14px">Bài thi thật có 8 câu trong khoảng 60 phút, điểm từ 0 đến 200. Ở đây là ba dạng bài đó, viết ngắn và dễ hơn cho người mới.</p><div class="talks">${Object.entries(WTASKS).map(([p, x]) => `<div class="panel ${x.c}"><div class="row" style="justify-content:space-between"><h3>${x.vi}</h3><span class="muted">${x.q}</span></div><p>${x.d}</p><p class="how">${md(x.how)}</p><div class="chips">${seq(x.sets, i => { const k = `y${p}-${i+1}`, d = S.done[k]; return `<a href="#${k}">${d ? icon('check') : ''}${p === '3' ? WESSAYS[i].t : `Bộ ${i+1}`}${d ? `, ${d.s}%` : ''}</a>`; }).join('')}</div></div>`).join('')}</div></section>
  ${mine.length ? `<section class="panel"><h2>Bài bạn đã viết</h2><p class="muted">Trang giữ bản được điểm cao nhất của mỗi email và bài nêu ý kiến.</p>${mine.map(k => { const q = penQ(k, Math.random); return `<details class="mywr"><summary><span>${penLabel(q)}</span><b class="badge ${band(S.wr[k].s)}">${S.wr[k].s}%</b></summary><div class="paper sky" lang="en">${esc(S.wr[k].x)}</div><button class="btn alt" style="margin-top:12px" data-act="penask" data-id="${k}">${icon('note')}Sao chép, nhờ Claude chữa</button></details>`; }).join('')}</section>` : ''}
  <section class="panel"><h2>Máy chấm thế nào?</h2><p>Câu ngắn thì trang so với các cách viết đúng, rồi chỉ ra từ thiếu, từ thừa, từ sai dạng, chữ hoa và dấu câu. Câu tả tranh, email và bài nêu ý kiến thì chấm theo đủ ý, bố cục, số từ và các lỗi người Việt mới học hay gặp.</p><ul><li>Máy bắt được lỗi thường gặp, chưa bắt được hết mọi lỗi ngữ pháp và cũng chưa hiểu bạn viết có hợp lý không. Điểm này để luyện tập, không phải điểm TOEIC Writing.</li><li>Nếu bạn viết một câu khác câu mẫu mà vẫn đúng, máy có thể chấm thấp. Bạn xem câu mẫu, viết lại, hoặc để dành sau ${TRIES} lần.</li><li>Muốn được chữa kỹ như có giáo viên, viết xong email hay bài nêu ý kiến, bạn bấm <b>Sao chép, nhờ Claude chữa</b> rồi dán vào một đoạn chat.</li><li>Bài viết được chấm ngay trên máy bạn. Đừng ghi địa chỉ, số điện thoại thật vào bài tập.</li></ul>
  <p class="muted">Dạng câu hỏi và cách chấm dựa theo <a href="https://www.ets.org/toeic/about/speaking-writing.html">ETS</a> và <a href="https://www.iibc-global.org/english/toeic/test/sw/about/format.html">IIBC</a>.</p></section></div>`;
};

/* ---------- làm bài ---------- */
let Z = null, busy = false, clock = 0;
const timed = k => /^(test|week)-/.test(k), sess = k => SESS + (timed(k) ? '-exam' : '');
const read = k => { try { return JSON.parse(localStorage.getItem(sess(k)) || 'null'); } catch { return null; } };
const running = k => { const o = read(k); return o && o.key === k && Date.now() - o.at < 864e5 && (!o.end || o.end > Date.now()) ? o : null; };
const keep = () => { if (Z) try { Z.over ? localStorage.removeItem(sess(Z.key)) : localStorage.setItem(sess(Z.key), JSON.stringify({key:Z.key, seed:Z.seed, ids:Z.ids, i:Z.i, ans:Z.ans, learn:Z.learn, end:Z.end, tr:Z.tr, dr:Z.dr, nosay:Z.nosay, at:Date.now()})); } catch {} };
const live = k => Z && Z.key === k && !Z.over && (!Z.end || Z.end > Date.now());
function open(key) {
  if (live(key)) return;
  let o = running(key);
  if (!o) { const seed = Math.floor(Math.random()*1e9); o = {key, seed, ids: idsFor(key, seed), i:0, ans:{}, learn: key[0]==='v' && key[1]==='-' ? 0 : null, end: timed(key) ? Date.now() + (key[0]==='w' ? exMin(+key.slice(5)) : 50)*6e4 : 0}; }
  Z = {tr:{}, dr:{}, ...o, test: timed(key), gate: isSay(key) || isPen(key), over:false}; miss = ''; last = null; lastPen = null; Z.qs = Z.ids.map(id => qById(id, Z.seed)); barAt = 0; keep();
}
const homeOf = k => { const p = k.split('-'); return isSay(k) ? 'speak' : p[0]==='b' ? k : isPen(k) ? 'write' : p[0]==='v'||p[0]==='d' ? 't-'+p[1] : p[0]==='g'||p[0]==='s' ? k : /^p\d/.test(k) ? 'part-'+k[1] : p[0]==='week' ? 'exam-'+p[1] : p[0]==='c'||p[0]==='test' ? 'tests' : k==='wrong' ? 'note' : 'vocab'; };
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
const nums = () => SEC.map(([t], g) => { const l = Z.qs.map((q, k) => [q, k]).filter(([q]) => secOf(q) === g); return l.length ? `<div class="nums"><span>${t}</span>${l.map(([, k]) => `<button data-go="${k}" class="${k===Z.i?'c':''} ${Z.ans[k]!==undefined?'f':''}" aria-label="Câu ${k+1}${Z.ans[k]!==undefined?', đã làm':''}">${k+1}</button>`).join('')}</div>` : ''; }).join('');
function quizView() {
  const i = Z.i, q = Z.qs[i], n = Z.qs.length, picked = Z.ans[i] !== undefined, show = picked && !Z.test, ok = show && right(q, i);
  const blind = q.blind && !show && !Z.peek;
  let h = topBar(Z.test ? Object.keys(Z.ans).length : i + ((q.say || q.pen ? right(q, i) : show)?1:0), n, Z.test ? '' : `Câu ${i+1} / ${n}`);
  if (Z.test) h += `<p class="sec ${SEC[secOf(q)][1]}">${q.part ? `Part ${q.part}: ${PARTS[q.part].vi}` : q.say ? 'Nói' : q.write ? 'Viết' : 'Ôn bài đã học'}</p>`;
  if (q.say) return `<div class="play">${h}${sayView(q, i)}${Z.test ? testNav(i, n) : ''}</div>`;
  if (q.pen) return `<div class="play">${h}${penView(q, i)}${Z.test ? testNav(i, n) : ''}</div>`;
  if (q.sub) h += `<p class="sub">${esc(q.sub)}</p>`;
  if (q.img) h += scene(q.img);
  if (q.passage) h += `<div class="paper ${q.part===6?'mint':'peach'}" lang="en">${q.passage}</div>`;
  if (q.audio) h += `<div class="listenbox"><button class="say big" data-qsay aria-label="Nghe">${icon('speak')}</button><p>${q.lines ? 'Bấm để nghe cả đoạn. Đọc câu hỏi trước rồi hãy nghe.' : q.hint || q.dict || q.blind ? 'Bấm để nghe, nghe lại bao nhiêu lần cũng được.' : 'Nghe cách đọc'}</p><button class="say" data-qsay="slow" aria-label="Nghe chậm">${icon('slow')}</button></div>`;
  if (q.ask) h += `<p class="ask">${q.ask}</p>`;
  if (q.dict) {
    if (!show) h += `<input id="dict" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en" placeholder="Gõ câu tiếng Anh vào đây" aria-label="Câu bạn nghe được" value="${esc(Z.test ? Z.ans[i]||'' : Z.typed||'')}">${Z.test ? '' : (Z.hint ? `<p class="muted" lang="en">${q.dict.split(' ').map(w => w[0] + '_'.repeat(Math.max(0, w.replace(/[^\w]/g,'').length-1))).join(' &nbsp; ')}</p>` : '') + `<div class="two"><button class="btn alt" data-act="hint">Gợi ý chữ đầu</button><button class="btn" data-act="dict">Kiểm tra</button></div>`}`;
  } else h += `<div class="opts ${blind?`abc short ${q.opts.length===3?'three':''}`:''}">${q.opts.map((o, k) => `<button data-pick="${k}" ${show?'disabled':''} class="${show ? k===q.a ? 'good' : k===Z.ans[i] ? 'bad' : '' : Z.ans[i]===k ? 'pick' : ''}"><i>${L4[k]}</i>${blind ? '' : `<span>${esc(o)}</span>`}</button>`).join('')}</div>`;
  if (blind && !Z.test) h += `<button class="crumb" data-act="peek">Khó quá hoặc không nghe được? Hiện chữ</button>`;
  if (!Z.test && q.lines) h += `<details class="talk"><summary>Xem lời thoại và bản dịch</summary>${q.lines.map(l => `<p><b class="en" lang="en">${l[0]==='W'?'Nữ':'Nam'}: ${esc(l[1])}</b><span>${esc(l[2])}</span></p>`).join('')}</details>`;
  if (!Z.test && q.pvi) h += `<details><summary>Xem bản dịch</summary><p>${esc(q.pvi)}</p></details>`;
  if (show) {
    const praise = ['Đúng rồi!','Giỏi quá!','Chính xác!','Tuyệt vời!'][i%4], cb = combo(i);
    let body = q.ex ? `<p>${md(q.ex)}</p>` : '';
    if (q.dict) { const {src, hit} = dictHit(q); body = `<p class="diff" lang="en">${src.map((w, k) => `<span class="${hit.has(k)?'g':'r'}">${esc(w)}</span>`).join(' ')}</p><p>${esc(q.tr)}</p>`; }
    else if (q.heard) body += `<p class="en" lang="en" style="margin-top:6px">${esc(q.heard)}</p><p class="muted">${esc(q.tr)}</p>`;
    else if (q.tr) body += `<p class="muted" style="margin-top:4px">${esc(q.tr)}</p>`;
    h += `<div class="fb ${ok?'':'bad'} pop" role="status">${petSvg(PK[(Z.seed + i*7) % PK.length], {mood: ok?'happy':'smile', ...(ok ? {up:true} : {})})}<div><h3>${ok ? praise + (cb > 1 ? ` <span class="combo">${cb} câu đúng liền</span>` : '') : q.dict ? 'Gần được rồi, xem chữ gạch dưới nhé' : 'Chưa đúng, không sao cả'}</h3>${body}</div></div><button class="btn" data-act="next" id="nextb">${i<n-1?'Câu tiếp theo':'Xem kết quả'}</button>`;
  }
  if (Z.test) h += testNav(i, n);
  return `<div class="play">${h}</div>`;
}
const testNav = (i, n) => `<div class="two"><button class="btn alt" data-act="tprev" ${i?'':'disabled'}>Câu trước</button>${i<n-1 ? `<button class="btn" data-act="tnext">Câu sau</button>` : `<button class="btn" data-act="submit">Nộp bài</button>`}</div><div id="nums" aria-label="Danh sách câu">${nums()}</div>${i<n-1?`<button class="crumb" data-act="submit">Nộp bài sớm</button>`:''}`;
function record(i) { // ghi lại đúng sai của một câu
  const q = Z.qs[i], ok = Z.ans[i] !== undefined && right(q, i); if (q.say) return; // câu nói đã ghi ngay lúc đọc
  if (q.pen) { if (Z.test && Z.ans[i] !== undefined) savePen(q, Z.ans[i], penS(i)); return; } // bài luyện đã ghi lúc bấm chấm
  if (q.w) { const c = S.words[q.w.id]; if (Z.key[0]==='v' && !c) setBox(q.w.id, ok ? 1 : 0); else if (c && !ok) setBox(q.w.id, 0); }
  else if (!q.dict && (!ok || S.wrong[q.id]?.on)) S.wrong[q.id] = {on: !ok, t: Date.now()};
  save();
}
function finish() {
  if (Z.over) return; quitMic();
  if (Z.gate && !Object.keys(Z.ans).length) { const e = SESS; Z = null; try { localStorage.removeItem(e); } catch {} toast('Chưa có câu nào được chấm. Bạn mở trang bằng Chrome hoặc Edge để máy nghe và chấm nhé.'); location.hash = 'speak'; return; }
  if (Z.test) Z.qs.forEach((_, i) => record(i));
  const C = counted(), ok = C.filter(([q, i]) => right(q, i)).length, k = Z.key, said = Object.keys(Z.ans).map(i => Z.qs[i].pen ? penS(i) : Z.ans[i].s);
  const s = Z.gate ? Math.round(said.reduce((a, x) => a + x, 0) / said.length) : Math.round(ok / C.length * 100);
  const fr = friendsIn().length, di = DAYS.findIndex(d => d.tasks.includes(k)), was = di >= 0 && dayDone(di), wk = di >= 0 ? Math.floor(di/5) + 1 : 0;
  Z.best = S.done[k]?.s;
  if (k !== 'wrong' && k !== 'mix' && k !== 'nlai' && k !== 'xlai') S.done[k] = {t: Date.now(), s: Math.max(s, S.done[k]?.s || 0)};
  Z.dayEnd = di >= 0 && !was && dayDone(di) ? di + 1 : 0; Z.weekEnd = Z.dayEnd && wkDone(wk) && !S.done['week-'+wk] ? wk : 0;
  studied(); Z.over = true; Z.ok = ok; Z.score = s; Z.newFriend = friendsIn().length > fr ? friendsIn().at(-1) : null; keep(); clearInterval(clock); busy = false; paint(resultView(true)); chrome(); celebrate();
}
const RAYS = `<svg class="rays" viewBox="-100 -100 200 200" aria-hidden="true">${seq(12, i => `<path d="M0 0L-13 -100H13Z" fill="#fff" transform="rotate(${i*30})"/>`).join('')}</svg>`;
const groupOf = q => q.say ? 'Nói' : q.write ? 'Viết' : q.part ? `Part ${q.part}: ${PARTS[q.part].vi}` : q.w ? 'Từ vựng' : q.id[0] === 'g' ? 'Ngữ pháp' : 'Phát âm';
function resultView(show) {
  const C = counted(), n = C.length, st = starsOf(Z.score), bad = C.filter(([q, i]) => !right(q, i)), nx = !Z.gate ? nextTask() : isPen(Z.key) ? nextPen(Z.key) : nextSay(Z.key), fr = friendsIn();
  let need = Z.ok; while (Math.round(need / n * 100) < 80) need++;
  const msg = Z.score === 100 ? 'Hoàn hảo, đúng hết luôn!' : st === 3 ? 'Xuất sắc! Đủ 3 sao rồi!' : st === 2 ? 'Làm tốt lắm!' : 'Bạn đã cố gắng rồi!';
  const tip = st === 3 ? (Z.best !== undefined && Z.score > Z.best ? `Kỷ lục mới, lần trước là ${Z.best}%.` : '') : Z.gate ? 'Luyện lại các câu chưa đạt để kéo điểm trung bình lên 80%.' : `Đúng thêm ${need - Z.ok} câu nữa là được 3 sao. Xem lại câu sai rồi thử lại nhé.`;
  const g = new Map(); if (Z.test) C.forEach(([q, i]) => { const k = groupOf(q), v = g.get(k) || [0,0]; v[1]++; if (right(q, i)) v[0]++; g.set(k, v); });
  const sk = SEC.map(([t], x) => [t, C.filter(([q]) => secOf(q) === x)]).filter(x => x[1].length), skills = Z.test ? `<div class="skills">${sk.map(([t, l]) => { const p = Math.round(l.filter(([q, i]) => right(q, i)).length / l.length * 100), k = SEC.findIndex(x => x[0] === t); return `<div class="${SEC[k][1]}"><b>${p}%</b><span>${t}</span><span class="bar"><i style="width:${p}%"></i></span></div>`; }).join('')}${Z.nosay ? '<div class="mint"><b>–</b><span>Nói, chưa chấm</span></div>' : ''}</div>` : '';
  const parts = g.size ? `<div class="pbars">${[...g].map(([t, [a, b]]) => `<div><span>${t}</span><span class="bar"><i style="width:${a/b*100}%"></i></span><span>${a} / ${b}</span></div>`).join('')}</div>` : '';
  const redo = /^[gsb]-/.test(Z.key) ? `<a class="btn alt" href="#${Z.key}">Xem lại bài giảng</a>` : '', news = [];
  if (Z.newFriend) news.push(`<div class="newpal">${petSvg(Z.newFriend, {mood:'happy', up:true})}<p><b>Bạn mới: ${PETS[Z.newFriend].name}!</b><br>Bé vừa dọn vào vườn của bạn.</p></div>`);
  if (Z.dayEnd) news.push(`<p class="tag">Xong hết bài của ngày ${Z.dayEnd}!</p>`); else if (!Z.newFriend && S.days[ymd()] === 1) news.push('<p class="tag">Vườn vừa nở thêm một bông hoa.</p>');
  const go = Z.weekEnd ? `<a class="btn" href="#exam-${Z.weekEnd}">${icon('trophy')}Thi đề tuần ${Z.weekEnd}</a>` : nx ? `<a class="btn ${Z.test && st < 3 ? 'alt' : ''}" href="#${nx}">${Z.gate ? '' : 'Học tiếp: '}${task(nx).t}</a>` : '', first = Z.test && st < 3 && !Z.weekEnd;
  const again = `<button class="btn ${go && !first ? 'alt' : ''}" data-act="again">${timed(Z.key) ? 'Thi lại' : 'Làm lại'}</button>`;
  return `<div class="play"><div class="res s${st} ${show?'show':''}" style="--n:${st}"><div class="stage3">${RAYS}<div class="stars3" role="img" aria-label="${st} trên 3 sao">${[0,1,2].map(i => `<span style="--i:${i}">${starFace(false)}${i < st ? `<span class="on">${starFace(true)}</span>` : ''}</span>`).join('')}</div></div>
  <h1 tabindex="-1" class="late">${msg}</h1>
  <p class="score"><b id="cnt">${Z.ok}</b><span>/ ${n} câu ${Z.gate ? `đạt từ ${PASS}%` : 'đúng'}</span></p>
  <div class="pct"><b><span id="pctn">${Z.score}</span>% <small>/ 100%${Z.gate ? ', trung bình cả bài' : ''}</small></b><div class="track" role="img" aria-label="${Z.gate ? 'Trung bình' : 'Đúng'} ${Z.score} phần trăm"><i style="width:${Z.score}%"></i></div><div class="marks"><span style="left:50%">${mini3(2)}50%</span><span style="left:80%">${mini3(3)}80%</span></div></div>
  ${tip ? `<p class="late">${tip}</p>` : ''}${news.length ? `<div class="news late">${news.join('')}</div>` : ''}
  <div class="pets ${st===3?'dance':''}">${fr.slice(-6).map(k => petSvg(k, {mood: st > 1 ? 'happy' : 'smile', up: st > 1})).join('')}</div>
  <div class="row">${first ? again + go : go + again}${redo}<a class="btn alt" href="#home">Về vườn</a></div></div>
  ${parts ? `<section class="panel"><h2>Kết quả theo kỹ năng</h2>${skills}<h3>Chi tiết từng phần</h3>${parts}</section>` : ''}${sayScores()}${penScores()}
  ${bad.length ? `<h2>Xem lại ${bad.length} câu chưa đúng</h2><ul class="wrongs">${bad.map(([q, i]) => q.say ? sayFix(q, i) : q.pen ? penFix(q, i) : `<li><p>${Z.test && q.part ? `<span class="muted">Part ${q.part}.</span> ` : ''}${qLabel(q)}</p>${q.dict ? `<p class="y">Bạn gõ: ${esc(Z.ans[i]||'(để trống)')}</p><p class="muted">${esc(q.tr)}</p>` : `<p class="y">${Z.ans[i]===undefined ? 'Bạn bỏ trống' : `Bạn chọn: ${esc(q.opts[Z.ans[i]])}`}</p><p class="a">Đáp án: ${esc(q.opts[q.a])}</p><p class="muted">${md(q.ex)}</p>`}${q.lines && Z.test ? `<details class="talk"><summary>Lời thoại</summary>${q.lines.map(l => `<p><b class="en" lang="en">${esc(l[1])}</b><span>${esc(l[2])}</span></p>`).join('')}</details>` : ''}${q.pvi && Z.test ? `<details><summary>Bài đọc và bản dịch</summary><div class="paper" lang="en">${q.passage}</div><p>${esc(q.pvi)}</p></details>` : ''}</li>`).join('')}</ul>` : ''}</div>`;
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
const drawQuiz = () => { quitMic(); paint(Z.learn !== null && Z.learn !== undefined && Z.learn < 6 ? learnView() : quizView()); if (Z.test) tick(); const d = $('#dict'); if (d) d.focus({preventScroll:true}); penReady(); };
function tick() { clearInterval(clock); const f = () => { const l = Math.max(0, Z.end - Date.now()), c = $('#clock'); if (c) c.textContent = `Còn ${Math.floor(l/6e4)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`; if (!l && !Z.over) { toast('Hết giờ rồi, mình chấm bài nhé.'); finish(); } }; f(); clock = setInterval(f, 1000); }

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
const isQuiz = r => /^(v-\w+-[12]|d-\w+|p[1-7]-\d|c-[1-4]|test-1|week-([1-9]|1[0-2])|mix|wrong|n-\w+-[12]|ns-[a-z-]+|k[1-5]-\d|nlai|x-\w+-[12]|xlai|y[123]-\d|[gsb]-.+-quiz)$/.test(r);
function valid(r) { const k = r.replace(/-quiz$/,''), p = k.split('-'); if (p[0]==='v'||p[0]==='d'||p[0]==='n'||p[0]==='x') return !!byId(TOPICS,p[1]); if (p[0]==='b') return !!byId(WLESSONS,k.slice(2)); if (/^y\d/.test(k)) return p[1]>=1 && p[1]<=WTASKS[k[1]].sets; if (k==='xlai') return weakPen().length>0 || Z?.key==='xlai'; if (p[0]==='ns') return !!DRILLS[k.slice(3)]; if (/^k\d/.test(k)) return p[1]>=1 && p[1]<=TALKS[k[1]].sets; if (k==='nlai') return weakSay().length>0 || Z?.key==='nlai'; if (p[0]==='g') return !!byId(GRAMMAR,p[1]); if (p[0]==='s') return !!byId(SOUNDS,k.slice(2)); if (/^p\d/.test(k)) return p[1]>=1 && p[1]<=nSets(k[1]); if (k==='wrong') return wrongIds().length>0 || (Z && Z.key==='wrong'); if (k==='mix') return Object.keys(S.words).length>=6; return true; }
function render(soft) {
  const r = route(); clearInterval(clock); busy = false; quitMic();
  if (soft && Z?.over && isQuiz(r) && r.replace(/-quiz$/,'') === Z.key) { chrome(); return; } // đang xem kết quả, đừng đổi màn hình
  if (!soft) { party++; FX.stop(); token++; try { synth?.cancel(); tts?.stop(); } catch {} RV = MV = null; }
  if (isQuiz(r) && valid(r)) { const k = r.replace(/-quiz$/,''); if (Z?.over && !soft) Z = null;
    if (k.startsWith('week-') && k !== startKey && !running(k) && !live(k)) { location.replace('#exam-' + k.slice(5)); return; } // tải lại trang thì về bìa đề, không tự bấm giờ
    startKey = ''; open(k); busy = true; drawQuiz(); }
  else { const [a, ...b] = r.split('-'), f = V[a]; paint(r === 'nlai' || r.startsWith('ns-') ? V.speak() : r === 'xlai' || /^(x|y\d)-/.test(r) ? V.write() : f && !(f.length && !b.length) ? f(b.join('-')) : V.home()); }
  chrome();
  if (!soft && $('.hero.won') && cheered !== ymd()) { cheered = ymd(); FX.play('win'); FX.rain(2600); } // xong bài hôm nay: mưa cánh hoa, mỗi ngày một lần
  if (!soft) { scrollTo(0,0); const h = $('#hit'); if (h) { h.scrollIntoView({block:'center'}); hitWord = null; } }
}
addEventListener('hashchange', () => { if (route() !== 'roadmap') selDay = null; $('#sheet').hidden = true; hits(''); render(); });

/* ---------- tìm kiếm: không cần gõ dấu ---------- */
const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const INDEX = [
 ...TOPICS.flatMap(t => t.words.map(w => ({k:flat(w.en), k2:flat(w.vi), h:'t-'+t.id, w, t:`<span lang="en">${w.en}</span> <span class="ipa">/${w.ipa}/</span>`, s:w.vi}))),
 ...TOPICS.map(t => ({k:flat(t.vi), k2:flat(t.en), h:'t-'+t.id, t:t.vi, s:'Chủ đề từ vựng'})),
 ...GRAMMAR.map(g => ({k:flat(g.vi), k2:flat(g.goal), h:'g-'+g.id, t:g.vi, s:'Ngữ pháp'})),
 ...SOUNDS.map(g => ({k:flat(g.vi), k2:flat(g.goal), h:'s-'+g.id, t:g.vi, s:'Phát âm'})),
 ...TOPICS.flatMap(t => [1,2].map(n => ({k:'luyen noi ' + flat(t.vi), k2:'phat am speaking noi ' + flat(t.en), h:`n-${t.id}-${n}`, t:`Luyện nói: ${t.vi}, phần ${n}`, s:'Đọc to, máy chấm phần trăm'}))),
 ...SOUNDS.map(g => ({k:'luyen noi ' + flat(g.vi), k2:'phat am speaking noi', h:'ns-'+g.id, t:`Luyện âm: ${g.vi}`, s:'Đọc to, máy chấm phần trăm'})),
 ...Object.entries(TALKS).map(([p, T]) => ({k:'speaking ' + flat(T.vi), k2:'noi toeic ' + flat(T.en), h:`k${p}-1`, t:`TOEIC Speaking: ${T.vi}`, s:T.en})),
 ...WLESSONS.map(g => ({k:flat(g.vi), k2:'bai hoc viet writing ' + flat(g.goal), h:'b-'+g.id, t:g.vi, s:'Bài học viết'})),
 ...TOPICS.flatMap(t => [1,2].map(n => ({k:'luyen viet ' + flat(t.vi), k2:'writing viet cau ' + flat(t.en), h:`x-${t.id}-${n}`, t:`Luyện viết: ${t.vi}, phần ${n}`, s:'Viết câu, máy chấm phần trăm'}))),
 ...Object.entries(WTASKS).map(([p, T]) => ({k:'writing ' + flat(T.vi), k2:'viet toeic ' + flat(T.en), h:`y${p}-1`, t:`TOEIC Writing: ${T.vi}`, s:T.en})),
 ...Object.entries(PARTS).map(([p, P]) => ({k:`part ${p} ${flat(P.vi)}`, k2:flat(P.en), h:'part-'+p, t:`Part ${p}: ${P.vi}`, s:P.en})),
 ...seq(WEEKS, i => ({k:`de thi tuan ${i+1}`, k2:'kiem tra', h:'exam-'+(i+1), t:`Đề thi tuần ${i+1}`, s:`${exNum(i+1)} câu, ${exMin(i+1)} phút`})),
 ...MENU.flatMap(m => m[1]).map(m => ({k:flat(m[1]), k2:'', h:m[0], t:m[1], s:'Mục trong trang'}))
];
function hits(v) {
  const box = $('#hits'), q = flat(v.trim()); if (!q) { box.hidden = true; if (!v) $('#q').value = ''; return; }
  const sc = x => x.k===q ? 0 : x.k.startsWith(q) ? 1 : (' '+x.k).includes(' '+q) ? 2 : (' '+x.k2).includes(' '+q) ? 3 : q.length>2 && (x.k.includes(q)||x.k2.includes(q)) ? 4 : 9;
  const l = INDEX.map(x => [sc(x), x]).filter(x => x[0]<9).sort((a,b) => a[0]-b[0]).slice(0,14);
  box.innerHTML = l.length ? l.map(([, x]) => `<div><a href="#${x.h}"${x.w?` data-word="${x.w.id}"`:''}><b>${x.t}</b><small>${esc(x.s)}</small></a>${x.w?sayBtn(x.w.en):''}</div>`).join('') : `<p>Chưa có mục nào khớp với “${esc(v)}”. Thử gõ ngắn hơn nhé.</p>`;
  box.hidden = false;
}
$('#q').addEventListener('input', e => hits(e.target.value));
$('#q').addEventListener('keydown', e => { if (e.key==='Escape') { hits(''); e.target.blur(); } if (e.key==='Enter') $('#hits a')?.click(); if (e.key==='ArrowDown') { e.preventDefault(); $('#hits a')?.focus(); } });
$('#hits').addEventListener('keydown', e => { const l = $$('#hits a'), i = l.indexOf(document.activeElement); if (e.key==='ArrowDown') { e.preventDefault(); l[i+1]?.focus(); } if (e.key==='ArrowUp') { e.preventDefault(); (l[i-1]||$('#q')).focus(); } if (e.key==='Escape') { hits(''); $('#q').focus(); } });

/* ---------- thao tác ---------- */
let armed = 0;
const ACT = {
  mute: b => { const on = FX.muted; setPref('sfx', on); FX.muted = !on; FX.play('right'); b.outerHTML = muteBtn(); $('[data-act=mute]').focus(); },
  start: b => { startKey = 'week-' + b.dataset.k; location.hash = startKey; },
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
  reset: b => { if (Date.now() - armed > 5000) { armed = Date.now(); b.textContent = 'Bấm lần nữa để xóa hết'; return; } S = {...blank(), e: Date.now()}; Z = null; selDay = null; try { localStorage.removeItem(SESS); localStorage.removeItem(SESS+'-exam'); } catch {} save(); render(); toast('Đã xóa. Vườn mới bắt đầu lại từ ngày 1.'); }
};
function cheer(el) { // phản hồi ngay sau mỗi câu luyện
  if (right(Z.qs[Z.i], Z.i)) { const n = combo(Z.i); FX.play('right', n); FX.at(el, 10 + Math.min(n, 6)*2, 230 + Math.min(n, 6)*18); } else FX.play('wrong');
}
function rate(ok) { if (ok) { FX.play('right', RV.ok); FX.at($('.card h1'), 12, 240, ['heart','star']); } else FX.play('tap'); const id = RV.q[RV.i], again = RV.q.indexOf(id) < RV.i; if (!again) { setBox(id, ok ? (S.words[id].b + 1) : 1); if (ok) RV.ok++; save(); } if (!ok) RV.q.push(id); RV.i++; RV.flip = false; if (RV.i === 5 || RV.i === RV.q.length) if (!S.days[ymd()]) studied(); paint(V.review()); chrome(); }
document.addEventListener('click', e => {
  const t = e.target, b = t.closest('[data-say],[data-qsay],[data-act],[data-pick],[data-go],[data-day],[data-tab],[data-star],[data-word],[data-pet],.hidevi .m>b,.hidevi .m p span');
  if (!t.closest('#find')) $('#hits').hidden = true;
  if (t.id === 'sheet') $('#sheet').hidden = true;
  if (t.closest('#skip')) { e.preventDefault(); main.focus(); return; }
  if (t.closest('.btn,.stone,.cup,.tile,.topic,.ticket,.exb,[data-tab],[data-go],.tasks a,.lessons a,#nav a,#tabs a') && b?.dataset.act !== 'next') FX.play('tap');
  const pal = t.closest('.gang .pet,.friends div:not(.lock) .pet,.res .pet,.tile .pet,.empty .pet,.cardpal .pet,.fb .pet'); if (pal && !b) { pal.classList.remove('boing'); void pal.getBoundingClientRect(); pal.classList.add('boing'); FX.play('bloom'); FX.at(pal, 9, 190, ['heart','flower'], ['#F0708E','#FF9FB3','#FFCB45']); }
  if (!b) return; const d = b.dataset;
  if (d.say) return say(d.say, b);
  if ('qsay' in d) return say(Z.qs[Z.i].audio, b, d.qsay === 'slow');
  if (d.act) return ACT[d.act](b);
  if (d.pick) { if (Z.ans[Z.i] !== undefined && !Z.test) return; Z.ans[Z.i] = +d.pick; keep();
    if (Z.test) { $$('[data-pick]').forEach(x => x.classList.toggle('pick', x === b)); $('#nums').innerHTML = nums(); const w = Object.keys(Z.ans).length/Z.qs.length*100; barAt = w; $('.lane').style.cssText = `--w:${w}%;--w0:${w}%`; FX.play('tap'); return; } // không vẽ lại để giọng đọc đang phát không bị ngắt nút
    record(Z.i); const y = scrollY; drawQuiz(); scrollTo(0,y); cheer($('.opts .good i')); { const n = $('#nextb'); n.focus({preventScroll:true}); n.scrollIntoView({block:'nearest'}); const q = Z.qs[Z.i]; if (q.after) say(q.after, null, false, true); } return; }
  if (d.go) { Z.i = +d.go; keep(); drawQuiz(); scrollTo(0,0); return; }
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
document.addEventListener('change', e => { if (e.target.id==='prate') setPref('rate', +e.target.value); if (e.target.id==='pvoice') setPref('voice', e.target.value); if (e.target.id==='psfx') { setPref('sfx', e.target.value === '1'); FX.muted = e.target.value !== '1'; FX.play('right'); } });

document.body.insertAdjacentHTML('afterbegin', PATTERN); $('#side').insertAdjacentHTML('beforeend', `<div class="sidepals">${flock('menu' + Math.random(), [], 3, 3)}</div>`);
$('#logo').innerHTML = $('#logo2').innerHTML = petFace('bunny'); $('#findic').innerHTML = icon('search');
render(); sync();
if (location.protocol === 'file:') window.__vt = {PENSETS, todayPen, nextPen, weakPen, penQ, penId, penR, penS, SAYSETS, sayQ, todaySay, nextSay, weakSay, weekIds, wkLessons, starsOf, DAYS, idsFor, qById, isQuiz, valid, V, merge, blank, toCode, fromCode, pack, unpack, canon, set S(x) { S = x; }, set settled(x) { settled = x; }, get S() { return S; }, get Z() { return Z; }};
}
