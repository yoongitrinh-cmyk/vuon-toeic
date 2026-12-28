// Phân vai giọng đọc. Trang và công cụ tạo âm thanh (cong-cu/) dùng chung tệp này nên luôn khớp nhau.
const VOX = { // mã: [vùng, giới]
 a:['Mỹ','nữ'], b:['Mỹ','nữ'], c:['Mỹ','nam'], d:['Mỹ','nam'],
 e:['Anh','nữ'], f:['Anh','nữ'], g:['Anh','nam'], h:['Anh','nam'],
 i:['Canada','nữ'], k:['Canada','nam'], m:['Úc','nam'], n:['Úc','nam']
};
const CAST = {us: {W: 'aib', M: 'ckd'}, uk: {W: 'ef', M: 'mgnh'}}; // Canada đi với Mỹ, Úc đi với Anh vì nghe gần nhau hơn
const DUO = ['ce','am','gi','bk','df','ec','na','ig','kb','fd','ah','ei']; // người hỏi và người trả lời trong Part 2
const FULL_TALK = [[/tin nhắn/i,'telephone message'],[/thông báo/i,'announcement'],[/quảng cáo/i,'advertisement'],[/podcast/i,'podcast'],[/bản tin/i,'news report'],[/giới thiệu/i,'introduction'],[/họp|kết quả/i,'excerpt from a meeting']];
const vHash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
// mỗi câu, mỗi đoạn nghe luôn được đọc bởi cùng một giọng dù mở lại bao nhiêu lần
const vox1 = i => 'ceakbmdgifnh'[i % 12];
const voxWho = (hint, i) => { const p = CAST[hint] || CAST[i % 3 === 1 ? 'uk' : 'us']; return {W: p.W[i % p.W.length], W2: p.W[(i + 1) % p.W.length], M: p.M[i % p.M.length], M2: p.M[(i + 1) % p.M.length]}; };
const talkIntro = (g, a, b, p) => `Questions ${a} through ${b} refer to the following ${p === 3 ? 'conversation' + (new Set(g.lines.map(l => l[0])).size > 2 ? ' with three speakers' : '') : (FULL_TALK.find(x => x[0].test(g.t)) || [0,'talk'])[1]}${g.graph ? ' and table' : ''}.`;
// Người thật đọc cùng một câu bằng bốn giọng: bản thu của VCTK Corpus (Đại học Edinburgh), giấy phép CC BY 4.0
const NGUOI = {
 my: {vi: 'Mỹ', l: [['p294','nữ'],['p360','nam']], d: 'Âm r đọc rõ ở mọi chỗ (**store**, **red**). Âm t giữa hai nguyên âm nghe gần như d.'},
 anh: {vi: 'Anh', l: [['p231','nữ'],['p258','nam']], d: 'Âm r cuối từ thường không đọc (**store** nghe như "sto"). Từ **ask** đọc với âm a dài /ɑː/ ở miền Nam nước Anh.'},
 uc: {vi: 'Úc', l: [['p326','nam'],['p374','nam']], d: 'Âm r cuối từ cũng không đọc, giống giọng Anh. Âm /eɪ/ trong **snake** nghe hơi ngả về "ai".'},
 ca: {vi: 'Canada', l: [['p303','nữ'],['p316','nam']], d: 'Rất gần giọng Mỹ, âm r đọc rõ. Từ có /aʊ/ như **about**, **out** nghe khác một chút.'}
};
const CAU = [['Please call Stella.','Làm ơn gọi cho Stella.'],['Ask her to bring these things with her from the store.','Bảo cô ấy mang những thứ này từ cửa hàng về.'],['We also need a small plastic snake and a big toy frog for the kids.','Chúng ta cũng cần một con rắn nhựa nhỏ và một con ếch đồ chơi lớn cho bọn trẻ.'],['She can scoop these things into three red bags, and we will go meet her Wednesday at the train station.','Cô ấy có thể xúc những thứ này vào ba cái túi đỏ, và thứ Tư chúng ta sẽ ra ga tàu gặp cô ấy.'],['The rainbow is a division of white light into many beautiful colors.','Cầu vồng là ánh sáng trắng tách thành nhiều màu đẹp.'],['People look, but no one ever finds it.','Người ta tìm, nhưng chẳng ai tìm thấy nó.'],['When the sunlight strikes raindrops in the air, they act as a prism and form a rainbow.','Khi ánh nắng chiếu vào hạt mưa trong không khí, chúng giống như lăng kính và tạo thành cầu vồng.'],['Throughout the centuries people have explained the rainbow in various ways.','Qua nhiều thế kỷ, người ta giải thích cầu vồng theo nhiều cách.'],['Many complicated ideas about the rainbow have been formed.','Đã có nhiều ý tưởng phức tạp về cầu vồng.'],['When a man looks for something beyond his reach, his friends say he is looking for the pot of gold at the end of the rainbow.','Khi một người tìm thứ ngoài tầm với, bạn bè nói anh ấy đang tìm hũ vàng cuối cầu vồng.']];
