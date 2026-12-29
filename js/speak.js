// Nội dung phần Luyện nói. Câu sai và bài làm dở được lưu theo VỊ TRÍ, nên chỉ thêm mới ở CUỐI mỗi mảng, đừng chèn, xóa hay đổi thứ tự.

// Bài luyện âm có chấm điểm, đi theo các bài phát âm. Mỗi dòng: từ hoặc câu|nghĩa|phiên âm (bỏ trống thì trang tự lấy từ từ điển)
const DRILLS = Object.fromEntries(Object.entries({
tone:`Is the bank open?|Ngân hàng có mở cửa không? (lên giọng)
Where is the bank?|Ngân hàng ở đâu? (xuống giọng)
Do you need help?|Bạn cần giúp không? (lên giọng)
When does it start?|Khi nào bắt đầu? (xuống giọng)
Are you ready?|Bạn sẵn sàng chưa? (lên giọng)
The meeting is at ten.|Cuộc họp lúc mười giờ. (xuống giọng)
Can you hear me?|Bạn nghe tôi nói không? (lên giọng)
How much is it?|Cái này bao nhiêu tiền? (xuống giọng)
I need a new laptop.|Tôi cần một máy tính xách tay mới. (nhấn NEW, LAPTOP)
When you arrive, please call me.|Khi đến nơi, xin gọi cho tôi. (nghỉ sau arrive)`,
weak:`about|khoảng; về|əˈbaʊt
support|hỗ trợ|səˈpɔːrt
climb|leo, trèo|klaɪm
listen|nghe|ˈlɪsən
receipt|biên nhận|rɪˈsiːt
answer|câu trả lời|ˈænsər
A cup of tea, please.|Cho tôi một tách trà. (of đọc nhẹ)
I can help you.|Tôi giúp bạn được. (can đọc nhẹ)
I can't come today.|Hôm nay tôi không đến được. (can't đọc rõ)
Please sign the receipt.|Vui lòng ký vào biên nhận. (g và p câm)`,
alphabet:`TV|ti vi|ˌtiːˈviː
ID card|thẻ căn cước, thẻ nhân viên|ˌaɪˈdiː kɑːrd
ATM|máy rút tiền|ˌeɪ tiː ˈem
PC|máy tính cá nhân|ˌpiːˈsiː
CEO|giám đốc điều hành|ˌsiː iː ˈoʊ
VIP|khách quan trọng|ˌviː aɪ ˈpiː
USB|cổng USB|ˌjuː es ˈbiː
HR|phòng nhân sự|ˌeɪtʃ ˈɑːr
How do you spell your name?|Tên bạn đánh vần thế nào?
My name is Anna.|Tôi tên là Anna.`,
'short-long':`sheep|con cừu
ship|con tàu
leave|rời đi
live|sống
seat|chỗ ngồi
sit|ngồi
food|thức ăn
good|tốt
Please sit in this seat.|Mời bạn ngồi vào ghế này.
The food is really good.|Món ăn ngon thật.`,
'e-ae-uh':`bed|giường
bad|tệ
men|những người đàn ông
man|người đàn ông
bag|cái túi
cup|cái tách
lunch|bữa trưa
job|công việc
The man has a black bag.|Người đàn ông có một cái túi đen.
We have lunch on the bus.|Chúng tôi ăn trưa trên xe buýt.`,
diphthong:`day|ngày
late|muộn
price|giá
phone|điện thoại
open|mở
house|ngôi nhà
join|tham gia
table|cái bàn
My phone is on the table.|Điện thoại của tôi ở trên bàn.
What is the price of this house?|Giá ngôi nhà này là bao nhiêu?`,
consonant:`think|nghĩ
three|số ba
this|cái này
mother|mẹ
she|cô ấy
shop|cửa hàng
chair|cái ghế
manager|quản lý|ˈmænɪdʒər
I think she is busy.|Tôi nghĩ cô ấy đang bận.
There are three chairs in this room.|Có ba cái ghế trong phòng này.`,
ending:`nice|tốt đẹp
night|ban đêm
nine|số chín
knife|con dao
work|làm việc
help|giúp đỡ
like|thích
desk|bàn làm việc
I like this desk.|Tôi thích cái bàn này.
Please check the list.|Vui lòng kiểm tra danh sách.`,
's-ed':`books|những quyển sách
opens|mở
watches|xem; những chiếc đồng hồ|ˈwɑːtʃɪz
boxes|những cái hộp|ˈbɑːksɪz
worked|đã làm việc
called|đã gọi
wanted|đã muốn|ˈwɑːntɪd
finished|đã hoàn thành|ˈfɪnɪʃt
She works in an office.|Cô ấy làm việc trong văn phòng.
He called me and asked for help.|Anh ấy gọi tôi và nhờ giúp.`,
stress:`manager|quản lý|ˈmænɪdʒər
hotel|khách sạn|hoʊˈtel
computer|máy tính|kəmˈpjuːtər
information|thông tin|ˌɪnfərˈmeɪʃən
important|quan trọng|ɪmˈpɔːrtənt
tomorrow|ngày mai|təˈmɑːroʊ
station|nhà ga|ˈsteɪʃən
Turn it on.|Bật nó lên.
Check in at the desk.|Làm thủ tục ở quầy.
Can I have it?|Cho tôi cái đó được không?`
}).map(([k, v]) => [k, v.split('\n').map(l => { const [en, vi, ipa] = l.split('|'); return {en, vi, ipa}; })]));

