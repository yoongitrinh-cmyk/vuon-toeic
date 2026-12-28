// Bút đỏ của trang: chấm câu viết và bài viết ngay trên máy, không gửi đi đâu.
// near(): so với câu mẫu từng từ. free(): bài tự do, chấm theo ý, bố cục và các lỗi người mới hay gặp.
const PEN = (() => {
  const set = s => new Set(s.trim().split(/\s+/)), flat = s => s.replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/\u00a0/g, ' '); // giữ nguyên độ dài để biết lỗi nằm ở đâu
  const en = s => '`' + s + '`';

  /* ---------- động từ và danh từ quen thuộc ---------- */
  const IRR = {}; // động từ bất quy tắc: gốc -> quá khứ
  for (const x of 'be:was/were have:had do:did go:went eat:ate read:read write:wrote buy:bought sell:sold speak:spoke sit:sat stand:stood hold:held ride:rode drive:drove drink:drank make:made take:took give:gave get:got see:saw run:ran come:came put:put think:thought know:knew say:said tell:told send:sent bring:brought meet:met sleep:slept feel:felt find:found pay:paid cost:cost spend:spent choose:chose wear:wore build:built teach:taught leave:left keep:kept let:let become:became grow:grew cut:cut mean:meant begin:began lose:lost win:won fly:flew swim:swam sing:sang break:broke forget:forgot hear:heard understand:understood wake:woke show:showed feed:fed throw:threw catch:caught swing:swung set:set deal:dealt lead:led'.split(' ')) { const [a, b] = x.split(':'); IRR[a] = b; }
  const PART = {eaten:'eat',written:'write',spoken:'speak',ridden:'ride',driven:'drive',drunk:'drink',taken:'take',given:'give',gotten:'get',seen:'see',known:'know',chosen:'choose',worn:'wear',grown:'grow',begun:'begin',flown:'fly',swum:'swim',broken:'break',forgotten:'forget',shown:'show',gone:'go',done:'do',been:'be',thrown:'throw'};
  const VERBS = `${Object.keys(IRR).slice(1).join(' ')} study learn talk carry wait cook play want need live type push pull work walk like love prefer ask answer call use help start finish open close visit travel stay listen watch look save clean wash fix repair water pour paint point explain try plan book reserve order ship deliver receive check print copy sign join attend agree believe enjoy hope arrive return move change turn rain cancel share focus improve serve seem discuss stop shop park plant rent smile laugh wait happen allow offer apply decide relax exercise compare practice compete support create remember contact invite thank welcome include require provide accept attach complete expire replace update last end depart advertise apologize hire train teach apply produce prepare collect drop pick lift hug point lean face feed kick throw catch climb dance swing jump grab place set load unload deal follow lead join raise reduce increase manage organize train interview hire fire guess wonder expect suggest recommend advise wish hate dislike miss care`.split(' ');
  const s3 = v => ({have:'has', do:'does', go:'goes', be:'is'})[v] || (/[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : /(s|x|ch|sh|o)$/.test(v) ? v + 'es' : v + 's');
  const DBL = set('sit put get run stop plan shop cut swim begin win let ship forget prefer drop hug grab set');
  const ing = v => /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^eoy]e$/.test(v) ? v.slice(0, -1) + 'ing' : v + (DBL.has(v) ? v.slice(-1) : '') + 'ing';
  const past = v => IRR[v]?.split('/')[0] || (/[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : /e$/.test(v) ? v + 'd' : v + (DBL.has(v) ? v.slice(-1) : '') + 'ed');
  const S3 = Object.fromEntries(VERBS.map(v => [s3(v), v])), PAST = {}; VERBS.forEach(v => (IRR[v] || past(v)).split('/').forEach(p => PAST[p] ||= v));
  const V0 = new Set(VERBS), HOMO = set('book water box park shop plant paint drink cook talk type rain order work walk call help play point push look love like visit plan change print copy sign answer use start ride stand run cut cost pay turn offer show save open close clean water present chart hope need rent return move ship check pour smile laugh practice exercise contact support share focus travel wash fix wait stop study last end place set load drop lead deal train face point lift dance swing jump guess wish hate miss care increase interview fire feed kick catch climb complete welcome sleep');
  const BE = set('am is are was were be been'), AUX = set('am is are was were have has had do does did can could will would should may might must shall cannot');
  const PL = {person:'people', man:'men', woman:'women', child:'children', shelf:'shelves', foot:'feet', tooth:'teeth', life:'lives', wife:'wives', knife:'knives'};
  const pl = n => PL[n] || (/[^aeiou]y$/.test(n) ? n.slice(0, -1) + 'ies' : /(s|x|ch|sh)$/.test(n) ? n + 'es' : n + 's');
  const ANIMALS = 'cat cats bear bears rabbit rabbits frog frogs penguin penguins chick chicks dog dogs hen hens animal animals'.split(' '), NOUNS = 'book box cup chair table person reason day year hour minute week month question room copy customer worker company car friend student report folder flower umbrella bag ticket photo idea language country city job child man woman thing problem email product store place apple orange shelf desk computer meeting pen phone key boss manager teacher doctor nurse engineer driver sister brother son daughter parent cat dog bear rabbit frog penguin bird tree window door lamp clock picture chart sofa bicycle laptop cart fence plant bus train newspaper letter message document printer restaurant hotel building park garden'.split(' '), PLUR = Object.fromEntries(NOUNS.map(n => [pl(n), n]));
  const N1 = NOUNS.join('|'), NS = Object.keys(PLUR).join('|');
  const forms = w => { const f = new Set([w]); if (V0.has(w)) [s3(w), ing(w), ...(IRR[w] || past(w)).split('/'), ...Object.keys(PART).filter(p => PART[p] === w)].forEach(x => f.add(x)); f.add(pl(w)); if (w === 'rain') f.add('rainy'); return f; };
  // các dạng gốc có thể có của một từ, để biết "works" và "work" là một
  function bases(w) {
    const o = new Set([w]), add = x => x.length > 1 && o.add(x); if (S3[w]) add(S3[w]); if (PAST[w]) add(PAST[w]); if (PART[w]) add(PART[w]); if (PLUR[w]) add(PLUR[w]); if (BE.has(w)) add('be');
    let m; if (m = w.match(/^(.{2,})ies$/)) add(m[1] + 'y'); if (m = w.match(/^(.{2,})es$/)) add(m[1]); if (m = w.match(/^(.{2,})s$/)) add(m[1]); if (m = w.match(/^(.{2,})ied$/)) add(m[1] + 'y');
    for (const e of ['ing', 'ed', 'er', 'est', 'ly', 'or', 'ful', 'ness', 'ment', 'able', 'al', 'less']) if (w.length > e.length + 1 && w.endsWith(e)) { const b = w.slice(0, -e.length); add(b); add(b + 'e'); if (/(.)\1$/.test(b)) add(b.slice(0, -1)); if (/i$/.test(b)) add(b.slice(0, -1) + 'y'); }
    return o;
  }

  /* ---------- chính tả ---------- */
  let dict = null, rank = null;
  const EXTRA = 'ok email emails online website internet laptop smartphone tv yoga app apps wifi coworker coworkers homepage hometown workplace teamwork timetable nearby anymore everyday etc vs cm km kg dr mr mrs ms am pm id ids usb pdf atm ceo hr it saigon hanoi hue danang vietnam vietnamese facebook youtube google zalo tiktok instagram covid pho banh mi selfie selfies cafe cafes tote totes videoconference takeaway takeout projector weekday weekdays mindset lifecycle filmmaking micro eco motorbike motorbikes homestay vlog blog blogs livestream alphabetical photocopier photocopy stapler skyscraper barista receptionist cashier signup login logout inbox playlist julia nora mai lan linh huong minh nam hoa thu trang anh nguyen tran le pham hung dung phuong thao ngoc quynh ken mia ben anna tom jenny mina hanna kate lucas emma';
  function D() {
    if (dict) return dict; rank = new Map(); dict = new Set();
    const put = w => { if (w && !dict.has(w)) { rank.set(w, dict.size); dict.add(w); } }, all = t => (flat(t).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []).forEach(put);
    TOPICS.forEach(t => t.words.forEach(w => { all(w.en); all(w.ex); })); VERBS.forEach(v => { put(v); put(s3(v)); put(ing(v)); past(v).split('/').forEach(put); }); NOUNS.forEach(n => { put(n); put(pl(n)); });
    PHON.trim().split('\n').forEach(l => put(l.split(' ')[0])); all(EXTRA); WMAILS.forEach(m => { all(m.text); all(m.a); }); WESSAYS.forEach(m => { all(m.q); all(m.a); });
    return dict;
  }
  const LONG = {"i'm":'i am',"it's":'it is',"that's":'that is',"what's":'what is',"he's":'he is',"she's":'she is',"there's":'there is',"here's":'here is',"where's":'where is',"who's":'who is',"you're":'you are',"we're":'we are',"they're":'they are',"i'll":'i will',"you'll":'you will',"he'll":'he will',"she'll":'she will',"it'll":'it will',"we'll":'we will',"they'll":'they will',"i've":'i have',"you've":'you have',"we've":'we have',"they've":'they have',"i'd":'i would',"you'd":'you would',"he'd":'he would',"she'd":'she would',"we'd":'we would',"they'd":'they would',"don't":'do not',"doesn't":'does not',"didn't":'did not',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not',"can't":'cannot',"couldn't":'could not',"won't":'will not',"wouldn't":'would not',"shouldn't":'should not',"haven't":'have not',"hasn't":'has not',"hadn't":'had not',"mustn't":'must not'};
  let slip = null; const SLIP = () => { if (slip) return slip; slip = new Map(); const put = (w, ok) => { if (w !== ok && !D().has(w) && !X().has(w)) slip.set(w, ok); };
    for (const v of VERBS) { const z = v.slice(-1), i = ing(v); put(v + 'ing', i); if (/[^e]e$/.test(v)) put(v.slice(0, -1) + (v.at(-2)) + 'ing', i); if (/y$/.test(v)) put(v.slice(0, -1) + 'ing', i); if (/[^aeiouwxy]$/.test(v)) put(v + z + 'ing', i); if (!IRR[v]) { const p = past(v); put(v + 'ed', p); if (/[^e]e$/.test(v)) put(v.slice(0, -1) + v.at(-2) + 'ed', p); if (/[^aeiouwxy]$/.test(v)) put(v + z + 'ed', p); } }
    return slip; };
  // từ điển chính tả lớn (js/words.js), chỉ dùng để khỏi báo oan từ hiếm. Mỗi mục: số chữ trùng với từ trước + phần còn lại
  let more = null; const X = () => { if (more) return more; more = new Set(); let prev = ''; for (const [, n, t] of (typeof LEX === 'string' ? LEX : '').matchAll(/(\d)([a-z]+)/g)) more.add(prev = prev.slice(0, +n) + t); return more; };
  const known = w => { w = w.toLowerCase(); if (SLIP().has(w)) return false; if (D().has(w) || X().has(w) || LONG[w] || /^\d/.test(w)) return true; const m = w.match(/^(.+)'s?$/); if (m) return known(m[1]); if (w.includes('-')) return w.split('-').every(x => x.length < 2 || known(x));
    if (/^(peoples|childrens|mans|womans|childs|informations|advices|equipments|furnitures|homeworks|luggages|feedbacks|staffs)$/.test(w)) return true; // lỗi số nhiều, có luật riêng bên dưới
    return [...bases(w)].some(b => b !== w && b.length > 2 && D().has(b)) && !/(.)\1\1/.test(w); };
  function dist(a, b, max = 2) { // số chữ phải sửa, đảo hai chữ cạnh nhau tính là một
    if (Math.abs(a.length - b.length) > max) return 9; const d = [seqN(b.length + 1)];
    for (let i = 1; i <= a.length; i++) { d[i] = [i]; for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1); } }
    return d[a.length][b.length];
  }
  const seqN = n => Array.from({length: n}, (_, i) => i), sug = new Map();
  function suggest(w) { // từ gần giống nhất, ưu tiên từ hay gặp
    w = w.toLowerCase(); if (SLIP().has(w)) return SLIP().get(w); if (sug.has(w)) return sug.get(w); D(); let best = '', sc = 1e9; const max = w.length > 6 ? 2 : 1;
    for (const [x, r] of rank) { if (/^(testic|penis|vagin|sex|porn|nude|rape|whore|slut|bitch|fuck|shit|nigg|cock|dick|tits)/.test(x)) continue; if (Math.abs(x.length - w.length) > max) continue; const d = dist(w, x, max); if (d > max) continue; const s = d * 4000 + (x[0] === w[0] ? 0 : 5000) + r; if (s < sc) { sc = s; best = x; } }
    sug.set(w, best); return best;
  }

  /* ---------- tách từ ---------- */
  const NUM = {}; 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ').forEach((w, i) => NUM[i] = w); 'thirty forty fifty sixty seventy eighty ninety'.split(' ').forEach((w, i) => NUM[(i+3)*10] = w); NUM[100] = 'hundred';
  const US = {colour:'color',favourite:'favorite',centre:'center',theatre:'theater',cancelled:'canceled',travelling:'traveling',organise:'organize',neighbour:'neighbor',grey:'gray',programme:'program',cheque:'check',ok:'okay',mobile:'mobile'};
  const RE = /[\p{L}\d]+(?::\d\d)?(?:'[\p{L}]+)*(?:-[\p{L}\d]+)*|[.,?!;:]/gu, isW = s => /[\p{L}\d]/u.test(s[0]);
  function toks(t) {
    const o = []; t = flat(t);
    for (const m of t.matchAll(RE)) {
      if (!isW(m[0])) { if (m[0] === ',' && o.length) o.at(-1).comma = true; continue; }
      const raw = m[0], low = raw.toLowerCase(), l = LONG[low] ? LONG[low].split(' ') : [NUM[low] || US[low] || low];
      l.forEach((w, k) => { const p = o.at(-1); if (w === 'not' && p?.w === 'can') { p.w = 'cannot'; return; } o.push({w, raw, at: m.index, len: raw.length, k}); });
    }
    return o;
  }
  const count = t => (flat(t).match(RE) || []).filter(isW).length;
  const VN = /[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i, TELEX = 'Trong câu có chữ có dấu tiếng Việt. Bạn chuyển bộ gõ sang tiếng Anh rồi viết lại nhé.';

  /* ---------- so với câu mẫu ---------- */
  const isArt = w => w === 'a' || w === 'an' || w === 'the', kin = (a, b) => { const x = bases(a); return [...bases(b)].some(y => x.has(y)); };
  const cost = (t, u) => t.w === u.w ? 0 : isArt(t.w) && isArt(u.w) ? .8 : kin(t.w, u.w) ? .8 : t.w.length > 3 && dist(t.w, u.w) <= (t.w.length > 7 ? 2 : 1) && !known(u.raw) ? .4 : 2.01;
  function align(T, U) {
    const n = T.length, m = U.length, d = seqN(n + 1).map(i => seqN(m + 1).map(j => i ? j ? 0 : i : j));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i][j] = Math.min(d[i-1][j-1] + cost(T[i-1], U[j-1]), d[i-1][j] + 1, d[i][j-1] + 1);
    const o = []; let i = n, j = m;
    while (i || j) { const c = i && j ? cost(T[i-1], U[j-1]) : 9;
      if (i && j && Math.abs(d[i][j] - d[i-1][j-1] - c) < 1e-9) { o.unshift({t: T[i-1], u: U[j-1], c}); i--; j--; }
      else if (i && Math.abs(d[i][j] - d[i-1][j] - 1) < 1e-9) { o.unshift({t: T[i-1], c: 1}); i--; } else { o.unshift({u: U[j-1], c: 1}); j--; } }
    for (const x of o) if (x.t && !x.u) { const y = o.find(y => y.u && !y.t && !y.mv && y.u.w === x.t.w); if (y) { x.mv = y.mv = true; x.c = y.c = .6; } }
    for (let k = 0; k < o.length - 1; k++) { const x = o[k], y = o[k+1]; if (!x.mv && !y.mv && x.c === 1 && y.c === 1 && !!x.t !== !!y.t && !(x.t && x.u) && !(y.t && y.u)) o.splice(k, 2, {t: x.t || y.t, u: x.u || y.u, c: 1.2}); } // thiếu một từ ngay cạnh một từ thừa: là viết nhầm từ
    return o;
  }
  const lastMark = t => flat(t).trim().replace(/["')]+$/, '').match(/[.?!]+$/)?.[0]?.[0] || '';
  function one(target, text) {
    const T = toks(target), U = toks(text), ops = align(T, U), c = ops.reduce((a, x) => a + x.c, 0), tips = [], seen = new Set(), tip = s => { if (!seen.has(s)) { seen.add(s); tips.push(s); } }; let small = 0;
    const same = c > 0 && [...T].map(x => x.w).sort().join(' ') === [...U].map(x => x.w).sort().join(' ');
    if (VN.test(text)) tip(TELEX);
    if (same) tip('Đủ từ rồi, nhưng thứ tự chưa đúng. Nhớ khung: ai, làm gì, cái gì, ở đâu, khi nào.');
    else ops.forEach((x, k) => {
      if (!x.c) return; const nx = ops.slice(k + 1).find(y => y.u), T1 = x.t && (x.t.k !== undefined && LONG[x.t.raw.toLowerCase()] ? x.t.w : x.t.raw), R = x.u && (LONG[x.u.raw.toLowerCase()] ? x.u.w : x.u.raw);
      if (x.mv) { if (x.u) tip(`${en(R)} đang đứng sai chỗ.`); }
      else if (!x.u) tip(`Thiếu ${en(T1)}${nx ? ` trước ${en(nx.u.raw)}` : ' ở cuối câu'}.`);
      else if (!x.t) tip(`Thừa ${en(R)}.`);
      else if (x.c === .4) tip(`${en(R)} sai chính tả, viết đúng là ${en(T1)}.`);
      else tip(`${en(R)} nên đổi thành ${en(T1)}.`);
    });
    const caps = ops.filter(x => x.t && x.u && x.u.k === 0 && /^[A-Z]/.test(x.t.raw) !== /^[A-Z]/.test(x.u.raw) && x.t !== T[0] && x.u !== U[0]);
    if (U.length && /^[a-z]/.test(U[0].raw)) { small += 4; tip('Viết hoa chữ đầu câu.'); }
    caps.slice(0, 2).forEach(x => { small += 4; tip(x.t.w === 'i' ? 'Chữ `I` nghĩa là "tôi" luôn viết hoa.' : /^[A-Z]/.test(x.t.raw) ? `Viết hoa ${en(x.t.raw)}.` : `Không viết hoa ${en(x.t.raw)} ở giữa câu.`); });
    const cm = ops.filter(x => x.t && x.u && !!x.t.comma !== !!x.u.comma && x.t !== T.at(-1) && x.u !== U.at(-1)); if (cm.length) { small += 3; const x = cm[0]; tip(x.t.comma ? `Thêm dấu phẩy sau ${en(x.u.raw)}.` : `Bỏ dấu phẩy sau ${en(x.u.raw)}.`); }
    const a = lastMark(target), b = lastMark(text); if (U.length && a !== b) { small += 4; tip(!b ? a === '?' ? 'Câu hỏi thì kết thúc bằng dấu chấm hỏi.' : 'Thêm dấu chấm ở cuối câu.' : a === '?' ? 'Đây là câu hỏi nên dùng dấu chấm hỏi.' : 'Câu này kết thúc bằng dấu chấm.'); }
    return {s: Math.max(0, Math.round(100 - c * Math.max(15, 130 / Math.max(1, T.length)) - small)), c, small, tips, ops, target};
  }
  const c0 = r => r.ops.filter(x => x.t && (!x.u || x.c > 1)).length / Math.max(1, r.ops.filter(x => x.t).length); // phần câu mẫu chưa có trong bài
  function near(list, text, wrong) { // list: các cách viết đúng; wrong: câu sai ban đầu của bài sửa lỗi
    const r = list.map(t => one(t, text)).reduce((a, b) => b.c < a.c - 1e-9 || Math.abs(b.c - a.c) < 1e-9 && b.small < a.small ? b : a);
    if (wrong !== undefined && (r.c || r.small)) { const old = flat(text).trim() === flat(wrong).trim(); r.s = Math.min(r.s, old ? 30 : 75); if (old) r.tips = ['Câu vẫn còn nguyên lỗi. ' + r.tips[0], ...r.tips.slice(1)]; }
    if (c0(r) > .6) r.tips = [...r.tips.filter(x => x === TELEX), 'Câu này còn khác câu đúng nhiều. Bạn xem câu mẫu rồi viết lại nhé.'];
    r.hits = []; for (const x of r.ops) if (x.u && x.c && !r.hits.some(h => h.at === x.u.at)) r.hits.push({at: x.u.at, len: x.u.len});
    r.tips = r.tips.slice(0, 5); return r;
  }

  /* ---------- tìm lỗi hay gặp trong bài tự do ---------- */
  const ABB = /\b(Mr|Mrs|Ms|Dr|St|No|a\.m|p\.m|e\.g|i\.e|etc|vs)\.$/i;
  function sentences(t) { // [{t, at}]: cắt câu, không cắt ở "Mr." hay "3.5"
    const o = []; let at = 0; const put = e => { const x = t.slice(at, e), k = x.search(/\S/); if (k >= 0) o.push({t: x.slice(k).trimEnd(), at: at + k}); at = e; };
    for (let i = 0; i < t.length; i++) { if (t[i] === '\n') { put(i); at = i + 1; } else if (/[.?!]/.test(t[i]) && (i === t.length - 1 || /[\s"')]/.test(t[i+1]) || /[.?!]/.test(t[i]) && /[A-Za-z]/.test(t[i+1]) && /[a-z]/.test(t[i-1] || '') && !/[ap]\.m/i.test(t.slice(i - 1, i + 2))) && !ABB.test(t.slice(Math.max(0, i - 6), i + 1))) { while (/[.?!"')]/.test(t[i+1] || '')) i++; put(i + 1); } }
    put(t.length); return o;
  }
  const PRO1 = 'he|she|it', PRO2 = 'i|you|we|they', ADV = '(?:(?:always|often|usually|never|sometimes|also|really|still|just) )?', N2 = 'two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|many|several|few|[2-9]|[1-9]\\d+';
  const FUNC = '(?=\\s*(?:[.,?!;:"\\n]|$)|\\s+(?:in|on|at|and|or|but|for|to|with|about|from|of|because|that|when|is|are|was|were|this|every|next|near|behind|so|by|after|before|who|which|every|today|tomorrow|yesterday|now)\\b)';
  const SAFE = VERBS.filter(v => !HOMO.has(v) && !/^(read|put|cut|let|mean)$/.test(v)), FIN = [...SAFE, 'work', 'like', 'love', 'help', 'look', 'play', 'walk', 'talk', 'wait', 'cook', 'study', 'read', 'drink', 'start', 'ride', 'stand'];
  const BEV = set('go eat write learn buy sell speak sit carry drive make take give get see want need know think ask bring send wait wear type push pull hold pour explain paint point cook drink talk play walk work read ride stand water look watch study listen');
  const ADJ = 'busy|tired|happy|sad|hungry|thirsty|free|late|sorry|ready|sick|hot|cold|important|good|bad|interested|excited|glad|able|afraid|sure|from|easy|difficult|expensive|cheap|useful|quiet|beautiful|delicious|convenient|healthy|famous|possible|necessary|very';
  const HELP0 = set('do does did can could will would should may might must shall let lets make makes made help helps helped see saw watch hear cannot not to have and or');
  const HELP = {has: w => /n't$/.test(w) || HELP0.has(w)}, QBE = set('am is are was were be been see saw watch hear keep keeps find found start stop mind about of by for from with after before without like likes love enjoy');
  const NOAPO = {dont:"don't", doesnt:"doesn't", didnt:"didn't", cant:"can't", isnt:"isn't", arent:"aren't", wont:"won't", im:"I'm", ive:"I've", youre:"you're", theyre:"they're", thats:"that's", wasnt:"wasn't", couldnt:"couldn't", shouldnt:"shouldn't"};
  const DAY = {monday:'Monday',tuesday:'Tuesday',wednesday:'Wednesday',thursday:'Thursday',friday:'Friday',saturday:'Saturday',sunday:'Sunday',january:'January',february:'February',april:'April',june:'June',july:'July',august:'August',september:'September',october:'October',november:'November',december:'December',english:'English',vietnam:'Vietnam',vietnamese:'Vietnamese',hanoi:'Hanoi',japanese:'Japanese',japan:'Japan',korea:'Korea',korean:'Korean',chinese:'Chinese',french:'French',america:'America',american:'American'};
  const beOf = p => /^i$/i.test(p) ? 'am' : /^(he|she|it)$/i.test(p) ? 'is' : 'are';
  // a hay an là theo ÂM đầu, không theo chữ: an hour, an honest man, a university, a UK company, an urgent email. '' là cả hai đều có người dùng
  function article(w) {
    if (/^\d/.test(w)) return /^(8|11(?!\d)|18(?!\d))/.test(w) ? 'an' : 'a';
    if (/^[A-Z]{2,}s?$/.test(w)) return /^U/.test(w) ? 'a' : /^[AEIO]/.test(w) ? 'an' : '';
    w = w.toLowerCase(); if (/^[a-z]-/.test(w)) return /^[aefhilmnorsx]/.test(w) ? 'an' : 'a'; if (w.length < 2 || /^(is|at|in|on|are|and|or|of|if|as|to|for|by|but|herb|historic)/.test(w) && /^(is|at|in|on|are|and|or|of|if|as|to|for|by|but|herbs?|historic(al)?)$/.test(w)) return '';
    if (/^(hour|honest|honou?r|heir)/.test(w)) return 'an'; if (!/^[aeiou]/.test(w)) return 'a';
    return /^(eu|ewe|one$|one-|once$|uni([cfloqstv]|$)|us[aeiu]|uten|util|utop|utah|ute|ur[aiou]|ubiq|ukul|ukr|ugan)/.test(w) ? 'a' : 'an';
  }
  const whyA = w => /^(hour|hono|heir)/i.test(w) ? ', vì chữ h không đọc' : /^one|^once/i.test(w) ? ', vì đọc bắt đầu bằng âm /w/' : /^[eu]/i.test(w) && article(w) === 'a' ? ', vì đọc bắt đầu bằng âm /j/ như trong you' : '';
  const PREP = set('in on at of near behind from with for to by under beside between about into around inside outside over like without among across against through during after before'), CONJ = set('and but so because that if when think hope which before after until as while although though then today now yesterday tomorrow');
  const HUMAN = set('i you he she we they man woman boy girl person child friend manager boss teacher doctor nurse engineer driver sister brother son daughter parent customer worker student mother father wife husband cat dog bear rabbit frog penguin bird chick animal'), UNIT = 'years?|months?|weeks?|days?|hours?|minutes?|dollars?|miles?|percent';
  const free0 = c => !c.p || CONJ.has(c.p); // "it", "you" đứng đầu câu mới chắc là chủ ngữ: "the email I sent you is" thì không phải
  const wish = c => /\b(recommend|suggest|request|insist|require|demand|ask|important|essential|necessary)\w*\b/.test(c.pre); // I recommend that he take the train
  const pair = c => /^(and|or)$/.test(c.p) && c.q.length > 1 && !V0.has(c.q.at(-2)) && !S3[c.q.at(-2)] && !PAST[c.q.at(-2)]; // she and he work
  const habit = t => /\b(every|always|usually|often|sometimes|never|now)\b/i.test(t);
  const FUNC1 = FUNC.replace('|of|', '|'), STOP = '(?=\\s*(?:[.,?!;:\\n]|$)|\\s+(?:and|or|but|because|so|i|we|he|she|they|it|you|my|the|at|before|after|when)\\b)';
  // mỗi luật: [mẫu, hàm trả về lời nhắc hoặc '' để bỏ qua, loại]. p: từ đứng ngay trước, q: ba từ trước đó
  const R = (s, f, k) => [new RegExp(s, 'gi'), f, k];
  const RULES = [
    R(`\\bthere is (?=(?:${N2}|some|a few) (?!of\\b|${UNIT}\\b)(\\w+))`, (m, c) => /^(some)$/i.test(c.after.split(' ')[0]) && !PLUR[m[1].toLowerCase()] ? '' : 'Từ hai thứ trở lên thì dùng `there are`.'),
    R(`\\bthere are (?:a|an|one) (?:(?!few|number|couple|hundred|thousand|dozen|total|variety|range|or\\b)\\w+ )?(?:${N1})\\b(?! (?:and|or|of)\\b|,)`, () => 'Chỉ có một thứ thì dùng `there is`.'),
    R(`\\b(there) (?=(?:a|an|${N2}|some) )`, (m, c) => HELP.has(c.p) || BE.has(c.p) || QBE.has(c.p) || c.p === 'over' || c.p && !/^(and|but|so|because|then|today|now)$/.test(c.p) ? '' : 'Thiếu `is` hoặc `are` sau `there`.'),
    R(`\\b(am|is|are|was|were) agree\\b`, () => '`Agree` là động từ, bỏ to be: `I agree`.'),
    R(`\\b(${PRO1}) (${ADV})(${FIN.join('|')})\\b`, (m, c) => HELP.has(c.p) || BE.has(c.p) || wish(c) || pair(c) || /^it$/i.test(m[1]) && !free0(c) || /^read$/i.test(m[3]) && !habit(c.s) || c.q.some(x => HELP.has(x) && x !== 'and' && x !== 'to' && x !== 'not') && m[1].toLowerCase() === 'it' ? '' : `${en(m[1])} thì động từ thêm -s: ${en(s3(m[3].toLowerCase()))}.`),
    R(`\\b(${PRO1}|everyone|everybody|someone|nobody) (${ADV})(have|are|do|don't)\\b`, (m, c) => HELP.has(c.p) || wish(c) || /^(and|or)$/.test(c.p) && (pair(c) || m[3].toLowerCase() === 'are') || /^it$/i.test(m[1]) && !free0(c) ? '' : `${en(m[1])} đi với ${en({have:'has', are:'is', do:'does', "don't":"doesn't"}[m[3].toLowerCase()])}.`),
    R(`\\b(everyone|everybody|someone|nobody) (${FIN.join('|')})\\b`, (m, c) => HELP.has(c.p) || wish(c) || /^read$/i.test(m[2]) && !habit(c.s) ? '' : `${en(m[1])} tính là số ít, động từ thêm -s: ${en(s3(m[2].toLowerCase()))}.`),
    R(`\\b(${PRO2}|people|children) (${ADV})(${Object.keys(S3).filter(x => x !== 'uses').join('|')})\\b`, (m, c) => c.q.includes('of') || /^you$/i.test(m[1]) && !free0(c) || /^(people|children)$/i.test(m[1]) && c.q.some(x => PREP.has(x)) ? '' : `${en(m[1] === 'i' ? 'I' : m[1])} đi với ${en(S3[m[3].toLowerCase()])}, không thêm -s.`),
    R(`\\b(i) (is|are)\\b`, (m, c) => c.p === 'and' || c.p === 'or' ? '' : '`I` đi với `am`.'),
    R(`\\b(you|we|they) (is|am|was)\\b`, (m, c) => c.q.includes('of') || PREP.has(c.p) || /^you$/i.test(m[1]) && !free0(c) ? '' : `${en(m[1])} đi với ${en(m[2].toLowerCase() === 'was' ? 'were' : 'are')}.`),
    R(`\\b(people|children|men|women|${NS}) (is|was|has)\\b`, (m, c) => c.q.some(x => PREP.has(x) || /ing$/.test(x)) || /\b(one|each|either|neither|none|number|most|rest) of\b/.test(c.pre) || /^\W*\w+ing\b/.test(c.pre) || new RegExp(`^(${UNIT})$`, 'i').test(m[1]) || /\bwhat\b/.test(c.pre) ? '' : `${en(m[1])} là số nhiều nên đi với ${en({is:'are', was:'were', has:'have'}[m[2].toLowerCase()])}.`),
    R(`\\b(my|his|her|our|your|their|the|a|this) (${N1}) (are|have|${FIN.join('|')})\\b(?! \\w+ (?:is|are)\\b| (?:is|are|was|were|will|can|has|does|did|takes|took)\\b)`, (m, c) => { const v = m[3].toLowerCase(), n = m[2].toLowerCase(); return HELP.has(c.p) || PREP.has(c.p) || wish(c) || c.q.some(x => /^(and|or|do|does|did|can|will|let|help|of)$/.test(x)) || v !== 'are' && v !== 'have' && HOMO.has(v) && !HUMAN.has(n) || v === 'like' && /^\s*(me|him|her|us|them|you|this|that)\b/i.test(c.after) || v === 'read' && !habit(c.s) ? '' : v === 'are' ? `Một ${en(m[2])} thì đi với ${en('is')}, nhiều thì viết ${en(pl(n))}.` : `Chủ ngữ là một người, một vật nên viết ${en(s3(v))}.`; }),
    R(`\\b(am|is|are|was|were) (${[...BEV].join('|')})(?=\\s*[.?!]|\\s*$| (?:a|an|the|my|his|her|their|our|in|on|at|to|for|with|some|two|three|coffee|tea|water|soup|english|music|food|${N1}|${NS})\\b)`, (m, c) => c.p === 'there' || c.p === 'do' || HOMO.has(m[2].toLowerCase()) && !HUMAN.has(c.p) && !(PLUR[c.p] && HUMAN.has(PLUR[c.p])) && !/^(hobby|job)$/.test(c.p) || /^read$/i.test(m[2]) && /^(is|are|was|were)$/i.test(m[1]) && /^\s*(by|in)\b/i.test(c.after) ? '' : /^(need|want|know)$/i.test(m[2]) ? `Bỏ ${en(m[1])}, chỉ viết ${en(m[2])}.` : `Sau ${en(m[1])} thêm -ing: ${en(m[1].toLowerCase() + ' ' + ing(m[2].toLowerCase()))}.`, 'v'),
    R(`\\b(like|love|prefer|think|believe) (work|study|live|stay|travel|go|eat|buy|play|walk|cook|read|shop|talk|learn) (at|in|from|with|on|alone|to|together|by|online|english)\\b`, m => /think|believe/i.test(m[1]) ? `Viết ${en(ing(m[2].toLowerCase()) + ' ' + m[3])}: động từ làm chủ ngữ thì thêm -ing.` : `Thêm ${en('to')}: ${en(m[1] + ' to ' + m[2])}.`),
    R(`\\b(${PRO1}|${PRO2}) no (${VERBS.join('|')})\\b`, m => `Muốn nói "không" thì viết ${en(m[1] + (/^(he|she|it)$/i.test(m[1]) ? ' does not ' : ' do not ') + m[2])}.`),
    R(`^(${N1.replace(/\b(email|product|language|water)\|/g, '')}) (is|was|has|can|will|${Object.keys(S3).join('|')})\\b`, m => `Thêm ${en('The')} hoặc ${en('A')} ở trước ${en(m[1])}.`),
    R(`\\b(${PRO1}|${PRO2}) (\\w+ing)\\b`, (m, c) => QBE.has(c.p) || HELP.has(c.p) || !(VERBS.some(v => ing(v) === m[2].toLowerCase())) ? '' : `Thiếu ${en(beOf(m[1]))} trước ${en(m[2])}.`),
    R(`\\b(${PRO2}|he|she) very (like|love|want|enjoy|need)\\w*\\b`, m => `Không viết ${en('very ' + m[2])}. Viết ${en('really ' + m[2])}, hoặc để ${en('very much')} ở cuối.`),
    R(`\\b(${PRO1}|${PRO2}) (${ADJ})\\b(?! much\\b)`, (m, c) => BE.has(c.p) || HELP.has(c.p) || /^(makes?|made|finds?|found|keeps?|kept|gets?|got)$/.test(c.p) || /^(it|you)$/i.test(m[1]) && (!free0(c) || /from/i.test(m[2])) ? '' : `Thiếu ${en(beOf(m[1]))} trước ${en(m[2])}.`),
    R(`\\b(can|could|should|will|must|may|might|would)( not)? to\\b`, (m, c) => /^M/.test(m[1]) && c.pre.trim() || /^(from|in|since|until|a|an|the|my|your|his|her|their|our)$/.test(c.p) || /\b(best|all|much|soon|whatever|everything|anything) (as )?\w+ $/.test(c.pre) ? '' : `Sau ${en(m[1])} là động từ gốc, bỏ ${en('to')}.`),
    R(`\\b(can|could|should|will|must|may|might|would|cannot|can't|won't|don't|doesn't|didn't|do not|does not|did not)( not)? (${[...Object.keys(S3), ...Object.keys(PAST).filter(x => !V0.has(x) && x !== 'found' && x !== 'left')].join('|')})\\b`, (m, c) => { if (/^[A-Z]/.test(m[1]) && c.pre.trim() || /^(a|an|the|my|your|his|her|their|our)$/.test(c.p)) return ''; const v = S3[m[3].toLowerCase()] || PAST[m[3].toLowerCase()]; return `Sau ${en(m[1])} dùng động từ gốc: ${en(v)}.`; }),
    R(`\\b(to|want to|like to) (${[...Object.keys(S3).filter(x => !HOMO.has(S3[x])), ...Object.keys(IRR).slice(1).flatMap(v => IRR[v].split('/')).filter(x => !V0.has(x) && x !== 'found' && x !== 'left' && x !== 'thought')].join('|')})\\b`, (m, c) => /^(due|addition|according|thanks|used|similar|compared|prior|close|next|response|damage)$/.test(c.p) ? '' : `Sau ${en('to')} dùng động từ gốc: ${en(S3[m[2].toLowerCase()] || PAST[m[2].toLowerCase()])}.`),
    R(`\\b(want|wants|wanted|hope|hopes|would like|'d like|decided|need|needs) (${SAFE.filter(v => !/^(show|call|sleep|feel|thank|think|cancel|become)$/.test(v)).join('|')}|be)\\b`, (m, c) => `Thêm ${en('to')}: ${en(m[1] + ' to ' + m[2])}.`),
    R(`\\blook(ing)? forward to (hear|see|meet|receive|work|visit|get|talk)\\b`, m => `Sau ${en('look forward to')} là -ing: ${en(ing(m[2].toLowerCase()))}.`),
    // chỉ báo khi because, although đứng đầu câu. "I was tired because I worked late, so I went to bed" là câu đúng
    R(`\\bbecause\\b[^.?!\\n]{3,}?, so\\b(?! (?:that|far|on)\\b)`, (m, c) => c.pre.trim() ? '' : 'Đã có `because` thì bỏ `so`.'), R(`\\b(although|though)\\b[^.?!\\n]{3,}?,? but\\b`, (m, c) => c.pre.trim() || /not only|nothing but|anything but/i.test(m[0]) ? '' : 'Đã có `although` thì bỏ `but`.'),
    R(`\\bmore (better|cheaper|easier|faster|bigger|smaller|happier|nicer|quieter|healthier|larger|higher|lower|longer|shorter|older|younger|stronger|busier)\\b(?= than\\b|\\s*[.,?!;]|\\s*$| (?:and|for|to|when|because|if|in|at)\\b)`, m => `${en(m[1])} đã là so sánh hơn, bỏ ${en('more')}.`),
    R(`\\bfor you (email|help|letter|time|message|support|reply|order|answer|understanding)\\b`, m => `Viết ${en('for your ' + m[1])}.`),
    R(`\\bdiscuss(es|ed|ing)? about\\b`, () => '`Discuss` không đi với `about`.'), R(`\\blisten(s|ed|ing)? (music|songs?|podcasts?|the|english)\\b`, m => `Viết ${en('listen to ' + m[2])}.`),
    R(`\\bwait(s|ed|ing)? (the|a|you|him|her|them|me|us|my|bus)\\b(?! (?:few|minute|moment|second|sec|bit|while|little|long|week|day|month|year|hour|couple|whole|entire|full)\\b)`, m => `Viết ${en('wait for ' + m[2])}.`), R(`\\bexplain(s|ed)? (me|you|him|us|them|her${FUNC})\\b`, m => `Viết ${en('explain to ' + m[2])}.`), R(`\\b(go|goes|went|come|came|going) to (home|there|here)\\b`, m => `Bỏ ${en('to')}: ${en(m[1] + ' ' + m[2])}.`),
    R(`\\b(in|at) (mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sundays?)\\b(?!')`, m => `Trước thứ trong tuần dùng ${en('on')}.`), R(`\\b(at|on) the (morning|afternoon|evening)${STOP}`, m => `Viết ${en('in the ' + m[2])}.`), R(`\\b(in|on) (\\d{1,2}|${Object.values(NUM).slice(1, 13).join('|')}) (o'clock|a\\.?m|p\\.?m)`, () => 'Trước giờ dùng `at`.'),
    R(`\\b(an?) ([A-Za-z0-9][\\w'-]*)`, (m, c) => { const w = article(m[2]), has = m[1].toLowerCase(); return !w || w === has || m[1] === 'A' && c.pre.trim() ? '' : `Trước ${en(m[2])} dùng ${en(w)}${whyA(m[2])}.`; }),
    R(`\\b(${N2}) (${N1})${FUNC}`, (m, c) => /^(one|1)$/.test(m[1]) || /^(at|room|gate|platform|number|page|part|until|by|line|floor|bus|flight|table|line)$/.test(c.p) ? '' : `Có từ hai trở lên thì viết ${en(m[1] + ' ' + pl(m[2].toLowerCase()))}.`),
    R(`\\b(a|an|one|this|another|every|each) (${NS})\\b(?!')`, (m, c) => c.p === 'now' && /^days$/i.test(m[2]) ? 'Viết liền một từ: `nowadays`.' : `Sau ${en(m[1])} là danh từ số ít: ${en(PLUR[m[2].toLowerCase()])}${/^this$/i.test(m[1]) ? `, hoặc viết ${en('these ' + m[2])}` : ''}.`),
    R(`\\bmany (money|information|water|work|furniture|advice|homework|traffic|food|help|experience)${FUNC}`, m => `${en(m[1])} không đếm được nên dùng ${en('much')} hoặc ${en('a lot of')}.`), R(`\\bmuch (${NS}|people)\\b(?!')`, m => `${en(m[1])} đếm được nên dùng ${en('many')}.`),
    R(`\\b(informations|advices|furnitures|equipments|homeworks|luggages|feedbacks|staffs|peoples|childrens|mans|womans|childs)\\b(?!')`, m => { const x = {peoples:'people', childrens:'children', mans:'men', womans:'women', childs:'children', staffs:'staff'}[m[1].toLowerCase()] || m[1].slice(0, -1).toLowerCase(); return `Viết ${en(x)}, không thêm -s.`; }),
    R(`\\b(am|is|was|be|become) (teacher|student|doctor|nurse|manager|engineer|worker|driver|waiter|secretary|accountant)${FUNC1}`, m => `Thêm ${en('a')} hoặc ${en('the')} trước ${en(m[2])}.`),
    R(`\\b(in|on|at|into|near|behind|next to|beside) (kitchen|office|table|desk|sofa|shelf|garden|park|room|store|street|wall|floor|box|cup|warehouse|hotel|bank|restaurant|phone|bicycle|computer|laptop|chair|train station|bus stop|airport)${FUNC}`, m => /^(in store|at table)$/i.test(m[0].trim()) ? '' : `Thêm ${en('the')} hoặc ${en('a')}: ${en(m[1] + ' the ' + m[2])}.`),
    R(`\\b(\\w+ing|have|has|had|need|needs|want|wants|buy|bought) (book|box|cup|umbrella|bicycle|laptop|cart|fence|chart|report|meeting|newspaper|computer|car|question|problem|ticket|appointment|letter|picture|bag|room)${FUNC}`, (m, c) => /ing$/i.test(m[1]) && !(BE.has(c.p) && VERBS.some(v => ing(v) === m[1].toLowerCase())) || /^(shopping|parking|the|a|an|my)$/i.test(m[1]) || /^room$/i.test(m[2]) && /^(have|has|had|needs?)$/i.test(m[1]) || /^computer$/i.test(m[2]) && /^ and\b/i.test(c.after) || /^(a|an|the|my|his|her|our|your|their|this|no|any)$/.test(c.p) ? '' : `Thêm ${en(/^[aeiou]/i.test(m[2]) ? 'an' : 'a')} trước ${en(m[2])}.`),
    R(`\\b(\\w+) \\1\\b`, m => /^(that|had|very|bye|no|\d+|so|her|is|in|on)$/i.test(m[1]) ? '' : `Viết lặp ${en(m[1])} hai lần.`)
  ];
  const ANIMAL = /^(cat|bear|rabbit|frog|penguin|chick|man|woman|boy|girl|person|animal|dog|he|she|it)$/;
  let calm = null; // những từ chắc chắn không phải động từ
  const notVerb = w => { calm ||= new Set([...set('a an the my his her our your their its this that these those some any no many much few several all both each every other another more most less one two three four five six seven eight nine ten i you he she it we they me him us them and or but so because if when while very too also not just only really quite here there today tomorrow yesterday now then always often usually sometimes never next front left right top bottom middle back side together alone outside inside up down off out away beautiful big small old new young long short tall high low red blue green yellow white black brown pink purple orange gray round wooden nice cute little large kitchen office library airport street road sky sun moon wall floor hat shirt dress coat shoes glasses coffee tea milk bread cake soup rice food fruit water music morning afternoon evening night home family'), ...PREP, ...ADJ.split('|'), ...NOUNS, ...Object.keys(PLUR), ...ANIMALS, ...TOPICS.flatMap(t => t.words.filter(x => /^(n|adj)/.test(x.pos || '')).map(x => x.en.toLowerCase()))]); return calm.has(w) || /^\d+$/.test(w) || /ing$/.test(w) || HOMO.has(w) || HOMO.has(S3[w]); };
  const couldVerb = (w, strict, p, n, two) => { if (AUX.has(w)) return true; if (/^(i|you|he|she|it|we|they|that|there|what|here|who|where)'(m|re|s|ll|ve|d)$|n't$/.test(w)) return true;
    const b = V0.has(w) ? w : S3[w] || PAST[w]; if (!b) return !strict && (/ed$/.test(w) || [...bases(w)].some(x => V0.has(x)) && !/ing$/.test(w)); if (!strict || !HOMO.has(b)) return true;
    const go = /^(a|an|the|his|her|my|our|their|some|in|on|at|for|to|with|from|by|as|coffee|two|three)$/.test(n || ''); return /^(i|you|we|they|he|she|it|people|staff|police|parents|family|to|not|please)$/.test(p) || PLUR[p] && w === b || w === b && two && go && !/^(a|an|the|my|his|her|our|your|their|this|some)$/.test(p) || w !== b && p && !PREP.has(p) && !/^(a|an|the|my|his|her|our|your|their|this|that|some|many|two|three|four|five|and|or|new|old|big|small|good)$/.test(p) && (go || NOUNS.includes(p)); };
  // chuyện đã qua mà động từ còn ở hiện tại. Chỉ báo khi cả câu chưa có động từ quá khứ nào: "I am writing about the order I placed last week" là câu đúng
  const NOW = new RegExp(`\\b(${PRO1}|${PRO2}) (${VERBS.filter(v => IRR[v] !== v).join('|')}|${Object.keys(S3).filter(x => IRR[S3[x]] !== S3[x]).join('|')}|am|is|are|have|has)\\b( \\w+ing\\b)?`, 'gi');
  function lateVerb(t, W) {
    const k = /\b(yesterday|last (?:week|month|year|night|summer)|\w+ (?:days?|weeks?|months?|years?) ago)\b(?!')/i.exec(t); if (!k) return null;
    const before = t.slice(0, k.index).trim(); if (/\b(since|than|used to)\b/i.test(t) || /\b(from|of|about|the|this|my|his|her|our|their|your|that|to|like|for|until|in|by|after|before)$/i.test(before)) return null;
    if (W.some(x => /^(was|were|did|had|could|would)$|^(was|were|did|had|could|would)n't$/.test(x.w) || PAST[x.w] && (!V0.has(x.w) || x.w === 'read' || x.w === 'put') || PART[x.w] || /[a-z]{2,}ed$/.test(x.w) && !V0.has(x.w))) return null;
    const all = [...t.matchAll(NOW)], m = all.filter(x => x.index < k.index).at(-1) || all[0]; if (!m || m[3]) return null;
    const prev = W.filter(x => x.at < m.index).at(-1)?.w; if (HELP.has(prev)) return null;
    const v = m[2].toLowerCase(), base = S3[v] || v, mid = m.index < k.index ? t.slice(m.index + m[0].length, k.index) : ''; if (/\babout\b/i.test(mid) || /^(am|is|are|have|has|want|need|like|love|know|think|hope|remember|believe)$/.test(base === 'have' ? 'have' : BE.has(v) ? v : base) && /\b(for|from|that|who|which|because|when|if)\b/i.test(mid)) return null;
    return {at: m.index, len: m[0].length, msg: `Chuyện đã qua thì dùng quá khứ: ${en({am:'was', is:'was', are:'were'}[v] || past(base))}.`};
  }
  function lint(text, o = {}) { // o.one: chỉ một câu; o.skip: hàm cho biết dòng nào là lời chào, chữ ký
    const t = flat(text), L = [], add = (at, len, msg, kind) => { if (msg && !L.some(x => at < x.at + x.len && x.at < at + len && (x.kind === kind || x.kind === 'g'))) L.push({at, len, msg, kind}); };
    if (VN.test(t)) { const m = t.match(VN); return [{at: m.index, len: 1, msg: TELEX, kind: 'vn'}]; }
    const S = sentences(t);
    for (const s of S) {
      const line = o.skip?.(s.t); if (line) continue;
      const base = s.at, W = [...s.t.matchAll(/[A-Za-z]+(?:'[a-z]+)*|\d+/g)].map(m => ({w: m[0].toLowerCase(), at: m.index}));
      for (const [re, f, k] of RULES) { re.lastIndex = 0; for (let m; m = re.exec(s.t);) { const b = W.filter(x => x.at < m.index), cut = s.t.slice(b.length ? b.at(-1).at + b.at(-1).w.length : 0, m.index), q = /[,;:]/.test(cut) ? [] : b.slice(-3).map(x => x.w); add(base + m.index, m[0].trimEnd().length, f(m, {p: q.at(-1) || '', q, after: s.t.slice(m.index + m[0].length), pre: s.t.slice(0, m.index).toLowerCase(), s: s.t}), o.one && k || 'g'); if (!m[0].length) re.lastIndex++; } }
      const bad = lateVerb(s.t, W); if (bad) add(base + bad.at, bad.len, bad.msg, 'g');
      if (W.length > 3 && (o.one || /^(the|a|an|my|his|her|our|your|their|this|that|these|those|he|she|it|we|they|you|i|there|many|some|people|two|three)$/.test(W[0].w)) && (o.one || W.every(x => known(x.w))) && !W.some((x, i) => couldVerb(x.w, o.one, W[i-1]?.w, W[i+1]?.w, / and /.test(s.t))) && W.every(x => notVerb(x.w))) { const g = W.find(x => /ing$/.test(x.w) && VERBS.some(v => ing(v) === x.w)), h = !g && W.find((x, i) => i && V0.has(x.w) && ANIMAL.test(W[i-1].w)); if (h) add(base + h.at, h.w.length, `Viết ${en('is ' + ing(h.w))} hoặc ${en(s3(h.w))}.`, 'v'); else add(base + (g ? g.at : 0), g ? g.w.length : s.t.length, g ? `Thiếu ${en('is')} hoặc ${en('are')} trước ${en(g.w)}.` : 'Câu này chưa có động từ. Hỏi lại: ai, làm gì hoặc thế nào?', 'v'); }
      if (/^[a-z]/.test(s.t)) add(base, 1, 'Viết hoa chữ đầu câu.', 'm');
      for (const x of W) { const raw = s.t.substr(x.at, x.w.length); if (raw === 'i' && s.t[x.at + 1] !== '.' || /^i'/.test(raw)) add(base + x.at, raw.length, 'Chữ `I` nghĩa là "tôi" luôn viết hoa.', 'm'); else if (raw[0] === raw[0].toLowerCase() && DAY[x.w.replace(/s$/, '')]) add(base + x.at, raw.length, `Viết hoa ${en(DAY[x.w.replace(/s$/, '')])}.`, 'm'); }
      if (W.length > 3 && !/[.?!:;,"')]$/.test(s.t)) add(base + s.t.length - 1, 1, 'Thêm dấu câu ở cuối câu.', 'm');
      else if (W.length > 3 && /\.$/.test(s.t) && /^(what|where|when|who|why|how|does|did|is|are|can|could|would|will) (you|i|we|they|he|she|it|there|the|is|are|do|does|did|can|will|should|much|many|long|time|about)\b|^do (you|we|they|i)\b|^should (i|we|they|he|she|it)\b/i.test(s.t) && !/^(when|what|how|where|who|why)( much| many| long)? (i|you|we|they|he|she|it|the)\b|^(what|who|where|when) (is|are)\b.* (is|are)\b/i.test(s.t)) add(base + s.t.length - 1, 1, 'Đây là câu hỏi nên dùng dấu chấm hỏi.', 'm');
      // chính tả
      for (const m of s.t.matchAll(/[A-Za-z]+(?:'[a-z]+)*(?:-[A-Za-z]+)*/g)) { const w = m[0]; if (w.length < 2 || known(w) && !NOAPO[w.toLowerCase()]) continue; if (/^[A-Z]/.test(w) && (m.index > 0 || !suggest(w)) || /[@/]/.test(s.t[m.index - 1] || '') || /[@/]/.test(s.t[m.index + w.length] || '')) continue; const g = NOAPO[w.toLowerCase()] || suggest(w); add(base + m.index, w.length, NOAPO[w.toLowerCase()] ? `${en(w)} thiếu dấu phẩy trên, viết đúng là ${en(g)}.` : g ? `Xem lại chính tả ${en(w)}. Có phải bạn muốn viết ${en(g)} không?` : `Xem lại chính tả ${en(w)}, từ này không có trong từ điển của trang.`, 's'); }
    }
    for (const m of t.matchAll(/\w( +)[,.?!](?!\w)/g)) add(m.index + 1, m[1].length + 1, 'Dấu câu dính liền chữ đứng trước, không có khoảng trắng.', 'm');
    for (const m of t.matchAll(/[a-z]([,;?!]|\.(?=[A-Z][a-z]))(?=[A-Za-z])/g)) add(m.index + 1, 1, 'Sau dấu câu có một khoảng trắng.', 'm');
    return L.sort((a, b) => a.at - b.at);
  }

  /* ---------- chấm bài tự do ---------- */
  const key = s => (flat(s).toLowerCase().match(/[a-z0-9']+/g) || []).join(' ');
  const HELLO = /^(dear|hi|hello|good (morning|afternoon|evening))\b[^.?!\n]{0,40}[,:.!]?$/i, BYE = /^((best|kind|warm|with best)? ?(regards|wishes)|sincerely( yours)?|yours (sincerely|faithfully|truly)|thank you|thanks|many thanks|cheers|see you( \w+){0,3}|best|love)\s*[,.!]?$/i;
  const has = (t, w) => w.includes(' ') ? new RegExp('\\b' + w + '\\b', 'i').test(t) : [...forms(w)].some(f => new RegExp('\\b' + f + '\\b', 'i').test(t));
  const PEN_OF = {g:1, v:1, s:.55, m:.4};
  function free(kind, q, text) { // kind: 1 tả tranh, 2 email, 3 ý kiến. Trả về {s, crit: [[mục, đạt chưa, điểm, tối đa]], errs, n}
    const t = flat(text).trim(), n = count(t), lines = t.split('\n').map(x => x.trim()).filter(Boolean), low = k => Math.max(0, Math.min(1, k));
    const byeAt = kind === 2 ? lines.findIndex((l, i) => i && BYE.test(l) && i >= lines.length - 3) : -1, name = byeAt >= 0 ? lines.slice(byeAt + 1).join(' ') : '';
    const skip = s => kind === 2 && (HELLO.test(s) || BYE.test(s) || name && (s === name || name.includes(s)));
    const errs = n ? lint(t, {one: kind === 1, skip}) : [], w = (t.match(/[A-Za-z]+/g) || []), odd = w.length ? w.filter(x => !known(x) && !/^[A-Z]/.test(x)).length / w.length : 0, foreign = VN.test(t) || odd > .34;
    let crit = [], s = 0;
    // câu chép từ đề và câu lặp lại thì không tính
    const from = new Set(sentences(flat(q.text || q.q || '')).map(x => key(x.t))), seen = new Set(), body = sentences(t).filter(x => { const k = key(x.t); if (skip(x.t) || from.has(k) || seen.has(k)) return false; seen.add(k); return true; }).map(x => x.t), B = body.join(' '), bn = count(B);
    const loss = (per, cap) => Math.min(cap, errs.reduce((a, x) => a + per * PEN_OF[x.kind], 0));
    if (kind === 1) {
      const u = q.w.map(x => has(t, x)), nS = sentences(t).length, verb = !errs.some(x => x.kind === 'v'), e = loss(12, 45) - (verb ? 0 : 12);
      crit = [...q.w.map((x, i) => [`Có dùng từ ${en(x)}`, u[i], u[i] ? 30 : 0, 30]), ['Câu có đủ chủ ngữ và động từ', verb && n > 3, verb && n > 3 ? 25 : 0, 25], ['Chỉ viết một câu', nS === 1, nS === 1 ? 15 : 0, 15]];
      s = crit.reduce((a, x) => a + x[2], 0) - e - (nS > 1 ? 10 : 0); if (n > 0 && n < 4) s = Math.min(s, 45);
      const rest = key(t).split(' ').filter(x => !q.w.some(y => forms(y).has(x))); if (n && rest.length < 2) s = Math.min(s, 30);
    } else if (kind === 2) {
      const hi = !!lines[0] && /^(dear|hi|hello|good (morning|afternoon|evening))\b/i.test(lines[0]), bye = byeAt > 0, need = q.need.map(x => new RegExp(x[2], 'i').test(B)), nice = /\b(thank|thanks|please|could|would|sorry|apolog\w+|look(ing)? forward|happy|welcome|glad|pleased)\b/i.test(B);
      const len = low(bn / Math.max(1, q.min - 6)); // số từ không tính lời chào và chữ ký
      crit = [['Có lời chào ở đầu', hi, hi ? 10 : 0, 10], ...q.need.map((x, i) => [x[0], need[i], need[i] ? 20 : 0, 20]), ['Có câu lịch sự, như cảm ơn hoặc xin vui lòng', nice, nice ? 10 : 0, 10], ['Có lời chào cuối và tên', bye, bye ? 10 : 0, 10], [`Viết ít nhất ${q.min} từ`, len >= 1, Math.round(10 * len), 10]];
      s = crit.reduce((a, x) => a + x[2], 0) * (.4 + .6 * len) - loss(6, 35);
    } else {
      const op = /\b(i (really |strongly |do not |don't )?(think|believe|prefer|agree|disagree|feel|like|would like|would rather|support)|in my opinion|my opinion|in my view)\b/i.test(B), why = new Set((B.match(/\b(first|firstly|first of all|second|secondly|third|because|another reason|one reason|also|moreover|besides|in addition|next)\b/gi) || []).map(x => x.toLowerCase().replace(/ly$| of all$/, ''))).size, eg = /\b(for example|for instance|such as|last (week|month|year)|my (friend|brother|sister|company|team|father|mother|family))\b/i.test(B), end = /\b(in conclusion|to sum up|in short|in summary|for (this|these) reasons?|that is why|that's why|overall|finally)\b/i.test(body.slice(-3).join(' ')) && body.length > 2;
      const on = body.filter(x => new RegExp(`\\b(${q.on})`, 'i').test(x)).length, len = low(bn / q.min);
      crit = [['Nêu rõ ý kiến của bạn', op, op ? 15 : 0, 15], ['Có ít nhất hai lý do, dùng từ nối như `First`, `Second`, `because`', why > 1, why > 1 ? 25 : why ? 12 : 0, 25], ['Có ví dụ', eg, eg ? 10 : 0, 10], ['Có câu kết bài', end, end ? 10 : 0, 10], ['Viết đúng chủ đề', on > 1, on > 1 ? 15 : on ? 8 : 0, 15], [`Viết ít nhất ${q.min} từ`, len >= 1, Math.round(25 * len), 25]];
      s = crit.reduce((a, x) => a + x[2], 0) * (.5 + .5 * len) - loss(5, 35); if (!on) s = Math.min(s, 50);
    }
    if (foreign) s = Math.min(s, 20); if (!n) s = 0;
    s = Math.max(0, Math.min(100, Math.round(s))); const cut = s - crit.reduce((a, x) => a + Math.max(0, x[2]), 0); // phần bị trừ, để cộng lại đúng bằng điểm
    crit.push([errs.length ? `Còn ${errs.length} lỗi, xem lời nhắc ở trên` : cut < 0 ? foreign ? 'Nhiều chữ chưa phải tiếng Anh' : 'Bài chưa đủ ý hoặc đủ dài nên bị trừ thêm' : 'Không thấy lỗi hay gặp nào', !errs.length && cut >= 0, cut, 0]);
    return {s, crit, errs, n, foreign, hits: errs.map(x => ({at: x.at, len: x.len})), tips: [...new Set(errs.map(x => x.msg))]};
  }
  // tô chữ sai ngay trong bài: trả về [{t, bad}]
  function paint(text, hits) { const o = []; let at = 0; for (const h of [...hits].sort((a, b) => a.at - b.at)) { if (h.at < at) continue; if (h.at > at) o.push({t: text.slice(at, h.at)}); o.push({t: text.slice(h.at, h.at + h.len), bad: true}); at = h.at + h.len; } if (at < text.length) o.push({t: text.slice(at)}); return o; }
  return {near, free, lint, count, toks, known, suggest, sentences, paint, flat, warm: () => D().size + X().size};
})();
