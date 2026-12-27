// Các bé thú dáng tí hon (đầu to, thân nhỏ), họa tiết nhỏ và khu vườn. Gốc tọa độ là điểm giữa hai bàn chân, cao khoảng 90.
const DK = '#5F4D63';
const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`;
const both = f => f(-1) + f(1);
const bowG = (a, b) => pt('M0 0 Q-13 -12 -14 -1 Q-14 10 0 2Z',a)+pt('M0 0 Q13 -12 14 -1 Q14 10 0 2Z',b)+el(0,.6,3.6,3.8,b)+ln('M-9 -1 l5 1.500 M9 -1 l-5 1.500','rgba(255,255,255,.6)',1.4);
const daisyG = (p, m = '#FFC95C', r = 5) => [0,72,144,216,288].map(a => `<ellipse cx="0" cy="${-r}" rx="${r*.72}" ry="${r*.9}" fill="${p}" transform="rotate(${a})"/>`).join('') + el(0,0,r*.55,r*.55,m);
const berryG = pt('M0 11 Q-11 3 -10 -4 Q-9 -9 0 -8 Q9 -9 10 -4 Q11 3 0 11Z','#F0607F')+pt('M-8 -8 L-3 -9 L0 -13 L3 -9 L8 -8 L3 -5 L0 -6 L-3 -5Z','#7DBB6C')+[[-5,-1],[1,-2],[5,1],[-2,4],[2,7]].map(p => el(p[0],p[1],.9,1.3,'#FFE3A0')).join('');
const acornG = pt('M-7 -2 Q-7 9 0 12 Q7 9 7 -2Z','#D9A066')+pt('M-9 -1 Q-9 -10 0 -10 Q9 -10 9 -1 Q0 2 -9 -1Z','#9A6B4B')+ln('M0 -10 v-3','#9A6B4B',2.400);
const spikes = (cx, cy, rx, ry, n, k, f) => { let p = ''; for (let i = 0; i < n*2; i++) { const a = i / n * Math.PI - Math.PI/2, m = i % 2 ? k : 1; p += (i ? 'L' : 'M') + (cx + Math.cos(a)*rx*m).toFixed(1) + ' ' + (cy + Math.sin(a)*ry*m).toFixed(1); } return `<path d="${p}Z" fill="${f}" stroke="${f}" stroke-width="3" stroke-linejoin="round"/>`; };
const collar = (c, bell = '#FFCB45') => ln('M-15 -30 q15 7 30 0',c,4.600)+el(0,-24,4.200,4.200,bell)+ln('M0 -23.500 v2','#C98A2B',1.400);
const scarf = (a, b) => ln('M-17 -30 q17 8 34 0',a,7)+pt('M9 -28 l8 -1 l3 14 l-8 1.500Z',b);
const snout = (f, w = 12, h = 8.500, y = -47) => el(0,y,w,h,f);

// tail: sau thân, ear: sau đầu, mark: trên mặt, nose: mũi miệng, acc: phụ kiện, hold: vật cầm tay
const PAL = {
 bunny: {ear: both(m => el(m*14,-97,8.400,23,m<0?'#F0D9DC':'#E7CDD2',m*9)+el(m*14-1,-97,7,21,'#FFF9F6',m*9)+el(m*14-.6,-94,3.600,14,'#F8B4C6',m*9)), acc: at(17,-84,.9,bowG('#F58FA8','#EE6F8F'),14), tail: el(18,-12,7,7,'#fff')},
 hamster: {ear: both(m => el(m*25,-83,9.500,9.500,'#EDB578')+el(m*25,-83,5.500,5.500,'#F8B4C6')), mark: pt('M-37 -54 Q-26 -66 -8 -56 L0 -66 L8 -56 Q26 -66 37 -54 Q35 -29 0 -28 Q-35 -29 -37 -54Z','#FFF8EE')+ln('M0 -87 v9','#E2A25F',4), belly: 1, hold: at(0,-22,.62,berryG), feet: '#F6B7A6'},
 puppy: {tail: ln('M15 -12 q14 -1 12 -14','#E8B679',8), over: both(m => pt(`M${m*24} -84 Q${m*42} -84 ${m*43} -62 Q${m*43} -44 ${m*35} -44 Q${m*28} -46 ${m*28} -62Z`,m<0?'#C98F56':'#BA7F47')), mark: pt('M-5 -88 Q0 -90 5 -88 Q4 -66 8 -58 H-8 Q-4 -66 -5 -88Z','#FFF8EE')+snout('#FFF8EE',14,10), nose: el(0,-52,4,2.900,DK)+ln('M-6 -47 q3 3.500 6 0 q3 3.500 6 0',DK,2)+pt('M-3 -44 Q0 -43 3 -44 Q3.500 -38 0 -38 Q-3.500 -38 -3 -44Z','#F58FA8'), neck: collar('#F0708E'), belly: 1},
 chick: {acc: pt('M-24 -79 Q-20 -104 0 -104 Q20 -104 24 -79 L16 -73 L8 -80 L0 -73 L-8 -80 L-16 -73Z','#FFFDF6')+pt('M4 -104 Q20 -102 24 -79 L16 -73 L12 -77 Q14 -94 4 -104Z','#EFE4DA')+el(-9,-92,2.600,2,'#F9CBD6')+el(4,-87,2.200,1.800,'#CFE8F6'), nose: pt('M-5 -52 Q0 -56 5 -52 Q3 -45 0 -45 Q-3 -45 -5 -52Z','#F2955B'), feet: '#F2A35E'},
 pig: {tail: ln('M17 -16 q9 1 7 -6 q-4 -5 -6 0 q2 7 11 3','#F4A9BB',3), ear: both(m => pt(`M${m*33} -72 Q${m*38} -97 ${m*29} -97 Q${m*15} -95 ${m*11} -84Z`,'#F4A9BB')+pt(`M${m*29} -78 Q${m*32} -91 ${m*27} -91 Q${m*20} -90 ${m*17} -85Z`,'#F58FA8')), nose: el(0,-50,9.500,7,'#F58FA8')+el(-3.300,-50,1.700,2.600,'#D8637F')+el(3.300,-50,1.700,2.600,'#D8637F')+ln('M-4 -40.500 q4 3.500 8 0',DK,2), acc: at(-20,-85,.95,daisyG('#fff')), belly: 1},
 frog: {ear: both(m => el(m*18,-84,12,12,m<0?'#B4DE9F':'#8FC67E')+el(m*18-(m>0?1:0),-84.500,11,11,'#B4DE9F')), eyes: [18,-84], nose: ln('M-10 -57 q10 10 20 0',DK,2.600), cheek: -52, acc: pt('M-8 -88 l-3 -13 l6.500 5 l4.500 -9 l4.500 9 l6.500 -5 l-3 13Z','#FFCB45')+el(0,-91,2,2,'#F0708E'), belly: 1},
 sheep: {tail: el(20,-14,7,7,'#F4ECF5'), wool: 1, feet: '#8F7382', mark: el(0,-52,27,22.500,'#FFE3D3')+both(m => el(m*33,-58,9,5.600,'#FFD3BF',m*22))+[[-17,-76,10],[-1,-79,11],[15,-76,10]].map(p => el(p[0],p[1],p[2],p[2]*.86,'#fff')).join(''), neck: ln('M-14 -30 q14 6 28 0','#8EC5EE',4.400)+el(0,-24,4.200,4.200,'#FFCB45')},
 panda: {ear: both(m => el(m*27,-83,11,11,DK)), mark: both(m => el(m*16,-54,9.500,11.500,DK,m*28)), darkEye: 1, limbs: DK, feet: DK, hold: at(3,-24,1,ln('M-9 7 L9 -9','#8FC67E',4)+pt('M6 -7 q3 -11 13 -10 q-2 9 -13 10Z','#A9D993')+pt('M2 -3 q-9 -5 -8 -12 q8 1 8 12Z','#8FC67E'))},
 fox: {tail: el(30,-22,10.500,19,'#F0975F',30)+el(38,-35,6.800,9,'#FFF7EE',30), ear: both(m => pt(`M${m*34} -66 L${m*35} -99 Q${m*34} -103 ${m*29} -100 L${m*7} -84Z`,m<0?'#FFB680':'#F0975F')+pt(`M${m*30} -76 L${m*31} -93 L${m*18} -84Z`,'#FFF0E4')+pt(`M${m*34.700} -90 L${m*35} -99 Q${m*34} -103 ${m*29} -100 L${m*25} -97Z`,DK)), mark: pt('M-37 -54 Q-22 -62 -8 -52 L0 -46 L8 -52 Q22 -62 37 -54 Q33 -28 0 -28 Q-33 -28 -37 -54Z','#FFF7EE'), nose: el(0,-50,3.800,2.700,DK)+ln('M-5 -45 q2.500 3 5 0 q2.500 3 5 0',DK,2), neck: scarf('#8FD0B4','#74BC9D'), belly: 1},
 bear: {ear: both(m => el(m*27,-83,11.500,11.500,'#CFA078')+el(m*27,-83,6.500,6.500,'#FBE9D3')), mark: snout('#FBE9D3',13,9.500), nose: el(0,-51.500,4,2.900,DK)+ln('M-5 -46 q2.500 3 5 0 q2.500 3 5 0',DK,2), neck: at(0,-27,.8,bowG('#8EB8EA','#6E9CD6')), belly: 1},
 koala: {ear: both(m => el(m*34,-74,14,14,'#A6AFC9')+el(m*34,-73,8.500,8.500,'#FBE3EA')), nose: el(0,-51,5.400,7.800,DK)+el(-1.500,-54,1.500,2,'#9C8CA3')+ln('M-4 -40 q4 3 8 0',DK,2), acc: at(5,-88,1,pt('M0 0 q-3 -13 9 -17 q4 11 -9 17Z','#A9D993')+pt('M0 0 q-12 -1 -14 -10 q11 -2 14 10Z','#8FC67E')), belly: 1},
 hedgehog: {tail: spikes(0,-22,29,25,15,.78,'#B98B6E'), bodyC: '#FFE9D0', bodyD: '#F3D3B2', head: spikes(0,-57,44,38,21,.82,'#B98B6E')+spikes(-1,-58,37,32,19,.82,'#CDA084')+both(m => el(m*25,-71,6.500,6.500,'#F3D3B2'))+el(0,-51,30,23,'#FFE9D0'), nose: el(0,-51,3.600,3,DK)+ln('M-5 -45.500 q2.500 3 5 0 q2.500 3 5 0',DK,2), acc: at(9,-90,.95,berryG,12), feet: '#E5B892'},
 cat: {tail: ln('M16 -12 q20 1 18 -20','#B0A2D8',7.500), ear: both(m => pt(`M${m*35} -64 L${m*34} -96 Q${m*33} -101 ${m*28} -98 L${m*7} -84Z`,m<0?'#CDC2EA':'#B0A2D8')+pt(`M${m*30} -76 L${m*30} -91 L${m*17} -84Z`,'#F8B4C6')), mark: ln('M-6 -87 v7 M0 -88 v9 M6 -87 v7','#A796D4',2.800)+ln('M-36 -51 l-9 -2 M-36 -45 l-9 1 M36 -51 l9 -2 M36 -45 l9 1','#A796D4',1.800), neck: collar('#F58FA8')},
 capy: {ear: both(m => el(m*24,-86,7,6.500,'#BD8F68')+el(m*24,-86,3.600,3.400,'#A67A56')), head: rc(-37,-89,74,62,27,'#BD8F68')+rc(-36.500,-89,71,59,26,'#D8AC84'), mark: rc(-19,-60,38,28,13,'#C79A73'), nose: el(-6,-53,2,2.600,DK)+el(6,-53,2,2.600,DK)+ln('M-6 -42 q6 4 12 0',DK,2.200), lazy: 1, eyes: [22,-63], cheek: -48, acc: el(0,-97,10.500,9.800,'#FFA545')+el(-3.500,-100,3,2,'#FFC98A',-30)+pt('M0 -106 q3 -8 11 -6 q-2 7 -11 6Z','#7DBB6C')},
 squirrel: {tail: pt('M12 -4 Q50 -2 48 -40 Q48 -74 32 -74 Q24 -72 30 -60 Q34 -44 26 -34 Q18 -26 10 -24Z','#D99563')+pt('M20 -9 Q42 -10 42 -40 Q42 -60 36 -66 Q40 -44 33 -32 Q26 -20 18 -18Z','#F2B687'), ear: both(m => pt(`M${m*32} -72 L${m*31} -101 Q${m*29} -103 ${m*27} -100 L${m*11} -85Z`,m<0?'#F2B687':'#D99563')+pt(`M${m*28} -80 L${m*28} -92 L${m*19} -85Z`,'#FFD9C2')), mark: both(m => el(m*18,-46,16,13,'#FFF3E3'))+snout('#FFF3E3',12,9,-45), nose: el(0,-51,3.400,2.500,DK)+ln('M-5 -46 q2.500 3 5 0 q2.500 3 5 0',DK,2), hold: at(0,-21,.8,acornG), belly: 1},
 turtle: {tail: el(1,-24,31,24,'#B98A62')+el(-1,-26,28.500,22,'#D3A57C')+el(-22,-24,5,7,'#C1946B')+el(21,-24,5,7,'#C1946B'), nose: ln('M-6 -48 q6 6 12 0',DK,2.400), acc: at(-15,-87,1.050,daisyG('#F9A8BC')), belly: 1},
 penguin: {mark: both(m => el(m*13,-53,16,19,'#fff'))+el(0,-45,20,14,'#fff'), nose: pt('M-5 -51 Q0 -55 5 -51 Q3 -44.500 0 -44.500 Q-3 -44.500 -5 -51Z','#F2955B'), acc: ln('M-37 -62 Q-34 -95 0 -95 Q34 -95 37 -62','#F58FA8',4.500)+both(m => el(m*38,-58,7.500,10.500,'#F0708E')+el(m*38-1.500,-60,5,7,'#F9A8BC')), feet: '#F2A35E', bigBelly: 1},
 axolotl: {tail: pt('M14 -14 Q40 -14 44 -30 Q32 -34 14 -24Z','#F8ADC0'), ear: both(m => [[37,-73,-32],[40,-59,0],[37,-45,30]].map(g => el(m*g[0],g[1],10.500,4.400,'#F0708E',m*g[2])+el(m*(g[0]-2),g[1],8,2.200,'#F9A8BC',m*g[2])).join('')), eyes: [21,-55], nose: ln('M-7 -53 q7 8 14 0',DK,2.400), cheek: -46, mark: el(-9,-80,2.600,2,'#F8ADC0')+el(-2,-83,2,1.600,'#F8ADC0')+el(8,-79,2.400,1.900,'#F8ADC0'), belly: 1},
 dino: {tail: pt('M12 -6 Q36 -4 45 -20 Q30 -20 14 -26Z','#84C8A8')+pt('M30 -14 l5 -8 l5 6Z','#FFB08A'), ear: [[-24,-82,-38],[-9,-90,-14],[9,-90,14],[24,-82,38]].map((p, n) => at(p[0],p[1],1,`<path d="M-6 4 L0 -10 L6 4Z" fill="${n%2?'#FFCB6B':'#FFB08A'}" stroke="${n%2?'#FFCB6B':'#FFB08A'}" stroke-width="4" stroke-linejoin="round"/>`,p[2])).join(''), mark: el(-22,-74,3.600,2.800,'#8FD0B0')+el(-14,-79,2.600,2,'#8FD0B0')+el(23,-73,3,2.400,'#8FD0B0'), nose: el(-3,-52,1.300,1.300,DK)+el(3,-52,1.300,1.300,DK)+ln('M-8 -47 q8 7 16 0',DK,2.400)+pt('M-3.500 -44.500 l2 3.500 l2 -3Z','#fff'), belly: 1},
 unicorn: {tail: ln('M15 -14 q18 2 17 -12','#F58FA8',5.500)+ln('M15 -11 q22 4 22 -11','#B9A5EA',4.500)+ln('M15 -8 q25 5 27 -9','#8EC5EE',4), ear: pt('M-31 -76 L-29 -99 Q-27 -102 -24 -99 L-12 -86Z','#fff')+pt('M-27 -82 L-26 -94 L-19 -86Z','#F8B4C6')+el(20,-84,13,10,'#F9A8BC',20)+el(33,-71,10,13,'#CDBDF2',-14)+el(38,-54,8.500,13,'#A9D6F2')+el(36,-37,7.500,10,'#B9E3C6'), acc: pt('M-6 -84 L1 -112 L8 -84Z','#FFCB45')+ln('M-3.500 -92 l8 -3 M-1.500 -100 l5 -2','#E79A2E',2)+el(12,-83,10,7,'#F9A8BC',18)+el(-7,-84,7,5,'#CDBDF2',-14), feet: '#CDBDF2'}
};
function chibi(k, o = {}) {
  const P = PETS[k], A = PAL[k], {c, d, i} = P, {x = 0, y = 0, s = 1, flip = 1, mood = 'smile', up = false, head = false, soak = false} = o;
  const [ex, ey] = A.eyes || [16,-55], ink = A.darkEye ? '#2F2433' : DK, ck = A.cheek || -45, arm = A.limbs;
  let g = '';
  if (!head) {
    if (!soak) g += el(0,0,21,3.600,'rgba(91,58,82,.13)');
    g += (soak ? '' : A.tail || '');
    if (!soak) g += both(m => el(m*9,-3,7.600,4.800,A.feet || d));
    if (A.wool) g += [[-17,-14],[17,-14],[-19,-26],[19,-26],[0,-8]].map(p => el(p[0],p[1],8.500,8.500,'#EFE5F1')).join('');
    g += el(0,-19,20,18.500,A.bodyD || d) + el(-1.200,-20.500,18.200,17.200,A.bodyC || c);
    if (A.belly || A.bigBelly) g += el(-.6,-16.500,A.bigBelly ? 14 : 11.500,A.bigBelly ? 14 : 11.500,A.bigBelly || k === 'dino' || k === 'turtle' || k === 'frog' || k === 'pig' || k === 'axolotl' ? i : '#FFF7EC');
    if (up) g += el(-28,-36,5.200,10.500,arm || c,-48) + el(28,-36,5.200,10.500,arm || d,48);
  }
  g += A.ear || '';
  if (A.wool) g += [[-34,-50],[-33,-66],[-22,-80],[-6,-87],[11,-86],[26,-77],[35,-62],[34,-47],[-26,-36],[26,-35]].map(p => el(p[0],p[1],10.500,10,'#EFE5F1')).join('');
  g += A.head || el(0,-58,38,31,d) + el(-1.500,-59.300,36,29.300,c);
  g += (A.over || '') + (A.mark || '');
  // mặt
  if (mood === 'happy') g += both(m => ln(`M${m*ex-5} ${ey+2} q5 -7 10 0`,A.darkEye ? '#fff' : ink,2.800));
  else if (mood === 'sleep') g += both(m => ln(`M${m*ex-5} ${ey} q5 5 10 0`,A.darkEye ? '#fff' : ink,2.800));
  else g += both(m => el(m*ex,ey,4.600,5.400,ink)+el(m*ex+1.500,ey-2,1.800,1.900,'#fff')+el(m*ex-1.600,ey+2.200,.9,.9,'#fff')+(A.lazy ? ln(`M${m*ex-6} ${ey-4.500} h12`,'#BD8F68',3.400) : ''));
  g += both(m => el(m*(ex+9),ck,5.600,3.500,'#FF9FB0'));
  g += A.nose || el(0,-51,2.900,2.100,'#E98AA2') + ln('M-5 -47 q2.500 3 5 0 q2.500 3 5 0',ink,2);
  g += A.acc || '';
  if (!head) {
    g += A.neck || '';
    if (A.hold && !up && !soak) g += A.hold + el(-8.500,-22,4.400,6.600,arm || c,-30) + el(8.500,-22,4.400,6.600,arm || d,30);
    else if (!up) g += el(-16,-20,4.600,8,arm || c,26) + el(16,-20,4.600,8,arm || d,-26);
  }
  return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">${g}</g>`;
}
const PK = Object.keys(PETS);
const petSvg = (k, o = {}) => `<svg class="pet" viewBox="-51 -${k==='bunny'?122:k==='unicorn'?115:109} 102 ${k==='bunny'?127:k==='unicorn'?120:114}" aria-hidden="true">${chibi(k,o)}</svg>`;
const petFace = k => { const h = k==='bunny' ? 122 : k==='unicorn' ? 115 : 109; return `<svg class="face" viewBox="-50 -${h} 100 ${h-25}" aria-hidden="true">${chibi(k,{head:true})}</svg>`; };
const hash = t => { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (h ^ h >>> 13) >>> 0; };
const pickPets = (seed, n, first = []) => { const l = [...first]; for (let i = hash(seed); l.length < n; i += 7) { const k = PK[i % PK.length]; if (!l.includes(k)) l.push(k); } return l; };

