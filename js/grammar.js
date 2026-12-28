// Bài ngữ pháp. Cú pháp phần body, mỗi dòng một khối:
//   # tiêu đề   |  > câu tiếng Anh | dịch   |  = ô | ô | ô (dòng = đầu tiên là hàng tiêu đề)
//   ~ công thức |  ! lưu ý hay sai          |  còn lại là đoạn văn, **đậm**, `tiếng Anh`
// Câu hỏi: [câu hỏi, 'đáp án đúng|sai|sai', giải thích]. Đáp án đúng luôn viết đầu tiên, trang tự xáo trộn.
const GRAMMAR = [
{id:'be',stage:1,vi:'Đại từ và động từ to be',goal:'Nói được mình là ai, thế nào, ở đâu.',body:`
Trong tiếng Việt ta nói "Tôi mệt". Tiếng Anh bắt buộc phải có thêm một động từ ở giữa: \`I am tired\`. Động từ đó gọi là **to be**, nghĩa là "thì, là, ở".
# To be đổi theo người nói
= Chủ ngữ | To be | Viết tắt
= I (tôi) | am | I'm
= he (anh ấy), she (cô ấy), it (nó) | is | he's, she's, it's
= you (bạn), we (chúng tôi), they (họ) | are | you're, we're, they're
# Ba cách dùng
~ Chủ ngữ + am / is / are + (nghề nghiệp, tính chất, nơi chốn)
> I am a student. | Tôi là học viên.
> She is busy. | Cô ấy bận.
> They are in the office. | Họ ở trong văn phòng.
# Phủ định và câu hỏi
Phủ định: thêm \`not\` sau to be. Câu hỏi: đưa to be lên đầu câu.
> He is not here. | Anh ấy không có ở đây.
> Are you ready? | Bạn sẵn sàng chưa?
! Đừng bỏ quên to be trước tính từ. \`She busy\` là sai, phải là \`She is busy\`.`,q:[
['She ___ a teacher.','is|are|am','`She` đi với `is`.'],
['I ___ from Vietnam.','am|is|are','`I` luôn đi với `am`.'],
['They ___ in the meeting room.','are|is|am','`They` là số nhiều nên dùng `are`.'],
['The manager ___ busy today.','is|are|am','`The manager` là một người, giống như he hoặc she, nên dùng `is`.'],
['___ you ready?','Are|Is|Am','Câu hỏi đưa to be lên đầu. `You` đi với `are`.'],
['Câu nào đúng?','He is not late.|He not is late.|He not late.','Phủ định: to be đứng trước, `not` đứng sau.']]},

{id:'noun',stage:1,vi:'Danh từ số ít và số nhiều',goal:'Biết khi nào phải thêm -s, -es.',body:`
Tiếng Việt nói "một cái ghế, ba cái ghế", chữ "ghế" không đổi. Tiếng Anh thì từ hai trở lên phải **đổi danh từ sang số nhiều**.
# Cách đổi
= Trường hợp | Cách làm | Ví dụ
= Đa số danh từ | thêm -s | book → books
= Tận cùng s, x, ch, sh | thêm -es | box → boxes
= Phụ âm + y | đổi y thành -ies | company → companies
= Bất quy tắc | học thuộc | man → men, woman → women, child → children, person → people
> I need two boxes. | Tôi cần hai cái hộp.
> The women are talking. | Những người phụ nữ đang nói chuyện.
# Danh từ không đếm được
Một số danh từ không thêm -s và luôn coi là số ít: \`water\`, \`money\`, \`information\`, \`equipment\`, \`luggage\`, \`furniture\`.
> The information is on our website. | Thông tin có trên trang web của chúng tôi.
! TOEIC rất hay bẫy các từ \`information\`, \`equipment\`, \`luggage\`. Nhớ: không có -s, đi với \`is\`.`,q:[
['There are three ___ in the room.','chairs|chair|chaires','Số ba là số nhiều nên thêm -s: `chairs`.'],
['We have two ___ in the city.','companies|companys|company','Phụ âm + y đổi thành -ies.'],
['The ___ are playing outside.','children|childs|child','`Child` có số nhiều bất quy tắc là `children`.'],
['The ___ is new.','equipment|equipments|equipmentes','`Equipment` không đếm được nên không thêm -s.'],
['She bought four ___.','boxes|boxs|box','Tận cùng là x thì thêm -es.'],
['Two ___ are standing near the door.','men|mans|man','`Man` đổi thành `men`.']]},

{id:'article',stage:1,vi:'Mạo từ a, an, the',goal:'Hiểu khác nhau giữa "một cái bất kỳ" và "cái đó".',body:`
Mạo từ là từ nhỏ đứng trước danh từ. Tiếng Việt không có loại từ này nên người Việt rất hay quên.
# A và an: "một", nói đến lần đầu
\`a\` đứng trước từ **mở đầu bằng âm phụ âm**, \`an\` đứng trước từ **mở đầu bằng âm nguyên âm**.
Đa số từ có chữ cái đầu là a, e, i, o, u thì cũng mở đầu bằng âm nguyên âm: \`an email\`, \`an office\`. Nhưng có từ không như vậy, nên quyết định là ở **âm đọc ra**, không phải chữ cái.
> I have a question. | Tôi có một câu hỏi.
> She is an engineer. | Cô ấy là kỹ sư.
! Chữ cái đầu là phụ âm mà vẫn dùng \`an\`: \`an hour\` (chữ h câm). Chữ cái đầu là nguyên âm mà vẫn dùng \`a\`: \`a university\` (chữ u đọc là "yu").
# The: cái mà cả hai đã biết
> I bought a bag. The bag is blue. | Tôi mua một cái túi. Cái túi đó màu xanh.
> Please open the door. | Làm ơn mở cửa (cái cửa trong phòng này).
# Không dùng mạo từ
Khi nói chung chung với danh từ số nhiều hoặc không đếm được.
> I like coffee. | Tôi thích cà phê.
> Children need sleep. | Trẻ em cần ngủ.`,q:[
['He is ___ accountant.','an|a|the','`Accountant` bắt đầu bằng âm nguyên âm.'],
['I need ___ new computer.','a|an|không cần gì','Danh từ đếm được số ít phải có mạo từ. `New` bắt đầu bằng âm phụ âm.'],
['The meeting takes ___ hour.','an|a|không cần gì','Chữ h trong `hour` không đọc, nên âm đầu là nguyên âm.'],
['There is a cafe on this street. ___ cafe opens at seven.','The|A|An','Quán đã được nhắc ở câu trước nên dùng `the`.'],
['She studies at ___ university.','a|an|không cần gì','`University` đọc bắt đầu bằng âm /j/, là âm phụ âm.'],
['I drink ___ water every morning.','không cần gì|a|an','`Water` không đếm được, nói chung chung thì không cần mạo từ.']]},

{id:'poss',stage:1,vi:'Sở hữu và this, that, these, those',goal:'Nói được "của tôi, của anh ấy", "cái này, cái kia".',body:`
# Tính từ sở hữu: đứng trước danh từ
= Người | Của người đó | Ví dụ
= I | my | my desk
= you | your | your name
= he | his | his car
= she | her | her job
= it | its | its price
= we | our | our office
= they | their | their house
> Her brother is an engineer. | Anh trai cô ấy là kỹ sư.
Với tên người, thêm **'s**.
> This is Nam's desk. | Đây là bàn của Nam.
# Này và kia
= | Gần | Xa
= Số ít | this (cái này) | that (cái kia)
= Số nhiều | these (những cái này) | those (những cái kia)
> These documents are important. | Những tài liệu này quan trọng.
! \`its\` nghĩa là "của nó". \`it's\` là viết tắt của \`it is\`. Hai từ đọc giống nhau nhưng khác nghĩa.`,q:[
['She is looking for ___ key.','her|she|hers','Trước danh từ `key` cần tính từ sở hữu `her`.'],
['Mr. Lee left ___ phone on the desk.','his|her|he','`Mr.` là nam nên dùng `his`.'],
['___ books are mine.','These|This|That','`Books` số nhiều nên dùng `these` hoặc `those`.'],
['The company changed ___ name.','its|it\'s|it','"Tên của nó" là `its name`. `It\'s` nghĩa là `it is`.'],
['We love ___ new office.','our|us|we','Trước danh từ dùng `our`.'],
['___ is my manager, over there.','That|These|Those','`Over there` là ở xa, một người, nên dùng `that`.']]},

{id:'present',stage:1,vi:'Thì hiện tại đơn',goal:'Kể việc lặp lại hằng ngày và sự thật.',body:`
Dùng hiện tại đơn cho **thói quen**, **lịch trình cố định** và **sự thật**. Đây là thì gặp nhiều nhất.
# Công thức
~ I / you / we / they + động từ nguyên mẫu
~ he / she / it + động từ thêm -s hoặc -es
> I work in a bank. | Tôi làm ở ngân hàng.
> She works in a bank. | Cô ấy làm ở ngân hàng.
> The store opens at nine. | Cửa hàng mở cửa lúc chín giờ.
# Thêm -s thế nào
= Động từ | He / she / it
= work, read, open | works, reads, opens
= go, watch, finish | goes, watches, finishes
= study, carry | studies, carries
= have | has
# Từ hay đi kèm
\`always\` (luôn luôn), \`usually\` (thường), \`often\` (hay), \`sometimes\` (đôi khi), \`never\` (không bao giờ), \`every day\` (mỗi ngày).
> He usually arrives early. | Anh ấy thường đến sớm.
! Lỗi phổ biến nhất của người Việt là quên -s khi chủ ngữ là một người hoặc một vật: \`The train leaves\`, không phải \`The train leave\`.`,q:[
['Ms. Tran ___ in the sales department.','works|work|working','Một người, tương đương `she`, nên động từ thêm -s.'],
['We ___ lunch at noon.','eat|eats|eating','`We` đi với động từ nguyên mẫu.'],
['The bank ___ at four o\'clock.','closes|close|closing','`The bank` tương đương `it`, động từ thêm -s.'],
['He ___ English every evening.','studies|study|studys','Phụ âm + y đổi thành -ies.'],
['They always ___ the bus to work.','take|takes|taking','`They` đi với động từ nguyên mẫu.'],
['Our office ___ two meeting rooms.','has|have|having','`Have` đổi thành `has` với chủ ngữ số ít.']]},

{id:'dodoes',stage:1,vi:'Phủ định và câu hỏi với do, does',goal:'Hỏi và nói "không" với động từ thường.',body:`
Với to be, ta chỉ cần thêm not. Với **động từ thường**, phải mượn thêm \`do\` hoặc \`does\`.
# Phủ định
~ I / you / we / they + don't + động từ nguyên mẫu
~ he / she / it + doesn't + động từ nguyên mẫu
> I don't drink coffee. | Tôi không uống cà phê.
> He doesn't work on Sunday. | Anh ấy không làm việc Chủ nhật.
# Câu hỏi
~ Do / Does + chủ ngữ + động từ nguyên mẫu?
> Do you have a minute? | Bạn có rảnh một chút không?
> Does the bus stop here? | Xe buýt có dừng ở đây không?
Trả lời ngắn: \`Yes, I do.\` hoặc \`No, she doesn't.\`
! Khi đã có \`does\` thì động từ chính **trở về nguyên mẫu**: \`Does she work\`, không phải \`Does she works\`.`,q:[
['She ___ like tea.','doesn\'t|don\'t|isn\'t','`She` dùng `doesn\'t` với động từ thường `like`.'],
['___ you speak English?','Do|Does|Are','`You` với động từ thường `speak` dùng `Do`.'],
['Does he ___ a car?','have|has|having','Sau `does`, động từ trở về nguyên mẫu.'],
['We ___ work on weekends.','don\'t|doesn\'t|aren\'t','`We` dùng `don\'t`.'],
['___ the store open on Sunday?','Does|Do|Is it','`The store` là số ít nên dùng `Does`.'],
['The printer doesn\'t ___.','work|works|working','Sau `doesn\'t` là động từ nguyên mẫu.']]},

{id:'there',stage:2,vi:'There is, there are, some và any',goal:'Nói "có cái gì ở đâu", cực hay gặp trong Part 1.',body:`
# Có cái gì đó
~ There is + danh từ số ít hoặc không đếm được
~ There are + danh từ số nhiều
> There is a phone on the desk. | Có một cái điện thoại trên bàn.
> There are some boxes on the floor. | Có vài cái thùng trên sàn.
> Is there a bank near here? | Gần đây có ngân hàng không?
# Some và any
\`some\` (một vài, một ít) dùng trong câu khẳng định và lời mời. \`any\` (chút nào) dùng trong câu phủ định và câu hỏi.
> There aren't any seats. | Không còn chỗ ngồi nào.
> Would you like some tea? | Bạn dùng một ít trà nhé?
# Nhiều và ít
= Đếm được | Không đếm được
= many people | much time
= a few minutes | a little water
= a lot of books | a lot of money
! \`There have\` là sai. Tiếng Anh nói "có" ở một nơi bằng \`there is\`, \`there are\`.`,q:[
['There ___ two printers in the office.','are|is|have','`Two printers` là số nhiều.'],
['There ___ some milk in the kitchen.','is|are|has','`Milk` không đếm được nên dùng `is`.'],
['We don\'t have ___ paper.','any|some|many','Câu phủ định dùng `any`.'],
['How ___ people work here?','many|much|any','`People` đếm được nên dùng `many`.'],
['We only have a ___ time.','little|few|many','`Time` không đếm được nên dùng `a little`.'],
['Would you like ___ coffee?','some|much|many','Lời mời dùng `some`. `Many` chỉ đi với danh từ đếm được, còn `much` không dùng khi mời.']]},

{id:'cont',stage:2,vi:'Thì hiện tại tiếp diễn',goal:'Tả việc đang diễn ra, chìa khóa của Part 1.',body:`
Dùng khi việc **đang xảy ra ngay lúc này**, hoặc một **kế hoạch đã hẹn** trong tương lai gần.
~ am / is / are + động từ thêm -ing
> The man is reading a book. | Người đàn ông đang đọc sách.
> They are waiting for a bus. | Họ đang chờ xe buýt.
> We are meeting the client tomorrow. | Ngày mai chúng tôi gặp khách hàng.
# Thêm -ing
= Động từ | Thêm -ing
= read, talk | reading, talking
= write, use | writing, using (bỏ e)
= sit, run | sitting, running (gấp đôi phụ âm)
# So với hiện tại đơn
> She works in Hanoi. | Cô ấy làm việc ở Hà Nội (thường xuyên).
> She is working from home today. | Hôm nay cô ấy đang làm ở nhà (tạm thời).
Dấu hiệu: \`now\`, \`right now\`, \`at the moment\`, \`currently\`.
! Các động từ chỉ trạng thái như \`know\`, \`like\`, \`want\`, \`need\` thường không dùng -ing: \`I need help\`, không phải \`I am needing help\`.
! \`Have\` có hai trường hợp. Nghĩa là **có, sở hữu** thì không thêm -ing: \`I have a car\`. Nghĩa là **ăn, uống, tổ chức** thì thêm -ing được: \`They are having dinner\`, \`We are having a meeting\`.`,q:[
['The woman ___ on the phone right now.','is talking|talks|talk','`Right now` báo hiệu việc đang diễn ra.'],
['They ___ the street.','are crossing|is crossing|crossing','`They` đi với `are`, và phải có to be trước -ing.'],
['I ___ some help.','need|am needing|needing','`Need` là động từ trạng thái, không dùng -ing.'],
['Mr. Park is ___ an email.','writing|writeing|write','`Write` bỏ e rồi thêm -ing.'],
['We ___ a new manager next week.','are meeting|meets|meeting','Kế hoạch đã hẹn dùng hiện tại tiếp diễn.'],
['She usually ___ by train.','travels|is traveling|traveling','`Usually` chỉ thói quen nên dùng hiện tại đơn.']]},

{id:'prep',stage:2,vi:'Giới từ thời gian và nơi chốn',goal:'Dùng đúng in, on, at.',body:`
Hãy tưởng tượng một cái phễu: \`in\` rộng nhất, \`on\` vừa, \`at\` chính xác nhất.
# Thời gian
= Giới từ | Dùng với | Ví dụ
= in | tháng, năm, mùa, buổi | in May, in 2026, in the morning
= on | thứ, ngày | on Monday, on May 5
= at | giờ | at 9 o'clock, at noon, at night
> The meeting is on Tuesday at ten. | Cuộc họp vào thứ Ba lúc mười giờ.
# Nơi chốn
= Giới từ | Dùng với | Ví dụ
= in | bên trong, thành phố, nước | in the box, in Hanoi
= on | trên bề mặt, tầng, con phố | on the table, on the second floor
= at | một điểm, địa chỉ | at the door, at the airport
> Two people are sitting at a table. | Hai người đang ngồi ở bàn.
# Vị trí hay gặp trong Part 1
\`next to\` (bên cạnh), \`in front of\` (phía trước), \`behind\` (phía sau), \`under\` (dưới), \`between\` (giữa hai), \`across from\` (đối diện).
! \`by Friday\` là "muộn nhất vào thứ Sáu", \`until Friday\` là "kéo dài đến thứ Sáu". TOEIC hỏi cặp này rất thường xuyên.`,q:[
['The meeting starts ___ 2 p.m.','at|on|in','Giờ dùng `at`.'],
['Her birthday is ___ June.','in|on|at','Tháng dùng `in`.'],
['The store is closed ___ Sunday.','on|in|at','Thứ trong tuần dùng `on`.'],
['The keys are ___ the table.','on|in|at','Trên bề mặt dùng `on`.'],
['Please send the report ___ Friday at the latest.','by|until|in','Hạn chót dùng `by`.'],
['Our office is ___ the third floor.','on|in|at','Tầng nhà dùng `on`.']]},

{id:'wh',stage:2,vi:'Câu hỏi với từ để hỏi (WH)',goal:'Bắt được từ đầu câu, bí quyết của Part 2.',body:`
Trong Part 2, chỉ cần nghe rõ **từ đầu tiên** là bạn đã loại được nhiều đáp án sai.
= Từ hỏi | Hỏi về | Câu trả lời thường là
= Who | người | tên người, chức vụ
= What | cái gì, việc gì | đồ vật, hành động
= When | khi nào | thời gian
= Where | ở đâu | nơi chốn
= Why | tại sao | lý do, because
= Which | cái nào | lựa chọn
= How | như thế nào | cách làm
= How much / many | bao nhiêu | số tiền, số lượng
= How long | bao lâu | khoảng thời gian
~ Từ hỏi + do / does / is / are + chủ ngữ + động từ?
> Where is the meeting room? | Phòng họp ở đâu?
> When does the train leave? | Khi nào tàu chạy?
> Who is speaking first? | Ai nói trước?
! Câu hỏi bắt đầu bằng WH **không bao giờ** trả lời bằng Yes hoặc No. Thấy Yes, No là loại ngay.`,q:[
['___ is your manager? She\'s Ms. Kim.','Who|Where|When','Câu trả lời là tên người.'],
['___ does the store open? At nine.','When|Who|Why','Câu trả lời là giờ.'],
['___ are you going? To the airport.','Where|When|Who','Câu trả lời là nơi chốn.'],
['How ___ does it cost? Twenty dollars.','much|many|long','Hỏi giá tiền dùng `how much`.'],
['___ is she late? Because of the traffic.','Why|What|Which','Câu trả lời nêu lý do.'],
['Câu trả lời nào phù hợp với: "Where is the printer?"','Next to the window.|Yes, it is.|At three o\'clock.','`Where` hỏi nơi chốn, không trả lời Yes hay No.']]},

{id:'past',stage:2,vi:'Thì quá khứ đơn',goal:'Kể việc đã xong.',body:`
Việc đã xảy ra và **đã kết thúc**, thường có mốc thời gian: \`yesterday\`, \`last week\`, \`two days ago\`, \`in 2020\`.
# To be
~ I / he / she / it + was
~ you / we / they + were
> I was busy yesterday. | Hôm qua tôi bận.
# Động từ thường
Có quy tắc: thêm **-ed**. Bất quy tắc: phải học thuộc.
= Hiện tại | Quá khứ | Nghĩa
= call | called | gọi
= go | went | đi
= send | sent | gửi
= buy | bought | mua
= have | had | có
= take | took | lấy
= meet | met | gặp
= leave | left | rời đi
> She sent the email last night. | Cô ấy đã gửi email tối qua.
# Phủ định và câu hỏi dùng did
> We didn't receive the package. | Chúng tôi không nhận được gói hàng.
> Did you call the client? | Bạn đã gọi khách hàng chưa?
! Sau \`did\` và \`didn't\`, động từ trở về nguyên mẫu: \`didn't go\`, không phải \`didn't went\`.`,q:[
['They ___ the office at six yesterday.','left|leave|leaves','`Yesterday` là quá khứ. `Leave` đổi thành `left`.'],
['I ___ sick last week.','was|were|am','`I` trong quá khứ đi với `was`.'],
['Did she ___ the report?','finish|finished|finishes','Sau `did` là động từ nguyên mẫu.'],
['He ___ a new phone two days ago.','bought|buyed|buys','`Buy` có dạng quá khứ là `bought`.'],
['We ___ see the notice.','didn\'t|don\'t went|wasn\'t','Phủ định quá khứ với động từ thường dùng `didn\'t`.'],
['The packages ___ late.','were|was|is','`Packages` số nhiều nên dùng `were`.']]},

{id:'future',stage:2,vi:'Tương lai: will và be going to',goal:'Nói về kế hoạch và lời hứa.',body:`
# Will: quyết định ngay lúc nói, lời hứa, dự đoán, thông báo
~ will + động từ nguyên mẫu (mọi chủ ngữ như nhau)
> I will call you back. | Tôi sẽ gọi lại cho bạn.
> The store will be closed tomorrow. | Ngày mai cửa hàng sẽ đóng cửa.
Viết tắt \`I'll\`, \`we'll\`. Phủ định \`will not\` = \`won't\`.
# Be going to: đã có kế hoạch từ trước
~ am / is / are + going to + động từ nguyên mẫu
> We are going to hire two people. | Chúng tôi định tuyển hai người.
# Dấu hiệu
\`tomorrow\`, \`next week\`, \`soon\`, \`later today\`, \`in ten minutes\`.
# Rất hay trong bài nghe
Câu hỏi cuối của Part 3 thường là \`What will the man do next?\` (Người đàn ông sẽ làm gì tiếp theo?). Hãy chú ý câu có \`I'll...\` ở cuối đoạn.
! Sau \`will\` không thêm -s, không thêm to: \`She will come\`, không phải \`She will comes\` hay \`will to come\`.`,q:[
['The new store ___ next month.','will open|opened|will opens','`Next month` là tương lai, sau `will` là nguyên mẫu.'],
['I\'ll ___ you the file now.','send|sends|to send','Sau `will` là động từ nguyên mẫu.'],
['They are ___ to move to a new office.','going|go|will','Cấu trúc `be going to`.'],
['She ___ attend the meeting tomorrow. She is on a trip.','won\'t|didn\'t|doesn\'t','Phủ định tương lai là `won\'t`.'],
['The train will ___ in ten minutes.','arrive|arrives|arriving','Sau `will` là nguyên mẫu.'],
['He ___ going to buy a car.','is|will|does','`He is going to`.']]},

{id:'wordform',stage:3,vi:'Từ loại: danh, động, tính, trạng từ',goal:'Ăn điểm phần nhiều nhất của Part 5.',body:`
Rất nhiều câu Part 5 cho bốn từ cùng gốc và hỏi chọn **loại từ** nào. Bạn không cần hiểu hết câu, chỉ cần nhìn vị trí chỗ trống.
# Nhận mặt bằng đuôi từ
= Loại từ | Đuôi hay gặp | Ví dụ
= Danh từ (n) | -tion, -ment, -ness, -er, -ity | decision, payment, manager, quality
= Tính từ (adj) | -ful, -able, -ive, -al, -ous | helpful, available, expensive, final
= Trạng từ (adv) | tính từ + -ly | quickly, carefully, recently
= Động từ (v) | -ize, -ify, -en | organize, notify, widen
# Nhận mặt bằng vị trí
~ a / the / my + (tính từ) + DANH TỪ
~ to be + TÍNH TỪ
~ TÍNH TỪ + danh từ
~ động từ + (tân ngữ) + TRẠNG TỪ
> We made a quick decision. | Chúng tôi đã quyết định nhanh.
> The service is excellent. | Dịch vụ rất tốt.
> She works carefully. | Cô ấy làm việc cẩn thận.
Trạng từ cũng đứng trước tính từ, trước động từ, hoặc giữa hai động từ.
> The room is completely full. | Căn phòng kín hoàn toàn.
! Vài từ dễ nhầm: \`friendly\` có -ly nhưng là tính từ. \`Fast\`, \`hard\`, \`late\` vừa là tính từ vừa là trạng từ.`,q:[
['The ___ of the hotel is perfect.','location|locate|locally','Sau `the` và trước `of` cần danh từ.'],
['Please read the contract ___.','carefully|careful|care','Bổ nghĩa cho động từ `read` cần trạng từ.'],
['This is a very ___ product.','useful|use|usefully','Trước danh từ `product` cần tính từ.'],
['The company made a large ___ last year.','profit|profitable|profitably','Sau tính từ `large` cần danh từ.'],
['The new software is ___ easy to use.','surprisingly|surprising|surprise','Bổ nghĩa cho tính từ `easy` cần trạng từ.'],
['All employees must ___ the form.','complete|completion|completely','Sau `must` cần động từ nguyên mẫu.']]},

{id:'modal',stage:3,vi:'Can, could, should, must, may',goal:'Xin phép, đề nghị, nói quy định.',body:`
Nhóm này gọi là **động từ khuyết thiếu**. Chúng không thêm -s, và luôn theo sau bởi động từ nguyên mẫu.
~ can / could / should / must / may / might + động từ nguyên mẫu
= Từ | Nghĩa | Ví dụ
= can | có thể, được phép | You can park here.
= could | nhờ lịch sự; có thể (quá khứ) | Could you help me?
= should | nên | You should book early.
= must | phải (quy định) | Visitors must sign in.
= may | có thể, được phép (trang trọng) | You may leave now.
= might | có lẽ | It might rain.
# Nhờ vả lịch sự trong Part 2 và 3
> Could you send me the file? | Bạn gửi cho tôi tệp đó được không?
> Would you mind waiting? | Bạn vui lòng chờ được không?
# Have to = phải
\`have to\` đổi theo chủ ngữ và thời gian: \`She has to work\`, \`I had to wait\`.
! \`must not\` là "cấm", còn \`don't have to\` là "không cần". Hai nghĩa rất khác nhau.`,q:[
['Visitors must ___ a badge.','wear|to wear|wears','Sau `must` là động từ nguyên mẫu, không có to.'],
['Could you ___ the window, please?','open|opened|opening','Sau `could` là nguyên mẫu.'],
['You look tired. You ___ take a break.','should|must not|might not','Lời khuyên dùng `should`.'],
['She ___ speak three languages.','can|cans|can to','`Can` không thêm -s, không đi với to.'],
['Entrance is free. You ___ pay.','don\'t have to|must not|should','"Không cần trả tiền" là `don\'t have to`.'],
['He ___ to work late last night.','had|must|should','Quá khứ của "phải" là `had to`.']]},

{id:'compare',stage:3,vi:'So sánh hơn và so sánh nhất',goal:'Nói "hơn" và "nhất".',body:`
= | So sánh hơn | So sánh nhất
= Từ ngắn: cheap | cheaper than | the cheapest
= Kết thúc y: busy | busier than | the busiest
= Từ dài: expensive | more expensive than | the most expensive
= good | better than | the best
= bad | worse than | the worst
= many, much | more than | the most
> This room is bigger than that one. | Phòng này lớn hơn phòng kia.
> It is the most popular dish on the menu. | Đó là món được ưa thích nhất thực đơn.
# So sánh bằng
~ as + tính từ + as
> The new printer is as fast as the old one. | Máy in mới nhanh bằng máy cũ.
# Nhấn mạnh
\`much\`, \`far\`, \`even\` đứng trước so sánh hơn: \`much cheaper\` (rẻ hơn nhiều).
! Thấy \`than\` thì tìm dạng so sánh hơn. Thấy \`the ... in / of\` thì nghĩ đến so sánh nhất.`,q:[
['This hotel is ___ than that one.','cheaper|cheapest|cheap','Có `than` nên dùng so sánh hơn.'],
['It is the ___ building in the city.','tallest|taller|tall','Có `the` và `in the city` nên dùng so sánh nhất.'],
['The second test was ___ than the first.','more difficult|difficulter|most difficult','`Difficult` là từ dài nên dùng `more`.'],
['Her idea is ___ than mine.','better|gooder|best','`Good` đổi thành `better`.'],
['The new model is as ___ as the old one.','light|lighter|lightest','Giữa `as ... as` dùng tính từ gốc.'],
['Online orders are ___ cheaper.','much|very|most','Nhấn mạnh so sánh hơn dùng `much`, không dùng `very`.']]},

{id:'perfect',stage:3,vi:'Thì hiện tại hoàn thành',goal:'Phân biệt với quá khứ đơn.',body:`
Dùng khi việc bắt đầu hoặc xảy ra trong quá khứ nhưng **còn liên quan đến hiện tại**.
~ have / has + quá khứ phân từ (V3)
= Nguyên mẫu | Quá khứ | V3
= work | worked | worked
= send | sent | sent
= be | was, were | been
= go | went | gone
= see | saw | seen
= take | took | taken
= write | wrote | written
> I have worked here for two years. | Tôi đã làm ở đây được hai năm (và vẫn đang làm).
> She has already sent the invoice. | Cô ấy đã gửi hóa đơn rồi.
# Dấu hiệu
\`for\` + khoảng thời gian (for two years), \`since\` + mốc bắt đầu (since 2020), \`already\` (rồi), \`yet\` (chưa), \`just\` (vừa mới), \`recently\` (gần đây).
# So với quá khứ đơn
> I lost my key yesterday. | Hôm qua tôi mất chìa khóa (có mốc rõ, quá khứ đơn).
> I have lost my key. | Tôi mất chìa khóa rồi (giờ vẫn chưa có, hoàn thành).
! Có mốc quá khứ cụ thể như \`yesterday\`, \`last week\`, \`in 2019\` thì **không** dùng have, has.`,q:[
['She has ___ here since 2020.','worked|works|working','Sau `has` là V3.'],
['We ___ the client last Monday.','met|have met|has met','`Last Monday` là mốc quá khứ rõ, dùng quá khứ đơn.'],
['I have lived here ___ five years.','for|since|from','`Five years` là khoảng thời gian nên dùng `for`.'],
['They haven\'t finished ___.','yet|already|just','Câu phủ định "chưa" dùng `yet` ở cuối.'],
['The company has ___ a new store recently.','opened|open|opens','Sau `has` là V3.'],
['He has been the manager ___ March.','since|for|during','`March` là mốc bắt đầu nên dùng `since`.']]},

{id:'passive',stage:3,vi:'Câu bị động',goal:'Hiểu câu "được, bị" trong thông báo và Part 1.',body:`
Khi điều quan trọng là **vật bị tác động**, không phải ai làm, ta dùng bị động.
~ to be + V3 (+ by người làm)
> The company hired Lan. | Công ty đã tuyển Lan. (chủ động)
> Lan was hired by the company. | Lan được công ty tuyển. (bị động)
# Theo từng thì
= Thì | Bị động | Ví dụ
= Hiện tại đơn | am / is / are + V3 | Lunch is served at noon.
= Quá khứ đơn | was / were + V3 | The email was sent.
= Tương lai | will be + V3 | The store will be closed.
= Hoàn thành | have / has been + V3 | It has been repaired.
= Tiếp diễn | is / are being + V3 | The room is being cleaned.
! Trong Part 1, \`is being cleaned\` nghĩa là "đang được lau", trong tranh **phải có người đang lau**. Không có ai trong tranh thì câu này sai.
# Mẹo Part 5
Nhìn sau chỗ trống: **không có tân ngữ** thì thường là bị động, **có tân ngữ** thì thường là chủ động.`,q:[
['The report ___ yesterday.','was sent|sent|sends','Báo cáo "được gửi", quá khứ, bị động.'],
['Breakfast is ___ from six to ten.','served|serving|serve','`To be` + V3: bữa sáng được phục vụ.'],
['The store will ___ closed tomorrow.','be|is|been','Tương lai bị động là `will be` + V3.'],
['The manager ___ the contract last week.','signed|was signed|is signed','Có tân ngữ `the contract` nên là chủ động.'],
['All orders are checked ___ our staff.','by|for|with','Người thực hiện đi với `by`.'],
['The elevator has ___ repaired.','been|be|being','Hoàn thành bị động là `has been` + V3.']]},

{id:'toving',stage:4,vi:'To V hay V-ing',goal:'Biết sau động từ nào dùng dạng nào.',body:`
Khi hai động từ đi liền nhau, động từ thứ hai phải đổi thành **to + V** hoặc **V-ing**, tùy động từ đầu.
= Đi với to + V | Đi với V-ing
= want (muốn) | enjoy (thích)
= need (cần) | finish (xong)
= plan (dự định) | avoid (tránh)
= decide (quyết định) | consider (cân nhắc)
= hope (hy vọng) | suggest (gợi ý)
= agree (đồng ý) | mind (phiền)
= would like (muốn) | recommend (khuyên)
> We decided to change suppliers. | Chúng tôi quyết định đổi nhà cung cấp.
> He finished writing the report. | Anh ấy viết xong báo cáo.
# Sau giới từ luôn là V-ing
> Thank you for coming. | Cảm ơn bạn đã đến.
> She is interested in learning Japanese. | Cô ấy quan tâm đến việc học tiếng Nhật.
# To + V chỉ mục đích
> I called to confirm the order. | Tôi gọi để xác nhận đơn hàng.
! \`look forward to\` có chữ to nhưng đi với V-ing: \`I look forward to meeting you\`. Câu này nằm trong rất nhiều email TOEIC.`,q:[
['She wants ___ a new laptop.','to buy|buying|buy','`Want` đi với to + V.'],
['We enjoy ___ with your team.','working|to work|work','`Enjoy` đi với V-ing.'],
['Thank you for ___ us.','contacting|to contact|contact','Sau giới từ `for` là V-ing.'],
['He called ___ an appointment.','to make|making|make','Chỉ mục đích dùng to + V.'],
['I look forward to ___ from you.','hearing|hear|heard','`Look forward to` đi với V-ing.'],
['They decided ___ the event.','to postpone|postponing|postpone','`Decide` đi với to + V.']]},

{id:'conj',stage:4,vi:'Từ nối: because, although, despite...',goal:'Chọn đúng từ nối trong Part 5 và 6.',body:`
Mẹo quan trọng: nhìn **phía sau** chỗ trống là một câu (có chủ ngữ và động từ) hay chỉ là một cụm danh từ.
= Nghĩa | + câu (S + V) | + cụm danh từ, V-ing
= Vì | because, since | because of, due to
= Mặc dù | although, even though | despite, in spite of
= Trong khi | while | during
= Trước, sau | before, after | before, after
> The game was canceled because it rained. | Trận đấu bị hủy vì trời mưa.
> The game was canceled because of the rain. | Trận đấu bị hủy vì cơn mưa.
# Nối hai phần ngang hàng
\`and\` (và), \`but\` (nhưng), \`or\` (hoặc), \`so\` (nên).
# Đi theo cặp
\`both ... and\` (cả hai), \`either ... or\` (hoặc cái này hoặc cái kia), \`neither ... nor\` (không cái nào).
> The hotel is both clean and cheap. | Khách sạn vừa sạch vừa rẻ.
# Đứng đầu câu, có dấu phẩy
\`However,\` (tuy nhiên), \`Therefore,\` (vì vậy), \`In addition,\` (ngoài ra). Nhóm này ăn điểm Part 6.
! Đã có \`although\` thì không dùng thêm \`but\`. Đã có \`because\` thì không dùng thêm \`so\`.`,q:[
['The flight was delayed ___ bad weather.','because of|because|although','`Bad weather` là cụm danh từ nên dùng `because of`.'],
['___ the price is high, many people buy it.','Although|Despite|Because of','Phía sau là một câu, mang nghĩa "mặc dù".'],
['Please turn off your phone ___ the meeting.','during|while|because','`The meeting` là danh từ nên dùng `during`.'],
['The room is ___ large and quiet.','both|either|neither','Đi cặp `both ... and`.'],
['___ the heavy traffic, he arrived on time.','Despite|Although|Because','`The heavy traffic` là cụm danh từ, nghĩa "mặc dù".'],
['You can pay either by card ___ in cash.','or|and|nor','Đi cặp `either ... or`.']]},

{id:'relative',stage:4,vi:'Mệnh đề quan hệ: who, which, that',goal:'Đọc được câu dài mà không rối.',body:`
Mệnh đề quan hệ là phần thêm vào sau danh từ để nói rõ **người nào, vật nào**. Tiếng Việt dùng chữ "mà".
= Từ | Thay cho | Ví dụ
= who | người (làm chủ ngữ) | the woman who called you
= whom | người (làm tân ngữ) | the client whom we met
= which | vật | the report which I wrote
= that | người hoặc vật | the box that arrived
= whose | của người đó | the man whose car is red
= where | nơi chốn | the hotel where we stayed
> The man who is standing there is my boss. | Người đàn ông (mà) đang đứng đó là sếp tôi.
> I like the bag that you bought. | Tôi thích cái túi mà bạn mua.
# Cách đọc câu dài
Tạm bỏ qua phần từ \`who, which, that\` đến hết mệnh đề, tìm động từ chính trước.
> Customers who order online will receive a discount. | Khách đặt hàng trên mạng sẽ được giảm giá.
Câu gốc chỉ là: \`Customers will receive a discount\`.
! Sau dấu phẩy và sau giới từ không dùng \`that\`: \`The hotel, which opened in May, is full.\``,q:[
['The employee ___ won the award is Ms. Ha.','who|which|whose','`Employee` là người, làm chủ ngữ của `won`.'],
['This is the machine ___ needs repair.','that|who|where','`Machine` là vật nên dùng `that` hoặc `which`.'],
['The restaurant ___ we had lunch is closed.','where|which|who','Nơi chốn, theo sau là câu đầy đủ, nên dùng `where`.'],
['The customer ___ order was late called again.','whose|who|which','"Đơn hàng của người khách đó" nên dùng `whose`.'],
['The report, ___ was sent today, has an error.','which|that|who','Sau dấu phẩy, chỉ vật, dùng `which`.'],
['People ___ live nearby can walk to work.','who|which|whom','Chỉ người, làm chủ ngữ của `live`.']]},

{id:'cond',stage:4,vi:'Câu điều kiện với if',goal:'Hiểu "nếu... thì..." trong thông báo, email.',body:`
# Loại 1: có thể xảy ra (dùng nhiều nhất trong TOEIC)
~ If + hiện tại đơn, will / can / động từ nguyên mẫu
> If you order today, you will get free delivery. | Nếu đặt hôm nay, bạn sẽ được giao miễn phí.
> If you have any questions, please call us. | Nếu có câu hỏi, vui lòng gọi cho chúng tôi.
# Loại 2: tưởng tượng, không có thật ở hiện tại
~ If + quá khứ đơn, would + động từ nguyên mẫu
> If I had more time, I would learn Japanese. | Nếu có nhiều thời gian hơn, tôi sẽ học tiếng Nhật.
# Unless = nếu không
> You can't enter unless you have a ticket. | Bạn không thể vào nếu không có vé.
! Trong vế có \`if\` **không** dùng \`will\`: \`If it rains\`, không phải \`If it will rain\`. Quy tắc này cũng đúng với \`when\`, \`before\`, \`after\`, \`as soon as\`.`,q:[
['If you ___ now, you will catch the train.','leave|will leave|left','Vế `if` loại 1 dùng hiện tại đơn.'],
['If it rains, we ___ the event inside.','will hold|held|holding','Vế chính loại 1 dùng `will`.'],
['If I ___ rich, I would travel all year.','were|am|will be','Loại 2 dùng quá khứ, to be thường dùng `were`.'],
['Please call us if you ___ any problems.','have|will have|had had','Vế `if` dùng hiện tại đơn.'],
['You can\'t return the item ___ you have the receipt.','unless|if|because','"Trừ khi có biên lai" là `unless`.'],
['I will call you when I ___.','arrive|will arrive|arrived','Sau `when` nói về tương lai vẫn dùng hiện tại đơn.']]},

{id:'agree',stage:4,vi:'Hòa hợp chủ ngữ và động từ',goal:'Tìm đúng chủ ngữ thật trong câu dài.',body:`
Bạn đã biết he, she, it thì động từ thêm -s. TOEIC làm khó bằng cách **chèn chữ vào giữa** chủ ngữ và động từ.
# Bước 1: bỏ phần chen giữa
Phần bắt đầu bằng \`of, in, on, for, with, who, which, that\` thường là phần chen vào.
> The list of customers is on the desk. | Danh sách khách hàng ở trên bàn.
Chủ ngữ thật là \`list\` (số ít), không phải \`customers\`.
# Bước 2: nhớ các trường hợp đặc biệt
= Chủ ngữ | Động từ | Ví dụ
= every, each, everyone | số ít | Everyone is here.
= one of the + số nhiều | số ít | One of the printers is broken.
= danh từ không đếm được | số ít | The equipment is new.
= A and B | số nhiều | Lan and Minh are late.
= V-ing | số ít | Learning English takes time.
= a number of (nhiều) | số nhiều | A number of people are waiting.
= the number of (số lượng) | số ít | The number of guests is growing.
! \`news\` có chữ s nhưng là số ít: \`The news is good\`. \`People\` không có s nhưng là số nhiều: \`People are\`.
! \`Staff\` (toàn thể nhân viên) dùng được cả hai cách. Tiếng Anh Mỹ thường dùng số ít: \`The staff is friendly\`. Tiếng Anh Anh thường dùng số nhiều: \`The staff are friendly\`. Khi nói về từng người trong nhóm thì cũng dùng số nhiều: \`New staff need training\`.`,q:[
['The price of these tickets ___ too high.','is|are|be','Chủ ngữ thật là `price`, số ít.'],
['Each of the rooms ___ a desk.','has|have|having','`Each` đi với động từ số ít.'],
['One of our drivers ___ sick today.','is|are|were','`One of` đi với động từ số ít.'],
['The manager and her assistant ___ in a meeting.','are|is|was','A and B là số nhiều.'],
['The people in the lobby ___ waiting for a taxi.','are|is|be','`People` là số nhiều.'],
['A number of customers ___ asked for refunds.','have|has|is','`A number of` nghĩa là "nhiều", đi với động từ số nhiều.']]}
];

