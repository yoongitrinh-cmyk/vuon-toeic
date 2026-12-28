// Toàn bộ hình vẽ (SVG). Gốc tọa độ của mỗi bé thú là điểm giữa hai bàn chân.
const PLUM = '#5B3A52';
// Xếp theo số ngày học để bé dọn vào vườn
const PETS = {
 bunny:   {name:'Thỏ Bông',        c:'#FFF9F6', d:'#F0D9DC', i:'#F8B4C6', after:0,  say:['Good job!','You can do it!','Let\'s learn together!','See you tomorrow!']},
 hamster: {name:'Hamster Mứt',     c:'#FFD3A0', d:'#EDB578', i:'#FFF8EE', after:0,  say:['I love snacks!','This is delicious.','One more, please!']},
 puppy:   {name:'Cún Bánh Mì',     c:'#F9D2A0', d:'#E8B679', i:'#FFF8EE', after:0,  say:['Let\'s go for a walk!','I am so happy!','You are my best friend.']},
 chick:   {name:'Gà con Bơ',       c:'#FFE08F', d:'#F5C564', i:'#F2955B', after:1,  say:['Good morning!','I am hungry.','What a nice day!']},
 pig:     {name:'Heo Kẹo Dâu',     c:'#FFCBD7', d:'#F4A9BB', i:'#FFE6EC', after:2,  say:['What is for lunch?','I like strawberries.','It smells good!']},
 frog:    {name:'Ếch Cốm',         c:'#B4DE9F', d:'#8FC67E', i:'#DDF2CC', after:3,  say:['It is raining.','I like water.','Are you ready?']},
 sheep:   {name:'Cừu Bông Gòn',    c:'#FFFFFF', d:'#E9DDEC', i:'#FFE3D3', after:4,  say:['Good night!','Count with me: one, two, three.','It is so soft.']},
 panda:   {name:'Gấu trúc Mochi',  c:'#FFFFFF', d:'#E6DEE9', i:'#5F4D63', after:5,  say:['Let\'s take a break.','I eat bamboo every day.','Slow is OK.']},
 fox:     {name:'Cáo Cam',         c:'#FFB680', d:'#F0975F', i:'#FFF7EE', after:6,  say:['I have a good idea!','That was easy.','Try again!']},
 bear:    {name:'Gấu Đậu',         c:'#E6BE97', d:'#CFA078', i:'#FBE9D3', after:7,  say:['I need some coffee.','Take your time.','Don\'t worry.']},
 koala:   {name:'Koala Ngủ Nướng', c:'#C3CADD', d:'#A6AFC9', i:'#FBE3EA', after:9,  say:['Five more minutes, please.','I love my tree.','Good morning... or good night?']},
 hedgehog:{name:'Nhím Dâu Tây',    c:'#FFE9D0', d:'#B98B6E', i:'#FFE9D0', after:11, say:['Be careful!','I found a strawberry.','Can I help you?']},
 cat:     {name:'Mèo Mây',         c:'#CDC2EA', d:'#B0A2D8', i:'#F8B4C6', after:14, say:['I am a little sleepy.','Listen carefully.','That\'s a good idea!']},
 capy:    {name:'Capybara Quýt',   c:'#D8AC84', d:'#BD8F68', i:'#C79A73', after:17, say:['Relax. Everything is fine.','The water is warm.','No problem.']},
 squirrel:{name:'Sóc Hạt Dẻ',      c:'#F2B687', d:'#D99563', i:'#FFF3E3', after:20, say:['I am busy today.','Where is my acorn?','Hurry up!']},
 turtle:  {name:'Rùa Rêu',         c:'#C3E6AE', d:'#9CCE88', i:'#FFF3CF', after:24, say:['Step by step.','I never give up.','We will get there.']},
 penguin: {name:'Cánh cụt Tuyết',  c:'#9CB9E0', d:'#7C9DCB', i:'#FFFFFF', after:30, say:['Nice to meet you.','It is cold today.','Congratulations!']},
 axolotl: {name:'Axolotl Hồng',    c:'#FFD0DB', d:'#F8ADC0', i:'#FFE9EE', after:36, say:['Let\'s swim!','You look great today.','I am always smiling.']},
 dino:    {name:'Khủng long Mầm',  c:'#ABDFC6', d:'#84C8A8', i:'#FFF3CF', after:45, say:['I am small but strong!','You did a great job.','Roar!']},
 unicorn: {name:'Kỳ lân Bông',     c:'#FFFFFF', d:'#EADFF3', i:'#F8B4C6', after:60, say:['Dreams come true!','You are amazing!','I believe in you.']}
};
const el = (x,y,rx,ry,f,r) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const rc = (x,y,w,h,r,f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const pt = (d,f) => `<path d="${d}" fill="${f}"/>`;
const ln = (d,s,w=3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

function pet(k, o = {}) {
  const {c, d, i} = PETS[k], {x = 0, y = 0, s = 1, flip = 1, mood = 'smile', legs = true, extra = ''} = o;
  const arms = o.arms || [[-23,-36,28],[23,-36,-28]];
  let g = '';
  if (legs) g += el(0,0,27,5,'rgba(91,58,82,.12)');
  // tai, đuôi
  if (k==='bunny') g += el(-15,-118,9.5,27,d,-8)+el(-16,-118,8,25,c,-8)+el(-16,-116,4,17,i,-8)+el(16,-116,9.5,27,d,14)+el(15,-116,8,25,c,14)+el(15,-114,4,17,i,14);
  if (k==='bear') g += el(-27,-99,12,12,d)+el(27,-99,12,12,d)+el(-27,-98,6.5,6.5,i)+el(27,-98,6.5,6.5,i);
  if (k==='cat') g += ln('M20 -14 q26 2 24 -20','#B0A2D8',9)+pt('M-34 -84 L-32 -118 Q-30 -122 -25 -118 L-6 -100Z',c)+pt('M34 -84 L32 -118 Q30 -122 25 -118 L6 -100Z',d)+pt('M-29 -94 L-28 -111 L-15 -100Z',i)+pt('M29 -94 L28 -111 L15 -100Z',i);
  if (k==='frog') g += el(-19,-100,13,13,c)+el(19,-100,13,13,d)+el(18,-100,12,12,c);
  if (k==='chick') g += ln('M0 -103 q-7 -7 -3 -14 M0 -103 q3 -9 10 -10',d,4.5);
  // chân
  if (legs) { const f = k==='chick'||k==='penguin' ? '#F2A35E' : d; g += el(-11,-3,10,5.5,f)+el(11,-3,10,5.5,f); }
  // thân
  g += el(0,-28,26,27,d)+el(-2,-30,23.5,25,c);
  if (k==='penguin') g += el(-1,-27,17,21,i);
  if (k==='bear'||k==='frog') g += el(-1,-26,14,17,i);
  // đầu
  g += el(0,-76,37,31,d)+el(-2,-78,34.5,28.5,c);
  if (k==='penguin') g += el(-13,-73,15,18,i)+el(13,-73,15,18,i)+el(0,-65,18,14,i);
  if (k==='cat') g += ln('M-6 -105 v7 M0 -106 v9 M6 -105 v7','#A796D4',3);
  if (k==='bear') g += el(0,-67,13,10,i);
  // mặt
  const ey = k==='frog' ? -100 : -77, ex = k==='frog' ? 19 : 14;
  if (mood==='happy') g += ln(`M${-ex-5} ${ey+2} q5 -7 10 0 M${ex-5} ${ey+2} q5 -7 10 0`,PLUM,3);
  else if (mood==='sleep') g += ln(`M${-ex-5} ${ey} q5 5 10 0 M${ex-5} ${ey} q5 5 10 0`,PLUM,3);
  else g += el(-ex,ey,4,4.8,PLUM)+el(ex,ey,4,4.8,PLUM)+el(-ex+1.4,ey-1.8,1.4,1.4,'#fff')+el(ex+1.4,ey-1.8,1.4,1.4,'#fff');
  g += el(-24,-67,5.5,3.6,'#F6A3B4')+el(24,-67,5.5,3.6,'#F6A3B4');
  if (k==='chick'||k==='penguin') g += pt('M-6 -71 Q0 -75 6 -71 Q3 -63 0 -63 Q-3 -63 -6 -71Z','#F2955B');
  else if (k==='frog') g += ln('M-11 -76 q11 11 22 0',PLUM,3);
  else g += el(0,-71.5,3.2,2.3,k==='bear'?PLUM:'#E98AA2')+ln('M-6 -67 q3 4 6 0 q3 4 6 0',PLUM,2.4);
  if (k==='cat') g += ln('M-33 -72 l-9 -2 M-33 -66 l-9 1 M33 -72 l9 -2 M33 -66 l9 1','#A796D4',2);
  g += extra;
  // tay
  arms.forEach((a, n) => g += el(a[0],a[1],7.5,13,n?d:c,a[2]));
  return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">${g}</g>`;
}
const FL = ['#F58FA8','#EF6F8E','#FFD46B','#B9A5EA','#FFAE8A','#8EC5EE'];
function flower(x, y, n, s = 1) {
  const f = FL[n % FL.length], h = 20 + (n * 7) % 10;
  const stem = ln(`M0 0 q${n%2?3:-3} ${-h/2} 0 ${-h}`,'#6FAE6E',2.6)+pt(`M0 -5 q9 -8 11 0 q-6 4 -11 0Z`,'#86C07F');
  const head = n % 3 === 1
    ? pt(`M-8 ${-h-11} q4 5 8 0 q4 5 8 0 q2 14 -8 14 q-10 0 -8 -14Z`, f)
    : [0,72,144,216,288].map(a => `<ellipse cx="0" cy="${-h-6}" rx="4.6" ry="6.4" fill="${f}" transform="rotate(${a} 0 ${-h})"/>`).join('') + el(0,-h,3.8,3.8,f==='#FFD46B'?'#E99A5B':'#FFC95C');
  return `<g transform="translate(${x} ${y}) scale(${s})">${stem}${head}</g>`;
}
const cloud = (x,y,s,c='#fff',k='') => `<g class="cloud ${k}" transform="translate(${x} ${y}) scale(${s})">${el(0,0,46,15,c)+el(-16,-11,19,17,c)+el(11,-16,23,21,c)}</g>`;
const tree = (x,y,s,a='#A5D6A0',b='#8AC48A') => `<g transform="translate(${x} ${y}) scale(${s})">${el(0,2,30,6,'rgba(60,110,70,.18)')+rc(-6,-44,12,46,5,'#C49A7C')+el(4,-74,37,40,b)+el(-3,-78,34,36,a)+el(-15,-90,8,6,'rgba(255,255,255,.35)',-25)+[[-15,-66],[9,-90],[16,-64],[-4,-76]].map(p=>el(p[0],p[1],4.4,4.4,'#F58FA8')).join('')}</g>`;

// Tám tranh Part 1
const SCENES = {
 laptop: rc(0,0,360,240,0,'#FBD9E0')+rc(236,28,84,70,8,'#fff')+rc(243,35,70,56,5,'#CDE9F5')+ln('M278 35 v56 M243 63 h70','#fff',4)+el(60,52,24,24,'#fff')+ln('M60 52 v-13 M60 52 l9 5',PLUM,3)
   +pet('cat',{x:128,y:196,s:1.12,arms:[[-22,-34,20],[33,-33,-68]]})+rc(20,172,320,16,6,'#D9A987')+rc(20,184,320,10,4,'#C08F6F')+rc(40,192,14,48,3,'#C08F6F')+rc(306,192,14,48,3,'#C08F6F')
   +pt('M152 172 h84 l5 -6 h-84Z','#8E98B5')+pt('M232 168 L252 106 h7 L241 170Z','#6F7A9A')+pt('M229 163 L247 108 l5 -1 L233 167Z','#DDF1FA')+rc(276,150,26,22,5,'#fff')+ln('M302 155 q11 6 0 12','#fff',4)+el(289,150,12,3,'#C08F6F')
   +`<g transform="translate(128 196) scale(1.12)">${el(40,-29,8,6,'#B0A2D8',10)}</g>`,
 coffee: rc(0,0,360,240,0,'#FFE9B8')+rc(200,30,130,12,5,'#D9A987')+rc(214,6,22,24,4,'#F58FA8')+rc(244,10,18,20,4,'#9CB9E0')+rc(270,4,24,26,4,'#8FC67E')
   +pet('bear',{x:122,y:232,s:1.25,arms:[[-24,-36,24],[33,-50,-100]]})
   +`<g transform="translate(198 134) rotate(38)">${pt('M-24 -22 h44 l6 44 h-56Z','#EAF4F8')}${pt('M-27 0 h50 l3 22 h-56Z','#8A5A45')}${rc(-24,-29,44,8,3,PLUM)}${ln('M-28 -16 q-20 14 -1 32',PLUM,6)}${pt('M20 -20 l13 5 -11 9Z','#EAF4F8')}</g>`
   +ln('M231 144 q9 5 9 38','#8A5A45',5)+rc(176,206,184,34,0,'#C08F6F')+rc(168,198,192,12,5,'#D9A987')+rc(217,176,42,24,8,'#fff')+ln('M259 181 q14 6 0 14','#fff',5)+el(238,177,19,4,'#8A5A45')+ln('M280 172 q-5 -7 0 -13 q5 -7 0 -13','#fff',3),
 plants: rc(0,0,360,240,0,'#CDE9F5')+el(310,44,24,24,'#FFE7A6')+cloud(200,46,.8)+pt('M0 176 Q180 156 360 176 V240 H0Z','#B9DFAE')+pet('bunny',{x:92,y:222,s:1.14,arms:[[-23,-36,24],[34,-44,-80]]})
   +`<g transform="translate(160 164) rotate(16)">${rc(-20,-18,40,34,7,'#F58FA8')}${pt('M18 2 L46 -20 l5 6 L20 14Z','#E47A95')}${el(49,-19,5,9,'#E47A95',-40)}${ln('M-16 -18 q16 -20 32 0','#E47A95',6)}</g>`
   +[[212,162],[222,172],[228,158],[238,170],[246,162],[234,182],[216,184]].map(p=>el(p[0],p[1],2.4,4.4,'#6FB4DB')).join('')
   +[[226,0],[272,2],[318,1]].map((p,n)=>flower(p[0],206,p[1],1.15)+flower(p[0]-9,207,p[1]+3,.85)+pt(`M${p[0]-19} 202 h38 l-5 28 h-28Z`,['#E59A6C','#D98A5C','#E59A6C'][n])+rc(p[0]-21,198,42,8,3,'#F0B188')).join(''),
 bike: rc(0,0,360,240,0,'#E5DAF6')+cloud(80,46,.8)+cloud(292,62,.7)+pt('M0 178 Q180 150 360 178 V240 H0Z','#B9DFAE')+rc(0,204,360,36,0,'#F6E3D0')+tree(38,196,.85)+tree(326,194,.75)
   +pet('frog',{x:172,y:166,s:1.05,legs:false,arms:[[-20,-34,24],[33,-32,-64]]})
   +[126,240].map(x=>`<circle cx="${x}" cy="194" r="29" fill="none" stroke="${PLUM}" stroke-width="5"/><circle cx="${x}" cy="194" r="4" fill="${PLUM}"/>`+ln(`M${x-26} 194 h52 M${x} 168 v52 M${x-18} 176 l36 36 M${x+18} 176 l-36 36`,'#B9A9B8',1.4)).join('')
   +ln('M126 194 L160 158 L222 158 L240 194 M160 158 L182 194 L222 158 M182 194 H126 M222 158 L214 134 H230','#F0708E',6)+rc(142,150,36,9,4,PLUM)+el(182,194,7,7,PLUM)+ln('M172 150 q14 14 12 40','#8FC67E',11)+el(190,202,11,6,'#8FC67E')+el(226,133,8,6,'#8FC67E'),
 cart: rc(0,0,360,240,0,'#D5EFD9')+[34,86].map(y=>rc(24,y+30,312,9,4,'#C9A58B')+[0,1,2,3,4,5,6,7,8].map(i=>rc(34+i*33,y+(i%3)*3,22,30-(i%3)*3,4,['#F58FA8','#FFD46B','#9CB9E0','#fff','#FFAE8A','#B9A5EA'][(i+y)%6])).join('')).join('')+rc(0,196,360,44,0,'#F6E9DD')
   +pet('penguin',{x:104,y:224,s:1.2,arms:[[-23,-36,26],[34,-42,-76]]})
   +ln('M150 160 h20 l18 46 h104','#8E98B5',6)+pt('M168 146 h138 l-16 48 h-106Z','#fff')+ln('M176 160 h125 M181 176 h114 M200 146 l4 48 M228 146 v48 M256 146 v48 M284 146 l-6 48','#B9C2D8',2.4)+el(204,140,14,14,'#F0708E')+el(232,137,15,15,'#FFAE5C')+pt('M250 146 q4 -34 34 -30 q-6 26 -22 30Z','#FFD46B')+el(202,216,9,9,PLUM)+el(282,216,9,9,PLUM)+el(202,216,3.5,3.5,'#fff')+el(282,216,3.5,3.5,'#fff'),
 table: rc(0,0,360,240,0,'#FFE1D2')+rc(132,24,96,66,8,'#fff')+rc(139,31,82,52,5,'#CDE9F5')+pt('M139 70 q22 -20 42 -4 q22 -14 40 2 v15 h-82Z','#B9DFAE')+rc(0,206,360,34,0,'#F3CDB8')
   +rc(28,110,12,116,5,'#C08F6F')+rc(28,172,68,10,4,'#C08F6F')+rc(86,176,9,50,3,'#C08F6F')+rc(320,110,12,116,5,'#C08F6F')+rc(264,172,68,10,4,'#C08F6F')+rc(265,176,9,50,3,'#C08F6F')
   +pet('cat',{x:78,y:190,s:1.02,arms:[[-22,-34,20],[27,-36,-70]]})+pet('bear',{x:282,y:190,s:1.02,flip:-1,arms:[[-22,-34,20],[27,-36,-70]]})
   +rc(118,154,124,12,6,'#E8B98F')+rc(173,164,14,56,4,'#C08F6F')+rc(150,216,60,9,4,'#C08F6F')+[140,220].map(x=>rc(x-10,138,20,16,5,'#fff')+el(x,139,8,2.4,'#C98B74')).join('')+flower(180,154,0,.9)+rc(173,140,14,14,4,'#9CB9E0'),
 shelf: rc(0,0,360,240,0,'#E9F1D2')+rc(0,212,360,28,0,'#EBD3B5')+rc(60,16,240,206,8,'#C99B78')+rc(70,26,220,186,4,'#A97C5E')+[0,1,2].map(r=>rc(70,82+r*62,220,9,2,'#C99B78')).join('')
   +[[0,9],[1,6],[2,8]].map(([r,n])=>Array.from({length:n},(_,i)=>{const h=36+(i*r*5+i*7)%14,x=78+(r===1?70:0)+i*21;return rc(x,82+r*62-h,17,h,3,['#F58FA8','#FFD46B','#9CB9E0','#B4DE9F','#FFAE8A','#CDC2EA'][(i+r*2)%6])+rc(x+4,90+r*62-h,9,3,1,'#fff')}).join('')).join('')
   +rc(92,124,28,20,4,'#fff')+el(106,112,16,13,'#8FC67E')+el(97,117,9,9,'#A5D6A0')+el(278,54,0,0,'#fff'),
 bus: rc(0,0,360,240,0,'#CBDDEE')+[[60,60,60,120,'#B7CCE2'],[130,36,70,144,'#BED3E7'],[226,70,64,110,'#B7CCE2'],[300,44,60,136,'#BED3E7']].map(b=>rc(b[0]-30,b[1],b[2],b[3],4,b[4])+[0,1,2].map(i=>rc(b[0]-20,b[1]+14+i*30,14,14,2,'#E8F1F9')+rc(b[0],b[1]+14+i*30,14,14,2,'#E8F1F9')).join('')).join('')+rc(0,180,360,24,0,'#EADFE6')+rc(0,204,360,36,0,'#A9A3B8')+ln('M20 222 h50 M110 222 h50 M200 222 h50 M290 222 h50','#fff',4)
   +rc(294,66,8,130,3,'#7E7894')+rc(268,40,60,46,10,'#F0708E')+rc(280,50,36,20,5,'#fff')+rc(284,54,12,8,2,'#CBDDEE')+rc(300,54,12,8,2,'#CBDDEE')+el(288,72,4,4,'#fff')+el(308,72,4,4,'#fff')
   +[[104,'penguin','#FFD46B','#F5BC4E'],[206,'bunny','#F58FA8','#E47A95']].map(([x,k,a,b])=>ln(`M${x+34} 146 V72`,PLUM,4)+pet(k,{x,y:198,s:.86,arms:[[-23,-36,26],[32,-44,-120]]})+pt(`M${x-36} 78 Q${x-28} 30 ${x+34} 26 Q${x+92} 30 ${x+100} 78 q-11 -10 -22 0 q-11 -10 -22 0 q-11 -10 -22 0 q-11 -10 -23 0 q-11 -10 -23 0 q-11 -10 -24 0Z`,a)+pt(`M${x+34} 26 Q${x+92} 30 ${x+100} 78 q-11 -10 -22 0 q-11 -10 -22 0 Q${x+58} 40 ${x+34} 26Z`,b)).join('')
   +ln(Array.from({length:26},(_,i)=>`M${(i*71)%356+4} ${(i*47)%168+6} l-3 9`).join(' '),'#fff',2)
};
const scene = k => `<svg class="scene" viewBox="0 0 360 240" role="img" aria-label="Tranh Part 1">${SCENES[k]}</svg>`;

// Biểu tượng chủ đề từ vựng, khung 48
const TI = {
 greet:pt('M7 9 h34 q4 0 4 4 v18 q0 4 -4 4 h-18 l-9 8 v-8 h-7 q-4 0 -4 -4 v-18 q0 -4 4 -4Z','#fff')+pt('M24 29 q-10 -6 -10 -11 q0 -5 5 -5 q3 0 5 3 q2 -3 5 -3 q5 0 5 5 q0 5 -10 11Z','#F0708E'),
 time:el(24,25,18,18,'#fff')+el(24,25,14,14,'#FFE9B8')+ln('M24 16 v9 l6 4',PLUM)+ln('M11 8 l-5 5 M37 8 l5 5','#F0708E',4),
 people:el(24,16,8,8,'#F8C9A8')+pt('M10 42 q0 -16 14 -16 q14 0 14 16Z','#F58FA8')+el(9,23,5.5,5.5,'#F8D9C0')+pt('M1 42 q0 -11 8 -11 q5 0 7 4 l-4 7Z','#9CB9E0')+el(39,23,5.5,5.5,'#E6BE97')+pt('M47 42 q0 -11 -8 -11 q-5 0 -7 4 l4 7Z','#FFD46B'),
 home:rc(10,22,28,20,3,'#fff')+pt('M5 24 L22 8 q2 -2 4 0 L43 24Z','#F0708E')+rc(20,29,9,13,3,'#C98B74'),
 verbs:pt('M6 32 q0 -14 4 -16 l8 5 q6 6 14 7 q10 1 10 8 v2 h-36Z','#fff')+rc(5,37,38,5,2.5,'#F0708E')+ln('M19 25 l4 -4 M25 28 l4 -4','#9CB9E0'),
 num:el(19,36,14,6,'#F5BC4E')+el(19,33,14,6,'#FFD46B')+el(19,28,14,6,'#F5BC4E')+el(19,25,14,6,'#FFD46B')+el(32,16,11,11,'#F5BC4E')+el(31,15,10,10,'#FFE08F')+ln('M31 10 v10',PLUM,2.6),
 adj:el(16,18,12,14,'#F58FA8')+ln('M16 32 q3 6 0 12',PLUM,2)+el(36,28,7,8.5,'#9CB9E0')+ln('M36 37 q-2 4 0 7',PLUM,2)+el(12,13,3,4,'#FFC9D6',20),
 food:pt('M6 24 h36 q0 18 -18 18 q-18 0 -18 -18Z','#fff')+rc(4,21,40,5,2.5,'#F0708E')+ln('M14 21 q4 -8 8 0 q4 -8 8 0 q3 -6 5 0','#FFD46B')+ln('M30 21 l10 -15 M35 21 l9 -11','#C98B74',2.6),
 city:rc(22,6,5,38,2,'#C98B74')+pt('M8 9 h26 l7 6 -7 6 h-26Z','#8EC5EE')+pt('M40 24 h-24 l-7 6 7 6 h24Z','#FFD46B'),
 jobs:rc(5,16,38,25,6,'#C98B74')+ln('M17 16 v-4 q0 -3 3 -3 h8 q3 0 3 3 v4','#8A5A45',4)+rc(5,25,38,4,0,'#8A5A45')+rc(20,23,8,8,2,'#FFD46B'),
 office:rc(12,22,24,21,5,'#9CB9E0')+pt('M15 22 V10 l4 -5 4 5 v12Z','#FFD46B')+rc(25,8,5,14,2,'#F0708E')+rc(31,12,4,10,2,'#8FC67E')+rc(12,29,24,4,0,'#fff'),
 work:rc(4,12,40,27,5,'#fff')+ln('M7 16 L24 29 L41 16','#F0708E')+el(39,12,6,6,'#F0708E'),
 meeting:rc(6,9,36,34,6,'#fff')+pt('M6 19 v-4 q0 -6 6 -6 h24 q6 0 6 6 v4Z','#F0708E')+ln('M15 5 v8 M33 5 v8',PLUM)+[13,22,31].map(x=>rc(x,24,6,5,1.5,'#FFD46B')+rc(x,33,6,5,1.5,'#CDC2EA')).join(''),
 shop:pt('M8 16 h32 l3 27 h-38Z','#F58FA8')+ln('M16 20 v-6 q0 -8 8 -8 q8 0 8 8 v6',PLUM)+pt('M24 37 q-7 -4 -7 -8 q0 -3 3 -3 q3 0 4 2 q1 -2 4 -2 q3 0 3 3 q0 4 -7 8Z','#fff'),
 travel:rc(8,14,32,27,6,'#8EC5EE')+ln('M18 14 v-5 h12 v5',PLUM)+rc(14,14,4,27,0,'#5F9CCB')+rc(30,14,4,27,0,'#5F9CCB')+el(14,43,2.6,2.6,PLUM)+el(34,43,2.6,2.6,PLUM),
 hotel:pt('M8 34 q0 -18 16 -18 q16 0 16 18Z','#FFD46B')+rc(4,34,40,6,3,'#C98B74')+el(24,13,3.6,3.6,'#F5BC4E')+ln('M15 28 q2 -6 7 -7','#fff'),
 hr:rc(9,5,30,39,4,'#fff')+el(24,16,5,5,'#F8C9A8')+pt('M15 28 q0 -7 9 -7 q9 0 9 7Z','#9CB9E0')+ln('M15 33 h18 M15 38 h12','#CDC2EA'),
 order:pt('M5 16 L24 7 L43 16 V36 L24 45 L5 36Z','#E3B88C')+pt('M24 25 L43 16 V36 L24 45Z','#C99B6E')+pt('M5 16 L24 25 L43 16 L24 7Z','#F2CFA6')+pt('M13 12 L32 21 v7 l4 -2 v-7 L17 10Z','#F0708E'),
 finance:el(23,26,16,13,'#F9AFC1')+el(38,27,5,6,'#F58FA8')+el(38,27,1,1.6,PLUM)+rc(12,35,6,8,2,'#F58FA8')+rc(27,35,6,8,2,'#F58FA8')+pt('M27 14 l8 -4 -1 9Z','#F58FA8')+el(29,23,1.8,2,PLUM)+rc(17,13,10,2.6,1,PLUM)+el(22,8,5,5,'#FFD46B'),
 market:pt('M10 19 L34 7 V37 L10 29Z','#F0708E')+rc(5,18,9,12,4,'#fff')+pt('M12 29 l3 12 h6 l-3 -10Z',PLUM)+ln('M39 15 l5 -3 M40 22 h6 M39 29 l5 3','#F5BC4E'),
 contract:rc(7,5,28,38,4,'#fff')+ln('M13 13 h16 M13 19 h16 M13 25 h9','#CDC2EA')+ln('M12 36 q3 -7 5 -1 q2 4 5 -2','#F0708E',2.6)+pt('M27 35 L39 17 l5 3 -12 18 -6 3Z','#8EC5EE'),
 tech:`<g transform="translate(24 24)">${[0,45,90,135].map(a=>`<rect x="-4.5" y="-19" width="9" height="38" rx="3" fill="#B0A2D8" transform="rotate(${a})"/>`).join('')}</g>`+el(24,24,14,14,'#CDC2EA')+el(24,24,6,6,'#fff'),
 event:pt('M5 43 L16 15 L33 32Z','#FFD46B')+pt('M10 30 l12 8 -6 3 -8 -5Z','#F0708E')+ln('M24 16 q2 -8 8 -9 M31 22 q8 -4 12 0','#9CB9E0')+[[38,10,'#F0708E'],[27,5,'#8FC67E'],[43,31,'#B9A5EA'],[36,17,'#FFAE8A']].map(p=>el(p[0],p[1],2.8,2.8,p[2])).join(''),
 health:pt('M24 43 Q4 30 4 18 Q4 7 14 7 Q21 7 24 13 Q27 7 34 7 Q44 7 44 18 Q44 30 24 43Z','#F0708E')+rc(21,16,6,18,2,'#fff')+rc(15,22,18,6,2,'#fff')
};
const topicIcon = k => `<svg class="ti" viewBox="0 0 48 48" aria-hidden="true">${TI[k] || TI[TOPICS.find(t => t.id === k)?.ic] || TI.work}</svg>`;

// Biểu tượng giao diện, nét 2, khung 24. fill=var(--tint) là màu pastel bên trong
const UI = {
 home:'<path class="t" d="M4 11 12 4l8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M10 20.500v-5h4v5"/>',
 road:'<path class="t" d="M6 3.500h11l-2.500 4 2.500 4H6z"/><path d="M6 3v18"/>',
 sound:'<path class="t" d="M4 5.500h16v11h-9l-4 4v-4H4z"/><path d="M9 9v4M12 8v6M15 9.500v3"/>',
 mic:'<rect class="t" x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500v3M8.500 21.500h7"/>',
 vocab:'<rect class="t" x="3.500" y="6.500" width="12" height="14" rx="2.500"/><path d="M8 3.500h10a2.500 2.500 0 0 1 2.500 2.500v11M7 16l2.500-6 2.500 6M8 14h3"/>',
 grammar:'<path class="t" d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13.500 6.500l4 4"/>',
 write:'<path class="t" d="M18.500 8V5a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2H11"/><path d="M7.500 8h7M7.500 12h4M13.500 20.500l.8-3.500L20 11.300l2.300 2.300-5.700 5.900z"/>',
 listen:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect class="t" x="3" y="13.500" width="5" height="7" rx="2"/><rect class="t" x="16" y="13.500" width="5" height="7" rx="2"/>',
 read:'<path class="t" d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500z"/><path d="M12 6.500V20"/>',
 test:'<circle class="t" cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9.500 2.500h5"/>',
 note:'<rect class="t" x="5" y="3.500" width="15" height="17" rx="2.500"/><path d="M3 8h4M3 12h4M3 16h4M12.500 14.500c-2.500-1.500-3-2.700-3-3.600 0-1.700 2.200-2 3-.5.8-1.500 3-1.200 3 .5 0 .9-.5 2.100-3 3.600z"/>',
 move:'<path class="t" d="M3 12h11.500l-1.200 8.500H4.200z"/><path d="M8.700 12V7.500M8.700 9C5.800 9 4.700 7.300 4.700 4.800c2.900 0 4 1.700 4 4.200zM8.700 7.500c0-2.300 1.200-3.900 4-3.900 0 2.300-1.200 3.900-4 3.900zM17.500 15.500h4M19.800 13.500l2 2-2 2"/>',
 guide:'<path class="t" d="M12 3a6.500 6.500 0 0 0-3.500 12v2.500h7V15A6.500 6.500 0 0 0 12 3z"/><path d="M9.500 20.500h5"/>',
 more:'<rect class="t" x="4" y="4" width="6.500" height="6.500" rx="2"/><rect class="t" x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect class="t" x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect class="t" x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/>',
 search:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 20.500 20.500"/>',
 speak:'<path class="t" d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
 slow:'<path class="t" d="M4 16a7 7 0 0 1 14 0z"/><path d="M18 14.500c1-2 3.500-1.500 3.500.2 0 1.300-1.500 1.500-3.500 1.300M6.500 16v2.500M15 16v2.500M8 12l3-2.500 3 2.500"/>',
 star:'<path class="t" d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>',
 check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>', next:'<path d="M9 5l7 7-7 7"/>', back:'<path d="M15 5l-7 7 7 7"/>'
};
const icon = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${UI[k]}</svg>`;

// Sáu tranh thêm cho đề thi hằng tuần
Object.assign(SCENES, {
 reading: rc(0,0,360,240,0,'#FFE4C9')+rc(0,200,360,40,0,'#F3CDA8')+el(170,214,130,16,'#F9DFC2')+rc(42,34,70,54,8,'#fff')+rc(49,41,56,40,5,'#CDE9F5')+pt('M49 72 q16 -16 30 -4 q14 -10 26 2 v11 h-56Z','#B9DFAE')
   +ln('M300 212 V92','#C08F6F',6)+rc(280,208,40,8,4,'#C08F6F')+pt('M278 62 h44 l14 38 h-72Z','#FFD46B')+pt('M300 62 h22 l14 38 h-36Z','#F5BC4E')
   +rc(76,104,176,96,26,'#8FB3DE')+rc(58,136,42,72,18,'#7C9DCB')+rc(228,136,42,72,18,'#7C9DCB')+rc(88,170,152,34,12,'#A9C6EA')+pet('cat',{x:164,y:198,s:1.06,arms:[[-22,-34,20],[22,-34,-20]]})
   +pt('M164 160 q-20 -11 -42 -4 v32 q22 -7 42 4Z','#fff')+pt('M164 160 q20 -11 42 -4 v32 q-22 -7 -42 4Z','#F7E9EE')+ln('M130 166 q12 -3 26 3 M130 174 q12 -3 26 3 M172 169 q14 -6 26 -3 M172 177 q14 -6 26 -3','#CDC2EA',2)+pt('M118 156 l4 0 v32 q22 -7 42 4 q20 -11 42 -4 v-32 l4 0 v37 q-24 -7 -46 4 q-22 -11 -46 -4Z','#F0708E')+el(122,178,7,6,'#CDC2EA')+el(206,178,7,6,'#B0A2D8'),
 phone: rc(0,0,360,240,0,'#DDEFD8')+rc(36,30,84,58,8,'#fff')+rc(43,37,70,44,5,'#FFE9B8')+ln('M54 70 l14 -14 10 8 20 -18','#F0708E',4)+pet('bunny',{x:186,y:204,s:1.16,arms:[[-23,-36,28],[36,-58,-160]]})
   +`<g transform="translate(231 122) rotate(16)">${rc(-6,-24,13,46,6,PLUM)}${rc(-10,-26,17,13,5,PLUM)}${rc(-10,11,17,13,5,PLUM)}</g>`+`<g transform="translate(186 204) scale(1.16)">${el(39,-62,7,6,'#F0D9DC')}</g>`
   +rc(20,178,320,14,6,'#D9A987')+rc(20,188,320,10,4,'#C08F6F')+rc(40,196,14,44,3,'#C08F6F')+rc(306,196,14,44,3,'#C08F6F')+rc(70,170,60,9,3,'#fff')+rc(70,176,60,4,2,'#F58FA8')+rc(292,154,24,25,5,'#F58FA8')+el(304,146,17,14,'#8FC67E')+el(296,150,9,9,'#A5D6A0'),
 cook: rc(0,0,360,240,0,'#FFE9B8')+rc(24,26,92,60,8,'#fff')+rc(31,33,78,46,5,'#CDE9F5')+ln('M70 33 v46','#fff',4)+rc(232,40,110,10,4,'#C99B78')+rc(242,14,20,26,5,'#F58FA8')+rc(268,20,16,20,4,'#fff')+rc(292,12,22,28,5,'#9CB9E0')
   +pet('frog',{x:150,y:206,s:1.16,arms:[[-22,-34,24],[34,-44,-86]]})+rc(0,170,360,70,0,'#F28FA6')+rc(0,162,360,14,4,'#FFF6EC')+rc(20,190,92,40,6,'#E47A95')+rc(128,190,92,40,6,'#E47A95')+rc(236,190,104,40,6,'#E47A95')
   +rc(180,156,84,8,4,PLUM)+pt('M186 122 h72 v28 q0 8 -8 8 h-56 q-8 0 -8 -8Z','#8E98B5')+pt('M226 122 h32 v28 q0 8 -8 8 h-24Z','#7682A3')+rc(182,117,80,9,4,'#A9B2CB')+ln('M186 134 h-9 M258 134 h9','#6F7A9A',6)+el(222,121,34,4,'#F2955B')
   +ln('M190 146 m2 -20 L206 90','#C98B74',6)+ln('M210 104 q-6 -8 0 -16 q6 -8 0 -15 M234 104 q-6 -8 0 -16 q6 -8 0 -15','#fff',4)
   +el(40,154,12,11,'#F0708E')+ln('M40 144 v-5','#6FAE6E',3)+pt('M62 160 l34 -14 q6 6 2 12 l-36 6Z','#FFAE5C')+ln('M96 148 l9 -7 M98 152 l11 -2','#6FAE6E',3)+el(296,152,20,12,'#8FC67E')+el(288,149,12,9,'#A5D6A0')+el(328,154,10,9,'#F0708E'),
 carry: rc(0,0,360,240,0,'#E5DAF6')+rc(0,204,360,36,0,'#D2C3EA')+rc(28,40,96,10,4,'#B9A5EA')+rc(28,96,96,10,4,'#B9A5EA')+[[34,14,28],[70,18,22],[98,10,22],[36,72,24],[78,66,34]].map(b=>rc(b[0],b[1],b[2],b[0]>60&&b[1]>60?30:b[1]>60?24:40-b[1],3,'#F2CFA6')).join('')
   +[[236,152,54,54],[292,158,48,48],[248,104,48,48]].map(b=>rc(b[0],b[1],b[2],b[3],4,'#E3B88C')+rc(b[0]+b[2]*.62,b[1],b[2]*.38,b[3],4,'#C99B6E')+rc(b[0]+b[2]*.4,b[1],b[2]*.2,b[3]*.45,0,'#F2CFA6')).join('')
   +pet('bear',{x:160,y:222,s:1.22,arms:[[-23,-36,28],[23,-36,-28]]})+rc(121,150,78,54,5,'#F2CFA6')+rc(168,150,31,54,5,'#DDB083')+rc(152,150,16,24,0,'#F0708E')+el(121,184,9,12,'#E6BE97',20)+el(199,184,9,12,'#CFA078',-20),
 paint: rc(0,0,360,240,0,'#CDE9F5')+cloud(70,46,.8)+cloud(286,54,.7)+pt('M0 170 Q180 144 360 170 V240 H0Z','#B9DFAE')+rc(136,122,224,12,3,'#fff')+rc(136,166,224,12,3,'#fff')+rc(136,122,88,12,3,'#F58FA8')+rc(136,166,88,12,3,'#F58FA8')
   +[0,1,2,3,4,5].map(i=>pt(`M${144+i*36} 206 V104 l13 -13 13 13 V206Z`,i<2?'#F58FA8':'#fff')).join('')+pt('M216 206 V152 q6 6 12 -2 q6 8 14 0 V206Z','#F58FA8')
   +pet('chick',{x:88,y:220,s:1.16,arms:[[-23,-36,28],[33,-42,-80]]})+ln('M124 172 L206 146','#C98B74',6)+`<g transform="translate(210 144) rotate(-18)">${rc(-4,-11,12,22,3,'#8E98B5')}${rc(6,-11,14,22,4,'#F0708E')}</g>`
   +pt('M134 196 h38 l-4 32 h-30Z','#9CB9E0')+el(153,196,19,5,'#F0708E')+ln('M134 198 q19 -28 38 0','#7C9DCB',3),
 present: rc(0,0,360,240,0,'#FFDCC8')+rc(0,204,360,36,0,'#F3BFA5')+rc(158,26,178,128,10,'#C08F6F')+rc(166,34,162,112,6,'#fff')+ln('M184 128 h126 M184 128 v-76','#B9A9B8',3)+rc(196,100,20,28,3,'#9CB9E0')+rc(226,86,20,42,3,'#FFD46B')+rc(256,70,20,58,3,'#B4DE9F')+rc(286,54,20,74,3,'#F0708E')+ln('M190 154 l-14 52 M304 154 l14 52','#C08F6F',7)
   +pet('penguin',{x:98,y:218,s:1.22,flip:-1,arms:[[-23,-36,28],[23,-36,-28]]})+`<g transform="translate(98 218) scale(1.22)">${el(33,-46,7.5,14,'#7C9DCB',62)}</g>`+ln('M144 158 L192 116','#8A5A45',4)
});
UI.trophy = '<path class="t" d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 6H4a3.500 3.500 0 0 0 3.500 4M17 6h3a3.500 3.500 0 0 1-3.500 4M12 15v4M8.500 20h7"/>';
UI.sfx = '<path class="t" d="M9 17.500V5.500l10-2v12"/><ellipse class="t" cx="6.500" cy="17.500" rx="2.500" ry="2.200"/><ellipse class="t" cx="16.500" cy="15.500" rx="2.500" ry="2.200"/>';
UI.mute = UI.sfx + '<path d="M3 3l18 18"/>';
// Ngôi sao có mặt cười. on = đã đạt
const STAR_D = 'M0 -34 L10.500 -13.500 L33 -10.200 L16.700 5.700 L20.500 28 L0 17.500 L-20.500 28 L-16.700 5.700 L-33 -10.200 L-10.500 -13.500Z';
const starFace = on => `<svg viewBox="-46 -46 92 88" aria-hidden="true"><path d="${STAR_D}" transform="translate(0 3)" fill="${on?'#E79A2E':'#D9C3DE'}" stroke="${on?'#E79A2E':'#D9C3DE'}" stroke-width="15" stroke-linejoin="round"/><path d="${STAR_D}" fill="${on?'#FFCB45':'#F3E6F5'}" stroke="${on?'#FFCB45':'#F3E6F5'}" stroke-width="15" stroke-linejoin="round"/>${on ? el(-14,-20,10,5,'#FFE79C',-38)+el(-9,-2,3.4,4.2,PLUM)+el(9,-2,3.4,4.2,PLUM)+el(-8,-3.6,1.2,1.2,'#fff')+el(10,-3.6,1.2,1.2,'#fff')+el(-17,5,4.4,2.8,'#FF9C8A')+el(17,5,4.4,2.8,'#FF9C8A')+ln('M-4 5 q4 5 8 0',PLUM,2.6) : ''}</svg>`;
const mini3 = n => `<span class="mini3" aria-label="${n} trên 3 sao">${[1,2,3].map(i => `<svg viewBox="-42 -42 84 80" aria-hidden="true"><path d="${STAR_D}" fill="${i<=n?'#F9B934':'#fff'}" stroke="${i<=n?'#F9B934':'#D9BFD3'}" stroke-width="12" stroke-linejoin="round"/></svg>`).join('')}</span>`;
