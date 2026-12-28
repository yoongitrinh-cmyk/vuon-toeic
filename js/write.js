// Phần Viết: bài học, bài tập và đề kiểu TOEIC Writing. Mã câu theo vị trí nên chỉ thêm ở CUỐI mỗi danh sách.
// body dùng cú pháp như js/grammar.js. Bài tập: [kiểu, ...]
//   ['ord', câu đúng, nghĩa, giải thích]             xếp các từ thành câu
//   ['vi',  câu tiếng Việt, đáp án|đáp án khác, giải thích]   tự viết câu
//   ['fix', câu sai, đáp án|đáp án khác, nghĩa, giải thích]   sửa câu sai, tính cả viết hoa và dấu câu
const WLESSONS = [
{id:'cau',vi:'Câu đầu tiên của bạn',goal:'Viết được một câu đủ chủ ngữ và động từ.',body:`
Một câu tiếng Anh đúng luôn có đủ hai phần: **ai hoặc cái gì** (chủ ngữ) và **làm gì, thế nào** (động từ). Thiếu một trong hai là sai, dù dịch ra tiếng Việt vẫn hiểu.
# Khung câu ngắn nhất
~ Ai, cái gì + am / is / are + thế nào, ở đâu, là ai
> I am a student. | Tôi là học viên.
> The bank is near the hotel. | Ngân hàng ở gần khách sạn.
# Ba bước để viết một câu
= Bước | Tự hỏi | Ví dụ
= 1 | Mình nói về ai, cái gì? | My office
= 2 | Động từ nào? | is
= 3 | Nói thêm gì về nó? | near the station
> My office is near the station. | Văn phòng của tôi ở gần nhà ga.
# Câu nào cũng cần chủ ngữ
Tiếng Việt nói "Hôm nay nóng quá" là đủ. Tiếng Anh phải thêm \`it\` khi nói về thời tiết, giờ giấc.
> It is hot today. | Hôm nay trời nóng.
! Đừng viết \`I busy\`. Trước tính từ luôn cần to be: \`I am busy\`.`,q:[
['ord','My name is Lan.','Tên tôi là Lan.','Chủ ngữ là `My name`, động từ là `is`.'],
['ord','The bank is near the hotel.','Ngân hàng ở gần khách sạn.','Nơi chốn `near the hotel` đứng sau `is`.'],
['vi','Tôi bận.','I am busy.','`Busy` là tính từ nên cần `am` đứng trước.'],
['fix','She tired today.','She is tired today.|Today she is tired.|Today, she is tired.','Hôm nay cô ấy mệt.','`Tired` là tính từ, thiếu `is` ở trước.'],
['vi','Họ ở trong văn phòng.','They are in the office.|They are at the office.','`They` đi với `are`, và nơi chốn cần `the`: `in the office`.'],
['fix','Is very hot today.','It is very hot today.|Today is very hot.|Today it is very hot.|Today, it is very hot.','Hôm nay trời rất nóng.','Câu thiếu chủ ngữ. Nói về thời tiết thì dùng `it`.']]},

{id:'dau',vi:'Viết hoa và dấu câu',goal:'Câu gọn gàng, không mất điểm oan.',body:`
Viết hoa và dấu câu sai không làm câu khó hiểu, nhưng người chấm nhìn thấy ngay. Đây là phần dễ lấy điểm nhất.
# Khi nào viết hoa
= Viết hoa | Ví dụ
= Chữ đầu câu | The store is open.
= Chữ I nghĩa là "tôi", ở bất kỳ đâu | My friend and I
= Tên người, nơi chốn, công ty | Lan, Hanoi, Vietnam
= Thứ, tháng, ngôn ngữ | Monday, June, English
# Dấu ở cuối câu
~ Câu kể: dấu chấm. Câu hỏi: dấu chấm hỏi
> The store opens on Monday. | Cửa hàng mở cửa vào thứ Hai.
> Is the store open on Monday? | Thứ Hai cửa hàng có mở không?
# Dấu phẩy
Dùng khi kể từ ba thứ trở lên, và trước \`but\`, \`so\` khi nối hai câu.
> We need pens, paper, and folders. | Chúng tôi cần bút, giấy và bìa hồ sơ.
> It is late, so I will go home. | Muộn rồi nên tôi sẽ về nhà.
# Khoảng trắng
Dấu câu dính liền với chữ đứng trước, rồi cách chữ sau một khoảng.
! Chữ \`I\` nghĩa là "tôi" lúc nào cũng viết hoa, kể cả khi đứng giữa câu.`,q:[
['fix','i live in hanoi.','I live in Hanoi.|I live in Ha Noi.','Tôi sống ở Hà Nội.','Viết hoa chữ `I` và tên thành phố.'],
['fix','The meeting is on monday.','The meeting is on Monday.','Cuộc họp vào thứ Hai.','Thứ trong tuần luôn viết hoa.'],
['fix','Are you free tomorrow.','Are you free tomorrow?','Ngày mai bạn có rảnh không?','Câu hỏi kết thúc bằng dấu chấm hỏi.'],
['fix','My friend and i speak english.','My friend and I speak English.','Bạn tôi và tôi nói tiếng Anh.','Viết hoa chữ `I` và tên ngôn ngữ.'],
['fix','We need pens paper and folders.','We need pens, paper, and folders.|We need pens, paper and folders.','Chúng tôi cần bút, giấy và bìa hồ sơ.','Kể ba thứ thì cần dấu phẩy ở giữa.'],
['vi','Cửa hàng mở cửa vào thứ Hai.','The store opens on Monday.|The store is open on Monday.|The shop opens on Monday.|The shop is open on Monday.|The store opens on Mondays.','Trước thứ dùng `on`, và `Monday` viết hoa.']]},

{id:'dongtu',vi:'Ai làm gì, ở đâu, khi nào',goal:'Viết được câu kể việc mỗi ngày.',body:`
Khi kể việc ai đó làm, ta dùng động từ thường. Tiếng Anh xếp các phần theo thứ tự khá cố định.
# Thứ tự trong câu
~ Ai + động từ + cái gì + ở đâu + khi nào
= Ai | Động từ | Cái gì | Ở đâu, khi nào
= She | checks | her email | every morning
= We | have | a meeting | on Monday
= I | eat | lunch | at the office at noon
> She checks her email every morning. | Sáng nào cô ấy cũng xem email.
> I eat lunch at the office at noon. | Tôi ăn trưa ở văn phòng lúc 12 giờ.
# Thêm -s khi chủ ngữ là một người, một vật
\`He\`, \`she\`, \`it\` hoặc một cái tên thì động từ thêm -s hoặc -es. Riêng \`have\` đổi thành \`has\`.
> My brother works at a bank. | Anh trai tôi làm ở ngân hàng.
# Câu phủ định
~ Ai + do not / does not + động từ gốc
> He does not work on Sunday. | Chủ nhật anh ấy không làm việc.
! Đã có \`does\` thì động từ sau trở về dạng gốc: \`does not work\`, không viết \`does not works\`.`,q:[
['ord','She checks her email every morning.','Sáng nào cô ấy cũng xem email.','Thời gian `every morning` đứng cuối câu.'],
['vi','Tôi làm việc trong một văn phòng.','I work in an office.|I work at an office.','`Office` mở đầu bằng âm nguyên âm nên dùng `an`.'],
['fix','He work at a bank.','He works at a bank.','Anh ấy làm ở ngân hàng.','`He` thì động từ thêm -s.'],
['fix','She does not likes coffee.',"She does not like coffee.",'Cô ấy không thích cà phê.','Sau `does not` là động từ gốc.'],
['vi','Chúng tôi có một cuộc họp vào thứ Hai.','We have a meeting on Monday.|On Monday, we have a meeting.','`Meeting` đếm được nên cần `a`. Trước thứ dùng `on`.'],
['ord','I eat lunch at the office at noon.','Tôi ăn trưa ở văn phòng lúc 12 giờ.','Nơi chốn viết trước, thời gian viết sau.']]},

{id:'tranh',vi:'Tả một bức tranh',goal:'Nhìn tranh, viết được một câu đúng.',body:`
Trong bài TOEIC Writing, năm câu đầu là nhìn tranh rồi viết **một câu**. Chỉ cần hai khung câu dưới đây là tả được gần hết các tranh.
# Khung 1: có người đang làm gì đó
~ Ai + is / are + động từ thêm -ing + cái gì
> The woman is reading a book. | Người phụ nữ đang đọc sách.
> Two men are carrying boxes. | Hai người đàn ông đang bê hộp.
# Khung 2: có cái gì ở đâu
~ There is / There are + cái gì + ở đâu
> There is a clock on the wall. | Có một cái đồng hồ trên tường.
> There are three boxes on the floor. | Có ba cái hộp trên sàn.
# Từ chỉ chỗ hay dùng
= Từ | Nghĩa | Ví dụ
= in | trong | in the room
= on | trên mặt | on the table
= next to | bên cạnh | next to the door
= behind | phía sau | behind the desk
= in front of | phía trước | in front of the store
! \`The man reading a book\` chưa thành câu vì thiếu \`is\`. Phải viết \`The man is reading a book\`.`,q:[
['ord','The woman is reading a book.','Người phụ nữ đang đọc sách.','Khung 1: `is` + động từ thêm -ing.'],
['fix','The man reading a newspaper.','The man is reading a newspaper.','Người đàn ông đang đọc báo.','Thiếu `is` trước `reading`.'],
['fix','There is two cups on the table.','There are two cups on the table.','Có hai cái tách trên bàn.','Từ hai thứ trở lên thì dùng `There are`.'],
['vi','Có một cái đèn bên cạnh ghế sofa.','There is a lamp next to the sofa.|There is a lamp beside the sofa.|There is a lamp by the sofa.|There is a light next to the sofa.|There is a lamp near the sofa.|A lamp is next to the sofa.','Khung 2: `There is` + cái gì + ở đâu.'],
['vi','Họ đang đợi xe buýt.','They are waiting for the bus.|They are waiting for a bus.','`Wait` luôn đi với `for`.'],
['ord','A man is standing in front of the store.','Một người đàn ông đang đứng trước cửa hàng.','`In front of` là phía trước.']]},

{id:'haitu',vi:'Viết câu với hai từ cho sẵn',goal:'Làm được câu 1 đến câu 5 của TOEIC Writing.',body:`
Đề cho một bức tranh và **hai từ**. Bạn viết một câu tả tranh, trong câu có đủ hai từ đó. Được đổi dạng từ (\`read\` thành \`is reading\`, \`box\` thành \`boxes\`) và được đổi thứ tự.
# Làm theo bốn bước, ví dụ với wait / bus
= Bước | Làm gì | Ra được
= 1 | Tìm động từ trong hai từ | wait
= 2 | Nhìn tranh: ai đang làm? | Two people
= 3 | Ghép vào khung -ing | Two people are waiting
= 4 | Gắn từ còn lại | for the bus
> Two people are waiting for the bus. | Hai người đang đợi xe buýt.
# Khi cả hai từ đều là đồ vật, ví dụ cup / desk
Dùng \`There is\` và một từ chỉ chỗ.
> There is a cup on the desk. | Có một cái tách trên bàn làm việc.
# Khi có từ nối, ví dụ umbrella / because
Viết hai ý, nối bằng từ đó.
> They are holding umbrellas because it is raining. | Họ đang cầm ô vì trời mưa.
! Đề yêu cầu **một câu**. Viết hai câu rời nhau, mỗi câu một từ, sẽ bị trừ điểm.`,q:[
['vi','Cô ấy đang viết một bản báo cáo. (write / report)','She is writing a report.|She is writing the report.','`Write` bỏ e rồi thêm -ing: `writing`.'],
['vi','Có một cái tách trên bàn làm việc. (cup / desk)','There is a cup on the desk.|A cup is on the desk.|There is a cup on a desk.','Hai đồ vật thì dùng `There is` và từ chỉ chỗ.'],
['ord','They are holding umbrellas because it is raining.','Họ đang cầm ô vì trời đang mưa.','`Because` nối hai ý thành một câu.'],
['fix','Some people is waiting for the bus.','Some people are waiting for the bus.','Vài người đang đợi xe buýt.','`People` là số nhiều nên đi với `are`.'],
['vi','Người đàn ông đang bê hai cái hộp. (carry / box)','The man is carrying two boxes.|A man is carrying two boxes.','`Box` thêm -es khi có từ hai cái.'],
['fix','The books on the shelf.','The books are on the shelf.','Những quyển sách ở trên kệ.','Câu chưa có động từ, thiếu `are`.']]},

{id:'noi',vi:'Nối hai ý thành một câu',goal:'Dùng and, but, so, because cho câu dài hơn.',body:`
Viết toàn câu ngắn thì đúng nhưng cụt. Nối hai ý lại sẽ được điểm cao hơn ở phần "câu đa dạng".
# Các từ nối hay dùng
= Từ | Nghĩa | Ví dụ
= and | và | I called him and sent an email.
= but | nhưng | The hotel is small, but it is clean.
= so | nên | It rained, so we stayed home.
= because | vì | I was late because the bus was full.
= when | khi | He will call you when he arrives.
= although | mặc dù | Although it is small, the hotel is clean.
> The hotel is small, but it is clean. | Khách sạn nhỏ nhưng sạch.
> I was late because the bus was full. | Tôi đến muộn vì xe buýt đông.
# Đưa because lên đầu câu
Khi đứng đầu câu, vế đó kết thúc bằng dấu phẩy.
> Because the bus was full, I was late. | Vì xe buýt đông nên tôi đến muộn.
! Tiếng Việt nói "vì... nên", "tuy... nhưng". Tiếng Anh chỉ dùng **một** từ nối. Có \`because\` thì bỏ \`so\`, có \`although\` thì bỏ \`but\`.`,q:[
['fix','Because it rained, so we stayed home.','Because it rained, we stayed home.|It rained, so we stayed home.|We stayed home because it rained.','Vì trời mưa nên chúng tôi ở nhà.','Đã có `because` thì bỏ `so`.'],
['fix','Although the hotel is small, but it is clean.','Although the hotel is small, it is clean.|The hotel is small, but it is clean.','Tuy khách sạn nhỏ nhưng sạch.','Đã có `although` thì bỏ `but`.'],
['ord','I was late because the bus was full.','Tôi đến muộn vì xe buýt đông.','`Because` đứng giữa thì không cần dấu phẩy.'],
['vi','Tôi mệt nên tôi về nhà.','I was tired, so I went home.|I am tired, so I go home.|I am tired, so I am going home.|I went home because I was tired.','`So` nối kết quả, trước `so` có dấu phẩy.'],
['vi','Cửa hàng nhỏ nhưng sạch sẽ.','The store is small but clean.|The store is small, but it is clean.|The shop is small but clean.|The shop is small, but it is clean.','`But` nối hai ý trái nhau.'],
['ord','He will call you when he arrives.','Khi đến nơi anh ấy sẽ gọi cho bạn.','Sau `when` dùng hiện tại đơn, dù nói chuyện tương lai.']]},

{id:'thu',vi:'Mở đầu và kết thúc email',goal:'Có sẵn khung email, chỉ cần điền nội dung.',body:`
Email công việc gần như luôn có năm phần giống nhau. Thuộc khung này là bạn đã có điểm bố cục.
# Khung năm phần
= Phần | Ví dụ
= Lời chào | Dear Ms. Kim,
= Lý do viết | Thank you for your email.
= Nội dung | trả lời từng điều được hỏi
= Câu kết | Please let me know if you have any questions.
= Chào cuối và tên | Best regards, xuống dòng rồi ghi tên
# Lời chào
Biết tên thì viết \`Dear Mr.\` (nam) hoặc \`Dear Ms.\` (nữ) và họ. Không biết tên thì viết \`Dear Sir or Madam\`. Người quen thì viết \`Hi Tom\`. Sau lời chào có dấu phẩy rồi xuống dòng.
# Câu mở đầu
> Thank you for your email. | Cảm ơn email của bạn.
> I am writing to ask about the meeting. | Tôi viết thư để hỏi về cuộc họp.
# Câu kết
> Please let me know if you have any questions. | Hãy cho tôi biết nếu bạn có câu hỏi nào.
> I look forward to hearing from you. | Tôi mong sớm nhận được hồi âm.
! Sau \`look forward to\` là động từ thêm -ing: \`hearing\`, không phải \`hear\`.`,q:[
['ord','Thank you for your email.','Cảm ơn email của bạn.','Câu mở đầu an toàn cho mọi email trả lời.'],
['ord','I am writing to ask about the meeting.','Tôi viết thư để hỏi về cuộc họp.','`I am writing to` + việc bạn muốn làm.'],
['fix','I look forward to hear from you.','I look forward to hearing from you.|I am looking forward to hearing from you.','Tôi mong sớm nhận được hồi âm.','Sau `look forward to` là động từ thêm -ing.'],
['ord','Please let me know if you have any questions.','Hãy cho tôi biết nếu bạn có câu hỏi nào.','Câu kết dùng được cho hầu hết email.'],
['vi','Cảm ơn bạn đã giúp đỡ.','Thank you for your help.|Thanks for your help.|Thank you for helping me.','`Thank you for` + danh từ.'],
['vi','Tôi viết thư để hỏi về giá phòng.','I am writing to ask about the room price.|I am writing to ask about room prices.|I am writing to ask about the room prices.|I am writing to ask about your room prices.|I am writing to ask about the price of the room.|I am writing to ask about the price of a room.','Sau `ask about` là điều bạn muốn hỏi.']]},

{id:'lichsu',vi:'Hỏi, nhờ, xin lỗi cho lịch sự',goal:'Viết đúng giọng điệu của email công việc.',body:`
Cùng một ý, viết lịch sự sẽ được đánh giá cao hơn. Bạn chỉ cần thuộc vài mẫu câu.
# Mẫu câu theo việc bạn muốn làm
= Muốn | Viết
= Nhờ việc | Could you please + động từ gốc?
= Hỏi thông tin | Could you tell me + điều muốn hỏi?
= Nói mình muốn gì | I would like to + động từ gốc
= Đề nghị | We could + động từ gốc
= Xin lỗi | I am sorry for / about + danh từ
= Từ chối | Unfortunately, I cannot + động từ gốc
> Could you please send me the price list? | Bạn có thể gửi tôi bảng giá được không?
> I would like to book a room for two nights. | Tôi muốn đặt một phòng cho hai đêm.
> I am sorry for the delay. | Tôi xin lỗi vì sự chậm trễ.
> Unfortunately, I cannot attend the meeting. | Rất tiếc, tôi không thể dự cuộc họp.
> We could meet on Friday instead. | Thay vào đó chúng ta có thể gặp vào thứ Sáu.
! Sau \`could\`, \`can\`, \`should\`, \`will\` là động từ gốc, **không có** \`to\`. Nhưng \`would like\` thì **có** \`to\`.`,q:[
['ord','Could you please send me the price list?','Bạn có thể gửi tôi bảng giá được không?','`Could you please` + động từ gốc.'],
['fix','Could you to call me tomorrow?','Could you call me tomorrow?|Could you please call me tomorrow?','Ngày mai bạn gọi cho tôi được không?','Sau `could you` không có `to`.'],
['vi','Tôi xin lỗi vì sự chậm trễ.','I am sorry for the delay.|I am sorry about the delay.|We are sorry for the delay.|I apologize for the delay.|Sorry for the delay.','`Sorry for` hoặc `sorry about` + danh từ, cả hai đều đúng.'],
['ord','Unfortunately, I cannot attend the meeting.','Rất tiếc, tôi không thể dự cuộc họp.','`Attend` đi thẳng với danh từ, không cần `to`.'],
['vi','Tôi muốn đặt một phòng.','I would like to book a room.|I would like to reserve a room.|I want to book a room.|I want to reserve a room.','`Would like to` lịch sự hơn `want to`.'],
['fix','I would like know the price.','I would like to know the price.','Tôi muốn biết giá.','`Would like` cần có `to` trước động từ.']]},

{id:'traloi',vi:'Trả lời trọn một email',goal:'Làm được câu 6 và câu 7 của TOEIC Writing.',body:`
Ở câu 6 và 7, bạn đọc một email rồi viết thư trả lời, mỗi thư 10 phút. Đề luôn ghi rõ phải có gì, ví dụ "đưa hai thông tin và hỏi một câu".
# Chia 10 phút thế nào
= Phút | Làm gì
= 1–2 | Đọc email, tìm những điều người ta hỏi
= 3 | Ghi nhanh mỗi yêu cầu một ý
= 4–8 | Viết: chào, cảm ơn, từng ý, câu kết, tên
= 9–10 | Soát lỗi
# Một thư trả lời mẫu
Người ta hỏi: khi nào bạn đến được, bạn cần gì?
> Dear Mr. Park, | Kính gửi ông Park,
> Thank you for your email. I can come to your office on Monday at ten. | Cảm ơn email của ông. Tôi có thể đến văn phòng ông vào 10 giờ thứ Hai.
> I need a large room and a computer. | Tôi cần một phòng lớn và một máy tính.
> Is there a projector in the room? | Trong phòng có máy chiếu không?
> Best regards, Lan | Trân trọng, Lan
# Từ giúp các ý liền nhau
\`First,\` (trước hết), \`Also,\` (ngoài ra), \`Finally,\` (cuối cùng).
! Thiếu một yêu cầu là mất nhiều điểm hơn sai vài lỗi ngữ pháp. Viết xong hãy đếm lại đủ ý chưa.`,q:[
['ord','I can come to your office on Monday at ten.','Tôi có thể đến văn phòng bạn vào 10 giờ thứ Hai.','Ngày viết trước, giờ viết sau đều được. Nhớ `on Monday`, `at ten`.'],
['ord','Is there a projector in the room?','Trong phòng có máy chiếu không?','Câu hỏi thì đưa `Is` lên trước `there`.'],
['vi','Tôi cần một phòng lớn và một cái máy tính.','I need a large room and a computer.|I need a big room and a computer.','Mỗi danh từ đếm được cần một chữ `a`.'],
['fix','I have two question about the order.','I have two questions about the order.','Tôi có hai câu hỏi về đơn hàng.','Từ hai trở lên thì danh từ thêm -s.'],
['vi','Khi nào đơn hàng sẽ đến?','When will the order arrive?|When will my order arrive?|When will the order come?|When will the order be here?','Câu hỏi: `When` + `will` + chủ ngữ + động từ gốc.'],
['fix','We can discuss about the price on Friday.','We can discuss the price on Friday.|On Friday, we can discuss the price.','Chúng ta có thể bàn về giá vào thứ Sáu.','`Discuss` đã có nghĩa "bàn về", không thêm `about`.']]},

{id:'ykien',vi:'Nêu ý kiến và lý do',goal:'Viết được ý kiến của mình kèm lý do rõ ràng.',body:`
Câu 8 của TOEIC Writing hỏi ý kiến của bạn: đồng ý hay không, thích cái nào hơn. Không có ý kiến đúng hay sai. Người chấm chỉ xem bạn có **lý do** rõ ràng không.
# Câu nêu ý kiến
~ I think / I believe / In my opinion, + một câu đầy đủ
> I think working from home is better. | Tôi nghĩ làm việc ở nhà tốt hơn.
> In my opinion, teamwork is very important. | Theo tôi, làm việc nhóm rất quan trọng.
= Muốn nói | Viết
= Đồng ý | I agree with this idea.
= Không đồng ý | I do not agree with this idea.
= Thích A hơn B | I prefer tea to coffee.
# Câu nêu lý do
> First, I can save time. | Thứ nhất, tôi có thể tiết kiệm thời gian.
> Second, it is quiet at home. | Thứ hai, ở nhà yên tĩnh.
> One reason is that it is cheap. | Một lý do là nó rẻ.
! \`Agree\` là động từ nên không cần to be. Viết \`I agree\`, đừng viết \`I am agree\`.`,q:[
['fix','I am agree with this idea.','I agree with this idea.','Tôi đồng ý với ý kiến này.','`Agree` là động từ, bỏ `am`.'],
['ord','I think working from home is better.','Tôi nghĩ làm việc ở nhà tốt hơn.','`Working from home` là chủ ngữ, tính là số ít.'],
['vi','Thứ nhất, tôi có thể tiết kiệm thời gian.','First, I can save time.|Firstly, I can save time.','Sau `First` có dấu phẩy. Sau `can` là động từ gốc.'],
['ord','In my opinion, teamwork is very important.','Theo tôi, làm việc nhóm rất quan trọng.','`In my opinion,` rồi tới một câu đầy đủ.'],
['vi','Tôi thích trà hơn cà phê.','I prefer tea to coffee.|I like tea more than coffee.|I like tea better than coffee.','`Prefer` A `to` B là thích A hơn B.'],
['fix','People needs more free time.','People need more free time.','Mọi người cần thêm thời gian rảnh.','`People` là số nhiều nên động từ không thêm -s.']]},

{id:'doan',vi:'Viết một đoạn văn',goal:'Phát triển một ý thành bốn câu liền mạch.',body:`
Một lý do viết trong một câu thì chưa đủ thuyết phục. Hãy kéo nó thành một đoạn bốn câu.
# Khung bốn câu
= Câu | Nhiệm vụ | Mở đầu bằng
= 1 | Nêu ý chính | First, / Second,
= 2 | Giải thích | This is because
= 3 | Cho ví dụ | For example,
= 4 | Chốt lại | For this reason,
# Một đoạn mẫu
> First, online shopping saves time. | Thứ nhất, mua sắm trên mạng tiết kiệm thời gian.
> This is because I do not need to go to the store. | Đó là vì tôi không cần đến cửa hàng.
> For example, I bought a new bag in five minutes last week. | Ví dụ, tuần trước tôi mua một cái túi mới trong năm phút.
> For this reason, I shop online every month. | Vì lý do này, tháng nào tôi cũng mua hàng trên mạng.
# Ví dụ lấy ở đâu?
Lấy chuyện của chính bạn: tuần trước, năm ngoái, một người bạn. Chuyện đã qua thì động từ ở quá khứ.
! Mỗi đoạn chỉ nói một ý. Sang ý khác thì xuống dòng, viết đoạn mới.`,q:[
['ord','For example, I learn ten new words every day.','Ví dụ, mỗi ngày tôi học mười từ mới.','Sau `For example` có dấu phẩy.'],
['ord','This is because the bus is cheap and fast.','Đó là vì xe buýt rẻ và nhanh.','`This is because` + một câu đầy đủ.'],
['vi','Mua sắm trên mạng tiết kiệm thời gian.','Online shopping saves time.|Shopping online saves time.','`Shopping` tính là số ít nên `saves` có -s.'],
['fix','Last week, I buy a new phone.','Last week, I bought a new phone.|I bought a new phone last week.|Last week I bought a new phone.','Tuần trước tôi mua một cái điện thoại mới.','Chuyện tuần trước dùng quá khứ: `buy` thành `bought`.'],
['vi','Vì lý do này, tôi thích đi xe buýt.','For this reason, I like taking the bus.|For this reason, I like to take the bus.|For this reason, I like going by bus.|For this reason, I like to go by bus.|For this reason, I prefer the bus.|For this reason, I like the bus.','`For this reason,` dùng để chốt đoạn.'],
['fix','There are many reason for this.','There are many reasons for this.','Có nhiều lý do cho việc này.','Sau `many` là danh từ số nhiều.']]},

{id:'baiviet',vi:'Bài nêu ý kiến và cách soát lỗi',goal:'Làm được câu 8 của TOEIC Writing.',body:`
Bài thi thật cho 30 phút, và nên viết khoảng 300 từ. Ở trang này bạn tập từ 60 từ trước, đúng khung rồi mới viết dài ra.
# Khung bốn phần
= Phần | Viết gì
= Mở bài | Nêu ý kiến của bạn
= Thân bài 1 | First, + lý do + ví dụ
= Thân bài 2 | Second, + lý do + ví dụ
= Kết bài | In conclusion, + nhắc lại ý kiến
> In conclusion, I believe learning English is useful for everyone. | Tóm lại, tôi tin học tiếng Anh có ích cho mọi người.
# Soát lỗi trong ba phút cuối
= Nhìn vào | Tự hỏi
= Động từ | Câu nào cũng có động từ chưa? He, she, it đã có -s chưa?
= Danh từ | Đã có a, an, the hoặc -s chưa?
= Thời gian | Chuyện đã qua đã viết ở quá khứ chưa?
= Dấu câu | Đầu câu viết hoa, cuối câu có dấu chấm chưa?
! Mỗi lượt đọc chỉ soát **một** loại lỗi. Soát tất cả cùng lúc rất dễ bỏ sót.`,q:[
['ord','In conclusion, I believe learning English is useful for everyone.','Tóm lại, tôi tin học tiếng Anh có ích cho mọi người.','Kết bài nhắc lại ý kiến ở mở bài.'],
['fix','He have a apple and two orange.','He has an apple and two oranges.','Anh ấy có một quả táo và hai quả cam.','Ba lỗi: `has`, `an apple`, `oranges`.'],
['fix','My sister work in hospital.','My sister works in a hospital.|My sister works in the hospital.|My sister works at a hospital.','Chị tôi làm ở bệnh viện.','Thiếu -s ở `works` và thiếu `a` trước `hospital`.'],
['fix','yesterday we go to a restaurant','Yesterday, we went to a restaurant.|Yesterday we went to a restaurant.|We went to a restaurant yesterday.','Hôm qua chúng tôi đến một nhà hàng.','Viết hoa đầu câu, dùng quá khứ `went`, thêm dấu chấm.'],
['vi','Tóm lại, tôi thích làm việc nhóm hơn.','In conclusion, I prefer working in a team.|In conclusion, I prefer teamwork.|In conclusion, I prefer to work in a team.|In conclusion, I like teamwork more.|In conclusion, I prefer working in a group.|In conclusion, I like working in a team more.','`In conclusion,` mở đầu câu kết bài.'],
['fix','Everyone have a different idea.','Everyone has a different idea.|Everyone has different ideas.','Mỗi người có một ý kiến khác nhau.','`Everyone` tính là số ít nên dùng `has`.']]}
];