// Các dạng bài TOEIC Speaking
const TALKS = {
 1:{vi:'Đọc to đoạn văn', en:'Read a text aloud', q:'Câu 1–2', sets:4, c:'sky', d:'Đọc to một thông báo, quảng cáo hoặc tin nhắn. Đề thật cho 45 giây xem trước và 45 giây để đọc.', how:'Đọc rõ từng cụm, nghỉ nhẹ ở dấu phẩy và dấu chấm. Chậm mà rõ tốt hơn nhanh mà nuốt chữ.'},
 2:{vi:'Tả tranh', en:'Describe a picture', q:'Câu 3–4', sets:4, c:'mint', d:'Nhìn tranh và nói những gì bạn thấy: ai, đang làm gì, ở đâu, xung quanh có gì.', how:'Mở đầu bằng `In this picture, I can see...`, rồi tả hành động bằng `is` + V-ing, sau đó tả đồ vật bằng `There is` hoặc `There are`.'},
 3:{vi:'Trả lời câu hỏi', en:'Respond to questions', q:'Câu 5–7', sets:4, c:'butter', d:'Trả lời ba câu hỏi về chuyện hằng ngày. Đề thật cho 15 giây với câu ngắn và 30 giây với câu dài.', how:'Dùng lại chữ trong câu hỏi để mở đầu câu trả lời, rồi thêm một chi tiết nữa.'},
 4:{vi:'Trả lời theo bảng thông tin', en:'Respond using information provided', q:'Câu 8–10', sets:2, c:'lilac', d:'Xem một lịch trình rồi trả lời câu hỏi về giờ giấc, địa điểm. Đề thật cho 45 giây xem bảng.', how:'Tìm đúng dòng trong bảng rồi nói thành câu. Giờ thì dùng `at`, ngày thì dùng `on`.'},
 5:{vi:'Nêu ý kiến', en:'Express an opinion', q:'Câu 11', sets:1, c:'peach', d:'Nói bạn chọn bên nào và vì sao. Đề thật cho 45 giây chuẩn bị và 60 giây để nói.', how:'Chọn một bên: `I think...`. Nêu lý do: `because...`. Thêm ví dụ: `For example...`. Chốt lại: `So...`.'}
};

