// Tai nghe của trang: nhận giọng nói, so từng âm với bài mẫu, chấm % và chỉ ra âm cần sửa.
// Máy nghe trả về CHỮ, nên trang đổi cả bài mẫu lẫn chữ máy nghe được sang âm (từ điển trong phon.js) rồi so từng âm.
const EAR = (() => {
  const IPAOF = {i:'iː',I:'ɪ',e:'e',A:'æ',V:'ʌ',x:'ə',R:'ɜːr',X:'ər',a:'ɑː',O:'ɔː',U:'ʊ',u:'uː',E:'eɪ',Y:'aɪ',o:'oʊ',W:'aʊ',y:'ɔɪ',T:'θ',D:'ð',S:'ʃ',Z:'ʒ',C:'tʃ',J:'dʒ',N:'ŋ',g:'ɡ'};
  const ipa = code => [...code].map(c => IPAOF[c] || c).join('');
  const VOW = 'iIeAVxRXaOUuEYoWy', isV = c => VOW.includes(c);
  // cách đặt miệng cho từng âm
  const HOW = {i:'kéo dài, môi cười rộng',I:'ngắn và thả lỏng, giữa "i" và "ê"',e:'giống "e", miệng mở vừa',A:'mở miệng thật rộng, nửa "a" nửa "e"',V:'ngắn, giữa "ă" và "ơ"',x:'"ơ" rất nhẹ và ngắn',R:'đọc "ơ" rồi cong lưỡi',X:'đọc "ơ" nhẹ rồi cong lưỡi',a:'mở họng, gần "a" kéo dài',O:'"o" kéo dài, môi tròn',U:'ngắn, môi hơi tròn, giữa "ư" và "u"',u:'kéo dài, môi chu tròn',E:'trượt từ "ê" sang "i"',Y:'trượt từ "a" sang "i"',o:'trượt từ "ô" sang "u"',W:'trượt từ "a" sang "u"',y:'trượt từ "o" sang "i"',
   p:'mím môi rồi bật hơi mạnh',b:'mím môi rồi bật, rung cổ họng',t:'đầu lưỡi chạm lợi trên rồi bật hơi',d:'đầu lưỡi chạm lợi trên, rung cổ họng',k:'bật hơi từ cuống lưỡi',g:'bật từ cuống lưỡi, rung cổ họng',f:'răng trên chạm môi dưới rồi thổi hơi',v:'răng trên chạm môi dưới, rung cổ họng',T:'đưa đầu lưỡi ra giữa hai hàm răng rồi thổi hơi',D:'đưa đầu lưỡi ra giữa hai hàm răng, rung cổ họng',s:'xì hơi qua kẽ răng, không rung',z:'như /s/ nhưng rung cổ họng',S:'chu môi, thổi mạnh như "suỵt"',Z:'như /ʃ/ nhưng rung cổ họng',C:'chặn hơi rồi bật ra, môi chu',J:'như /tʃ/ nhưng rung cổ họng',h:'thở nhẹ ra',m:'khép môi, hơi ra mũi',n:'đầu lưỡi chạm lợi trên, hơi ra mũi',N:'cuống lưỡi nâng lên, giống "ng"',l:'đầu lưỡi chạm lợi trên',r:'cong lưỡi, không chạm vào đâu',w:'chu môi rồi mở ra',j:'giống "d" miền Nam'};
  // hai âm giống nhau tới đâu: 1 là một, 0 là khác hẳn
  const NEAR = {};
  for (const l of ['aO .95','RX 1','xI .9','xV .9','iI .45','uU .45','eA .45','eI .45','eE .45','Va .4','VA .4','VU .4','Oo .45','Ro .2','RV .45','Xx .5','AE .3','sz .5','td .5','pb .5','kg .5','fv .5','TD .5','SZ .5','CJ .5','Tt .35','Ts .35','Tf .35','Dd .35','Dz .35','Dt .3','sS .35','CS .35','Ct .35','Cs .3','Jz .35','Jd .3','JZ .5','vw .35','vb .3','ln .35','lr .35','nN .4','nm .35','Xr .9']) { const [p, v] = l.split(' '); NEAR[p] = NEAR[p[1] + p[0]] = +v; }
  const sim = (a, b) => a === b ? 1 : NEAR[a+b] ?? (isV(a) && isV(b) ? (a === 'x' || b === 'x' ? .5 : .15) : 0);

  /* ---------- chữ thành âm ---------- */
  let dict = null;
  const D = () => dict ||= new Map(PHON.trim().split('\n').map(l => l.split(' ')));
  const LET = {a:'E',b:'bi',c:'si',d:'di',e:'i',f:'ef',g:'Ji',h:'EC',i:'Y',j:'JE',k:'kE',l:'el',m:'em',n:'en',o:'o',p:'pi',q:'kju',r:'ar',s:'es',t:'ti',u:'ju',v:'vi',w:'dVbxlju',x:'eks',y:'wY',z:'zi'};
  const ROUGH = [['tion','Sxn'],['sion','Zxn'],['igh','Y'],['ch','C'],['sh','S'],['th','T'],['ph','f'],['ck','k'],['ng','N'],['ee','i'],['ea','i'],['oo','u'],['ou','W'],['ow','o'],['ai','E'],['ay','E'],['oa','o'],['er','X'],['qu','kw'],['a','A'],['b','b'],['c','k'],['d','d'],['e','e'],['f','f'],['g','g'],['h','h'],['i','I'],['j','J'],['k','k'],['l','l'],['m','m'],['n','n'],['o','a'],['p','p'],['q','k'],['r','r'],['s','s'],['t','t'],['u','V'],['v','v'],['w','w'],['x','ks'],['y','i'],['z','z']];
  const rough = w => { let o = '', i = 0; w = w.replace(/([^aeiou])e$/, '$1').replace(/([a-z])\1/g, '$1'); while (i < w.length) { const r = ROUGH.find(([k]) => w.startsWith(k, i)); if (r) { o += r[1]; i += r[0].length; } else i++; } return o; };
  const plural = b => b + (/[szSZCJ]$/.test(b) ? 'Iz' : /[pktfT]$/.test(b) ? 's' : 'z');
  // âm đúng của các từ viết tắt (theo CMU), để máy khỏi đoán: won't là /woʊnt/, khác hẳn want /wɑːnt/
  const CONTR = {"won't":'wont',"don't":'dont',"can't":'kAnt',"doesn't":'dVzxnt',"didn't":'dIdxnt',"isn't":'Izxnt',"aren't":'arnt',"wasn't":'wazxnt',"weren't":'wRnt',"couldn't":'kUdxnt',"shouldn't":'SUdxnt',"wouldn't":'wUdxnt',"haven't":'hAvxnt',"hasn't":'hAzxnt',"hadn't":'hAdxnt',"mustn't":'mVsxnt',"needn't":'nidxnt',"i'd":'Yd',"you'd":'jud',"he'd":'hid',"she'd":'Sid',"we'd":'wid',"they'd":'DEd',"it'd":'Itxd'};
  function phon(w) { // âm của một từ viết thường
    if (CONTR[w]) return CONTR[w]; const d = D(); if (d.has(w)) return d.get(w);
    const m = w.match(/^(.+?)('s|s'|s)$/); if (m && d.has(m[1])) return plural(d.get(m[1]));
    return rough(w.replace(/[^a-z]/g, ''));
  }
  const ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TEN = ' ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const num = n => n < 20 ? ONE[n] : n < 100 ? TEN[Math.floor(n/10)] + (n%10 ? ' ' + ONE[n%10] : '') : n < 1000 ? ONE[Math.floor(n/100)] + ' hundred' + (n%100 ? ' ' + num(n%100) : '') : n < 1e6 ? num(Math.floor(n/1000)) + ' thousand' + (n%1000 ? ' ' + num(n%1000) : '') : String(n).split('').map(x => ONE[x]).join(' ');
  const ORD = {one:'first',two:'second',three:'third',five:'fifth',eight:'eighth',nine:'ninth',twelve:'twelfth'}, ord = n => num(n).replace(/\w+$/, w => ORD[w] || (/y$/.test(w) ? w.replace(/y$/, 'ieth') : w + 'th'));
  const LONG = {"i'm":'i am',"it's":'it is',"that's":'that is',"what's":'what is',"he's":'he is',"she's":'she is',"there's":'there is',"here's":'here is',"where's":'where is',"who's":'who is',"you're":'you are',"we're":'we are',"they're":'they are',"i'll":'i will',"you'll":'you will',"we'll":'we will',"he'll":'he will',"she'll":'she will',"they'll":'they will',"it'll":'it will',"i've":'i have',"you've":'you have',"we've":'we have',"they've":'they have','mr':'mister','mrs':'missus','ms':'miss','dr':'doctor','ok':'okay','gonna':'going to','wanna':'want to'};
  // đưa mọi cách viết về cùng một dạng: 7:30 -> seven thirty, $15 -> fifteen dollars, I'm -> I am, TV -> đọc từng chữ cái
  function words(text) {
    const t = String(text).replace(/[’‘`]/g, "'").replace(/\b([ap])\.\s?m\.?/gi, '$1m').replace(/\b(\d{1,2}):00\b/g, (_, h) => num(+h) + " o'clock ").replace(/\b(\d{1,2}):(\d\d)\b/g, (_, h, m) => num(+h) + ' ' + (m[0] === '0' ? 'o ' : '') + num(+m) + ' ')
      .replace(/(\d),(?=\d{3})/g, '$1').replace(/\$(\d+)(?:\.\d+)?/g, (_, n) => num(+n) + ' dollars ').replace(/(\d+)\s?%/g, (_, n) => num(+n) + ' percent ').replace(/\b(\d+)(st|nd|rd|th)\b/gi, (_, n) => ord(+n) + ' ').replace(/\d+/g, n => ' ' + num(+n) + ' ').replace(/&/g, ' and ').replace(/[-–—/]/g, ' ').replace(/(^|\s)[A-Za-z](?:\.?\s[A-Za-z])+\.?(?=\s|$)/g, x => ' ' + x.replace(/[^A-Za-z]/g, '').toUpperCase());
    const out = [];
    for (const raw of t.split(/\s+/)) {
      const c = raw.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ''); if (!c) continue;
      if (/^([A-Z]\.?){2,4}$/.test(c) && !/^(OK)$/.test(c)) { const w = c.replace(/\./g, '').toLowerCase(); out.push({w, d: c, p: [...w].map(x => LET[x]).join('')}); continue; }
      const w = c.toLowerCase(); if (/^(uh|um|hmm|er|ah)$/.test(w)) continue;
      for (const x of (LONG[w] || w).split(' ')) out.push({w: x, p: x === 'am' && /^[ap]m$/.test(w) ? 'Eem' : w === 'pm' ? 'piem' : phon(x)});
    }
    return out.filter(x => x.p);
  }
  const FUNC = new Set('a an the to of in on at and is are am was my your his her its it i for or be we you as with our'.split(' ')), FREE = new Set(['lan','hue','ho','chi','minh']);

  /* ---------- so khớp âm ---------- */
  function align(T, H) { // T, H: danh sách từ. Trả về từng từ của T kèm âm nào đúng, âm nào sai
    const a = T.flatMap((w, i) => [...w.p].map(c => [c, i])), b = H.flatMap((w, i) => [...w.p].map(c => [c, i])), n = a.length, m = b.length, G = -.6;
    const S = Array.from({length: n+1}, () => new Float32Array(m+1));
    for (let i = 1; i <= n; i++) S[i][0] = i*G; for (let j = 1; j <= m; j++) S[0][j] = j*G;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) S[i][j] = Math.max(S[i-1][j-1] + 2*sim(a[i-1][0], b[j-1][0]) - 1, S[i-1][j] + G, S[i][j-1] + G);
    const R = T.map(w => ({...w, ph: [], ins: [], heard: new Set()})), extra = [], used = new Map(); let i = n, j = m; const steps = [];
    while (i || j) {
      if (i && j && Math.abs(S[i][j] - (S[i-1][j-1] + 2*sim(a[i-1][0], b[j-1][0]) - 1)) < 1e-4) steps.push([--i, --j]);
      else if (i && Math.abs(S[i][j] - (S[i-1][j] + G)) < 1e-4) steps.push([--i, -1]); else steps.push([-1, --j]);
    }
    steps.reverse();
    for (const [x, y] of steps) if (x >= 0) { const w = R[a[x][1]]; w.ph.push([a[x][0], y >= 0 ? b[y][0] : '']); if (y >= 0 && sim(a[x][0], b[y][0]) > 0) { w.heard.add(b[y][1]); if (!used.has(b[y][1])) used.set(b[y][1], []); used.get(b[y][1]).push(a[x][1]); } }
    // âm thừa: nếu thuộc một từ đã khớp thì là đọc thừa âm, còn lại là thừa cả từ
    const lone = new Set();
    for (const [x, y] of steps) if (x < 0) { const u = used.get(b[y][1]); if (u) R[u.at(-1)].ins.push(b[y][0]); else lone.add(b[y][1]); }
    for (const k of lone) extra.push(H[k].w);
    for (const w of R) {
      const c = w.ph.map(([p, h]) => h ? sim(p, h) : 0), sum = c.reduce((x, y) => x + y, 0);
      w.exact = c.every(x => x >= .9) && !w.ins.length; w.as = [...w.heard].map(k => H[k].w).join(' ');
      w.s = w.exact ? 100 : Math.max(0, Math.round(78 * sum / w.ph.length - 12 * w.ins.length));
    }
    return {R, extra};
  }

  /* ---------- chấm bài đọc theo mẫu ---------- */
  const weight = w => FREE.has(w.w) ? 0 : FUNC.has(w.w) ? .5 : 1;
  // I won't và I will not là một ý, máy nghe ghi kiểu nào cũng được. Đổi chữ máy nghe về đúng kiểu viết của câu mẫu rồi mới so,
  // để lời nhắc vẫn nói về từ đang hiện trên màn hình
  const SAME = [["won't",'will not'],["can't",'cannot','can not'],["let's",'let us'],...['do','does','did','is','are','was','were','could','should','would','have','has','had','must','need'].map(v => [v + "n't", v + ' not']),...['i','you','he','she','we','they'].map(p => [p + "'d", p + ' would', p + ' had'])].map(g => g.map(x => [x, new RegExp('\\b' + x + '\\b', 'gi')]));
  const open = t => String(t).replace(/[’‘`]/g, "'").replace(/[A-Za-z]+'[a-z]+/gi, w => LONG[w.toLowerCase()] || w);
  function fit(target, heard) { const t = open(target); let h = open(heard); for (const g of SAME) { const on = g.filter(([x, re]) => t.search(re) >= 0); if (on.length === 1) for (const x of g) if (x !== on[0]) h = h.replace(x[1], on[0][0]); } return h; }
  const NOT = /\b(not|cannot|never|[a-z]+n't)\b/i;
  function readOne(target, heard, conf, rank) {
    const T = words(target), {R, extra} = align(T, words(fit(target, heard))), W = T.length === 1 ? [1] : R.map(weight), tot = W.reduce((x, y) => x + y, 0) || 1;
    let s = R.reduce((x, w, i) => x + w.s * W[i], 0) / tot - Math.min(15, extra.length * 3) - [0,12,18,24,30][Math.min(rank, 4)];
    if (conf > 0) s *= .85 + .15 * Math.min(1, conf / .9); // máy nghe càng chắc chắn, điểm càng trọn
    // mất chữ "không" là câu mang nghĩa ngược lại, nên chưa thể tính là đạt dù các âm khác đều đúng
    const no = String(target).replace(/[’‘`]/g, "'").match(NOT); if (no && !NOT.test(open(heard))) { s = Math.min(s, 70); R.lost = no[0]; }
    const plus = !no && T.length <= 20 && open(heard).match(NOT); if (plus) { s = Math.min(s, 70); R.plus = plus[0]; } // máy nghe thêm chữ "không" cũng là ngược nghĩa. Bài đọc dài thì bỏ qua, vì máy có thể nghe nhầm một từ
    return {s: Math.max(0, Math.min(100, Math.round(s))), R, h: heard, c: conf, k: rank};
  }
  const read = (target, alts) => alts.slice(0, 5).map((a, i) => readOne(target, a.t, a.c || 0, i)).reduce((x, y) => y.s > x.s ? y : x);
  // điểm từng cụm chữ như trên màn hình, để tô màu
  function marks(target, R) {
    let k = 0; return target.split(/\s+/).map(chunk => { const n = words(chunk).length, l = R.slice(k, k + n); k += n; if (!n) return {t: chunk, s: null}; const free = l.every(w => FREE.has(w.w)); return {t: chunk, s: free ? null : Math.round(l.reduce((x, w) => x + w.s, 0) / l.length)}; });
  }
  const S_ = c => `/${ipa(c)}/`;
  function tips(R) { // tối đa ba lời khuyên, ưu tiên từ sai nặng nhất
    const bad = R.filter(w => !w.exact && !FREE.has(w.w) && (R.length === 1 || weight(w) === 1)).sort((x, y) => x.s - y.s), out = [];
    if (R.plus) out.push(`Máy nghe thành \`${R.plus}\`, nên câu thành nghĩa ngược lại. Bấm loa nghe mẫu rồi đọc lại thật rõ nhé.`);
    if (R.lost) out.push(`Máy chưa nghe ra \`${R.lost}\`, nên câu thành nghĩa ngược lại. Đọc rõ từ này, nhất là âm /t/ ở cuối.`);
    for (const w of bad) {
      const n = w.ph.length, got = w.ph.filter(x => x[1] && sim(x[0], x[1]) >= .9).length, last = w.ph[n-1], name = `\`${w.d || w.w}\``;
      if (!w.as || got / n < .4 && n > 1) { out.push(w.as ? `Từ ${name} nghe thành \`${w.as}\`. Bấm loa nghe lại rồi đọc thật chậm theo.` : `Chưa nghe thấy từ ${name}. Đọc rõ và đừng lướt qua từ này nhé.`); continue; }
      const as = w.as && w.as !== w.w ? ` Máy nghe thành \`${w.as}\`.` : '', miss = w.ph.findIndex(x => !x[1]), sub = w.ph.find(x => x[1] && sim(x[0], x[1]) < .9);
      if (last && !last[1] && !isV(last[0])) out.push(`Từ ${name}: thiếu âm cuối **${S_(last[0])}**.${as} Cách đọc: ${HOW[last[0]]}.`);
      else if (sub) out.push(`Từ ${name}: âm **${S_(sub[0])}** nghe giống ${S_(sub[1])}.${as} Cách đọc ${S_(sub[0])}: ${HOW[sub[0]]}.`);
      else if (miss >= 0) out.push(`Từ ${name}: chưa nghe rõ âm **${S_(w.ph[miss][0])}**.${as} Cách đọc: ${HOW[w.ph[miss][0]]}.`);
      else if (w.ins.length) out.push(`Từ ${name}: bị thừa âm ${S_(w.ins.join(''))}.${as} Đọc gọn lại, đừng thêm âm.`);
    }
    return out.slice(0, 3);
  }
  /* ---------- chấm câu trả lời tự do: đủ ý và đủ dài ---------- */
  function free(q, alts) {
    const heard = alts[0]?.t || '', t = words(heard).map(w => w.w).join(' '), n = t ? t.split(' ').length : 0;
    const hit = q.ideas.map(i => new RegExp(i[2], 'i').test(t)), got = hit.filter(Boolean).length;
    return {s: Math.round(100 * (.7 * Math.min(1, got / q.need) + .3 * Math.min(1, n / q.min))), hit, n, h: heard};
  }

  /* ---------- nhận giọng nói ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, ua = navigator.userAgent, phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1);
  let dic = null, srBad = false, used = '', voice = '';
  Promise.resolve(window.claude?.use('dictation')).then(d => { dic = d || null; dispatchEvent(new Event('ear')); }).catch(() => {});
  const engine = () => dic && (!SR || srBad || /Electron|Claude\//.test(ua)) ? 'dic' : SR ? 'sr' : dic ? 'dic' : null;
  const drop = () => { if (voice) URL.revokeObjectURL(voice); voice = ''; };
  async function tape() { // thu lại giọng để người học nghe lại. Chỉ trên máy tính, vì trên điện thoại hai bên tranh nhau micro
    try {
      const st = await navigator.mediaDevices.getUserMedia({audio: true}), m = new MediaRecorder(st), part = [];
      m.ondataavailable = e => part.push(e.data); m.start();
      return () => new Promise(ok => { m.onstop = () => { st.getTracks().forEach(t => t.stop()); drop(); if (part.length) voice = URL.createObjectURL(new Blob(part, {type: m.mimeType})); ok(); }; try { m.stop(); } catch { ok(); } });
    } catch { return null; }
  }
  // o: {long, sec, text(chữ tạm), done(danh sách phương án), fail(mã lỗi)}. Phải gọi ngay trong cú bấm chuột
  function listen(o) {
    const e = used = engine(); drop();
    if (!e) { o.fail('none'); return {stop() {}, abort() {}}; }
    let over = false, stopping = false, fin = [], temp = '', err = '', guard = 0, rec = null, live = false;
    const text = () => (fin.map(a => a[0].t).join(' ') + ' ' + temp).replace(/\s+/g, ' ').trim(), t0 = Date.now();
    const end = async code => {
      if (over) return; over = true; clearTimeout(limit); clearTimeout(guard);
      const heard = text(); let alts = fin.length === 1 && !temp ? fin[0] : heard ? [{t: heard, c: fin.length ? fin.reduce((x, a) => x + (a[0].c || 0), 0) / fin.length : 0}] : [];
      alts = alts.filter(a => a.t.trim());
      if (rec) { const f = await Promise.race([rec, new Promise(r => setTimeout(r, 400))]); if (f) await Promise.race([f(), new Promise(r => setTimeout(r, 600))]); }
      if (o.gone) return; if (alts.length) o.done(alts); else o.fail(code || 'no-speech');
    };
    const limit = setTimeout(() => ctl.stop(), o.sec * 1000); let ctl;
    if (e === 'sr') {
      let R; const begin = () => {
        R = new SR(); R.lang = 'en-US'; R.interimResults = true; R.maxAlternatives = 5; R.continuous = !!o.long && !phone; let seen = 0;
        R.onstart = () => { o.live?.(); }; R.onaudiostart = () => { if (!live) { live = true; if (!phone && navigator.mediaDevices && window.MediaRecorder) rec = tape(); } };
        R.onresult = ev => { temp = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) { if (i >= seen) { fin.push(Array.from(r, a => ({t: a.transcript.trim(), c: a.confidence}))); seen = i + 1; } } else temp += r[0].transcript; } o.text(text()); if (!o.long && fin.length) { stopping = true; try { R.stop(); } catch {} clearTimeout(guard); guard = setTimeout(end, 700); } };
        R.onerror = ev => { err = ev.error; if (/not-allowed|service-not-allowed|network|language/.test(err)) srBad = true; };
        R.onend = () => { if (over) return; if (temp) { fin.push([{t: temp.trim(), c: 0}]); temp = ''; } if (o.long && !stopping && (!err || err === 'no-speech') && Date.now() - t0 < o.sec * 1000 - 800) { err = ''; try { begin(); return; } catch {} } end(err === 'aborted' ? '' : err); };
        R.start();
      };
      ctl = {stop() { stopping = true; try { R.stop(); } catch {} clearTimeout(guard); guard = setTimeout(end, 2500); }, abort() { o.gone = over = true; clearTimeout(limit); clearTimeout(guard); try { R.abort(); } catch {} rec?.then(f => f?.()); }};
      try { begin(); } catch (x) { srBad = true; end('not-allowed'); }
    } else {
      const quiet = () => { clearTimeout(guard); if (!o.long) guard = setTimeout(() => ctl.stop(), 1500); }, off = [];
      const close = code => { off.forEach(f => f()); end(code); };
      off.push(dic.onPartial(({text: t}) => { temp = t; o.text(text()); if (t) quiet(); }), dic.onFinal(({text: t}) => { if (t.trim()) fin.push([{t: t.trim(), c: 0}]); temp = ''; o.text(text()); quiet(); }), dic.onState(({state, reason}) => { if (state === 'listening') o.live?.(); if (state === 'idle' && reason && reason !== 'stopped') close({not_granted:'not-allowed', dismissed:'dismissed', unavailable:'none', rate_limited:'busy'}[reason] || 'no-speech'); }));
      ctl = {stop() { clearTimeout(guard); guard = setTimeout(() => close(), 4000); dic.stop().then(() => close(), () => close()); }, abort() { o.gone = over = true; clearTimeout(limit); clearTimeout(guard); off.forEach(f => f()); dic.stop().catch(() => {}); }};
      dic.start({language: 'en'}).catch(x => { if (x?.code === 'unavailable') dic = null; close({not_granted:'not-allowed', dismissed:'dismissed', unavailable:'none', rate_limited:'busy'}[x?.code] || (x?.code === 'stopped' ? '' : 'network')); });
    }
    return ctl;
  }
  return {engine, listen, read, readOne, marks, tips, free, words, phon, ipa, get voice() { return voice; }, get other() { return used === 'sr' && srBad && !!dic; }};
})();