// Bài phát âm. q: [chữ được đọc, 'đáp án đúng|sai|...', giải thích]. Người học nghe rồi chọn.
const SOUNDS = [
{id:'alphabet',stage:1,vi:'Bảng chữ cái và cách đánh vần',goal:'Đọc được tên chữ cái, đánh vần tên và email.',letters:true,body:`
Bảng chữ cái tiếng Anh có 26 chữ. Bấm vào từng chữ để nghe rồi đọc theo ba lần.
# Những chữ người Việt hay nhầm
= Chữ | Đọc gần giống | Hay nhầm với
= A | "ây" | E
= E | "i" | I
= I | "ai" | Y
= G | "ji" | J ("jây")
= H | "ây-ch" | A
= W | "đáp-bồ-iu" | U
! Cách ghi bằng chữ Việt chỉ để dễ nhớ lúc đầu. Hãy luôn bấm nghe và bắt chước theo âm thật.
# Dùng ngay
> How do you spell your name? | Tên bạn đánh vần thế nào?
> My name is Lan. L, A, N. | Tôi tên Lan. L, A, N.`,q:[
['A','A|E|I','Chữ A đọc gần giống "ây".'],['E','E|I|A','Chữ E đọc gần giống "i".'],['I','I|E|Y','Chữ I đọc gần giống "ai".'],['G','G|J|Z','Chữ G đọc gần giống "ji", chữ J đọc gần giống "jây".'],['J','J|G|K','Chữ J đọc gần giống "jây".'],['R','R|L|A','Chữ R phải cong lưỡi ở cuối.']]},
{id:'short-long',stage:1,vi:'Nguyên âm ngắn và dài: ship và sheep',goal:'Phân biệt /ɪ/ với /iː/, /ʊ/ với /uː/.',body:`
Phiên âm quốc tế (IPA) là các ký hiệu trong dấu / /, cho biết **từ đọc thế nào**. Dấu \`ː\` nghĩa là âm kéo dài.
# /iː/ dài, môi cười rộng
> sheep | con cừu
> leave | rời đi
> seat | chỗ ngồi
# /ɪ/ ngắn, thả lỏng, gần giữa "i" và "ê"
> ship | con tàu
> live | sống
> sit | ngồi
# /uː/ dài, môi chu tròn
> food | thức ăn
> pool | hồ bơi
# /ʊ/ ngắn, môi hơi tròn, gần "ư" và "u"
> good | tốt
> pull | kéo
! Trong Part 1 và 2, đề hay dùng \`leave\` và \`live\`, \`seat\` và \`sit\` để đánh lừa.`,q:[
['sheep','sheep|ship','Âm /iː/ kéo dài.'],['live','live|leave','Âm /ɪ/ ngắn.'],['seat','seat|sit','Âm /iː/ kéo dài.'],['pull','pull|pool','Âm /ʊ/ ngắn.'],['fill','fill|feel','Âm /ɪ/ ngắn.'],['cheap','cheap|chip','Âm /iː/ kéo dài.']]},
{id:'e-ae-uh',stage:1,vi:'Bed, bad và bud',goal:'Phân biệt /e/, /æ/, /ʌ/ và /ɑː/.',body:`
# /e/ giống "e" tiếng Việt, miệng mở vừa
> bed | giường
> pen | cây bút
> men | những người đàn ông
# /æ/ mở miệng thật rộng, nửa "a" nửa "e"
> bad | tệ
> man | người đàn ông
> bag | cái túi
# /ʌ/ ngắn, gần giống "ă" và "ơ"
> cup | cái tách
> lunch | bữa trưa
> bus | xe buýt
# /ɑː/ mở họng, gần "a" dài (giọng Mỹ)
> job | công việc
> stop | dừng lại
! \`man\` (một người) và \`men\` (nhiều người) chỉ khác nhau đúng một âm. Part 1 rất hay dùng cặp này.`,q:[
['man','man|men','/æ/ mở miệng rộng.'],['pen','pen|pan','/e/ miệng mở vừa.'],['cup','cup|cap','/ʌ/ ngắn, miệng gần khép.'],['bad','bad|bed','/æ/ mở miệng rộng.'],['lunch','lunch|launch','/ʌ/ ngắn, khác với /ɔː/ trong `launch`.'],['cat','cat|cut','/æ/ mở rộng, khác với /ʌ/ trong `cut`.']]},
{id:'diphthong',stage:1,vi:'Nguyên âm đôi',goal:'Trượt đủ hai âm, không đọc cụt.',body:`
Nguyên âm đôi là **hai âm trượt vào nhau**. Người Việt hay đọc cụt âm sau.
# /eɪ/ "ê" trượt sang "i"
> day | ngày
> late | muộn
> table | cái bàn
# /aɪ/ "a" trượt sang "i"
> price | giá
> right | đúng, bên phải
# /oʊ/ "ô" trượt sang "u"
> phone | điện thoại
> open | mở
> close | đóng
# /aʊ/ "a" trượt sang "u"
> how | như thế nào
> house | ngôi nhà
# /ɔɪ/ "o" trượt sang "i"
> boy | cậu bé
> join | tham gia
! \`late\` /leɪt/ và \`let\` /let/ khác nhau ở chỗ trượt. Kéo đủ hai âm thì người nghe mới hiểu.`,q:[
['late','late|let','/eɪ/ trượt từ ê sang i.'],['cold','cold|called','/oʊ/ trượt từ ô sang u.'],['buy','buy|bay','/aɪ/ trượt từ a sang i.'],['pain','pain|pen','/eɪ/ trượt, khác với /e/.'],['boat','boat|bought','/oʊ/ trượt, khác với /ɔː/.'],['now','now|no','/aʊ/ trượt từ a sang u.']]},
{id:'consonant',stage:1,vi:'Phụ âm khó: th, sh, ch, j',goal:'Đặt lưỡi đúng chỗ cho các âm không có trong tiếng Việt.',body:`
# /θ/ và /ð/: đưa đầu lưỡi ra giữa hai hàm răng
/θ/ chỉ thổi hơi, /ð/ rung cổ họng.
> think | nghĩ
> three | số ba
> this | cái này
> mother | mẹ
# /ʃ/ chu môi, thổi mạnh như "suỵt"
> she | cô ấy
> shop | cửa hàng
> station | nhà ga
# /tʃ/ chặn hơi rồi bật ra
> chair | cái ghế
> check | kiểm tra
# /dʒ/ giống /tʃ/ nhưng rung cổ họng
> job | công việc
> manager | quản lý
# /z/ giống /s/ nhưng rung cổ họng
> zero | số không
> busy | bận
! \`think\` không phải là "thing" hay "tinh". Nếu thấy hơi thổi qua lưỡi và răng là bạn làm đúng.`,q:[
['think','think|sink','/θ/ có hơi thổi giữa lưỡi và răng.'],['three','three|tree','/θ/ khác với /t/.'],['she','she|see','/ʃ/ chu môi.'],['chair','chair|share','/tʃ/ có tiếng bật.'],['shop','shop|chop','/ʃ/ không có tiếng bật.'],['price','price|prize','/s/ không rung, /z/ rung.']]},
{id:'ending',stage:1,vi:'Âm cuối, thứ người Việt hay nuốt',goal:'Bật rõ phụ âm cuối từ.',body:`
Tiếng Việt không bật âm cuối, còn tiếng Anh thì **bắt buộc**. Bỏ âm cuối là người nghe hiểu sang từ khác.
= Nếu nuốt âm cuối | Có thể là từ nào?
= "nai" | nice, night, nine, knife
= "lai" | like, light, line, life
> nice | tốt đẹp
> night | ban đêm
> nine | số chín
> knife | con dao
# Cách tập
Đọc từ, rồi thổi nhẹ âm cuối như thì thầm: \`nigh...t\`, \`wor...k\`, \`hel...p\`.
> I like this desk. | Tôi thích cái bàn này.
> Please check the list. | Vui lòng kiểm tra danh sách.
! Khi nghe TOEIC, âm cuối thường rất nhẹ. Tập nói rõ thì tai cũng nghe ra rõ hơn.`,q:[
['nice','nice|night|nine','Kết thúc bằng /s/, có tiếng xì.'],['like','like|light|line','Kết thúc bằng /k/.'],['nine','nine|nice|knife','Kết thúc bằng /n/.'],['life','life|like|light','Kết thúc bằng /f/, răng chạm môi dưới.'],['back','back|bag|bad','Kết thúc bằng /k/, âm ngắn và không rung.'],['cart','cart|card|car','Kết thúc bằng /t/.']]},
{id:'s-ed',stage:1,vi:'Đuôi -s, -es và -ed',goal:'Đọc và nghe đúng đuôi từ.',body:`
# Đuôi -s, -es có ba cách đọc
= Đọc là | Khi từ kết thúc bằng | Ví dụ
= /s/ | âm không rung: p, t, k, f, th (/θ/) | books, stops, months
= /ɪz/ | s, x, z, sh, ch, j | boxes, watches, changes
= /z/ | các âm còn lại | opens, calls, days
> books | những quyển sách
> watches | xem; những chiếc đồng hồ
> opens | mở
# Đuôi -ed có ba cách đọc
= Đọc là | Khi từ kết thúc bằng | Ví dụ
= /t/ | âm không rung: p, k, f, s, x, sh, ch, th (/θ/) | worked, finished, fixed
= /ɪd/ | t, d | wanted, needed
= /d/ | các âm còn lại | called, opened
> worked | đã làm việc
> wanted | đã muốn
> called | đã gọi
! Chỉ \`-ted\` và \`-ded\` mới đọc thành một tiếng riêng. \`worked\` chỉ có **một** tiếng, không phải "guốc-kịt".
! Xét theo **âm** cuối, không theo chữ viết. \`fixed\` có x đọc là /ks/, \`laughed\` có gh đọc là /f/, nên đuôi đều là /t/. Còn \`used\` có s đọc là /z/ nên đuôi là /d/.`,q:[
['boxes','boxes|box','Có thêm tiếng /ɪz/.'],['wanted','wanted|want','Có thêm tiếng /ɪd/.'],['works','works|work','Có âm /s/ nhẹ ở cuối.'],['called','called|call','Có âm /d/ nhẹ ở cuối.'],['watches','watches|watch','Có thêm tiếng /ɪz/.'],['needed','needed|need','Có thêm tiếng /ɪd/.']]},
{id:'stress',stage:1,vi:'Trọng âm và nối âm',goal:'Nghe được tiếng Anh nói liền.',body:`
# Trọng âm
Từ có hai tiếng trở lên luôn có một tiếng **đọc to và cao hơn**. Dấu \`ˈ\` trong phiên âm đứng ngay trước tiếng đó.
> manager | quản lý: MA-na-ger
> hotel | khách sạn: ho-TEL
> computer | máy tính: com-PU-ter
> information | thông tin: in-for-MA-tion
Mẹo: từ có đuôi \`-tion\`, \`-sion\`, \`-ic\` thì trọng âm nằm ngay trước đuôi đó.
# Nối âm
Phụ âm cuối nối sang nguyên âm đầu của từ sau.
> Turn it on. | Bật nó lên. (nghe như "tơ-ni-ton")
> Check in at the desk. | Làm thủ tục ở quầy.
> Can I have it? | Cho tôi cái đó được không?
Chỉ có **một** âm /t/ và nó chuyển hẳn sang tiếng sau. Giọng Mỹ còn đọc /t/ giữa hai nguyên âm rất nhẹ, gần như đ: "tơ-ni-đon".
# Từ yếu
\`a, the, to, of, for, and, can\` được đọc lướt rất nhanh. Khi nghe, hãy bám vào **từ được nhấn**, đó là từ mang nghĩa.
! Không nghe được mọi từ là chuyện bình thường. Bắt được từ chính là đủ để chọn đáp án.`,q:[
['desert','desert (sa mạc: DE-sert)|dessert (món ngọt: des-SERT)','Trọng âm rơi vào tiếng đầu.'],['thirteen','thirteen (13)|thirty (30)','`Thirteen` có -teen dài ở cuối.'],['fifty','fifty (50)|fifteen (15)','`Fifty` nhấn tiếng đầu, đuôi ngắn.'],['check it out','check it out|check out|check in','Ba từ nối liền thành "che-ki-tao", giọng Mỹ gần như "che-ki-đao".'],['forty','forty (40)|fourteen (14)','`Forty` nhấn tiếng đầu.'],['an hour','an hour|our|a flower','Âm /n/ nối sang `hour`.']]}
];

