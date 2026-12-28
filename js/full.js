// Ba đề đầy đủ 200 câu. Phần chữ nằm ở full1.js, full2.js, full3.js; tệp này có tranh Part 1 và cách đọc phần chữ đó.
const FULL_RAW = {};
// Ảnh thật cho Part 1: lấy từ bộ Open Images, giấy phép CC BY 2.0, chỉ thu nhỏ, không chỉnh sửa người trong ảnh. tên tệp: [tác giả, trang gốc]
const PHOTOS = {
 quet: ["Decorative Concrete Kingdom", "https://www.flickr.com/photos/decorativeconcrete/5625912953"],
 laysach: ["Joe Crawford", "https://www.flickr.com/photos/artlung/1625328"],
 dauebep: ["Emanuele Spies", "https://www.flickr.com/photos/eumanuxa/5018513409"],
 xedap: ["Jon Worth", "https://www.flickr.com/photos/83015819@N00/20174786236"],
 phonghop: ["Derek Hatfield", "https://www.flickr.com/photos/loimere/1175626415/"],
 gatau: ["Chris Walsh", "https://www.flickr.com/photos/10844205@N00/9704496110"],
 vanphong: ["Ged Carroll", "https://www.flickr.com/photos/renaissancechambara/14288509197"],
 bucnoi: ["零時 政府", "https://www.flickr.com/photos/g0v/17031718088"],
 chotraicay: ["Doc Searls", "https://www.flickr.com/photos/docsearls/5931350919"],
 thuyettrinh: ["Eva Blue", "https://www.flickr.com/photos/evablue/5738800135"],
 xuong: ["Tim Green", "https://www.flickr.com/photos/atoach/2508867279"],
 thangphong: ["presentattempt", "https://www.flickr.com/photos/presentattempt/422537804"],
 daubep: ["Brian Snelson", "https://www.flickr.com/photos/exfordy/364764349"],
 phongthinghiem: ["Elmira College", "https://www.flickr.com/photos/elmiracollege/4812713072"],
 treothang: ["Steven Depolo", "https://www.flickr.com/photos/stevendepolo/9237411956"],
 sanga: ["克年 三沢", "https://www.flickr.com/photos/misawakatsutoshi/5972331308"],
 chainuoc: ["Roy Munson", "https://www.flickr.com/photos/kleqster/6089711923"],
 letan: ["EG Focus", "https://www.flickr.com/photos/egfocus/6429921781"],
 bepnha: ["Kyle Greenberg", "https://www.flickr.com/photos/bunsky/8800517807"],
 nhomlaptop: ["Centre for E-Government Danube University Krems", "https://www.flickr.com/photos/e-governance/11121818035"],
 chotroi: ["Bex Walton", "https://www.flickr.com/photos/bexwalton/19995383694"],
 saprau: ["Ken Ratcliff", "https://www.flickr.com/photos/kenspix/19263579718"],
 bantiec: ["Robert Freiberger", "https://www.flickr.com/photos/robscomputer/4744449645"],
 quaybanh: ["kay yamagishi", "https://www.flickr.com/photos/128838346@N03/15148336183"],
 ongnghiem: ["UnB Agência", "https://www.flickr.com/photos/unb_agencia/14803329582"],
 xerac: ["Municipalidad de Miraflores", "https://www.flickr.com/photos/munimiraflores/11715267326"],
 cheothuyen: ["UKBERRI.NET Uribe Kosta eta Erandioko agerkari digitala", "https://www.flickr.com/photos/www_ukberri_net/4477992804"],
 xeday: ["Badroe Zaman", "https://www.flickr.com/photos/gadulz/6024396477"],
 xelan: ["Kai Hendry", "https://www.flickr.com/photos/hendry/2392073254"],
 kesach: ["Jo Guldi", "https://www.flickr.com/photos/landschaft/434093439"],
};
const FULL_P1 = {
1: `
quet|He's cleaning the floor.|He's painting the wall.|He's carrying a ladder.|He's opening a window.|Anh ấy đang đẩy cây lau trên sàn. Có bức tường nhưng anh ấy không sơn, và không có thang hay cửa sổ.|Anh ấy đang lau sàn.|Anh ấy đang sơn tường.|Anh ấy đang khiêng thang.|Anh ấy đang mở cửa sổ.
laysach|She's reaching for a book.|She's writing in a notebook.|She's paying for some books.|She's putting on a jacket.|Tay cô ấy đưa lên quyển sách trên kệ. \`Putting on\` là đang mặc vào, còn cô ấy đã mặc áo sẵn.|Cô ấy đang với tay lấy sách.|Cô ấy đang viết vào sổ.|Cô ấy đang trả tiền sách.|Cô ấy đang mặc áo khoác vào.
dauebep|They're preparing some food.|They're washing the dishes.|They're setting a table.|They're sitting in a restaurant.|Ba người mặc áo đầu bếp đang đứng nấu bên bếp, không rửa chén và không ngồi.|Họ đang chuẩn bị đồ ăn.|Họ đang rửa chén.|Họ đang dọn bàn ăn.|Họ đang ngồi trong nhà hàng.
xedap|Some bicycles are parked next to each other.|Some people are riding bicycles.|A bicycle is being repaired.|A bicycle is lying on the ground.|Mấy chiếc xe dựng cạnh nhau, trong ảnh không có ai. \`Is being repaired\` cần có người đang sửa.|Mấy chiếc xe đạp được dựng cạnh nhau.|Vài người đang đạp xe.|Một chiếc xe đang được sửa.|Một chiếc xe nằm dưới đất.
phonghop|Some chairs have been placed around the tables.|Some people are leaving the room.|The chairs are being stacked against a wall.|The tables are being cleaned.|Phòng không có người nên các câu có \`are being\` (đang được làm) đều sai. Ghế đã đặt sẵn quanh bàn.|Ghế đã được đặt quanh các bàn.|Vài người đang rời phòng.|Ghế đang được xếp chồng sát tường.|Bàn đang được lau.
gatau|There are people beside a train.|Passengers are sitting on the train tracks.|A train is crossing a bridge.|The platform is empty.|Bên trái đoàn tàu có rất đông người, nên sân ga không trống.|Có nhiều người bên cạnh đoàn tàu.|Hành khách đang ngồi trên đường ray.|Đoàn tàu đang qua cầu.|Sân ga trống không.`,
2: `
vanphong|He's sitting in front of a computer.|He's plugging in a monitor.|He's standing next to a window.|He's typing on a phone.|Anh ấy ngồi sau bàn có màn hình máy tính. Điện thoại nằm trên bàn, anh ấy không cầm.|Anh ấy đang ngồi trước máy tính.|Anh ấy đang cắm điện màn hình.|Anh ấy đang đứng cạnh cửa sổ.|Anh ấy đang gõ trên điện thoại.
bucnoi|A woman is speaking into a microphone.|A woman is handing out papers.|A man is walking toward the door.|They're moving a desk.|Cô gái cầm micro trước miệng. Người đàn ông đứng yên sau bục.|Một phụ nữ đang nói vào micro.|Một phụ nữ đang phát giấy.|Một người đàn ông đang đi ra cửa.|Họ đang dời cái bàn.
chotraicay|Fresh fruit is on display.|Fruit is being picked from trees.|A customer is pushing a cart.|The market stall is empty.|Trái cây bày đầy sạp. Người ta đang mua ở chợ, không phải hái trên cây.|Trái cây tươi được bày bán.|Trái cây đang được hái trên cây.|Một khách đang đẩy xe hàng.|Sạp chợ trống không.
thuyettrinh|Some people are listening to a speaker.|Some people are shaking hands.|A man is hanging a picture.|The audience is standing up.|Người đàn ông áo trắng đứng nói, những người khác ngồi nghe. Khán giả không đứng dậy.|Vài người đang nghe diễn giả nói.|Vài người đang bắt tay.|Một người đàn ông đang treo tranh.|Khán giả đang đứng dậy.
xuong|Some boats are lined up near the grass.|People are getting into the boats.|The boats are being painted.|A boat is passing under a bridge.|Mấy chiếc xuồng nằm sát nhau cạnh bãi cỏ, không có ai. \`Are being painted\` cần có người đang sơn.|Mấy chiếc xuồng xếp hàng gần bãi cỏ.|Người ta đang bước xuống xuồng.|Mấy chiếc xuồng đang được sơn.|Một chiếc xuồng đang qua dưới cầu.
thangphong|Two ladders have been left standing in the room.|A man is climbing a ladder.|The shelves are full of books.|The floor is covered with a carpet.|Hai cái thang đứng giữa phòng, không ai trèo. Kệ bên trái trống, sàn gỗ không trải thảm.|Hai cái thang được để đứng trong phòng.|Một người đàn ông đang trèo thang.|Các kệ đầy sách.|Sàn được trải thảm.`,
3: `
daubep|He's cooking at a stove.|He's removing his hat.|He's ordering from a menu.|He's sweeping the kitchen floor.|Anh ấy nghiêng chảo trên bếp. Mũ vẫn đội trên đầu, \`removing\` là đang cởi ra.|Anh ấy đang nấu ở bếp.|Anh ấy đang cởi mũ.|Anh ấy đang gọi món từ thực đơn.|Anh ấy đang quét sàn bếp.
phongthinghiem|She's working in a laboratory.|She's looking out a window.|She's putting bottles in a box.|She's washing her hands.|Cô ấy mặc áo trắng, tay cầm dụng cụ, quanh bàn có nhiều lọ. Đó là phòng thí nghiệm.|Cô ấy đang làm việc trong phòng thí nghiệm.|Cô ấy đang nhìn ra cửa sổ.|Cô ấy đang bỏ chai vào thùng.|Cô ấy đang rửa tay.
treothang|Someone is standing on a ladder.|Someone is closing a window.|A ladder is lying on the grass.|A tree is being cut down.|Có người đứng trên thang dựa vào tường nhà. Cửa sổ và cái cây có trong ảnh nhưng không ai đụng tới.|Có người đang đứng trên thang.|Có người đang đóng cửa sổ.|Cái thang nằm trên cỏ.|Một cái cây đang bị chặt.
sanga|Some travelers are walking along a platform.|Some passengers are reading newspapers.|The train doors are being painted.|Suitcases are piled up on the floor.|Mấy người kéo hành lý đi dọc sân ga bên cạnh tàu. Va li không chất đống.|Vài hành khách đang đi dọc sân ga.|Vài hành khách đang đọc báo.|Cửa tàu đang được sơn.|Va li chất đống trên sàn.
chainuoc|Bottles have been arranged on shelves.|Someone is drinking from a bottle.|The shelves are being emptied.|Bottles are being loaded onto a truck.|Các chai đã được xếp ngay ngắn. Không có người nên hai câu \`are being\` đều sai.|Các chai được xếp trên kệ.|Có người đang uống nước từ chai.|Các kệ đang được dọn trống.|Các chai đang được chất lên xe tải.
letan|A woman is seated behind a counter.|Some customers are waiting in line.|A plant is being watered.|A woman is arranging some chairs.|Cô ấy ngồi sau quầy lễ tân. Có chậu cây nhưng không ai tưới, và không có khách.|Một phụ nữ ngồi sau quầy.|Vài khách đang xếp hàng.|Một chậu cây đang được tưới.|Một phụ nữ đang xếp ghế.`,
// 12 câu cho bài luyện Part 1 với ảnh thật
0: `
bepnha|A kettle has been left on the stove.|Someone is washing the dishes.|The cabinets are being installed.|The sink is full of flowers.|Trên bếp có cái ấm. Bếp không có người nên câu "đang rửa" và "đang được lắp" đều sai.|Cái ấm được để trên bếp.|Có người đang rửa chén.|Tủ bếp đang được lắp.|Bồn rửa đầy hoa.
nhomlaptop|There are laptop computers on the table.|They're standing in a circle.|A woman is closing her bag.|They're carrying the table outside.|Trên bàn có máy tính xách tay. Mọi người ngồi thành hàng, không đứng.|Có máy tính xách tay trên bàn.|Họ đang đứng thành vòng tròn.|Một phụ nữ đang đóng túi.|Họ đang khiêng bàn ra ngoài.
chotroi|Items are being sold outdoors.|The goods are being packed into a truck.|A shop window is being cleaned.|The street is covered with snow.|Đồ cũ bày trên bàn dưới mái bạt ngoài trời.|Hàng được bán ngoài trời.|Hàng đang được chất lên xe tải.|Cửa kính tiệm đang được lau.|Con đường phủ đầy tuyết.
saprau|Some vegetables are displayed in baskets.|Some vegetables are being cooked.|A man is folding an umbrella.|A man is planting vegetables in a field.|Rau củ nằm trong các rổ. Có cây dù lớn nhưng không ai gấp lại.|Rau củ được bày trong các rổ.|Rau củ đang được nấu.|Một người đàn ông đang gấp dù.|Một người đàn ông đang trồng rau ngoài đồng.
bantiec|The table has been set for a meal.|The guests are being served dessert.|A waiter is pouring water.|The glasses have been stacked in a sink.|Trên bàn có sẵn đĩa, khăn và ly. Quanh bàn chưa có ai ngồi ăn.|Bàn đã được dọn sẵn cho bữa ăn.|Khách đang được phục vụ món tráng miệng.|Phục vụ đang rót nước.|Ly được xếp chồng trong bồn rửa.
quaybanh|Food is on display in a glass case.|A customer is paying at the counter.|The lights are being replaced.|Chairs are stacked on the tables.|Tủ kính bày bánh và đồ uống. Không có khách trong ảnh.|Đồ ăn được bày trong tủ kính.|Một khách đang trả tiền ở quầy.|Đèn đang được thay.|Ghế được xếp chồng trên bàn.
ongnghiem|He's holding up a glass tube.|He's taking off his glasses.|He's writing on a whiteboard.|He's drinking from a glass.|Tay anh ấy giơ ống thủy tinh lên nhìn. Kính bảo hộ vẫn đeo trên mắt.|Anh ấy đang giơ một ống thủy tinh lên.|Anh ấy đang tháo kính.|Anh ấy đang viết lên bảng.|Anh ấy đang uống nước từ ly.
xerac|A worker is standing behind a truck.|A truck is being washed.|A driver is getting into a car.|Workers are building a wall.|Người công nhân áo xám quần xanh đứng ngay sau xe tải.|Một công nhân đang đứng sau xe tải.|Chiếc xe tải đang được rửa.|Tài xế đang bước vào xe hơi.|Công nhân đang xây tường.
cheothuyen|They're rowing a boat.|They're swimming in a lake.|They're fishing from a pier.|They're tying a boat to a dock.|Mọi người ngồi trên thuyền, tay cầm mái chèo.|Họ đang chèo thuyền.|Họ đang bơi trong hồ.|Họ đang câu cá trên cầu tàu.|Họ đang buộc thuyền vào bến.
xeday|A man is moving a cart along the street.|A man is selling clothes in a shop.|A man is changing a tire.|A man is parking a bicycle.|Người đàn ông đang kéo chiếc xe bán hàng trên đường. Xe có bánh nhưng anh ấy không thay bánh.|Một người đàn ông đang kéo xe hàng trên đường.|Một người đàn ông đang bán quần áo trong tiệm.|Một người đàn ông đang thay lốp.|Một người đàn ông đang đỗ xe đạp.
xelan|A man is being pushed in a wheelchair.|A man is sitting on a bench.|They're jogging on a path.|They're raking some leaves.|Ông lớn tuổi ngồi xe lăn, người phía sau đẩy. \`Is being pushed\` là đang được đẩy.|Một người đàn ông đang được đẩy trên xe lăn.|Một người đàn ông đang ngồi trên ghế dài.|Họ đang chạy bộ trên đường mòn.|Họ đang cào lá.
kesach|Books fill the shelves on both sides.|The shelves are being moved.|Boxes are blocking the aisle.|A sign is being hung from the ceiling.|Hai bên lối đi là kệ đầy sách. Cuối lối đi có một người ngồi xổm, không có thùng nào chắn đường.|Sách đầy các kệ ở hai bên.|Các kệ đang được dời đi.|Thùng hàng đang chắn lối đi.|Một tấm bảng đang được treo lên trần.`};