// Ba dạng bài TOEIC Writing. sets: số bộ luyện; mỗi bộ n câu
const WTASKS = {
1:{vi:'Tả tranh với hai từ',en:'Write a sentence based on a picture',q:'Câu 1–5',sets:4,n:5,c:'peach',d:'Đề thật có 5 tranh, làm trong khoảng 8 phút. Mỗi tranh viết một câu có đủ hai từ cho sẵn.',how:'Tìm động từ trong hai từ, xem ai đang làm, rồi ghép: ai + `is` / `are` + động từ thêm -ing.'},
2:{vi:'Trả lời email',en:'Respond to a written request',q:'Câu 6–7',sets:4,n:2,c:'lilac',d:'Đề thật có 2 email, mỗi thư 10 phút. Đọc xem người ta hỏi gì rồi trả lời đủ từng ý.',how:'Chào, cảm ơn, trả lời từng ý, một câu kết, `Best regards,` rồi ghi tên.'},
3:{vi:'Nêu ý kiến',en:'Write an opinion essay',q:'Câu 8',sets:6,n:1,c:'mint',d:'Đề thật cho 30 phút, nên viết khoảng 300 từ. Ở đây tập từ 60 từ trước.',how:'Ý kiến, `First` + lý do + ví dụ, `Second` + lý do, `In conclusion` + nhắc lại ý kiến.'}
};