// Bảng âm (giọng Mỹ): [ký hiệu, từ mẫu, mô tả ngắn]
const IPA = {
 'Nguyên âm đơn':[['iː','see','i kéo dài'],['ɪ','sit','i ngắn, thả lỏng'],['e','bed','e'],['æ','cat','a mở rộng miệng'],['ʌ','cup','ă pha ơ'],['ə','about','ơ rất nhẹ'],['ɜːr','bird','ơ cong lưỡi'],['ɑː','hot','a mở họng'],['ɔː','law','o kéo dài'],['ʊ','book','u ngắn'],['uː','food','u kéo dài']],
 'Nguyên âm đôi':[['eɪ','day','ê sang i'],['aɪ','my','a sang i'],['ɔɪ','boy','o sang i'],['aʊ','now','a sang u'],['oʊ','go','ô sang u']],
 'Phụ âm không rung':[['p','pen','bật môi'],['t','tea','bật đầu lưỡi'],['k','key','bật cuống lưỡi'],['f','fish','răng chạm môi'],['θ','think','lưỡi giữa răng'],['s','sun','xì'],['ʃ','she','suỵt'],['tʃ','chair','bật rồi suỵt'],['h','hat','thở ra']],
 'Phụ âm rung':[['b','bag','bật môi'],['d','door','bật đầu lưỡi'],['ɡ','go','bật cuống lưỡi'],['v','very','răng chạm môi'],['ð','this','lưỡi giữa răng'],['z','zoo','xì và rung'],['ʒ','measure','suỵt và rung'],['dʒ','job','ch và rung'],['m','man','khép môi'],['n','no','lưỡi chạm lợi'],['ŋ','sing','ng ở cuối'],['l','leg','lưỡi chạm lợi trên'],['r','red','cong lưỡi'],['w','we','chu môi'],['j','yes','d miền Nam']]
};