const FULL = {}, FULLN = [1, 2, 3];
const photoRow = l => { const [img, a, b, c, d, ex, ...vi] = l.split('|'); return {img: 'anh:' + img, o: [a, b, c, d], ex, vi: vi[0], vis: vi}; };
FULL_P1[0].trim().split('\n').forEach(l => P1.push(photoRow(l)));
function readFull(n) { // đọc phần chữ của một đề thành câu hỏi
  if (FULL[n]) return FULL[n];
  const R = FULL_RAW[n], rows = s => s.trim().split('\n').map(l => l.split('|')), groups = s => s.trim().split(/\n(?=@)/).map(g => g.split('\n'));
  const talk = g => { // hội thoại và bài nói
    const [t, voice, gr] = g[0].slice(1).split('|'), lines = [], q = [];
    for (const l of g.slice(1)) { if (l[0] === '?') { const [ask, a, b, c, d, ex, vi] = l.slice(2).split('|'); q.push([ask, [a, b, c, d], ex, vi]); } else { const [, who, rest] = l.match(/^([WM]2?): (.*)$/), [en, vi] = rest.split('|'); lines.push([who, en, vi]); } }
    return {t, voice, lines, q, graph: gr ? gr.replace(/^g: /, '').split('~~').map(r => r.split('~')) : null};
  };
  const text = (g, six) => { // bài đọc: một hoặc nhiều văn bản
    const [kind, t] = g[0].slice(1).split('|'), docs = [{k: kind, x: []}], q = []; let vi = '';
    for (const l of g.slice(1)) {
      if (l.startsWith('==')) docs.push({k: l.slice(2), x: []});
      else if (l.startsWith('vi: ')) vi = l.slice(4);
      else if (l.startsWith('? ')) { const c = l.slice(2).split('|'); q.push(six ? [c.slice(0, 4), c[4]] : [c[0], c.slice(1, 5), c[5], c[6]]); }
      else docs.at(-1).x.push(l);
    }
    if (docs.length > 1) docs[0].k = {Email:'Email', Review:'Bài đánh giá'}[kind] || (/^(Ba văn bản|Quảng cáo|Thông báo|Lịch trình|Hóa đơn)/.test(kind) ? kind.replace(/ và email$/, '').replace('Ba văn bản', 'Văn bản 1') : kind);
    return {kind, t, docs: docs.map((d, i) => ({k: i && kind === 'Ba văn bản' ? `Văn bản ${i+1}` : d.k, x: d.x.join('\n').trim()})), vi, q};
  };
  return FULL[n] = {
    p1: FULL_P1[n].trim().split('\n').map(photoRow),
    p2: rows(R.p2).map(([q, a, b, c, ex, vi]) => [q, [a, b, c], ex, vi]),
    p3: groups(R.p3).map(talk), p4: groups(R.p4).map(talk),
    p5: rows(R.p5).map(([s, a, b, c, d, ex, vi]) => [s, [a, b, c, d], ex, vi]),
    p6: groups(R.p6).map(g => text(g, true)), p7: groups(R.p7).map(g => text(g))
  };
}
