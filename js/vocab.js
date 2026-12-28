// Từ vựng: mỗi dòng là  từ|loại từ|phiên âm (Mỹ)|nghĩa|câu ví dụ|dịch|lưu ý (có thể bỏ)
// stage = chặng trong lộ trình (1–4). Muốn thêm từ: thêm một dòng cùng định dạng ở CUỐI chủ đề.
const TOPICS = [
{id:'greet',stage:1,vi:'Chào hỏi và giới thiệu',en:'Greetings',w:`
hello|thán từ|həˈloʊ|xin chào|Hello, my name is Lan.|Xin chào, tôi tên là Lan.
name|n|neɪm|tên|What is your name?|Tên bạn là gì?
meet|v|miːt|gặp, làm quen|Nice to meet you.|Rất vui được gặp bạn.
thank|v|θæŋk|cảm ơn|Thank you for your help.|Cảm ơn bạn đã giúp đỡ.
please|adv|pliːz|làm ơn, vui lòng|Please sit down.|Mời bạn ngồi.
sorry|adj|ˈsɑːri|xin lỗi, lấy làm tiếc|I am sorry I am late.|Xin lỗi, tôi đến muộn.
welcome|thán từ, adj|ˈwelkəm|chào mừng; được chào đón|Welcome to our office.|Chào mừng đến văn phòng của chúng tôi.
friend|n|frend|bạn bè|She is my best friend.|Cô ấy là bạn thân nhất của tôi.
from|prep|frʌm|từ, đến từ|I am from Vietnam.|Tôi đến từ Việt Nam.
live|v|lɪv|sống|I live in Ho Chi Minh City.|Tôi sống ở Thành phố Hồ Chí Minh.
speak|v|spiːk|nói, nói chuyện; phát biểu|I speak a little English.|Tôi nói được một chút tiếng Anh.|Nói một ngôn ngữ: \`speak English\`. Nói chuyện với ai: \`speak to the manager\`. Phát biểu: \`speak at a conference\`.
goodbye|thán từ|ˌɡʊdˈbaɪ|tạm biệt|Goodbye, see you tomorrow.|Tạm biệt, hẹn gặp bạn ngày mai.`},
{id:'time',stage:1,vi:'Thời gian và ngày tháng',en:'Time and dates',w:`
today|adv, n|təˈdeɪ|hôm nay|Today is Monday.|Hôm nay là thứ Hai.
tomorrow|adv|təˈmɑːroʊ|ngày mai|The store is closed tomorrow.|Cửa hàng đóng cửa vào ngày mai.
yesterday|adv|ˈjestərdeɪ|hôm qua|I was at home yesterday.|Hôm qua tôi ở nhà.
morning|n|ˈmɔːrnɪŋ|buổi sáng|I drink coffee in the morning.|Tôi uống cà phê vào buổi sáng.
afternoon|n|ˌæftərˈnuːn|buổi chiều|The meeting is this afternoon.|Cuộc họp diễn ra chiều nay.
evening|n|ˈiːvnɪŋ|buổi tối|We eat dinner in the evening.|Chúng tôi ăn tối vào buổi tối.
week|n|wiːk|tuần|There are seven days in a week.|Một tuần có bảy ngày.
month|n|mʌnθ|tháng|I pay the rent every month.|Tôi trả tiền nhà mỗi tháng.
year|n|jɪr|năm|She started work last year.|Cô ấy bắt đầu đi làm năm ngoái.
hour|n|ˈaʊər|giờ (60 phút)|The trip takes one hour.|Chuyến đi mất một giờ.
early|adv, adj|ˈɜːrli|sớm|He gets up early every day.|Anh ấy dậy sớm mỗi ngày.|Trạng từ và tính từ viết giống nhau: \`get up early\` (dậy sớm), \`an early flight\` (chuyến bay sớm).
late|adj, adv|leɪt|muộn, trễ|The bus is late today.|Hôm nay xe buýt đến trễ.|Trạng từ cũng là \`late\`: \`She came late\`. Từ \`lately\` có nghĩa khác, là dạo gần đây.`},
{id:'people',stage:1,vi:'Gia đình và con người',en:'Family and people',w:`
family|n|ˈfæməli|gia đình|I have a small family.|Tôi có một gia đình nhỏ.
parent|n|ˈperənt|bố hoặc mẹ|My parents live in Hue.|Bố mẹ tôi sống ở Huế.
mother|n|ˈmʌðər|mẹ|My mother is a teacher.|Mẹ tôi là giáo viên.
father|n|ˈfɑːðər|bố|My father likes tea.|Bố tôi thích trà.
sister|n|ˈsɪstər|chị, em gái|Her sister works at a bank.|Chị cô ấy làm ở ngân hàng.
brother|n|ˈbrʌðər|anh, em trai|I have one brother.|Tôi có một anh trai.
child|n|tʃaɪld|đứa trẻ (số nhiều: children)|The child is reading a book.|Đứa trẻ đang đọc sách.
husband|n|ˈhʌzbənd|chồng|Her husband is a driver.|Chồng cô ấy là tài xế.
wife|n|waɪf|vợ|His wife cooks very well.|Vợ anh ấy nấu ăn rất ngon.
woman|n|ˈwʊmən|người phụ nữ (số nhiều: women)|The woman is opening a door.|Người phụ nữ đang mở cửa.
man|n|mæn|người đàn ông (số nhiều: men)|The man is wearing a hat.|Người đàn ông đang đội mũ.
people|n|ˈpiːpəl|mọi người|Many people are waiting.|Nhiều người đang chờ.`},
{id:'home',stage:1,vi:'Đồ vật quanh nhà',en:'Things at home',w:`
house|n|haʊs|ngôi nhà|Their house is near the park.|Nhà của họ ở gần công viên.
room|n|ruːm|căn phòng|This room is very quiet.|Căn phòng này rất yên tĩnh.
door|n|dɔːr|cửa ra vào|Please close the door.|Làm ơn đóng cửa lại.
window|n|ˈwɪndoʊ|cửa sổ|The cat is near the window.|Con mèo ở gần cửa sổ.
table|n|ˈteɪbəl|cái bàn|The keys are on the table.|Chìa khóa ở trên bàn.
chair|n|tʃer|cái ghế|There are four chairs here.|Ở đây có bốn cái ghế.
bed|n|bed|giường|The bed is new.|Cái giường còn mới.
kitchen|n|ˈkɪtʃən|nhà bếp|He is cooking in the kitchen.|Anh ấy đang nấu ăn trong bếp.
bathroom|n|ˈbæθruːm|phòng tắm|The bathroom is upstairs.|Phòng tắm ở trên lầu.
lamp|n|læmp|đèn bàn|Turn on the lamp, please.|Làm ơn bật đèn lên.
clock|n|klɑːk|đồng hồ treo tường|The clock is on the wall.|Đồng hồ ở trên tường.
key|n|kiː|chìa khóa|I can't find my key.|Tôi không tìm thấy chìa khóa.`},
{id:'verbs',stage:1,vi:'Động từ hằng ngày',en:'Everyday verbs',w:`
go|v|ɡoʊ|đi|I go to work by bus.|Tôi đi làm bằng xe buýt.
come|v|kʌm|đến|Please come to my desk.|Mời bạn đến bàn của tôi.
eat|v|iːt|ăn|We eat lunch at noon.|Chúng tôi ăn trưa lúc 12 giờ.
drink|v|drɪŋk|uống|She drinks water every hour.|Cô ấy uống nước mỗi giờ.
work|v|wɜːrk|làm việc|He works in a factory.|Anh ấy làm việc ở nhà máy.
study|v|ˈstʌdi|học|I study English every day.|Tôi học tiếng Anh mỗi ngày.
read|v|riːd|đọc|They read the news online.|Họ đọc tin tức trên mạng.
write|v|raɪt|viết|Write your name here.|Hãy viết tên bạn vào đây.
listen|v|ˈlɪsən|lắng nghe|Listen to the question.|Hãy nghe câu hỏi.
buy|v|baɪ|mua|I buy bread at this shop.|Tôi mua bánh mì ở tiệm này.
open|v|ˈoʊpən|mở, mở cửa|The bank opens at eight.|Ngân hàng mở cửa lúc tám giờ.
sleep|v|sliːp|ngủ|The baby sleeps ten hours a night.|Em bé ngủ mười tiếng mỗi đêm.`},
{id:'num',stage:1,vi:'Con số và tiền bạc',en:'Numbers and money',w:`
number|n|ˈnʌmbər|con số, số|What is your phone number?|Số điện thoại của bạn là gì?
ten|số|ten|mười|The shop opens at ten.|Cửa hàng mở lúc mười giờ.
twenty|số|ˈtwenti|hai mươi|There are twenty students.|Có hai mươi học viên.
hundred|số|ˈhʌndrəd|một trăm|One hundred people came.|Một trăm người đã đến.
thousand|số|ˈθaʊzənd|một nghìn|It costs two thousand dollars.|Nó có giá hai nghìn đô la.
first|adj|fɜːrst|thứ nhất, đầu tiên|This is my first lesson.|Đây là bài học đầu tiên của tôi.
half|n|hæf|một nửa|Half of the seats are empty.|Một nửa số ghế còn trống.
money|n|ˈmʌni|tiền|He saves money every month.|Anh ấy tiết kiệm tiền mỗi tháng.
price|n|praɪs|giá|The price is too high.|Giá quá cao.
pay|v|peɪ|trả tiền|You can pay by card.|Bạn có thể trả bằng thẻ.
cheap|adj|tʃiːp|rẻ|This bag is cheap.|Cái túi này rẻ.
expensive|adj|ɪkˈspensɪv|đắt|The hotel is expensive.|Khách sạn này đắt.`},

{id:'adj',stage:2,vi:'Tính từ thường gặp',en:'Common adjectives',w:`
new|adj|nuː|mới|We have a new manager.|Chúng tôi có quản lý mới.
old|adj|oʊld|cũ, già|This computer is very old.|Cái máy tính này rất cũ.
big|adj|bɪɡ|to, lớn|They work in a big building.|Họ làm việc trong một tòa nhà lớn.
small|adj|smɔːl|nhỏ|I need a small box.|Tôi cần một cái hộp nhỏ.
busy|adj|ˈbɪzi|bận rộn|She is busy this morning.|Sáng nay cô ấy bận.
free|adj|friː|rảnh; miễn phí|Are you free after lunch?|Sau bữa trưa bạn có rảnh không?
easy|adj|ˈiːzi|dễ|The first test is easy.|Bài kiểm tra đầu tiên dễ.
difficult|adj|ˈdɪfɪkəlt|khó|This question is difficult.|Câu hỏi này khó.
ready|adj|ˈredi|sẵn sàng|Your order is ready.|Đơn hàng của bạn đã sẵn sàng.
clean|adj|kliːn|sạch|The room is clean.|Căn phòng sạch sẽ.
important|adj|ɪmˈpɔːrtənt|quan trọng|This is an important email.|Đây là một email quan trọng.
available|adj|əˈveɪləbəl|có sẵn; rảnh, còn trống|Is this seat available?|Chỗ này còn trống không?`},
{id:'food',stage:2,vi:'Ăn uống và nhà hàng',en:'Food and restaurants',w:`
restaurant|n|ˈrestərɑːnt|nhà hàng|The restaurant is full tonight.|Tối nay nhà hàng kín chỗ.
menu|n|ˈmenjuː|thực đơn|Can I see the menu?|Cho tôi xem thực đơn được không?
order|v|ˈɔːrdər|gọi món, đặt hàng|I would like to order now.|Tôi muốn gọi món ngay bây giờ.
meal|n|miːl|bữa ăn|The meal was delicious.|Bữa ăn rất ngon.
breakfast|n|ˈbrekfəst|bữa sáng|Breakfast is from six to ten.|Bữa sáng phục vụ từ sáu đến mười giờ.
lunch|n|lʌntʃ|bữa trưa|Let's have lunch together.|Chúng ta cùng ăn trưa nhé.
dinner|n|ˈdɪnər|bữa tối|The client invited us to dinner.|Khách hàng mời chúng tôi ăn tối.
waiter|n|ˈweɪtər|nam phục vụ bàn|The waiter is bringing the bill.|Người phục vụ đang mang hóa đơn ra.
serve|v|sɜːrv|phục vụ|They serve fresh fish.|Họ phục vụ cá tươi.
vegetable|n|ˈvedʒtəbəl|rau củ|He is cutting vegetables.|Anh ấy đang thái rau.
bill|n|bɪl|hóa đơn (phải trả)|Could we have the bill, please?|Cho chúng tôi xin hóa đơn.
reservation|n|ˌrezərˈveɪʃən|việc đặt chỗ trước|I have a reservation for two.|Tôi đã đặt chỗ cho hai người.`},
{id:'city',stage:2,vi:'Thành phố và chỉ đường',en:'City and directions',w:`
street|n|striːt|con đường, phố|The bank is on this street.|Ngân hàng nằm trên phố này.
corner|n|ˈkɔːrnər|góc|Turn right at the corner.|Rẽ phải ở góc đường.
left|adv|left|bên trái|Turn left after the school.|Rẽ trái sau trường học.
right|n, adv, adj|raɪt|bên phải; đúng|The exit is on the right.|Lối ra ở bên phải.
station|n|ˈsteɪʃən|nhà ga, trạm|The station is five minutes away.|Nhà ga cách đây năm phút.
building|n|ˈbɪldɪŋ|tòa nhà|Our office is in this building.|Văn phòng của chúng tôi ở trong tòa nhà này.
bridge|n|brɪdʒ|cây cầu|The bridge is closed for repairs.|Cây cầu đóng để sửa chữa.
traffic|n|ˈtræfɪk|giao thông|Traffic is heavy at five.|Lúc năm giờ xe cộ rất đông.
park|v|pɑːrk|đỗ xe|You can park behind the store.|Bạn có thể đỗ xe phía sau cửa hàng.
cross|v|krɔːs|băng qua|They are crossing the street.|Họ đang băng qua đường.
near|prep|nɪr|gần|Is there a pharmacy near here?|Gần đây có nhà thuốc không?
across from|prep|əˈkrɔːs frʌm|đối diện|The cafe is across from the bank.|Quán cà phê ở đối diện ngân hàng.`},
{id:'jobs',stage:2,vi:'Nghề nghiệp',en:'Jobs',w:`
job|n|dʒɑːb|công việc|She is looking for a job.|Cô ấy đang tìm việc.
manager|n|ˈmænɪdʒər|người quản lý|The manager is on the phone.|Quản lý đang nghe điện thoại.
employee|n|ɪmˈplɔɪiː|nhân viên|The company has fifty employees.|Công ty có năm mươi nhân viên.
customer|n|ˈkʌstəmər|khách hàng|A customer is asking a question.|Một khách hàng đang hỏi.
engineer|n|ˌendʒɪˈnɪr|kỹ sư|My brother is an engineer.|Anh trai tôi là kỹ sư.
accountant|n|əˈkaʊntənt|kế toán viên|The accountant checks every bill.|Kế toán kiểm tra mọi hóa đơn.
assistant|n|əˈsɪstənt|trợ lý|My assistant will call you.|Trợ lý của tôi sẽ gọi cho bạn.
driver|n|ˈdraɪvər|tài xế|The driver is waiting outside.|Tài xế đang chờ bên ngoài.
receptionist|n|rɪˈsepʃənɪst|lễ tân|Ask the receptionist for a key.|Hãy hỏi lễ tân để lấy chìa khóa.
salesperson|n|ˈseɪlzpɜːrsən|nhân viên bán hàng|The salesperson was very helpful.|Nhân viên bán hàng rất nhiệt tình.
worker|n|ˈwɜːrkər|công nhân, người lao động|The workers are wearing helmets.|Các công nhân đang đội mũ bảo hộ.
company|n|ˈkʌmpəni|công ty|He started a small company.|Anh ấy mở một công ty nhỏ.`},
{id:'office',stage:2,vi:'Đồ dùng văn phòng',en:'In the office',w:`
office|n|ˈɔːfɪs|văn phòng|The office is on the third floor.|Văn phòng ở tầng ba.
desk|n|desk|bàn làm việc|There is a phone on the desk.|Có một cái điện thoại trên bàn.
computer|n|kəmˈpjuːtər|máy tính|My computer is slow today.|Hôm nay máy tính của tôi chạy chậm.
printer|n|ˈprɪntər|máy in|The printer is out of paper.|Máy in hết giấy.
paper|n|ˈpeɪpər|giấy|We need more paper.|Chúng ta cần thêm giấy.
document|n|ˈdɑːkjumənt|tài liệu|Please sign this document.|Vui lòng ký vào tài liệu này.
folder|n|ˈfoʊldər|bìa hồ sơ, thư mục|The report is in the blue folder.|Báo cáo ở trong bìa hồ sơ màu xanh.
copy|n|ˈkɑːpi|bản sao|I made ten copies.|Tôi đã sao mười bản.
email|n|ˈiːmeɪl|thư điện tử|I sent you an email.|Tôi đã gửi email cho bạn.
message|n|ˈmesɪdʒ|tin nhắn|Would you like to leave a message?|Bạn có muốn để lại lời nhắn không?
shelf|n|ʃelf|cái kệ (số nhiều: shelves)|The books are on the shelf.|Những quyển sách ở trên kệ.
supplies|n|səˈplaɪz|đồ dùng, vật tư|We order office supplies online.|Chúng tôi đặt văn phòng phẩm trên mạng.`},
{id:'work',stage:2,vi:'Động từ nơi công sở',en:'Work verbs',w:`
call|v|kɔːl|gọi điện|I will call you this afternoon.|Chiều nay tôi sẽ gọi cho bạn.
send|v|send|gửi|Please send the file today.|Vui lòng gửi tệp trong hôm nay.
receive|v|rɪˈsiːv|nhận|Did you receive my email?|Bạn đã nhận được email của tôi chưa?
help|v|help|giúp đỡ|How can I help you?|Tôi có thể giúp gì cho bạn?
need|v|niːd|cần|We need two more chairs.|Chúng ta cần thêm hai cái ghế.
ask|v|æsk|hỏi, yêu cầu|You can ask me any time.|Bạn có thể hỏi tôi bất cứ lúc nào.
answer|v|ˈænsər|trả lời|She answered the phone.|Cô ấy đã nghe điện thoại.
finish|v|ˈfɪnɪʃ|hoàn thành|He finished the report.|Anh ấy đã hoàn thành báo cáo.
start|v|stɑːrt|bắt đầu|The class starts at seven.|Lớp học bắt đầu lúc bảy giờ.
use|v|juːz|sử dụng|You can use my computer.|Bạn có thể dùng máy tính của tôi.
check|v|tʃek|kiểm tra|Please check the list again.|Vui lòng kiểm tra lại danh sách.
prepare|v|prɪˈper|chuẩn bị|She is preparing a presentation.|Cô ấy đang chuẩn bị bài thuyết trình.`},

{id:'meeting',stage:3,vi:'Họp hành và lịch hẹn',en:'Meetings',w:`
meeting|n|ˈmiːtɪŋ|cuộc họp|The meeting starts at nine.|Cuộc họp bắt đầu lúc chín giờ.
schedule|n|ˈskedʒuːl|lịch trình|Let me check my schedule.|Để tôi xem lịch của mình.
appointment|n|əˈpɔɪntmənt|cuộc hẹn|I have an appointment at three.|Tôi có hẹn lúc ba giờ.
attend|v|əˈtend|tham dự|Ten people attended the meeting.|Mười người đã dự cuộc họp.
discuss|v|dɪˈskʌs|thảo luận|We will discuss the budget.|Chúng ta sẽ thảo luận về ngân sách.
agenda|n|əˈdʒendə|chương trình họp|The agenda has four items.|Chương trình họp có bốn mục.
cancel|v|ˈkænsəl|hủy|They canceled the meeting.|Họ đã hủy cuộc họp.
postpone|v|poʊstˈpoʊn|hoãn lại|The event was postponed until May.|Sự kiện được hoãn đến tháng Năm.
presentation|n|ˌprezənˈteɪʃən|bài thuyết trình|His presentation was clear.|Bài thuyết trình của anh ấy rõ ràng.
report|n|rɪˈpɔːrt|báo cáo|The sales report is ready.|Báo cáo doanh số đã xong.
deadline|n|ˈdedlaɪn|hạn chót|The deadline is Friday.|Hạn chót là thứ Sáu.
conference|n|ˈkɑːnfərəns|hội nghị|She is speaking at a conference.|Cô ấy sẽ phát biểu tại một hội nghị.`},
{id:'shop',stage:3,vi:'Mua sắm',en:'Shopping',w:`
store|n|stɔːr|cửa hàng|The store closes at nine.|Cửa hàng đóng cửa lúc chín giờ.
product|n|ˈprɑːdʌkt|sản phẩm|This product is very popular.|Sản phẩm này rất được ưa chuộng.
sale|n|seɪl|đợt giảm giá; việc bán|The summer sale starts today.|Đợt giảm giá mùa hè bắt đầu hôm nay.
discount|n|ˈdɪskaʊnt|chiết khấu, giảm giá|Members get a ten percent discount.|Hội viên được giảm mười phần trăm.
receipt|n|rɪˈsiːt|biên lai (đã trả tiền)|Keep your receipt.|Hãy giữ lại biên lai.
return|v|rɪˈtɜːrn|trả lại; quay về|I want to return this shirt.|Tôi muốn trả lại chiếc áo này.
refund|n|ˈriːfʌnd|tiền hoàn lại|You will get a full refund.|Bạn sẽ được hoàn toàn bộ tiền.
exchange|v|ɪksˈtʃeɪndʒ|đổi|Can I exchange it for a bigger size?|Tôi đổi cỡ lớn hơn được không?
size|n|saɪz|kích cỡ|What size do you need?|Bạn cần cỡ nào?
brand|n|brænd|thương hiệu|It is a famous brand.|Đó là một thương hiệu nổi tiếng.
cash|n|kæʃ|tiền mặt|We only accept cash.|Chúng tôi chỉ nhận tiền mặt.
purchase|v|ˈpɜːrtʃəs|mua (trang trọng)|She purchased two tickets.|Cô ấy đã mua hai vé.`},
{id:'travel',stage:3,vi:'Du lịch và sân bay',en:'Travel',w:`
airport|n|ˈerpɔːrt|sân bay|We arrived at the airport early.|Chúng tôi đến sân bay sớm.
flight|n|flaɪt|chuyến bay|My flight leaves at six.|Chuyến bay của tôi khởi hành lúc sáu giờ.
ticket|n|ˈtɪkɪt|vé|I bought a train ticket.|Tôi đã mua một vé tàu.
passenger|n|ˈpæsəndʒər|hành khách|Passengers are boarding the plane.|Hành khách đang lên máy bay.
luggage|n|ˈlʌɡɪdʒ|hành lý|His luggage is very heavy.|Hành lý của anh ấy rất nặng.
passport|n|ˈpæspɔːrt|hộ chiếu|Please show your passport.|Vui lòng xuất trình hộ chiếu.
gate|n|ɡeɪt|cổng|Go to gate twelve.|Hãy đến cổng số mười hai.
delay|n|dɪˈleɪ|sự chậm trễ|There is a delay of one hour.|Có sự chậm trễ một tiếng.
arrive|v|əˈraɪv|đến nơi|The train arrives at noon.|Tàu đến lúc 12 giờ trưa.
depart|v|dɪˈpɑːrt|khởi hành|The bus departs in ten minutes.|Xe buýt khởi hành sau mười phút nữa.
trip|n|trɪp|chuyến đi|How was your business trip?|Chuyến công tác của bạn thế nào?
map|n|mæp|bản đồ|The map is on the wall.|Bản đồ ở trên tường.`},
{id:'hotel',stage:3,vi:'Khách sạn',en:'Hotels',w:`
hotel|n|hoʊˈtel|khách sạn|The hotel is near the beach.|Khách sạn ở gần bãi biển.
guest|n|ɡest|khách|Guests can use the pool.|Khách có thể dùng hồ bơi.
reserve|v|rɪˈzɜːrv|đặt trước|I reserved a room for three nights.|Tôi đã đặt phòng ba đêm.
check in|v|tʃek ɪn|nhận phòng, làm thủ tục|You can check in after two.|Bạn có thể nhận phòng sau hai giờ.
check out|v|tʃek aʊt|trả phòng|We checked out this morning.|Chúng tôi đã trả phòng sáng nay.
lobby|n|ˈlɑːbi|sảnh|Let's meet in the lobby.|Hãy gặp nhau ở sảnh.
floor|n|flɔːr|tầng; sàn nhà|Your room is on the fifth floor.|Phòng của bạn ở tầng năm.
elevator|n|ˈelɪveɪtər|thang máy|The elevator is broken.|Thang máy bị hỏng.
service|n|ˈsɜːrvɪs|dịch vụ|The service here is excellent.|Dịch vụ ở đây rất tốt.
towel|n|ˈtaʊəl|khăn tắm|Could I have a clean towel?|Cho tôi xin một cái khăn sạch được không?
comfortable|adj|ˈkʌmftərbəl|thoải mái|The bed is comfortable.|Chiếc giường rất thoải mái.
stay|v|steɪ|ở lại, lưu trú|They stayed for a week.|Họ đã ở lại một tuần.`},
{id:'hr',stage:3,vi:'Tuyển dụng và nhân sự',en:'Hiring',w:`
apply|v|əˈplaɪ|nộp đơn, ứng tuyển|She applied for the job.|Cô ấy đã nộp đơn xin việc đó.
application|n|ˌæplɪˈkeɪʃən|đơn xin, đơn ứng tuyển|Send your application by Monday.|Hãy gửi đơn trước thứ Hai.
interview|n|ˈɪntərvjuː|buổi phỏng vấn|The interview took thirty minutes.|Buổi phỏng vấn kéo dài ba mươi phút.
resume|n|ˈrezəmeɪ|sơ yếu lý lịch|Please attach your resume.|Vui lòng đính kèm sơ yếu lý lịch.|Danh từ này còn viết là \`résumé\`. Động từ \`resume\` viết giống nhưng đọc khác, /rɪˈzuːm/, nghĩa là tiếp tục lại: \`The meeting will resume at two.\` (Cuộc họp sẽ tiếp tục lúc hai giờ).
position|n|pəˈzɪʃən|vị trí công việc|The position is still open.|Vị trí này vẫn đang tuyển.
experience|n|ɪkˈspɪriəns|kinh nghiệm|He has five years of experience.|Anh ấy có năm năm kinh nghiệm.
hire|v|ˈhaɪər|thuê, tuyển|We hired two new drivers.|Chúng tôi đã tuyển hai tài xế mới.
salary|n|ˈsæləri|tiền lương|The salary is paid monthly.|Lương được trả hằng tháng.
training|n|ˈtreɪnɪŋ|việc đào tạo|New staff need training.|Nhân viên mới cần được đào tạo.|\`Staff\` ở đây nói về từng người nên dùng \`need\`. Khi coi là một tập thể, tiếng Anh Mỹ dùng số ít: \`The staff was helpful\`.
skill|n|skɪl|kỹ năng|Computer skills are important.|Kỹ năng máy tính rất quan trọng.
department|n|dɪˈpɑːrtmənt|phòng ban|She works in the sales department.|Cô ấy làm ở phòng kinh doanh.
promote|v|prəˈmoʊt|thăng chức; quảng bá|He was promoted last month.|Anh ấy được thăng chức tháng trước.`},
{id:'order',stage:3,vi:'Đặt hàng và giao hàng',en:'Orders and delivery',w:`
delivery|n|dɪˈlɪvəri|việc giao hàng|Delivery is free this week.|Tuần này giao hàng miễn phí.
deliver|v|dɪˈlɪvər|giao hàng|They deliver on Sundays.|Họ giao hàng vào Chủ nhật.
package|n|ˈpækɪdʒ|gói hàng, kiện hàng|A package arrived for you.|Có một gói hàng gửi đến cho bạn.
address|n|ˈædres|địa chỉ|Is this your correct address?|Đây có đúng là địa chỉ của bạn không?
ship|v|ʃɪp|gửi hàng, vận chuyển|We ship to forty countries.|Chúng tôi gửi hàng đến bốn mươi nước.
warehouse|n|ˈwerhaʊs|nhà kho|The boxes are in the warehouse.|Các thùng hàng ở trong nhà kho.
stock|n|stɑːk|hàng tồn kho|This item is out of stock.|Mặt hàng này đã hết.
supplier|n|səˈplaɪər|nhà cung cấp|We found a new supplier.|Chúng tôi đã tìm được nhà cung cấp mới.
invoice|n|ˈɪnvɔɪs|hóa đơn (yêu cầu thanh toán)|The invoice is due on Friday.|Hóa đơn đến hạn vào thứ Sáu.
damaged|adj|ˈdæmɪdʒd|bị hư hại|Two boxes were damaged.|Hai thùng hàng đã bị hư.
quantity|n|ˈkwɑːntəti|số lượng|Please check the quantity.|Vui lòng kiểm tra số lượng.
item|n|ˈaɪtəm|món hàng, mục|Each item has a price tag.|Mỗi món hàng đều có thẻ giá.`},

{id:'finance',stage:4,vi:'Tài chính và ngân hàng',en:'Money at work',w:`
bank|n|bæŋk|ngân hàng|The bank is closed on Sunday.|Ngân hàng đóng cửa Chủ nhật.
account|n|əˈkaʊnt|tài khoản|I opened a savings account.|Tôi đã mở tài khoản tiết kiệm.
budget|n|ˈbʌdʒɪt|ngân sách|The project is over budget.|Dự án đã vượt ngân sách.
cost|n|kɔːst|chi phí|We must reduce costs.|Chúng ta phải giảm chi phí.
profit|n|ˈprɑːfɪt|lợi nhuận|Profits increased this year.|Năm nay lợi nhuận đã tăng.
increase|v|ɪnˈkriːs|tăng|Sales increased by five percent.|Doanh số tăng năm phần trăm.
decrease|v|dɪˈkriːs|giảm|The number of visitors decreased.|Số lượng khách đã giảm.
loan|n|loʊn|khoản vay|He applied for a loan.|Anh ấy đã nộp đơn vay tiền.
tax|n|tæks|thuế|The price includes tax.|Giá đã bao gồm thuế.
payment|n|ˈpeɪmənt|khoản thanh toán|Your payment is late.|Khoản thanh toán của bạn bị trễ.
expense|n|ɪkˈspens|khoản chi|Travel expenses are paid by the company.|Chi phí đi lại do công ty chi trả.
financial|adj|faɪˈnænʃəl|thuộc về tài chính|We read the financial report.|Chúng tôi đã đọc báo cáo tài chính.`},
{id:'market',stage:4,vi:'Quảng cáo và tiếp thị',en:'Marketing',w:`
advertise|v|ˈædvərtaɪz|quảng cáo|They advertise on television.|Họ quảng cáo trên truyền hình.
advertisement|n|ˌædvərˈtaɪzmənt|mẩu quảng cáo|I saw your advertisement online.|Tôi đã thấy quảng cáo của bạn trên mạng.
campaign|n|kæmˈpeɪn|chiến dịch|The campaign was a success.|Chiến dịch đã thành công.
survey|n|ˈsɜːrveɪ|cuộc khảo sát|Please complete this short survey.|Vui lòng điền khảo sát ngắn này.
launch|v|lɔːntʃ|ra mắt, tung ra|We will launch the app in June.|Chúng tôi sẽ ra mắt ứng dụng vào tháng Sáu.
attract|v|əˈtrækt|thu hút|The sign attracts many customers.|Tấm biển thu hút nhiều khách hàng.
popular|adj|ˈpɑːpjələr|phổ biến, được ưa chuộng|This cafe is popular with students.|Quán này được sinh viên ưa thích.
sample|n|ˈsæmpəl|mẫu thử|Free samples are available today.|Hôm nay có mẫu thử miễn phí.
offer|n|ˈɔːfər|ưu đãi; lời đề nghị|This offer ends tomorrow.|Ưu đãi này kết thúc ngày mai.
improve|v|ɪmˈpruːv|cải thiện|We want to improve our service.|Chúng tôi muốn cải thiện dịch vụ.
quality|n|ˈkwɑːləti|chất lượng|The quality is very good.|Chất lượng rất tốt.
competitor|n|kəmˈpetɪtər|đối thủ cạnh tranh|Our competitors lowered their prices.|Các đối thủ đã hạ giá.`},
{id:'contract',stage:4,vi:'Hợp đồng và thỏa thuận',en:'Contracts',w:`
contract|n|ˈkɑːntrækt|hợp đồng|She signed the contract.|Cô ấy đã ký hợp đồng.
sign|v|saɪn|ký tên|Sign at the bottom of the page.|Hãy ký ở cuối trang.
signature|n|ˈsɪɡnətʃər|chữ ký|We need your signature here.|Chúng tôi cần chữ ký của bạn ở đây.
agree|v|əˈɡriː|đồng ý|I agree with your idea.|Tôi đồng ý với ý kiến của bạn.
agreement|n|əˈɡriːmənt|thỏa thuận|Both sides reached an agreement.|Hai bên đã đạt được thỏa thuận.
client|n|ˈklaɪənt|khách hàng (dùng dịch vụ)|Our client is from Japan.|Khách hàng của chúng tôi đến từ Nhật.
require|v|rɪˈkwaɪər|yêu cầu, đòi hỏi|This job requires experience.|Công việc này đòi hỏi kinh nghiệm.
provide|v|prəˈvaɪd|cung cấp|The hotel provides free parking.|Khách sạn có chỗ đỗ xe miễn phí.
include|v|ɪnˈkluːd|bao gồm|The price includes breakfast.|Giá đã gồm bữa sáng.
expire|v|ɪkˈspaɪər|hết hạn|My passport expires in March.|Hộ chiếu của tôi hết hạn vào tháng Ba.
renew|v|rɪˈnuː|gia hạn|They renewed the contract.|Họ đã gia hạn hợp đồng.
policy|n|ˈpɑːləsi|chính sách|Read the return policy first.|Hãy đọc chính sách đổi trả trước.`},
{id:'tech',stage:4,vi:'Máy móc và sửa chữa',en:'Technology',w:`
machine|n|məˈʃiːn|máy móc|The coffee machine is new.|Máy pha cà phê còn mới.
equipment|n|ɪˈkwɪpmənt|thiết bị (không đếm được)|The equipment is very expensive.|Thiết bị này rất đắt.
repair|v|rɪˈper|sửa chữa|He is repairing the printer.|Anh ấy đang sửa máy in.
install|v|ɪnˈstɔːl|lắp đặt, cài đặt|We installed new software.|Chúng tôi đã cài phần mềm mới.
replace|v|rɪˈpleɪs|thay thế|Please replace the old lamp.|Vui lòng thay cái đèn cũ.
technician|n|tekˈnɪʃən|kỹ thuật viên|The technician will come at two.|Kỹ thuật viên sẽ đến lúc hai giờ.
broken|adj|ˈbroʊkən|bị hỏng, bị vỡ|The window is broken.|Cửa sổ bị vỡ.
problem|n|ˈprɑːbləm|vấn đề|There is a problem with my order.|Đơn hàng của tôi có vấn đề.
update|v|ʌpˈdeɪt|cập nhật|Update your password today.|Hãy cập nhật mật khẩu hôm nay.
manual|n|ˈmænjuəl|sách hướng dẫn sử dụng|The manual is in the box.|Sách hướng dẫn ở trong hộp.
battery|n|ˈbætəri|pin|The battery lasts eight hours.|Pin dùng được tám tiếng.
warranty|n|ˈwɔːrənti|bảo hành|It has a two-year warranty.|Nó được bảo hành hai năm.`},
{id:'event',stage:4,vi:'Sự kiện và thông báo',en:'Events and notices',w:`
event|n|ɪˈvent|sự kiện|The event was very successful.|Sự kiện rất thành công.
announce|v|əˈnaʊns|thông báo|They announced the results.|Họ đã công bố kết quả.
announcement|n|əˈnaʊnsmənt|lời thông báo|Please listen to the announcement.|Vui lòng nghe thông báo.
register|v|ˈredʒɪstər|đăng ký|You can register online.|Bạn có thể đăng ký trên mạng.
participant|n|pɑːrˈtɪsɪpənt|người tham gia|Each participant gets a badge.|Mỗi người tham gia nhận một thẻ tên.
invite|v|ɪnˈvaɪt|mời|We invited all our clients.|Chúng tôi đã mời tất cả khách hàng.
celebrate|v|ˈseləbreɪt|ăn mừng, kỷ niệm|We celebrated his birthday at work.|Chúng tôi mừng sinh nhật anh ấy ở chỗ làm.
award|n|əˈwɔːrd|giải thưởng|She won an award.|Cô ấy đã giành một giải thưởng.
location|n|loʊˈkeɪʃən|địa điểm|The new location is bigger.|Địa điểm mới rộng hơn.
arrange|v|əˈreɪndʒ|sắp xếp|I will arrange a taxi.|Tôi sẽ sắp xếp một chiếc taxi.
speech|n|spiːtʃ|bài phát biểu|The director gave a speech.|Giám đốc đã có bài phát biểu.
notice|n|ˈnoʊtɪs|thông báo (viết)|There is a notice on the door.|Có một tờ thông báo trên cửa.`},
{id:'health',stage:4,vi:'Sức khỏe',en:'Health',w:`
doctor|n|ˈdɑːktər|bác sĩ|The doctor will see you now.|Bác sĩ sẽ khám cho bạn ngay bây giờ.
nurse|n|nɜːrs|y tá, điều dưỡng|The nurse is writing something.|Y tá đang viết gì đó.
hospital|n|ˈhɑːspɪtəl|bệnh viện|The hospital is open all night.|Bệnh viện mở cửa suốt đêm.
patient|n|ˈpeɪʃənt|bệnh nhân|The patient is resting.|Bệnh nhân đang nghỉ ngơi.
medicine|n|ˈmedɪsən|thuốc|Take this medicine after meals.|Uống thuốc này sau bữa ăn.
sick|adj|sɪk|bị ốm|He is sick today.|Hôm nay anh ấy bị ốm.
healthy|adj|ˈhelθi|khỏe mạnh|Walking keeps you healthy.|Đi bộ giúp bạn khỏe mạnh.
pain|n|peɪn|cơn đau|I have a pain in my back.|Tôi bị đau lưng.
exercise|n|ˈeksərsaɪz|việc tập thể dục|Exercise is good for you.|Tập thể dục tốt cho bạn.
insurance|n|ɪnˈʃʊrəns|bảo hiểm|Do you have health insurance?|Bạn có bảo hiểm y tế không?
pharmacy|n|ˈfɑːrməsi|nhà thuốc|The pharmacy is next to the bank.|Nhà thuốc ở cạnh ngân hàng.
recover|v|rɪˈkʌvər|hồi phục|She recovered quickly.|Cô ấy đã hồi phục nhanh.`}
];
const addTopics = l => { // tách từng dòng thành từ; vocab2.js cũng dùng
  l.forEach(t => {
    t.words = t.w.trim().split('\n').map((l, i) => {
      const [en, pos, ipa, vi, ex, exVi, note] = l.split('|');
      return {id: t.id + '.' + i, topic: t.id, en, pos, ipa, vi, ex, exVi, note};
    });
    delete t.w;
  });
  if (l !== TOPICS) TOPICS.push(...l);
};
addTopics(TOPICS);