// Đọc to: 0–7 luyện tập, 8–13 đề tuần lẻ, 14 đề mini
const READS = [
{t:'Thông báo họp', x:'Good morning, everyone. Welcome to our office. The meeting starts at ten o\'clock in room five. Please turn off your phone and take a seat. Coffee and tea are on the table. Thank you.', vi:'Chào buổi sáng mọi người. Chào mừng đến văn phòng của chúng tôi. Cuộc họp bắt đầu lúc mười giờ ở phòng số năm. Vui lòng tắt điện thoại và ngồi vào chỗ. Cà phê và trà ở trên bàn. Xin cảm ơn.'},
{t:'Quảng cáo cửa hàng', x:'Are you looking for a new bag? Come to Green Shop this weekend. All bags and shoes are on sale. We are open every day from nine to six. Our friendly staff will be happy to help you. See you soon!', vi:'Bạn đang tìm một chiếc túi mới? Hãy đến Green Shop cuối tuần này. Tất cả túi và giày đang giảm giá. Chúng tôi mở cửa mỗi ngày từ chín giờ đến sáu giờ. Nhân viên thân thiện sẽ sẵn lòng giúp bạn. Hẹn sớm gặp bạn!'},
{t:'Tin nhắn thoại của khách sạn', x:'Hello, this is Anna from City Hotel. I am calling about your booking. Your room is ready, and breakfast is free. Please bring your passport when you check in. If you have any questions, please call me back. Thank you.', vi:'Xin chào, tôi là Anna từ khách sạn City. Tôi gọi về việc đặt phòng của bạn. Phòng đã sẵn sàng và bữa sáng miễn phí. Vui lòng mang hộ chiếu khi nhận phòng. Nếu có câu hỏi, hãy gọi lại cho tôi. Xin cảm ơn.'},
{t:'Thông báo ở sân bay', x:'Attention, please. The flight to London is late today because of the weather. The new departure time is seven thirty. Please wait near gate four. We are sorry for the delay, and we thank you for your patience.', vi:'Xin chú ý. Chuyến bay đi London hôm nay bị trễ vì thời tiết. Giờ khởi hành mới là bảy giờ ba mươi. Vui lòng đợi gần cổng số bốn. Chúng tôi xin lỗi vì sự chậm trễ và cảm ơn sự kiên nhẫn của quý khách.'},
{t:'Giới thiệu quản lý mới', x:'Please welcome our new manager, David Brown. He worked at a large bank for eight years. David will lead the sales team and train new employees. His office is on the third floor. Please stop by and say hello to him.', vi:'Xin chào đón quản lý mới của chúng ta, David Brown. Anh ấy đã làm ở một ngân hàng lớn trong tám năm. David sẽ dẫn dắt nhóm bán hàng và đào tạo nhân viên mới. Văn phòng anh ấy ở tầng ba. Hãy ghé qua chào anh ấy nhé.'},
{t:'Quảng cáo nhà hàng', x:'Do you love fresh food? Visit River Restaurant tonight. Our chef cooks fish, chicken, and vegetables every day. Children under five eat for free. We have a quiet garden and a beautiful view. Call us now to book a table.', vi:'Bạn thích món ăn tươi ngon? Hãy ghé nhà hàng River tối nay. Đầu bếp của chúng tôi nấu cá, gà và rau mỗi ngày. Trẻ dưới năm tuổi ăn miễn phí. Chúng tôi có khu vườn yên tĩnh và cảnh đẹp. Gọi ngay để đặt bàn.'},
{t:'Thông báo thang máy hỏng', x:'Attention, all employees. The elevator in our building is broken, so please use the stairs today. A technician will repair it this afternoon. The elevator will work again tomorrow morning. We are sorry for the trouble. Thank you for your help.', vi:'Toàn thể nhân viên chú ý. Thang máy trong tòa nhà bị hỏng, nên hôm nay vui lòng dùng cầu thang bộ. Kỹ thuật viên sẽ sửa chiều nay. Thang máy sẽ chạy lại vào sáng mai. Xin lỗi vì sự bất tiện. Cảm ơn mọi người.'},
{t:'Bản tin buổi sáng', x:'This is the morning news. The city will open a new library next month. It has a large reading room, fast internet, and a small coffee shop. The library will be open every day, and everyone can borrow books for free.', vi:'Đây là bản tin buổi sáng. Thành phố sẽ mở thư viện mới vào tháng tới. Thư viện có phòng đọc lớn, mạng nhanh và một quán cà phê nhỏ. Thư viện mở cửa mỗi ngày và mọi người đều được mượn sách miễn phí.'},
{t:'Tự giới thiệu', x:'Hello, everyone. My name is Anna. I am a new student here. I live near the school with my family. I like books, music, and coffee. I am very happy to meet you all. Thank you.', vi:'Xin chào mọi người. Tôi tên là Anna. Tôi là học sinh mới ở đây. Tôi sống gần trường cùng gia đình. Tôi thích sách, âm nhạc và cà phê. Tôi rất vui được gặp mọi người. Xin cảm ơn.'},
{t:'Kế hoạch trong ngày', x:'Good morning. Here is the plan for today. We start work at nine o\'clock. We have lunch at twelve. After lunch, we clean the kitchen and open the store. Please come back on time. Thank you, and have a nice day.', vi:'Chào buổi sáng. Đây là kế hoạch hôm nay. Chúng ta bắt đầu làm lúc chín giờ. Ăn trưa lúc mười hai giờ. Sau bữa trưa, chúng ta dọn bếp và mở cửa hàng. Vui lòng quay lại đúng giờ. Cảm ơn và chúc một ngày tốt lành.'},
{t:'Chuyến tham quan thành phố', x:'Welcome to the city bus tour. First, we will visit the old market. Then, we will walk to the park and the museum. The tour takes two hours. Please stay with the group and keep your ticket. Enjoy your trip!', vi:'Chào mừng đến chuyến xe tham quan thành phố. Đầu tiên chúng ta thăm khu chợ cổ. Sau đó đi bộ đến công viên và bảo tàng. Chuyến đi kéo dài hai giờ. Vui lòng đi cùng nhóm và giữ vé. Chúc chuyến đi vui vẻ!'},
{t:'Lời nhắn tự động', x:'Thank you for calling Smart Office. Our office is closed now. We are open from Monday to Friday. Please leave your name, your phone number, and a short message. We will call you back in the morning. Goodbye.', vi:'Cảm ơn bạn đã gọi Smart Office. Văn phòng hiện đã đóng cửa. Chúng tôi mở cửa từ thứ Hai đến thứ Sáu. Vui lòng để lại tên, số điện thoại và lời nhắn ngắn. Chúng tôi sẽ gọi lại vào buổi sáng. Tạm biệt.'},
{t:'Quảng cáo du lịch', x:'Travel with us this summer! We offer cheap flights and comfortable hotels in ten countries. Book before Friday and save twenty percent. Our team can also help you with your passport and insurance. Visit our website today to learn more.', vi:'Hãy du lịch cùng chúng tôi mùa hè này! Chúng tôi có vé máy bay rẻ và khách sạn thoải mái ở mười quốc gia. Đặt trước thứ Sáu để tiết kiệm hai mươi phần trăm. Đội ngũ của chúng tôi cũng giúp bạn làm hộ chiếu và bảo hiểm. Ghé trang web hôm nay để biết thêm.'},
{t:'Thông báo đóng cửa', x:'Attention, shoppers. Our store will close in fifteen minutes. Please bring your items to the front desk and pay now. If you need help with a large order, please ask a member of our staff. Thank you for shopping with us.', vi:'Quý khách chú ý. Cửa hàng sẽ đóng cửa sau mười lăm phút. Vui lòng mang đồ đến quầy phía trước và thanh toán ngay. Nếu cần giúp với đơn hàng lớn, hãy hỏi nhân viên. Cảm ơn quý khách đã mua sắm.'},
{t:'Khai trương nhà máy', x:'Thank you for coming to the opening of our new factory. This building has modern machines and a safe place to work. We plan to hire fifty local workers this year. After my speech, you can take a tour and enjoy some free snacks.', vi:'Cảm ơn quý vị đã đến lễ khai trương nhà máy mới. Tòa nhà có máy móc hiện đại và nơi làm việc an toàn. Chúng tôi dự định tuyển năm mươi công nhân địa phương trong năm nay. Sau bài phát biểu, quý vị có thể đi tham quan và dùng đồ ăn nhẹ miễn phí.'}
];