/* ---------- họa tiết nhỏ, khung 40 × 40 ---------- */
const smile = (y = 2, w = 5) => el(-w,y,1.500,1.800,DK)+el(w,y,1.500,1.800,DK)+ln(`M-2.200 ${y+2.500} q2.200 2.400 4.400 0`,DK,1.500)+el(-w-3,y+3,2,1.300,'#FF9FB0')+el(w+3,y+3,2,1.300,'#FF9FB0');
const HEART = 'M0 13 Q-15 3 -15 -5 Q-15 -13 -8 -13 Q-2.500 -13 0 -7 Q2.500 -13 8 -13 Q15 -13 15 -5 Q15 3 0 13Z';
const MO = {
 heart: pt(HEART,'#F58FA8')+el(-8,-7,3,2.200,'#FFD5DF',-35)+smile(-2,4.500),
 star: `<path d="M0 -13 L4 -4.500 L13 -3.500 L6.500 2.500 L8 11.500 L0 7 L-8 11.500 L-6.500 2.500 L-13 -3.500 L-4 -4.500Z" fill="#FFCB45" stroke="#FFCB45" stroke-width="5" stroke-linejoin="round"/>`+smile(-.5,4),
 bow: at(0,0,1.200,bowG('#F9A8BC','#F0708E')),
 berry: at(0,1,1.300,berryG),
 cherry: ln('M-7 5 Q-4 -8 4 -13 M7 6 Q6 -6 4 -13','#7DBB6C',2.200)+pt('M4 -13 q8 -5 13 0 q-6 6 -13 0Z','#8FC67E')+el(-7,8,7,7,'#F0607F')+el(7,9,7,7,'#E44E6F')+el(-9,5.500,2,1.500,'#FFC2CE')+el(5,6.500,2,1.500,'#FFC2CE'),
 candy: pt('M-9 0 L-18 -7 Q-15 0 -18 7Z','#F9A8BC')+pt('M9 0 L18 -7 Q15 0 18 7Z','#F9A8BC')+el(0,0,10.500,10,'#F58FA8')+ln('M-5 -7 q5 7 0 14 M2 -9 q5 9 0 18','#FFE3EA',3),
 lolly: ln('M0 4 V18','#fff',3.600)+ln('M0 6 V18','#EADCE4',1.400)+el(0,-5,12,12,'#CDBDF2')+ln('M0 -5 q4 -2 4 2 q-2 6 -8 2 q-5 -8 4 -11 q11 -1 9 10','#fff',2.800),
 cone: pt('M-8 1 H8 L0 18Z','#F0C08A')+ln('M-4 4 L3 11 M4 4 L-3 11','#DDA267',1.500)+el(0,-2,10,7,'#FFD5DF')+el(0,-8,8,7.500,'#F9A8BC')+el(-3,-10,2.400,1.700,'#fff')+el(0,-15.500,2.800,2.800,'#F0607F'),
 donut: el(0,0,14.500,14,'#E9B57C')+el(0,-1,13,12,'#F9A8BC')+el(0,0,4.600,4.400,'#FFF4F3')+[[-8,-5,30,'#fff'],[-3,-9,-20,'#8EC5EE'],[5,-8,40,'#FFE08F'],[9,-1,80,'#fff'],[6,6,-40,'#B4DE9F'],[-6,6,20,'#FFE08F']].map(p => el(p[0],p[1],2.300,1,p[3],p[2])).join(''),
 cake: pt('M-11 3 H11 L8 16 H-8Z','#8EC5EE')+ln('M-5 5 l1 9 M0 5 v9 M5 5 l-1 9','#C8E5F8',2)+el(0,1,13,6,'#FFE3EA')+el(0,-5,9.500,6,'#FFD5DF')+el(0,-10,5.500,4.500,'#F9A8BC')+el(0,-15,3,3,'#F0607F'),
 shroom: pt('M-5 2 H5 Q7 16 0 16 Q-7 16 -5 2Z','#FFF6EC')+pt('M-15 4 Q-15 -13 0 -13 Q15 -13 15 4 Q0 9 -15 4Z','#F2778F')+el(-6,-5,3,2.600,'#fff')+el(5,-7,2.400,2,'#fff')+el(8,1,2,1.500,'#fff')+el(-2,10,1.100,1.400,DK)+el(2.500,10,1.100,1.400,DK),
 daisy: at(0,0,1.700,daisyG('#fff','#FFC95C')),
 bloom: at(0,0,1.700,daisyG('#F9A8BC','#FFE08F')),
 cloud: el(0,4,16,8,'#fff')+el(-6,-2,8,8,'#fff')+el(5,-4,9,9,'#fff')+smile(3,4.500),
 rainbow: ln('M-14 9 a14 14 0 0 1 28 0','#F9A8BC',4)+ln('M-10 9 a10 10 0 0 1 20 0','#FFE08F',4)+ln('M-6 9 a6 6 0 0 1 12 0','#A9D6F2',4)+el(-11,10,6,4,'#fff')+el(11,10,6,4,'#fff'),
 moon: pt('M5 -14 A14 14 0 1 0 13 7 A11 11 0 0 1 5 -14Z','#FFD873')+el(-5,1,1.300,1.500,DK)+el(1,4,1.300,1.500,DK)+ln('M-4 5 q1.500 2 3 1',DK,1.300)+pt('M11 -11 l1.300 3 l3 1.300 l-3 1.300 l-1.300 3 l-1.300 -3 l-3 -1.300 l3 -1.300Z','#FFE9AE'),
 paw: el(0,5,8.500,7,'#EFA9B8')+el(-10,-2,3.600,4.600,'#EFA9B8',-20)+el(-4,-8,3.600,4.800,'#EFA9B8',-6)+el(4,-8,3.600,4.800,'#EFA9B8',6)+el(10,-2,3.600,4.600,'#EFA9B8',20),
 carrot: at(0,0,1,pt('M-6 -5 Q0 -9 6 -5 Q5 10 0 17 Q-5 10 -6 -5Z','#FFA45C')+ln('M-4 1 h4 M1 6 h3','#E98640',1.600)+pt('M0 -6 q-9 -3 -8 -11 q7 1 8 11Z','#8FC67E')+pt('M0 -6 q-2 -9 3 -13 q5 6 -3 13Z','#A5D6A0')+pt('M0 -6 q5 -8 11 -6 q-2 7 -11 6Z','#7DBB6C'),28),
 balloon: el(0,-5,10.500,12.500,'#F58FA8')+pt('M-2.500 9 L2.500 9 L0 5.500Z','#E4708C')+ln('M0 9 q4 4 0 9','#C9A3B5',1.500)+el(-4,-10,2.600,4,'#FFD5DF',20),
 bfly: el(-7,-5,7.500,6.500,'#CDBDF2',30)+el(7,-5,7.500,6.500,'#B9A5EA',-30)+el(-5.500,6,5,5,'#F9C6D3',-20)+el(5.500,6,5,5,'#F9A8BC',20)+rc(-1.500,-7,3,17,1.500,DK)+ln('M-1 -7 q-2 -5 -5 -6 M1 -7 q2 -5 5 -6',DK,1.400),
 bee: el(-3,-9,5.500,7,'#DDF1FA',-24)+el(5,-9,5.500,7,'#CDE9F5',24)+el(0,2,12,9,'#FFD35C')+ln('M-1 -6 v16 M5 -5.500 v14.500','#6B4E5E',3)+el(-7,1,1.400,1.700,DK)+ln('M-9 5 q1.500 1.500 3 .5',DK,1.300)+ln('M-7 -6 q-2 -5 -6 -5',DK,1.400),
 bug: el(0,-8,7,5.500,DK)+el(0,2,12.500,11,'#F0607F')+ln('M0 -8 V13',DK,1.600)+el(-5.500,-1,2.300,2.300,DK)+el(5.500,-1,2.300,2.300,DK)+el(-4.500,6.500,2,2,DK)+el(4.500,6.500,2,2,DK)+el(-2.500,-9,1.200,1.200,'#fff')+el(2.500,-9,1.200,1.200,'#fff'),
 snail: pt('M-16 13 Q-18 -1 -12 -4 Q-7 -3 -8 6 L14 8 Q17 13 13 14 H-13Z','#FFE0B8')+ln('M-13 -4 l-2 -6 M-10 -4 l2 -6','#F0C08A',2)+el(4,0,10.500,10,'#CDBDF2')+ln('M4 0 q3 -1 3 2 q-2 5 -7 1 q-3 -7 4 -9 q8 0 7 8','#A894DE',2.200)+el(-12.500,2,1.300,1.500,DK),
 acorn: at(0,-1,1.300,acornG),
 clover: ln('M1 3 q3 7 7 11','#7DBB6C',2.600)+[[0,-8],[8,0],[-8,0],[0,7]].map(p => el(p[0]*.95,p[1]*.9-1,6.200,6.200,'#A5D6A0')).join('')+el(0,-1,3,3,'#8AC48A'),
 boba: pt('M-10 -8 H10 L7 16 H-7Z','#F6DCC4')+pt('M-9.500 -4 H9.500 L7 16 H-7Z','#E7BE98')+[[-4,12],[1,13],[5,11],[-1,9],[3,8]].map(p => el(p[0],p[1],1.900,1.900,'#6B4438')).join('')+rc(-12,-11,24,4,2,'#fff')+ln('M2 -11 L6 -19','#F58FA8',3)+el(-3.500,1,1.300,1.500,DK)+el(3.500,1,1.300,1.500,DK)+ln('M-1.500 3.500 q1.500 1.600 3 0',DK,1.300),
 milk: pt('M-9 -5 L-5 -13 H5 L9 -5 V15 H-9Z','#fff')+rc(-9,-1,18,11,0,'#A9D6F2')+pt('M-9 -5 L-5 -13 H5 L9 -5Z','#DCEFFA')+rc(-5,-16,10,4,1,'#8EC5EE')+el(-3.500,4,1.300,1.500,DK)+el(3.500,4,1.300,1.500,DK)+ln('M-1.500 6.500 q1.500 1.600 3 0',DK,1.300),
 peach: el(-3,2,11.500,11.500,'#FFC2A8')+el(4,2,10.500,11.500,'#FFAE96')+ln('M1 -8 q-4 9 -1 17','#F08E78',1.600)+pt('M1 -9 q4 -9 13 -7 q-3 9 -13 7Z','#8FC67E')+el(-8,6,2.500,1.700,'#FF8FA0'),
 avo: pt('M0 -16 Q8 -13 9 -2 Q14 6 9 12 Q0 19 -9 12 Q-14 6 -9 -2 Q-8 -13 0 -16Z','#8FC67E')+pt('M0 -12 Q5 -10 6 0 Q10 6 6 10 Q0 14 -6 10 Q-10 6 -6 0 Q-5 -10 0 -12Z','#EAF3C0')+el(0,5,5,5,'#B07D57')+el(-1.500,3.500,1.300,1.300,'#D7A883')+el(-3,-3,1.200,1.400,DK)+el(3,-3,1.200,1.400,DK),
 pencil: at(0,0,1,rc(-4.500,-9,9,20,0,'#FFD46B')+rc(-4.500,-9,3,20,0,'#FFE9A8')+rc(-4.500,-15,9,4,2,'#F58FA8')+rc(-4.500,-12,9,3.500,0,'#CFC4D6')+pt('M-4.500 11 H4.500 L0 19Z','#FBE3C8')+pt('M-1.600 16 H1.600 L0 19Z',DK),32),
 block: `<g transform="rotate(-10)">${rc(-12,-12,24,24,5,'#A9D6F2')}${rc(-9,-9,18,18,3,'#fff')}${ln('M-5 6 L0 -6 L5 6 M-3 2 H3','#F0708E',2.800)}</g>`,
 note: el(-6,8,4.600,3.700,'#B9A5EA',-20)+el(8,5,4.600,3.700,'#B9A5EA',-20)+ln('M-2 8 V-9 L12 -12 V5','#B9A5EA',2.800)+ln('M-2 -5 L12 -8','#B9A5EA',2.800)
};
const MK = Object.keys(MO);
const mo = (k, cls = '', style = '') => `<svg class="mo ${cls}" viewBox="-20 -20 40 40" aria-hidden="true"${style ? ` style="${style}"` : ''}>${MO[k]}</svg>`;
const mos = (seed, n, from = MK) => Array.from({length:n}, (_, i) => from[(hash(seed) + i*5) % from.length]);
const mosAll = MK.filter(k => !['cloud','daisy','milk','lolly'].includes(k)); // nhìn rõ cả trên nền trắng