// Tranh và hai từ. a: [câu mẫu, câu hay hơn]. 0–19 để luyện, 20–25 cho đề tuần 1–6, 26 cho đề mini
const WPICS = [
{img:'laptop',w:['type','laptop'],a:['The cat is typing on a laptop.','The cat is sitting at a desk and typing on a laptop.'],vi:'Con mèo đang gõ máy tính xách tay.'},
{img:'bike',w:['ride','bicycle'],a:['The frog is riding a bicycle.','A happy frog is riding a pink bicycle in the park.'],vi:'Con ếch đang đạp xe.'},
{img:'reading',w:['read','book'],a:['The cat is reading a book.','The cat is reading a book on a blue sofa.'],vi:'Con mèo đang đọc sách.'},
{img:'cook',w:['cook','kitchen'],a:['The frog is cooking in the kitchen.','The frog is cooking soup and vegetables in the kitchen.'],vi:'Con ếch đang nấu ăn trong bếp.'},
{img:'shelf',w:['book','shelf'],a:['There are many books on the shelves.','There are many books and a small plant on the shelves.'],vi:'Có nhiều sách trên kệ.'},
{img:'plants',w:['water','flower'],a:['The rabbit is watering the flowers.','The rabbit is watering three pots of flowers in the garden.'],vi:'Con thỏ đang tưới hoa.'},
{img:'carry',w:['carry','box'],a:['The bear is carrying a box.','The bear is carrying a heavy box in the warehouse.'],vi:'Con gấu đang bê một cái hộp.'},
{img:'cart',w:['push','cart'],a:['The penguin is pushing a cart.','The penguin is pushing a shopping cart full of fruit.'],vi:'Chim cánh cụt đang đẩy xe hàng.'},
{img:'coffee',w:['cup','table'],a:['There is a cup on the table.','There is a cup of hot coffee on the table.'],vi:'Có một cái tách trên bàn.'},
{img:'phone',w:['talk','phone'],a:['The rabbit is talking on the phone.','The rabbit is sitting at a desk and talking on the phone.'],vi:'Con thỏ đang nói chuyện điện thoại.'},
{img:'table',w:['sit','table'],a:['The cat and the bear are sitting at a table.','The cat and the bear are sitting at a table and drinking coffee.'],vi:'Con mèo và con gấu đang ngồi ở bàn.'},
{img:'bus',w:['hold','umbrella'],a:['They are holding umbrellas.','The penguin and the rabbit are holding colorful umbrellas.'],vi:'Hai bạn đang cầm ô.'},
{img:'paint',w:['paint','fence'],a:['The chick is painting a fence.','The chick is painting a white fence pink.'],vi:'Gà con đang sơn hàng rào.'},
{img:'present',w:['point','chart'],a:['The penguin is pointing at a chart.','The penguin is pointing at a chart and explaining the sales.'],vi:'Chim cánh cụt đang chỉ vào biểu đồ.'},
{img:'reading',w:['lamp','next to'],a:['There is a lamp next to the sofa.','There is a yellow lamp next to the blue sofa.'],vi:'Có một cái đèn bên cạnh ghế sofa.'},
{img:'bus',w:['because','rain'],a:['They have umbrellas because it is raining.','They are holding umbrellas because it is raining today.'],vi:'Hai bạn có ô vì trời đang mưa.'},
{img:'coffee',w:['pour','cup'],a:['The bear is pouring coffee into a cup.','The brown bear is pouring hot coffee into a white cup.'],vi:'Con gấu đang rót cà phê vào tách.'},
{img:'table',w:['drink','and'],a:['The cat and the bear are drinking coffee.','The cat and the bear are drinking coffee at a small table.'],vi:'Con mèo và con gấu đang uống cà phê.'},
{img:'laptop',w:['clock','wall'],a:['There is a clock on the wall.','There is a clock on the wall behind the cat.'],vi:'Có một cái đồng hồ trên tường.'},
{img:'carry',w:['box','floor'],a:['There are three boxes on the floor.','There are three boxes on the floor behind the bear.'],vi:'Có ba cái hộp trên sàn.'},
{img:'laptop',w:['cup','desk'],a:['There is a cup on the desk.','There is a cup of coffee on the desk.'],vi:'Có một cái tách trên bàn làm việc.'},
{img:'reading',w:['cat','sofa'],a:['The cat is on the sofa.','The cat is sitting on a blue sofa.'],vi:'Con mèo ở trên ghế sofa.'},
{img:'shelf',w:['many','book'],a:['There are many books on the shelf.','There are many colorful books on the wooden shelf.'],vi:'Có nhiều sách trên kệ.'},
{img:'cook',w:['cook','soup'],a:['The frog is cooking soup.','The frog is cooking soup in a big pot.'],vi:'Con ếch đang nấu súp.'},
{img:'plants',w:['rabbit','garden'],a:['The rabbit is in the garden.','The rabbit is watering flowers in the garden.'],vi:'Con thỏ ở trong vườn.'},
{img:'bus',w:['wait','bus'],a:['They are waiting for the bus.','The penguin and the rabbit are waiting for the bus in the rain.'],vi:'Hai bạn đang đợi xe buýt.'},
{img:'present',w:['explain','chart'],a:['The penguin is explaining a chart.','The penguin is explaining a sales chart in a meeting.'],vi:'Chim cánh cụt đang giải thích biểu đồ.'}
];