// Ý cần có trong câu trả lời tự do: [ý bằng tiếng Việt, gợi ý tiếng Anh, mẫu nhận dạng]. need = số ý đủ đạt, min = số từ tối thiểu
// Tả tranh: 0–7 luyện tập, 8–10 đề tuần 2, 6, 10; 11 đề mini
const PICS = [
{img:'laptop', need:3, min:12, ideas:[['Con mèo','a cat','\\bcat'],['đang gõ máy tính','is typing on a laptop','typ(e|ing)|working|using|laptop|computer'],['ngồi ở bàn','is sitting at a desk','desk|table|sit'],['tách cà phê','a cup of coffee','\\bcup|coffee|tea\\b'],['đồng hồ, cửa sổ','a clock, a window','clock|window|wall']], a:'In this picture, I can see a cat. The cat is sitting at a desk and typing on a laptop. There is a cup of coffee on the desk. There is a clock on the wall.', vi:'Trong tranh, tôi thấy một con mèo. Con mèo đang ngồi ở bàn và gõ máy tính. Có một tách cà phê trên bàn. Có đồng hồ trên tường.'},
{img:'coffee', need:3, min:12, ideas:[['Con gấu','a bear','\\bbear'],['đang rót','is pouring','pour|making|holding'],['cà phê','coffee','coffee'],['cái tách trên bàn','a cup on the table','\\bcup|table|counter'],['kệ trên tường','a shelf','shel(f|ves)|wall']], a:'In this picture, I can see a bear in a kitchen. The bear is standing and pouring coffee into a cup. The cup is on the table. There is a shelf on the wall.', vi:'Trong tranh, tôi thấy một con gấu trong bếp. Con gấu đang đứng và rót cà phê vào tách. Cái tách ở trên bàn. Có một cái kệ trên tường.'},
{img:'plants', need:3, min:12, ideas:[['Con thỏ','a rabbit','rabbit|bunny'],['đang tưới','is watering','water'],['cây, hoa','plants, flowers','plant|flower|pots?\\b'],['ba chậu','three pots','three|pots?\\b'],['trời nắng','it is sunny','sun|sky|cloud|weather|outside|garden']], a:'In this picture, I can see a rabbit in a garden. The rabbit is watering some flowers. There are three pots on the ground. The weather is sunny.', vi:'Trong tranh, tôi thấy một con thỏ trong vườn. Con thỏ đang tưới hoa. Có ba cái chậu trên mặt đất. Trời nắng.'},
{img:'bike', need:3, min:12, ideas:[['Con ếch','a frog','frog'],['đang đạp xe','is riding a bicycle','rid(e|ing)|bik(e|ing)|bicycle|cycling'],['xe màu hồng','a pink bike','pink'],['cây','trees','trees?\\b'],['đang cười, vui','is smiling, happy','smil|happy|cloud|sky|park|road|outside']], a:'In this picture, I can see a frog. The frog is riding a pink bicycle in the park. There are two trees behind the frog. It looks very happy.', vi:'Trong tranh, tôi thấy một con ếch. Con ếch đang đạp chiếc xe đạp màu hồng trong công viên. Có hai cái cây phía sau. Trông nó rất vui.'},
{img:'cart', need:3, min:12, ideas:[['Chim cánh cụt','a penguin','penguin|bird'],['đang đẩy xe hàng','is pushing a cart','push|cart'],['ở cửa hàng, siêu thị','in a store','store|shop|market'],['trái cây','some fruit','fruit|apple|orange|banana|food'],['kệ hàng','shelves','shel(f|ves)']], a:'In this picture, I can see a penguin in a store. The penguin is pushing a shopping cart. There is some fruit in the cart. There are many items on the shelves.', vi:'Trong tranh, tôi thấy một chú chim cánh cụt trong cửa hàng. Chú đang đẩy xe mua hàng. Có trái cây trong xe. Có nhiều món hàng trên kệ.'},
{img:'table', need:3, min:12, ideas:[['Con mèo và con gấu','a cat and a bear','\\bcat|\\bbear'],['đang ngồi ở bàn','are sitting at a table','sit|table|chair'],['uống cà phê, trà','are drinking coffee','drink|coffee|tea\\b|\\bcups?\\b'],['bông hoa trên bàn','a flower on the table','flower'],['bức tranh trên tường','a picture on the wall','wall']], a:'In this picture, I can see a cat and a bear. They are sitting at a table and drinking coffee. There is a flower on the table. There is a picture on the wall.', vi:'Trong tranh, tôi thấy một con mèo và một con gấu. Hai bạn đang ngồi ở bàn và uống cà phê. Có một bông hoa trên bàn. Có một bức tranh trên tường.'},
{img:'bus', need:3, min:12, ideas:[['chim cánh cụt và thỏ','a penguin and a rabbit','penguin|rabbit|bunny'],['đang đợi, đứng','are waiting, standing','wait|stand'],['xe buýt, trạm xe buýt','a bus stop','\\bbus'],['cầm ô','are holding umbrellas','umbrella'],['trời mưa','it is raining','rain']], a:'In this picture, I can see a penguin and a rabbit. They are waiting at a bus stop. They are holding umbrellas because it is raining. There are some buildings behind them.', vi:'Trong tranh, tôi thấy chim cánh cụt và thỏ. Hai bạn đang đợi ở trạm xe buýt. Hai bạn cầm ô vì trời đang mưa. Có vài tòa nhà phía sau.'},
{img:'reading', need:3, min:12, ideas:[['Con mèo','a cat','\\bcat'],['đang đọc sách','is reading a book','read|book'],['ngồi trên ghế sofa','is sitting on a sofa','sofa|couch|chair|sit'],['cái đèn','a lamp','lamp|light'],['phòng khách, bức tranh','a living room, a picture','living room|\\bwall|at home']], a:'In this picture, I can see a cat in a living room. The cat is sitting on a blue sofa and reading a book. There is a lamp next to the sofa. There is a picture on the wall.', vi:'Trong tranh, tôi thấy một con mèo trong phòng khách. Con mèo đang ngồi trên ghế sofa xanh và đọc sách. Có một cái đèn cạnh ghế. Có một bức tranh trên tường.'},
{img:'phone', need:3, min:10, ideas:[['Con thỏ','a rabbit','rabbit|bunny'],['đang nói chuyện điện thoại','is talking on the phone','phone|talk|call|speak'],['ở bàn làm việc','at a desk','desk|table|office'],['chậu cây','a plant','plant|tree|flower'],['biểu đồ, tường','a chart on the wall','chart|graph|picture on|wall']], a:'In this picture, I can see a rabbit in an office. The rabbit is talking on the phone. There is a plant on the desk. There is a chart on the wall.', vi:'Trong tranh, tôi thấy một con thỏ trong văn phòng. Con thỏ đang nói chuyện điện thoại. Có một chậu cây trên bàn. Có một biểu đồ trên tường.'},
{img:'cook', need:3, min:12, ideas:[['Con ếch','a frog','frog'],['đang nấu ăn','is cooking','cook|mak(e|ing)|soup'],['trong bếp','in the kitchen','kitchen'],['rau củ','vegetables','vegetable|carrot|tomato|food'],['cái nồi, cửa sổ, kệ','a pot, a window, a shelf','\\bpot|window|shel(f|ves)|counter']], a:'In this picture, I can see a frog in the kitchen. The frog is cooking soup in a big pot. There are some vegetables on the counter. There is a window behind the frog.', vi:'Trong tranh, tôi thấy một con ếch trong bếp. Con ếch đang nấu súp trong cái nồi lớn. Có rau củ trên quầy bếp. Có một cửa sổ phía sau.'},
{img:'carry', need:3, min:12, ideas:[['Con gấu','a bear','\\bbear'],['đang bê, cầm','is carrying','carr(y|ies|ying)|hold|mov(e|ing)'],['cái hộp','a box','box'],['nhiều hộp trên sàn','some boxes on the floor','floor|boxes|many|some|three'],['kệ, nhà kho','shelves, a warehouse','shel(f|ves)|warehouse|store ?room|room']], a:'In this picture, I can see a bear in a warehouse. The bear is carrying a box. There are some boxes on the floor. There are more boxes on the shelves.', vi:'Trong tranh, tôi thấy một con gấu trong nhà kho. Con gấu đang bê một cái hộp. Có vài cái hộp trên sàn. Có thêm nhiều hộp trên kệ.'},
{img:'present', need:3, min:12, ideas:[['Chim cánh cụt','a penguin','penguin|bird'],['đang chỉ, thuyết trình','is pointing, giving a presentation','point|present|speak|talk|explain|show|teach'],['biểu đồ','a chart','chart|graph|board|screen'],['bốn cột nhiều màu','four colorful bars','four|bars?\\b|color|blue|yellow|green|red\\b|pink'],['cuộc họp, văn phòng','a meeting, an office','meeting|office|room|sales']], a:'In this picture, I can see a penguin in a meeting room. The penguin is giving a presentation. It is pointing at a chart on the board. The chart has four colorful bars.', vi:'Trong tranh, tôi thấy một chú chim cánh cụt trong phòng họp. Chú đang thuyết trình. Chú chỉ vào biểu đồ trên bảng. Biểu đồ có bốn cột nhiều màu.'}
];
const NUM_ = 'one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirty|half';
const FOOD_ = 'rice|noodles?|chicken|fish|soup|pizza|pho|fruit|vegetables?|bread|beef|pork|eggs?|salad|seafood|sushi|cake|milk|coffee|tea|sandwich|banana|apple|food';
// Trả lời câu hỏi: 0–11 luyện tập (4 bộ, mỗi bộ 3 câu), 12–14 đề tuần 4, 8, 12; 15 đề mini. sec = số giây trong đề thật
const ASKS = [
{t:'Thói quen hằng ngày', q:'What time do you get up every day?', qvi:'Mỗi ngày bạn dậy lúc mấy giờ?', sec:15, need:2, min:5, ideas:[['Tôi dậy','I get up','(get|wake) up'],['lúc mấy giờ','at six o\'clock',`${NUM_}|morning|early|late`]], a:'I get up at six o\'clock every day.', vi:'Tôi dậy lúc sáu giờ mỗi ngày.'},
{t:'Thói quen hằng ngày', q:'How do you go to work or school?', qvi:'Bạn đi làm hoặc đi học bằng gì?', sec:15, need:2, min:5, ideas:[['Tôi đi','I go to work','\\b(go|walk|ride|drive|take|work|school)'],['bằng phương tiện gì','by bus, by motorbike','bus|bike|motor|car\\b|foot|walk|train|taxi|bicycle']], a:'I go to work by bus.', vi:'Tôi đi làm bằng xe buýt.'},
{t:'Thói quen hằng ngày', q:'What do you usually do in the evening?', qvi:'Buổi tối bạn thường làm gì?', sec:30, need:3, min:12, ideas:[['Vào buổi tối','In the evening','evening|night|after (dinner|work|school)'],['một việc bạn làm','I eat dinner with my family','dinner|eat|cook|watch|study|read|listen|clean|play|exercise|walk|talk'],['thêm việc nữa','Then I..., and I...','\\b(then|and|also|after)\\b']], a:'In the evening, I eat dinner with my family. Then I watch TV and study English.', vi:'Buổi tối tôi ăn tối với gia đình. Sau đó tôi xem TV và học tiếng Anh.'},
{t:'Ăn uống', q:'What is your favorite food?', qvi:'Món ăn yêu thích của bạn là gì?', sec:15, need:2, min:5, ideas:[['Món tôi thích','My favorite food is, I like','favou?rite|like|love'],['tên món ăn','chicken and rice',FOOD_]], a:'My favorite food is chicken and rice.', vi:'Món yêu thích của tôi là cơm gà.'},
{t:'Ăn uống', q:'How often do you eat at a restaurant?', qvi:'Bao lâu bạn ăn ở nhà hàng một lần?', sec:15, need:2, min:5, ideas:[['Tôi ăn ở nhà hàng','I eat at a restaurant','eat|go|restaurant'],['bao lâu một lần','once a week, sometimes','once|twice|times|often|sometimes|never|every|rarely|week|month|usually']], a:'I eat at a restaurant once a week.', vi:'Tôi ăn ở nhà hàng một lần một tuần.'},
{t:'Ăn uống', q:'Tell me about a restaurant or coffee shop you like.', qvi:'Hãy kể về một nhà hàng hoặc quán cà phê bạn thích.', sec:30, need:3, min:12, ideas:[['Tôi thích một quán','I like a small coffee shop','like|love|favou?rite'],['món hoặc nước ngon','The coffee is very good','coffee|food|tea\\b|good|delicious|fresh|great'],['chỗ đó thế nào','It is quiet and cheap','quiet|cheap|near|clean|beautiful|small|big|close|nice|friendly|comfortable'],['lý do','because...','because|so\\b']], a:'I like a small coffee shop near my house. The coffee is very good, and the staff is friendly. I like it because it is quiet.', vi:'Tôi thích một quán cà phê nhỏ gần nhà. Cà phê rất ngon và nhân viên thân thiện. Tôi thích vì quán yên tĩnh.'},
{t:'Mua sắm', q:'Where do you usually buy your clothes?', qvi:'Bạn thường mua quần áo ở đâu?', sec:15, need:2, min:5, ideas:[['Tôi thường mua','I usually buy my clothes','buy|shop|get|clothes'],['ở đâu','online, at the market','online|market|store|shop\\b|mall|internet|near|city|center']], a:'I usually buy my clothes online.', vi:'Tôi thường mua quần áo trên mạng.'},
{t:'Mua sắm', q:'When was the last time you went shopping?', qvi:'Lần gần nhất bạn đi mua sắm là khi nào?', sec:15, need:2, min:5, ideas:[['Tôi đã đi mua sắm','I went shopping','went|bought|shopping|was'],['khi nào','last weekend, yesterday','last|yesterday|ago|week|today|month|sunday|saturday|monday|friday']], a:'I went shopping last weekend.', vi:'Tôi đi mua sắm cuối tuần trước.'},
{t:'Mua sắm', q:'Do you like shopping online? Why or why not?', qvi:'Bạn có thích mua sắm trên mạng không? Vì sao?', sec:30, need:3, min:12, ideas:[['Có hoặc không','Yes, I do. No, I don\'t.','yes|no\\b|like|love|don\'t|do not'],['vì','because','because|so\\b'],['lý do','it is cheap, easy, fast','cheap|easy|fast|time|money|price|quality|see|try|home|expensive|convenient|save|deliver']], a:'Yes, I do. I like shopping online because it is easy and cheap. I can stay at home and save time.', vi:'Có. Tôi thích mua sắm trên mạng vì dễ và rẻ. Tôi có thể ở nhà và tiết kiệm thời gian.'},
{t:'Công việc và học tập', q:'Do you work, or are you a student?', qvi:'Bạn đi làm hay là sinh viên?', sec:15, need:2, min:4, ideas:[['Tôi là, tôi làm','I am, I work','\\bi (am|work|study)|student'],['nghề hoặc nơi làm','a student, in an office','student|office|company|bank|hospital|school|shop|store|teacher|nurse|engineer|driver|manager|worker|factory|restaurant|home|university|college']], a:'I am a student at a university.', vi:'Tôi là sinh viên đại học.'},
{t:'Công việc và học tập', q:'How many hours do you work or study every day?', qvi:'Mỗi ngày bạn làm hoặc học mấy tiếng?', sec:15, need:2, min:5, ideas:[['Tôi làm, tôi học','I work, I study','work|study'],['mấy tiếng','eight hours','hours?|'+NUM_]], a:'I work eight hours every day.', vi:'Tôi làm tám tiếng mỗi ngày.'},
{t:'Công việc và học tập', q:'What do you like about your job or your school?', qvi:'Bạn thích điều gì ở công việc hoặc trường của mình?', sec:30, need:3, min:12, ideas:[['Tôi thích','I like','like|love|enjoy'],['công việc, trường','my job, my school','job|work|school|office|company|class'],['điều bạn thích','my friends are kind','friend|kind|help|learn|nice|people|team|teacher|interesting|near|salary|manager|easy|fun|good'],['lý do hoặc ý thêm','because, and, also','because|and\\b|also']], a:'I like my job because my team is very kind. They always help me. I also learn many new things at work.', vi:'Tôi thích công việc vì nhóm của tôi rất tốt bụng. Họ luôn giúp tôi. Tôi cũng học được nhiều điều mới.'},
{t:'Bữa sáng', q:'What do you usually eat for breakfast?', qvi:'Bạn thường ăn gì vào bữa sáng?', sec:15, need:2, min:5, ideas:[['Tôi thường ăn','I usually eat, I have','eat|have|drink'],['tên món ăn','bread and eggs',FOOD_]], a:'I usually eat bread and eggs for breakfast.', vi:'Tôi thường ăn bánh mì và trứng vào bữa sáng.'},
{t:'Cuối tuần', q:'What do you like to do on the weekend?', qvi:'Cuối tuần bạn thích làm gì?', sec:30, need:3, min:10, ideas:[['Tôi thích','I like to','like|love|enjoy|usually'],['một việc bạn làm','visit my friends','visit|friend|family|watch|cook|read|shop|sleep|play|coffee|movie|park|music|swim|travel|clean|study|walk|run'],['thêm việc nữa hoặc lý do','and, then, because','\\b(and|then|also|because)\\b']], a:'On the weekend, I like to visit my friends. We drink coffee and watch a movie.', vi:'Cuối tuần tôi thích đi thăm bạn bè. Chúng tôi uống cà phê và xem phim.'},
{t:'Khách sạn', q:'What kind of hotel do you like to stay in? Why?', qvi:'Bạn thích ở khách sạn như thế nào? Vì sao?', sec:30, need:3, min:12, ideas:[['Tôi thích khách sạn','I like a hotel','like|love|prefer|hotel'],['khách sạn thế nào','small, clean, near the beach','small|clean|near|cheap|big|quiet|comfortable|beautiful|modern|beach|city|pool|breakfast'],['vì','because','because|so\\b']], a:'I like a small and clean hotel near the beach. I like it because it is quiet, and I can walk to the sea.', vi:'Tôi thích khách sạn nhỏ, sạch, gần biển. Tôi thích vì yên tĩnh và tôi có thể đi bộ ra biển.'},
{t:'Du lịch', q:'Where do you want to travel next? Why?', qvi:'Sắp tới bạn muốn đi du lịch ở đâu? Vì sao?', sec:30, need:3, min:12, ideas:[['Tôi muốn đi','I want to travel to','want|would like|travel|visit|go'],['nơi đó có gì','the food is good, the beach is beautiful','food|beach|beautiful|city|people|sea|mountain|weather|friend|family|shop|see|history|nice|good'],['vì','because','because|so\\b']], a:'I want to travel to Japan next year because the food is good. I also want to see the beautiful gardens.', vi:'Tôi muốn đi Nhật vào năm sau vì đồ ăn ngon. Tôi cũng muốn ngắm những khu vườn đẹp.'}
];
// Trả lời theo bảng: 0–1 luyện tập, 2 đề mini
const INFOS = [
{t:'Lịch ngày đào tạo', title:'Staff Training Day', place:'Friday, City Hotel, Room 5', rows:[['9:00','Welcome speech (Anna Lee)'],['10:00','Safety training'],['12:00','Lunch'],['1:00','Computer class'],['3:00','Questions and answers']], q:[
 {q:'What time does the training day start?', qvi:'Ngày đào tạo bắt đầu lúc mấy giờ?', sec:15, need:2, min:4, ideas:[['bắt đầu','It starts','start|begin'],['lúc chín giờ','at nine o\'clock','\\bnine']], a:'It starts at nine o\'clock.', vi:'Bắt đầu lúc chín giờ.'},
 {q:'Where is the training?', qvi:'Buổi đào tạo ở đâu?', sec:15, need:2, min:4, ideas:[['ở City Hotel','at City Hotel','hotel'],['phòng số năm','in room five','room (number )?five']], a:'It is at City Hotel, in room five.', vi:'Ở khách sạn City, phòng số năm.'},
 {q:'What will we do in the afternoon?', qvi:'Buổi chiều chúng ta làm gì?', sec:30, need:4, min:12, ideas:[['lớp máy tính','a computer class','computer'],['lúc một giờ','at one o\'clock','\\bone\\b'],['hỏi đáp','questions and answers','question|answer'],['lúc ba giờ','at three o\'clock','\\bthree']], a:'In the afternoon, there is a computer class at one o\'clock. Then there are questions and answers at three o\'clock.', vi:'Buổi chiều có lớp máy tính lúc một giờ. Sau đó là phần hỏi đáp lúc ba giờ.'}]},
{t:'Lịch chuyến công tác', title:'Business Trip to London', place:'Monday, June 3', rows:[['8:30','Flight, gate 4'],['12:00','Check in at River Hotel'],['2:00','Meeting with Mr. Brown'],['7:00','Dinner at Garden Restaurant']], q:[
 {q:'What time is my flight?', qvi:'Chuyến bay của tôi lúc mấy giờ?', sec:15, need:2, min:4, ideas:[['chuyến bay của bạn','Your flight is','flight|\\bit\\b|leave'],['tám giờ ba mươi','at eight thirty','eight thirty|half past eight']], a:'Your flight is at eight thirty.', vi:'Chuyến bay của bạn lúc tám giờ ba mươi.'},
 {q:'Which hotel will I stay at?', qvi:'Tôi sẽ ở khách sạn nào?', sec:15, need:2, min:4, ideas:[['bạn sẽ ở','You will stay at','stay|check in|will|\\bis\\b'],['River Hotel','River Hotel','river']], a:'You will stay at River Hotel.', vi:'Bạn sẽ ở khách sạn River.'},
 {q:'What will I do after I check in?', qvi:'Sau khi nhận phòng tôi sẽ làm gì?', sec:30, need:4, min:12, ideas:[['họp với ông Brown','a meeting with Mr. Brown','meet|brown'],['lúc hai giờ','at two o\'clock','\\btwo\\b'],['ăn tối ở Garden Restaurant','dinner at Garden Restaurant','dinner|restaurant|garden'],['lúc bảy giờ','at seven o\'clock','\\bseven']], a:'You have a meeting with Mr. Brown at two o\'clock. Then you will have dinner at Garden Restaurant at seven o\'clock.', vi:'Bạn có cuộc họp với ông Brown lúc hai giờ. Sau đó bạn ăn tối ở nhà hàng Garden lúc bảy giờ.'}]},
{t:'Bảng giá khuyến mãi', title:'Green Office Shop: Weekend Sale', place:'Saturday and Sunday, 9:00 to 6:00', rows:[['Chair','$40'],['Desk','$90'],['Lamp','$15'],['Bookshelf','$60']], q:[
 {q:'I want to buy a desk and a lamp. How much are they?', qvi:'Tôi muốn mua một cái bàn và một cái đèn. Giá bao nhiêu?', sec:30, need:3, min:7, ideas:[['cái bàn','The desk is','desk'],['chín mươi đô','ninety dollars','ninety|one hundred (and )?five'],['cái đèn','the lamp is','lamp'],['mười lăm đô','fifteen dollars','fifteen|one hundred (and )?five']], a:'The desk is ninety dollars, and the lamp is fifteen dollars.', vi:'Cái bàn giá chín mươi đô và cái đèn giá mười lăm đô.'}]}
];
// Nêu ý kiến: 0–1 luyện tập
const OPINIONS = [
{t:'Nơi sống', q:'Is it better to live in a big city or in a small town? Why?', qvi:'Sống ở thành phố lớn hay thị trấn nhỏ tốt hơn? Vì sao?', sec:60, need:4, min:22, ideas:[['ý kiến của bạn','I think, I prefer','think|prefer|believe|better|like'],['chọn một bên','a big city, a small town','city|town'],['vì','because','because|first'],['lý do','jobs, quiet, hospitals','job|work|school|quiet|air|clean|shop|friend|hospital|expensive|cheap|traffic|people|restaurant|peaceful'],['ví dụ hoặc câu chốt','For example, So','example|so\\b|also|second|and\\b']], a:'I think it is better to live in a big city because there are many jobs. For example, my sister works at a large bank in the city. There are also good schools and hospitals. So I want to live in a big city.', vi:'Tôi nghĩ sống ở thành phố lớn tốt hơn vì có nhiều việc làm. Ví dụ, chị tôi làm ở một ngân hàng lớn trong thành phố. Ở đó cũng có trường học và bệnh viện tốt. Vì vậy tôi muốn sống ở thành phố lớn.'},
{t:'Cách học', q:'Do you prefer to study alone or with friends? Why?', qvi:'Bạn thích học một mình hay học với bạn bè? Vì sao?', sec:60, need:4, min:22, ideas:[['ý kiến của bạn','I prefer, I think','think|prefer|believe|better|like'],['chọn một bên','alone, with friends','alone|friend|myself'],['vì','because','because|first'],['lý do','quiet, help, fun','quiet|help|fun|question|focus|time|talk|speak|learn|easy|together|happy|bored?|boring'],['ví dụ hoặc câu chốt','For example, So','example|so\\b|also|second|and\\b']], a:'I prefer to study with friends because we can help each other. For example, my friend is good at listening, and I am good at reading. We also speak English together. So studying with friends is more fun.', vi:'Tôi thích học với bạn bè vì có thể giúp nhau. Ví dụ, bạn tôi giỏi nghe còn tôi giỏi đọc. Chúng tôi cũng nói tiếng Anh với nhau. Vì vậy học với bạn vui hơn.'}
];
// Vị trí bắt đầu của phần dành cho đề tuần và đề mini
const TALK0 = {read: 8, pic: 8, ask: 12};