/* ---------- vườn ở trang chủ: mỗi ngày học một bông hoa ---------- */
const SPOT = { // x, y, cỡ, kiểu
 cat:[1047,226,.44,'roof'], unicorn:[690,356,.6], sheep:[868,350,.56], puppy:[1012,352,.6], bear:[1122,350,.56], koala:[1176,362,.46], bunny:[950,372,.64], chick:[912,384,.48],
 squirrel:[1150,398,.5], frog:[712,405,.48], capy:[768,408,.62,'soak'], axolotl:[824,406,.46,'soak'], hamster:[1056,398,.52], panda:[1104,436,.6], pig:[886,424,.58], fox:[958,428,.6],
 hedgehog:[1020,440,.5], turtle:[838,440,.52], penguin:[1172,440,.58], dino:[738,446,.6]};
function garden(days, friends) {
  let f = ''; const n = Math.min(days, 70), items = [];
  for (let i = 0; i < n; i++) { // rải đều, bên phải dày hơn vì luôn hiện trên điện thoại
    const r = (i * 0.618034) % 1, q = (i * 0.754877) % 1, x = i % 4 === 3 ? 330 + r * 380 : 730 + r * 450, y = 350 + q * 88, h = flower(x, y, i, .62 + (y-350)/330);
    items.push([y - 30, i === n-1 || i % 3 === 0 ? `<g class="${i === n-1 ? 'bloom' : 'sway'}">${h}</g>` : h]);
  }
  friends.forEach((k, j) => { const [x, y, s, w] = SPOT[k]; items.push([w === 'roof' ? 0 : y, `<g class="hop" data-pet="${k}" tabindex="0" role="button" aria-label="${PETS[k].name}, bấm để nghe một câu tiếng Anh">${el(x,y-46*s,44*s,50*s,'transparent')}${chibi(k,{x,y,s,soak:w==='soak',flip:j%3===2?-1:1,mood:k==='cat'||k==='koala'?'sleep':'smile'})}</g>${w === 'soak' ? el(x,y-2,27*s,8*s,'#B5E0EF')+ln(`M${x-30*s} ${y-3} q${30*s} ${9*s} ${60*s} 0`,'#E3F5FA',2.200) : ''}`]); });
  items.sort((a,b) => a[0]-b[0]).forEach(i => f += i[1]);
  const m = (k, x, y, s, r = 0, c = '') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="${c}">${MO[k]}</g></g>`;
  const sky = (x, y, s, c = '#fff', k = '') => `<g class="cloud ${k}" transform="translate(${x} ${y}) scale(${s})">${el(0,0,46,15,c)+el(-16,-11,19,17,c)+el(11,-16,23,21,c)}${el(-8,-7,2.600,3.200,DK)+el(10,-7,2.600,3.200,DK)+ln('M-3 -3 q4 4 8 0',DK,2.400)+el(-15,-1,4,2.600,'#FFB3C2')+el(17,-1,4,2.600,'#FFB3C2')}</g>`;
  return `<svg class="garden" viewBox="0 0 1200 460" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Khu vườn của bạn có ${n} bông hoa và ${friends.length} bé thú">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD0DB"/><stop offset=".62" stop-color="#FFE9DF"/><stop offset="1" stop-color="#FFF3DC"/></linearGradient>
<linearGradient id="mead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3E6B8"/><stop offset="1" stop-color="#A9D8A5"/></linearGradient></defs>
${rc(0,0,1200,460,0,'url(#sky)')}
${ln('M868 292 a112 112 0 0 1 224 0','#FBB6C5',13)}${ln('M881 292 a99 99 0 0 1 198 0','#FFD9A8',13)}${ln('M894 292 a86 86 0 0 1 172 0','#FFF0B8',13)}${ln('M907 292 a73 73 0 0 1 146 0','#C5E8C4',13)}${ln('M920 292 a60 60 0 0 1 120 0','#C2E2F6',13)}
${el(812,186,38,38,'#FFF6D8')}${el(812,186,30,30,'#FFE08F')}${el(802,183,2.600,3.200,DK)}${el(822,183,2.600,3.200,DK)}${ln('M807 190 q5 5 10 0',DK,2.400)}${el(795,191,4,2.600,'#FFB3A0')}${el(829,191,4,2.600,'#FFB3A0')}
${sky(1128,96,.8)}${sky(930,86,.62,'#FFF7F5','c2')}${sky(724,128,.5,'#FFFAF8','c2')}
<g class="c2">${m('balloon',768,82,1.300,-6,'bobs')}${m('moon',1040,72,1.100)}${m('star',1006,130,.6,10)}${m('star',860,122,.5,-10)}</g>
${pt('M0 300 Q170 190 360 270 T720 250 T1040 236 T1200 262 V460 H0Z','#E3D3F2')}
${pt('M0 330 Q210 250 430 312 T860 284 T1200 296 V460 H0Z','#CFE6E0')}
${tree(585,330,.65,'#BFE0BE','#A8D2AC')}${tree(655,322,.5,'#BFE0BE','#A8D2AC')}${tree(800,306,.4,'#F9CBD6','#F2B3C2')}${tree(838,302,.32,'#CDE6C6','#B2D8AE')}
<g transform="translate(1085 318)">${rc(24,-108,16,34,3,'#E59A8E')}${rc(-62,-66,124,72,6,'#FFF6EC')}${pt('M34 -66 H62 V6 H34Z','#F6E3D8')}${pt('M-78 -60 Q-74 -72 -8 -118 Q0 -123 8 -118 Q74 -72 78 -60 Q78 -54 70 -54 H-70 Q-78 -54 -78 -60Z','#F28FA6')}${pt('M20 -108 Q74 -72 78 -60 Q78 -54 70 -54 H44Z','#E47A95')}${pt('M-16 6 V-26 Q-16 -42 0 -42 Q16 -42 16 -26 V6Z','#C98B74')}${el(9,-18,2.400,2.400,'#FFE08F')}${el(0,-80,11,11,'#FFF1B8')}${ln('M0 -91 V-69 M-11 -80 H11','#F6C6B8',2.500)}${rc(-50,-40,24,24,5,'#BFE3F2')}${rc(27,-40,24,24,5,'#BFE3F2')}${ln('M-38 -40 V-16 M-50 -28 H-26 M39 -40 V-16 M27 -28 H51','#fff',2.600)}${rc(-53,-16,30,7,3,'#E59A8E')}${rc(24,-16,30,7,3,'#E59A8E')}${[0,1,2,3].map(i=>el(-49+i*7.400,-18,3.600,3.600,FL[i])+el(28+i*7.400,-18,3.600,3.600,FL[i+2])).join('')}</g>
${[0,1,2].map(i => `<g transform="translate(${1118+i*5} ${200-i*15}) scale(${.3+i*.09})"><path class="puff" style="animation-delay:${i*.7}s" d="${HEART}" fill="#F9A8BC"/></g>`).join('')}
${pt('M0 352 Q240 306 520 336 T980 318 T1200 324 V460 H0Z','url(#mead)')}
${pt('M1068 322 Q1056 350 1000 372 Q930 400 960 460 H1096 Q1040 408 1078 374 Q1108 350 1100 322Z','#FFEBCB')}
${el(770,406,96,26,'#8FC98F')}${el(770,404,92,23,'#B5E0EF')}${el(752,396,50,7,'#D3EEF6')}${el(712,406,19,6,'#7DBB7C')}${el(842,412,12,4.500,'#7DBB7C')}${at(844,409,.7,daisyG('#F9A8BC'))}
${[600,640,680].map(x=>rc(x,302,13,42,5,'#FFFaf3')).join('')}${rc(590,313,114,7,3,'#FFFaf3')}${rc(590,328,114,7,3,'#F5E6DC')}
${tree(1178,372,1)}${[[650,372],[735,350],[868,356],[905,436],[950,404],[1132,432],[1180,408],[690,440],[820,444],[1060,440]].map(p=>ln(`M${p[0]} ${p[1]} q-1 -6 -4 -8 M${p[0]+2} ${p[1]} v-10 M${p[0]+4} ${p[1]} q1 -6 4 -8`,'#86C384',2.200)).join('')}
${[[1100,372,.7],[922,350,.55],[790,446,.75],[660,400,.7]].map(p=>m('shroom',p[0],p[1],p[2])).join('')}${[[1056,348,.5],[846,366,.5],[1142,446,.6],[912,446,.55],[680,424,.6]].map(p=>m('berry',p[0],p[1],p[2])).join('')}
${m('snail',1064,448,.72)}${m('bug',994,392,.42,20)}${m('clover',860,398,.5)}${m('clover',1090,446,.5,20)}
${f}
<g class="fly">${m('bfly',838,250,.62,-10)}</g><g class="fly f2">${m('bee',1000,300,.6)}</g><g class="fly f3">${m('bfly',1136,296,.5,12)}</g>
</svg>`;
}
/* ---------- nền chấm họa tiết rất nhạt ---------- */
const PATTERN = `<svg id="pat" aria-hidden="true" opacity=".72"><defs><pattern id="pp" width="260" height="260" patternUnits="userSpaceOnUse">${[
  [34,38,.95,-14,'#FFE3E7',0],[158,30,.8,12,'#FFEFCF',1],[226,96,.9,-10,'#F1E6FA',2],[92,104,.9,10,'#E3F3E0',3],[30,172,.9,-8,'#E1F0F9',4],[152,158,1,14,'#FFE3E7',2],[222,214,.95,-12,'#FFEFCF',3],[96,226,.8,16,'#F1E6FA',0]
 ].map(([x,y,s,r,c,k]) => at(x,y,s,[
  pt(HEART,c), `<path d="M0 -13 L4 -4.500 L13 -3.500 L6.500 2.500 L8 11.500 L0 7 L-8 11.500 L-6.500 2.500 L-13 -3.500 L-4 -4.500Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`,
  el(0,5,8.500,7,c)+el(-10,-2,3.600,4.600,c,-20)+el(-4,-8,3.600,4.800,c,-6)+el(4,-8,3.600,4.800,c,6)+el(10,-2,3.600,4.600,c,20),
  at(0,0,1.700,daisyG(c,'#FFF9F6')), el(0,4,16,8,c)+el(-6,-2,8,8,c)+el(5,-4,9,9,c)][k],r)).join('')}</pattern></defs><rect width="100%" height="100%" fill="url(#pp)"/></svg>`;