// Email cần trả lời. need: [ý bằng tiếng Việt, câu gợi ý, mẫu tìm trong bài viết]. 0–7 để luyện, 8–13 cho đề tuần 7–12, 14 cho đề mini
const W_TIME = '\\d|\\b(noon|midnight|morning|afternoon|evening|tonight|today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend|next week|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\b';
const WMAILS = [
{from:'Blue Sea Hotel',subj:'Your booking',text:'Dear Guest,\n\nThank you for booking a room at the Blue Sea Hotel. What time will you arrive? Do you need a parking space?\n\nBest regards,\nAnna Lee',vi:'Cảm ơn quý khách đã đặt phòng tại khách sạn Blue Sea. Quý khách sẽ đến lúc mấy giờ? Quý khách có cần chỗ đậu xe không?',
 ask:'Trả lời khách sạn: nói giờ bạn đến, nói có cần chỗ đậu xe không, và hỏi một câu về khách sạn.',min:20,
 need:[['Giờ bạn đến','I will arrive at three o\'clock.',W_TIME],['Có cần chỗ đậu xe không','I do not need a parking space.','park|\\bcar\\b'],['Hỏi một câu','Is breakfast included?','\\?']],
 a:'Dear Ms. Lee,\n\nThank you for your email. I will arrive at three in the afternoon. I do not need a parking space because I am coming by train. Is breakfast included in the price?\n\nBest regards,\nLan',avi:'Cảm ơn email của cô. Tôi sẽ đến lúc ba giờ chiều. Tôi không cần chỗ đậu xe vì tôi đi tàu. Giá phòng có gồm bữa sáng không?'},
{from:'Tom Baker',subj:'Team lunch',text:'Hi,\n\nOur team is having lunch together on Friday. Can you join us? What kind of food do you like?\n\nThanks,\nTom',vi:'Thứ Sáu này nhóm mình ăn trưa cùng nhau. Bạn tham gia được không? Bạn thích món gì?',
 ask:'Trả lời Tom: nói bạn đi được không, nói bạn thích món gì, và hỏi một câu về buổi ăn.',min:20,
 need:[['Đi được không','Yes, I can join you on Friday.','\\b(join|come|go|can|cannot|busy|free)\\b'],['Thích món gì','I like fish and vegetables.','\\b(like|love|prefer|enjoy|favorite|food|eat)\\b'],['Hỏi một câu','What time does the lunch start?','\\?']],
 a:'Hi Tom,\n\nThank you for your email. I can join you on Friday. I like fish and vegetables, but I do not eat spicy food. What time does the lunch start?\n\nSee you soon,\nLan',avi:'Cảm ơn email của bạn. Thứ Sáu mình đi được. Mình thích cá và rau, nhưng mình không ăn cay. Bữa trưa bắt đầu lúc mấy giờ?'},
{from:'Green Office Supplies',subj:'Your order',text:'Dear Customer,\n\nThank you for your order. The blue folders are out of stock. Do you want to wait for two weeks, or would you like another color?\n\nSincerely,\nMark Hill',vi:'Cảm ơn quý khách đã đặt hàng. Bìa hồ sơ màu xanh dương đã hết hàng. Quý khách muốn đợi hai tuần, hay muốn chọn màu khác?',
 ask:'Trả lời cửa hàng: nói bạn chọn cách nào, nêu lý do, và hỏi khi nào hàng đến.',min:20,
 need:[['Bạn chọn cách nào','I would like the green folders.','\\b(wait|another|green|red|yellow|black|white|pink|color|colour)\\b'],['Lý do','because we need them this week','\\b(because|so|since|need)\\b'],['Hỏi khi nào hàng đến','When will they arrive?','\\b(when|what (day|time|date)|how (long|soon))\\b[^.!]*\\?']],
 a:'Dear Mr. Hill,\n\nThank you for your email. I would like the green folders because we need them this week. When will the folders arrive at our office?\n\nBest regards,\nLan',avi:'Cảm ơn email của ông. Tôi muốn lấy bìa màu xanh lá vì chúng tôi cần trong tuần này. Khi nào bìa hồ sơ đến văn phòng chúng tôi?'},
{from:'Ms. Kim',subj:'Sales report',text:'Hello,\n\nI would like to meet you this week and talk about the sales report. When are you free? Is the report ready?\n\nRegards,\nMs. Kim',vi:'Tôi muốn gặp bạn trong tuần này để nói về báo cáo bán hàng. Khi nào bạn rảnh? Báo cáo xong chưa?',
 ask:'Trả lời cô Kim: nói khi nào bạn rảnh, báo cáo xong chưa, và hỏi một câu về buổi gặp.',min:20,
 need:[['Khi nào rảnh','I am free on Thursday afternoon.',W_TIME],['Báo cáo xong chưa','The report is almost ready.','\\breport\\b|\\b(ready|finish|finished|done)\\b'],['Hỏi một câu','Should I print the report?','\\?']],
 a:'Dear Ms. Kim,\n\nThank you for your email. I am free on Thursday afternoon. The report is almost ready, and I will finish it tomorrow. Should I print some copies for the meeting?\n\nBest regards,\nLan',avi:'Cảm ơn email của cô. Tôi rảnh vào chiều thứ Năm. Báo cáo gần xong, và ngày mai tôi sẽ làm xong. Tôi có nên in vài bản cho buổi họp không?'},
{from:'David Brown',subj:'Broken lamp',text:'Dear Sir or Madam,\n\nI bought a lamp from your store last week. It arrived yesterday, but it was broken. What can you do for me?\n\nDavid Brown',vi:'Tuần trước tôi mua một cái đèn ở cửa hàng của bạn. Hôm qua đèn đến nơi nhưng bị vỡ. Bạn có thể làm gì cho tôi?',
 ask:'Bạn làm ở cửa hàng. Trả lời ông Brown: xin lỗi, đưa cách giải quyết, và hỏi một thông tin bạn cần.',min:22,
 need:[['Xin lỗi','I am very sorry about the broken lamp.','\\b(sorry|apologi[zs]e|apolog)'],['Cách giải quyết','We will send you a new lamp for free.','\\b(send|new|refund|replace|money back|exchange|return|free)\\b'],['Hỏi thông tin bạn cần','Could you tell me your order number?','\\?']],
 a:'Dear Mr. Brown,\n\nThank you for your email. I am very sorry about the broken lamp. We will send you a new lamp for free this week. Could you please tell me your order number?\n\nSincerely,\nLan',avi:'Cảm ơn email của ông. Tôi rất xin lỗi về cái đèn bị vỡ. Trong tuần này chúng tôi sẽ gửi ông một cái đèn mới miễn phí. Ông cho tôi biết mã đơn hàng được không?'},
{from:'Sunny Travel, Human Resources',subj:'Your job application',text:'Dear Applicant,\n\nThank you for applying for the office assistant job. We would like to interview you next week. When can you come? What experience do you have?\n\nBest regards,\nSara White',vi:'Cảm ơn bạn đã ứng tuyển vị trí trợ lý văn phòng. Chúng tôi muốn phỏng vấn bạn vào tuần tới. Khi nào bạn đến được? Bạn có kinh nghiệm gì?',
 ask:'Trả lời cô White: nói khi nào bạn đến được, kể một kinh nghiệm hoặc điểm mạnh, và hỏi một câu.',min:25,
 need:[['Khi nào đến được','I can come on Tuesday morning.',W_TIME],['Kinh nghiệm, điểm mạnh','I worked in a small office for one year.','\\b(work|worked|experience|job|study|studied|can use|speak|learn|good at|skill|skills)\\b'],['Hỏi một câu','Where is your office?','\\?']],
 a:'Dear Ms. White,\n\nThank you for your email. I can come on Tuesday morning at nine. I worked in a small office for one year, and I can use a computer well. Where is your office, and what should I bring?\n\nI look forward to hearing from you.\n\nSincerely,\nLan',avi:'Cảm ơn email của cô. Tôi có thể đến vào 9 giờ sáng thứ Ba. Tôi đã làm ở một văn phòng nhỏ trong một năm và dùng máy tính tốt. Văn phòng của cô ở đâu, và tôi nên mang theo gì?'},
{from:'City Library',subj:'Book fair',text:'Dear Friends,\n\nThe City Library will have a book fair on May 5. We are looking for people to help. What can you do for us? What hours are you free?\n\nThank you,\nPeter Young',vi:'Thư viện thành phố sẽ tổ chức hội sách vào ngày 5 tháng 5. Chúng tôi đang tìm người giúp. Bạn có thể làm gì? Bạn rảnh những giờ nào?',
 ask:'Trả lời thư viện: nói bạn giúp được việc gì, bạn rảnh giờ nào, và hỏi một câu về hội sách.',min:22,
 need:[['Giúp được việc gì','I can carry boxes and help visitors.','\\b(help|carry|sell|clean|welcome|set up|take|bring|move|make|put|talk)\\b'],['Rảnh giờ nào','I am free from nine to twelve.',W_TIME],['Hỏi một câu','Where should I go on that day?','\\?']],
 a:'Dear Mr. Young,\n\nThank you for your email. I would like to help at the book fair. I can carry boxes and sell books. I am free from nine to twelve in the morning. Where should I go on that day?\n\nBest regards,\nLan',avi:'Cảm ơn email của ông. Tôi muốn giúp ở hội sách. Tôi có thể bê hộp và bán sách. Tôi rảnh từ 9 đến 12 giờ sáng. Hôm đó tôi nên đến chỗ nào?'},
{from:'Mina Park',subj:'My first day',text:'Hello,\n\nI am starting work at your office next Monday. Could you tell me what time to come? What should I bring on my first day?\n\nThanks,\nMina',vi:'Thứ Hai tới tôi bắt đầu làm ở văn phòng của bạn. Bạn cho tôi biết nên đến lúc mấy giờ được không? Ngày đầu tôi nên mang theo gì?',
 ask:'Trả lời Mina: chào đón bạn ấy, nói giờ đến, và nói nên mang theo gì.',min:22,
 need:[['Chào đón','Welcome to our team!','\\b(welcome|happy|glad|excited|nice to|look forward|looking forward)\\b'],['Giờ đến','Please come at eight thirty.',W_TIME],['Mang theo gì','Please bring your ID card and a pen.','\\bbring\\b|\\b(card|pen|notebook|laptop|document|documents|passport|photo)\\b']],
 a:'Hi Mina,\n\nWelcome to our team! Please come to the office at eight thirty on Monday. Please bring your ID card and two photos. I will meet you at the front desk.\n\nSee you on Monday,\nLan',avi:'Chào mừng bạn đến với nhóm! Thứ Hai bạn đến văn phòng lúc 8 giờ 30 nhé. Bạn mang theo thẻ căn cước và hai tấm ảnh. Mình sẽ đón bạn ở quầy lễ tân.'},
{from:'Ms. Kim',subj:'Meeting on Thursday',text:'Hello,\n\nOur meeting on Tuesday is now on Thursday at two o\'clock. Can you attend? Could you bring five copies of the report?\n\nThank you,\nMs. Kim',vi:'Cuộc họp thứ Ba của chúng ta chuyển sang 2 giờ thứ Năm. Bạn dự được không? Bạn mang theo năm bản báo cáo được không?',
 ask:'Trả lời cô Kim: nói bạn dự được không, nói về các bản báo cáo, và hỏi một câu về cuộc họp.',min:20,
 need:[['Dự được không','I can attend the meeting on Thursday.','\\b(attend|come|join|can|cannot|be there)\\b'],['Về bản báo cáo','I will bring five copies of the report.','\\b(cop(y|ies)|report|print)\\b'],['Hỏi một câu','Which room is the meeting in?','\\?']],
 a:'Dear Ms. Kim,\n\nThank you for your email. I can attend the meeting on Thursday. I will print five copies of the report and bring them. Which room is the meeting in?\n\nBest regards,\nLan',avi:'Cảm ơn email của cô. Tôi dự được cuộc họp thứ Năm. Tôi sẽ in năm bản báo cáo và mang theo. Cuộc họp ở phòng nào?'},
{from:'Happy Trip Travel',subj:'Your next trip',text:'Dear Customer,\n\nWe are happy to help you plan your trip. Which city would you like to visit? How many days will you stay?\n\nBest regards,\nJohn Reed',vi:'Chúng tôi rất vui được giúp bạn lên kế hoạch chuyến đi. Bạn muốn đến thành phố nào? Bạn sẽ ở lại bao nhiêu ngày?',
 ask:'Trả lời công ty du lịch: nói bạn muốn đến đâu, ở bao nhiêu ngày, và hỏi một câu.',min:20,
 need:[['Muốn đến đâu','I would like to visit Da Nang.','\\b(visit|go to|travel to|see|trip to)\\b'],['Ở bao nhiêu ngày','I will stay for four days.','\\b(day|days|night|nights|week|weeks)\\b'],['Hỏi một câu','How much is the ticket?','\\?']],
 a:'Dear Mr. Reed,\n\nThank you for your email. I would like to visit Da Nang in June. I will stay there for four days with my family. How much are the flight and the hotel?\n\nBest regards,\nLan',avi:'Cảm ơn email của ông. Tôi muốn đi Đà Nẵng vào tháng Sáu. Tôi sẽ ở đó bốn ngày với gia đình. Vé máy bay và khách sạn giá bao nhiêu?'},
{from:'Fast Delivery',subj:'Your package',text:'Dear Customer,\n\nWe have a package for you, but the address is wrong. What is your correct address? When will you be at home?\n\nSincerely,\nFast Delivery',vi:'Chúng tôi có một gói hàng cho bạn nhưng địa chỉ bị sai. Địa chỉ đúng của bạn là gì? Khi nào bạn có ở nhà?',
 ask:'Trả lời công ty giao hàng: cho địa chỉ đúng (tự nghĩ ra, đừng ghi địa chỉ thật), nói khi nào có ở nhà, và hỏi một câu.',min:20,
 need:[['Địa chỉ đúng','My correct address is 25 Green Street.','\\b(address|street|road|city|building|floor|apartment)\\b'],['Khi nào ở nhà','I will be at home tomorrow evening.',W_TIME],['Hỏi một câu','What time will you come?','\\?']],
 a:'Dear Sir or Madam,\n\nThank you for your email. My correct address is 25 Green Street. I will be at home tomorrow evening after six. Can you call me before you come?\n\nThank you,\nLan',avi:'Cảm ơn email của quý công ty. Địa chỉ đúng của tôi là 25 đường Green. Tôi sẽ ở nhà tối mai sau 6 giờ. Quý công ty gọi cho tôi trước khi đến được không?'},
{from:'Jenny Wood',subj:'Our new advertisement',text:'Hi,\n\nWe are planning an advertisement for our new coffee shop. Where should we put it? Why do you think so?\n\nThanks,\nJenny',vi:'Chúng ta đang lên kế hoạch quảng cáo cho quán cà phê mới. Nên đặt quảng cáo ở đâu? Vì sao bạn nghĩ vậy?',
 ask:'Trả lời Jenny: đề nghị một chỗ đặt quảng cáo, nêu lý do, và hỏi một câu.',min:22,
 need:[['Đặt ở đâu','We should put it on the internet.','\\b(internet|online|website|social media|facebook|bus|station|street|newspaper|magazine|tv|television|radio|poster|school|office|building|park)\\b'],['Lý do','because many young people see it','\\b(because|so|since|reason)\\b'],['Hỏi một câu','How much money can we spend?','\\?']],
 a:'Hi Jenny,\n\nThank you for your email. I think we should put the advertisement on the internet because many young people use their phones every day. It is also cheap. How much money can we spend?\n\nBest regards,\nLan',avi:'Cảm ơn email của bạn. Mình nghĩ chúng ta nên đặt quảng cáo trên mạng vì nhiều bạn trẻ dùng điện thoại mỗi ngày. Cách này cũng rẻ. Chúng ta có thể chi bao nhiêu tiền?'},
{from:'Paul Green',subj:'Printer problem',text:'Hello,\n\nThe printer on the second floor is not working today. When can you come and fix it? What should we do now?\n\nThank you,\nPaul Green',vi:'Máy in ở tầng hai hôm nay không chạy. Khi nào bạn đến sửa được? Bây giờ chúng tôi nên làm gì?',
 ask:'Bạn làm ở phòng kỹ thuật. Trả lời Paul: nói khi nào bạn đến, khuyên nên làm gì trong lúc đợi, và hỏi một câu.',min:22,
 need:[['Khi nào đến','I will come at two this afternoon.',W_TIME],['Nên làm gì lúc này','Please use the printer on the third floor.','\\b(please|use|should|turn off|turn it off|check|wait|try|can)\\b'],['Hỏi một câu','Is there a red light on the printer?','\\?']],
 a:'Dear Mr. Green,\n\nI am sorry about the problem. I will come to your office at two this afternoon. Please turn off the printer and use the printer on the third floor. Is there a red light on it?\n\nBest regards,\nLan',avi:'Tôi xin lỗi về sự cố. Tôi sẽ đến văn phòng ông lúc 2 giờ chiều nay. Ông vui lòng tắt máy in và dùng máy in ở tầng ba. Trên máy có đèn đỏ không?'},
{from:'Health Club',subj:'Office Health Day',text:'Dear All,\n\nWe are planning Office Health Day next month. Would you like yoga, running, or a cooking class? How many people from your team will come?\n\nThank you,\nHealth Club',vi:'Chúng tôi đang chuẩn bị Ngày Sức khỏe vào tháng tới. Bạn muốn tập yoga, chạy bộ hay học nấu ăn? Nhóm của bạn có bao nhiêu người đến?',
 ask:'Trả lời câu lạc bộ: chọn một hoạt động và nói vì sao, nói có bao nhiêu người đến, và hỏi một câu.',min:22,
 need:[['Hoạt động và lý do','I would like a cooking class because it is fun.','^(?=[^]*\\b(yoga|running|run|cooking|cook)\\b)(?=[^]*\\b(because|since|so|reason|as (it|we|i|they|many|most)|helps?|good for|important|healthy|healthier|fun|easy|easier|interesting|relax\\w*|learn|enjoy|love|favou?rite)\\b)'],['Bao nhiêu người đến','Six people from my team will come.','\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten|twelve|many|all|everyone)\\b'],['Hỏi một câu','What should we bring?','\\?']],
 a:'Dear Health Club,\n\nThank you for your email. I would like the cooking class because healthy food is important. Six people from my team will come. What should we bring on that day?\n\nBest regards,\nLan',avi:'Cảm ơn email của câu lạc bộ. Tôi muốn lớp nấu ăn vì đồ ăn tốt cho sức khỏe rất quan trọng. Sáu người trong nhóm tôi sẽ đến. Hôm đó chúng tôi nên mang theo gì?'},
{from:'Ms. Kim',subj:'Our new office',text:'Hello,\n\nWe will move to a new office next month. What do you like about our office now? What do you need in the new office?\n\nThank you,\nMs. Kim',vi:'Tháng tới chúng ta sẽ chuyển sang văn phòng mới. Bạn thích điều gì ở văn phòng hiện tại? Ở văn phòng mới bạn cần gì?',
 ask:'Trả lời cô Kim: nói điều bạn thích ở văn phòng hiện tại, điều bạn cần ở văn phòng mới, và hỏi một câu.',min:22,
 need:[['Điều bạn thích','I like the big windows.','\\b(like|love|enjoy|favorite|good|great)\\b'],['Điều bạn cần','I need a quiet meeting room.','\\b(need|want|would like|should have)\\b'],['Hỏi một câu','Where is the new office?','\\?']],
 a:'Dear Ms. Kim,\n\nThank you for your email. I like the big windows in our office because the rooms are bright. In the new office, I need a quiet desk and a good printer. Where is the new office?\n\nBest regards,\nLan',avi:'Cảm ơn email của cô. Tôi thích cửa sổ lớn ở văn phòng mình vì các phòng rất sáng. Ở văn phòng mới, tôi cần một bàn làm việc yên tĩnh và một máy in tốt. Văn phòng mới ở đâu?'}
];

// Bài nêu ý kiến. on: từ liên quan tới đề, idea: gợi ý [nghĩa, câu]
const WESSAYS = [
{t:'Làm ở nhà hay ở văn phòng',q:'Some people like to work from home. Others like to work in an office. Which do you prefer? Give reasons and examples to support your opinion.',qvi:'Có người thích làm việc ở nhà. Có người thích làm ở văn phòng. Bạn thích cách nào hơn? Hãy nêu lý do và ví dụ.',on:'work|home|office',min:60,
 idea:[['Ở nhà tiết kiệm thời gian đi lại','I do not need to take the bus.'],['Ở nhà yên tĩnh','It is quiet at home.'],['Ở văn phòng dễ hỏi đồng nghiệp','I can ask my coworkers for help.'],['Ở văn phòng dễ tập trung','I can focus better at the office.']],
 a:'I prefer to work from home. I have two reasons.\n\nFirst, working from home saves time. I do not need to take the bus every morning. For example, last year I spent two hours on the bus every day. Now I can use this time to learn English.\n\nSecond, it is quiet at home. I can focus on my work because nobody talks to me. I also feel less tired.\n\nIn conclusion, I think working from home is better for me.',
 avi:'Tôi thích làm việc ở nhà hơn. Tôi có hai lý do. Thứ nhất, làm ở nhà tiết kiệm thời gian. Tôi không phải đi xe buýt mỗi sáng. Ví dụ, năm ngoái mỗi ngày tôi mất hai tiếng trên xe buýt. Bây giờ tôi có thể dùng thời gian này để học tiếng Anh. Thứ hai, ở nhà yên tĩnh. Tôi tập trung vào công việc được vì không ai nói chuyện với tôi. Tôi cũng thấy đỡ mệt hơn. Tóm lại, tôi nghĩ làm ở nhà tốt hơn cho tôi.'},
{t:'Mua hàng trên mạng hay ở cửa hàng',q:'Do you prefer to shop online or at a store? Give reasons and examples to support your opinion.',qvi:'Bạn thích mua hàng trên mạng hay ở cửa hàng? Hãy nêu lý do và ví dụ.',on:'shop|online|store|buy|bought',min:60,
 idea:[['Trên mạng nhanh và tiện','I can shop at any time.'],['Trên mạng dễ so giá','I can compare prices easily.'],['Ở cửa hàng thử được đồ','I can try the clothes on.'],['Ở cửa hàng lấy hàng ngay','I can take the item home today.']],
 a:'I prefer to shop at a store. I have two reasons.\n\nFirst, I can see and touch the products. This is because photos on the internet do not always show the real color. For example, I bought a blue shirt online last month, but it was green.\n\nSecond, I can take the item home on the same day. I do not need to wait for the delivery. The staff can also answer my questions.\n\nFor these reasons, I think shopping at a store is better than shopping online.',
 avi:'Tôi thích mua ở cửa hàng hơn. Tôi có hai lý do. Thứ nhất, tôi nhìn và sờ được sản phẩm. Đó là vì ảnh trên mạng không phải lúc nào cũng đúng. Ví dụ, tháng trước tôi mua một cái áo màu xanh dương trên mạng, nhưng áo lại màu xanh lá. Thứ hai, tôi mang hàng về nhà ngay trong ngày. Tôi không phải đợi giao hàng. Nhân viên cũng trả lời được câu hỏi của tôi. Vì những lý do này, tôi nghĩ mua ở cửa hàng tốt hơn mua trên mạng.'},
{t:'Ai cũng nên học ngoại ngữ',q:'Do you agree or disagree with this idea? Everyone should learn a foreign language. Give reasons and examples to support your opinion.',qvi:'Bạn có đồng ý không: Ai cũng nên học một ngoại ngữ. Hãy nêu lý do và ví dụ.',on:'language|english|learn|speak',min:60,
 idea:[['Dễ tìm việc hơn','It is easier to find a good job.'],['Đi du lịch tiện hơn','I can talk to people in other countries.'],['Đọc được nhiều thông tin','I can read more information on the internet.'],['Không phải ai cũng cần','Some people do not need it for their jobs.']],
 a:'I agree with this idea. I think everyone should learn a foreign language.\n\nFirst, a foreign language helps people find a good job. Many companies want workers who can speak English. For example, my friend learned English for one year, and now she works at a big hotel.\n\nSecond, it is useful when we travel. We can ask for directions and make new friends.\n\nIn conclusion, I believe learning a foreign language is good for everyone.',
 avi:'Tôi đồng ý với ý kiến này. Tôi nghĩ ai cũng nên học một ngoại ngữ. Thứ nhất, ngoại ngữ giúp người ta tìm được việc tốt. Nhiều công ty muốn người biết nói tiếng Anh. Ví dụ, bạn tôi học tiếng Anh một năm, và bây giờ cô ấy làm ở một khách sạn lớn. Thứ hai, ngoại ngữ có ích khi đi du lịch. Chúng ta hỏi đường và kết bạn mới được. Tóm lại, tôi tin học ngoại ngữ tốt cho mọi người.'},
{t:'Sống ở thành phố lớn hay thị trấn nhỏ',q:'Would you like to live in a big city or a small town? Give reasons and examples to support your opinion.',qvi:'Bạn muốn sống ở thành phố lớn hay thị trấn nhỏ? Hãy nêu lý do và ví dụ.',on:'city|town|live|living',min:60,
 idea:[['Thành phố có nhiều việc làm','There are many jobs in the city.'],['Thành phố nhiều trường, bệnh viện','There are good schools and hospitals.'],['Thị trấn yên tĩnh, trong lành','The air is clean in a small town.'],['Thị trấn rẻ hơn','Houses are cheaper in a small town.']],
 a:'I would like to live in a small town. I have two reasons.\n\nFirst, life in a small town is quiet and healthy. The air is clean, and there are not many cars. For example, my parents live in a small town, and they walk in the park every morning.\n\nSecond, it is cheaper. The rent is low, and fresh food does not cost much money. I can save more money every month.\n\nIn conclusion, I think a small town is a better place to live.',
 avi:'Tôi muốn sống ở một thị trấn nhỏ. Tôi có hai lý do. Thứ nhất, cuộc sống ở thị trấn yên tĩnh và tốt cho sức khỏe. Không khí trong lành và không có nhiều ô tô. Ví dụ, bố mẹ tôi sống ở thị trấn nhỏ và sáng nào cũng đi bộ trong công viên. Thứ hai, ở đó rẻ hơn. Tiền thuê nhà thấp và đồ ăn tươi không tốn nhiều tiền. Mỗi tháng tôi để dành được nhiều hơn. Tóm lại, tôi nghĩ thị trấn nhỏ là nơi sống tốt hơn.'},
{t:'Làm việc nhóm hay làm một mình',q:'Do you prefer to work alone or in a team? Give reasons and examples to support your opinion.',qvi:'Bạn thích làm việc một mình hay làm theo nhóm? Hãy nêu lý do và ví dụ.',on:'team|alone|group|together|work',min:60,
 idea:[['Nhóm có nhiều ý tưởng','We can share many ideas.'],['Nhóm giúp nhau khi khó','We can help each other.'],['Một mình tự chọn giờ làm','I can choose my own hours.'],['Một mình ít bị làm phiền','Nobody interrupts me.']],
 a:'I prefer to work in a team. I have two reasons.\n\nFirst, a team has more ideas. Everyone has different skills, so we can find a better answer. For example, last month my team planned an event. One person made the posters, and another person called the customers.\n\nSecond, team members can help each other. When I have a problem, I can ask my coworkers. This saves time and makes me happy.\n\nIn conclusion, I believe working in a team is better than working alone.',
 avi:'Tôi thích làm việc nhóm hơn. Tôi có hai lý do. Thứ nhất, một nhóm có nhiều ý tưởng hơn. Mỗi người có kỹ năng khác nhau nên chúng tôi tìm được cách tốt hơn. Ví dụ, tháng trước nhóm tôi tổ chức một sự kiện. Một người làm áp phích, người khác gọi cho khách hàng. Thứ hai, các thành viên giúp được nhau. Khi gặp vấn đề, tôi hỏi đồng nghiệp. Cách này tiết kiệm thời gian và làm tôi vui. Tóm lại, tôi tin làm việc nhóm tốt hơn làm một mình.'},
{t:'Công ty nên cho đi làm giờ linh hoạt',q:'Some companies let their workers choose when to start work. Do you think this is a good idea? Give reasons and examples to support your opinion.',qvi:'Một số công ty cho nhân viên chọn giờ bắt đầu làm việc. Bạn có nghĩ đây là ý hay không? Hãy nêu lý do và ví dụ.',on:'work|company|companies|start|time|hours',min:60,
 idea:[['Tránh giờ kẹt xe','Workers can avoid rush hour.'],['Có thời gian cho gia đình','Parents can take their children to school.'],['Khó hẹn họp','It is hard to plan a meeting.'],['Khách hàng khó liên lạc','Customers cannot always reach us.']],
 a:'I think this is a good idea. Workers should be able to choose when to start work.\n\nFirst, people can avoid rush hour. The roads are full at eight in the morning. For example, my brother starts work at ten, so he drives to his office in fifteen minutes.\n\nSecond, workers can take care of their families. Parents can take their children to school before work. Happy workers do a better job.\n\nFor these reasons, I believe companies should give their workers more flexibility.',
 avi:'Tôi nghĩ đây là ý hay. Nhân viên nên được chọn giờ bắt đầu làm việc. Thứ nhất, mọi người tránh được giờ cao điểm. Lúc 8 giờ sáng đường rất đông. Ví dụ, anh trai tôi bắt đầu làm lúc 10 giờ nên lái xe đến văn phòng chỉ mất 15 phút. Thứ hai, nhân viên chăm lo được cho gia đình. Bố mẹ đưa con đi học trước giờ làm được. Nhân viên vui thì làm việc tốt hơn. Vì những lý do này, tôi tin công ty nên cho nhân viên linh hoạt hơn.'}
];
