// Ngữ pháp nâng cao (chặng 5–7) và các bài thêm sau khi đối chiếu chuẩn đầu ra của Kansas State, Florida Atlantic, Hawaii at Hilo (cuối tệp).
// Cùng định dạng với grammar.js. Câu đầu trong ba lựa chọn luôn là đáp án đúng.
GRAMMAR.push(
{id:'passive2',stage:5,vi:'Bị động nâng cao',goal:'Bị động với can, must, should và các cụm cố định của TOEIC.',body:`
Bài "Câu bị động" đã có công thức theo từng thì. Bài này thêm những dạng hay làm người học chọn sai.
# Sau can, must, should, may
~ can / must / should / may + be + V3
> All forms must be signed. | Mọi mẫu đơn phải được ký.
> Tickets can be bought online. | Vé có thể mua trên mạng.
# Sau to: to be + V3
> The report needs to be finished today. | Báo cáo cần được làm xong hôm nay.
# Động từ có hai tân ngữ
\`give, send, offer, award\` có thể đưa **người** lên làm chủ ngữ. Khi đó sau động từ vẫn còn một danh từ.
> Each guest was given a map. | Mỗi khách được phát một tấm bản đồ.
# Cụm cố định, giới từ không phải by
= Cụm | Nghĩa
= be interested in | quan tâm đến
= be satisfied with | hài lòng với
= be located in / on / at | nằm ở
= be based on | dựa trên
= be required to + V | phải làm gì
= be scheduled to + V | được xếp lịch làm gì
= be expected to + V | được dự kiến làm gì
> The store is scheduled to open in May. | Cửa hàng dự kiến khai trương vào tháng Năm.
! Động từ không có tân ngữ thì **không bao giờ** ở dạng bị động: \`happen, arrive, occur, rise, take place\`. Nói \`The meeting took place on Monday\`, không nói \`was taken place\`.`,q:[
['All visitors must ___ at the front desk.','be registered|be registering|registered','Sau `must` là động từ nguyên mẫu. Khách được ghi tên nên dùng bị động `be` + V3.'],
['The package needs ___ by Friday.','to be delivered|to deliver|be delivered','Gói hàng "được giao" nên dùng `to be` + V3. Sau `needs` phải có `to`.'],
['Every employee was ___ a small gift.','given|giving|give','`Was` + V3: nhân viên được tặng quà. Sau `given` vẫn có thể có danh từ.'],
['The office is located ___ Green Street.','on|by|to','`Be located on` + tên đường.'],
['The accident ___ early this morning.','occurred|was occurred|is occurred','`Occur` không có tân ngữ nên không dùng bị động.'],
['The new manager is expected ___ next week.','to start|starting|start','`Be expected to` + động từ nguyên mẫu.']]},

{id:'relative2',stage:5,vi:'Rút gọn mệnh đề quan hệ',goal:'Đọc nhanh câu dài: the man standing, the report written.',body:`
Bài "Mệnh đề quan hệ" dạy \`who, which, that\`. Trong đề thi, phần này hay được **rút gọn**: bỏ luôn \`who, which, that\` và động từ to be.
# Chủ động: dùng V-ing
> The man who is standing there is my boss. | Người đàn ông đang đứng đó là sếp tôi.
> The man standing there is my boss. | (cùng nghĩa, đã rút gọn)
> Customers who want a refund must call us. | Khách muốn hoàn tiền phải gọi chúng tôi.
> Customers wanting a refund must call us. | (cùng nghĩa, đã rút gọn)
# Bị động: dùng V3
> The report which was written by Lan is long. | Báo cáo do Lan viết thì dài.
> The report written by Lan is long. | (cùng nghĩa, đã rút gọn)
# Cách chọn trong Part 5
= Hỏi | Chọn
= Danh từ **tự làm** việc đó? | V-ing
= Danh từ **bị, được** làm? | V3 (V-ed)
> The road leading to the hotel is closed. | Con đường dẫn đến khách sạn bị đóng.
> The products made in this factory are cheap. | Sản phẩm làm ở nhà máy này thì rẻ.
# Bỏ hẳn whom, which, that làm tân ngữ
> The hotel we stayed at was clean. | Khách sạn chúng tôi ở thì sạch.
! Trước khi chọn, đếm **động từ chính** của câu. Nếu câu đã có động từ chính rồi thì chỗ trống phải là V-ing hoặc V3, không phải động từ đã chia.`,q:[
['The people ___ in line are waiting for tickets.','standing|stood|stand','Động từ chính là `are waiting`. Người ta tự đứng nên dùng V-ing.'],
['The documents ___ to this email are confidential.','attached|attaching|attach','Giấy tờ "được đính kèm" nên dùng V3. Động từ chính là `are`.'],
['Anyone ___ to join must sign up today.','wishing|wished|wishes','Rút gọn của `who wishes`. Người đó tự mong muốn nên dùng V-ing.'],
['The bridge ___ in 1990 needs repairs.','built|building|was built','Cây cầu "được xây". Động từ chính là `needs`, nên không thêm `was`.'],
['Employees ___ the seminar will receive a certificate.','attending|attended|attend','Nhân viên tự tham dự. Sau chỗ trống có tân ngữ `the seminar` nên dùng V-ing.'],
['The film ___ by Ms. Park won an award.','directed|directing|directs','Bộ phim "được đạo diễn" bởi cô Park, có `by`, nên dùng V3.']]},

{id:'edadj',stage:5,vi:'Tính từ đuôi -ing và -ed',goal:'Phân biệt interesting và interested.',body:`
Nhiều động từ chỉ cảm xúc tạo ra hai tính từ, nghĩa khác nhau.
= Đuôi -ing | Đuôi -ed
= tả thứ **gây ra** cảm xúc | tả người **có** cảm xúc
= an interesting book (sách hay) | an interested reader (người đọc thấy thích)
= a tiring day (ngày gây mệt) | a tired worker (công nhân bị mệt)
= confusing instructions (hướng dẫn khó hiểu) | confused customers (khách bị rối)
= disappointing results (kết quả đáng thất vọng) | disappointed fans (người hâm mộ thất vọng)
> The training was boring. | Buổi đào tạo chán.
> We were bored. | Chúng tôi thấy chán.
# Người cũng có thể đi với -ing
Nếu người đó **làm người khác** có cảm xúc: \`a boring speaker\` là diễn giả nói chán.
# Các tính từ khác hay ra thi
= Từ | Nghĩa
= experienced | có kinh nghiệm
= qualified | đủ năng lực
= limited | có hạn
= detailed | chi tiết
= leading | hàng đầu
= growing | đang tăng
= remaining | còn lại
= lasting | lâu dài
> We need an experienced driver. | Chúng tôi cần một tài xế có kinh nghiệm.
! Hỏi: thứ này **gây ra** hay **bị, nhận**? Gây ra thì -ing, nhận thì -ed.`,q:[
['The results of the survey were ___.','surprising|surprised|surprise','Kết quả gây ra sự ngạc nhiên nên dùng -ing.'],
['Many customers were ___ by the new form.','confused|confusing|confuse','Khách bị rối nên dùng -ed.'],
['We are looking for an ___ accountant.','experienced|experiencing|experiences','`Experienced` là có kinh nghiệm.'],
['She is ___ in the marketing position.','interested|interesting|interest','Người có sự quan tâm: `be interested in`.'],
['This offer is available for a ___ time.','limited|limiting|limits','`A limited time` là thời gian có hạn.'],
['It was a long and ___ flight.','tiring|tired|tire','Chuyến bay gây mệt nên dùng -ing.']]},

{id:'pronoun2',stage:5,vi:'Himself, each other, another, others',goal:'Chọn đúng đại từ trong Part 5.',body:`
# Đại từ phản thân: -self, -selves
= I | you | he | she | it | we | they
= myself | yourself | himself | herself | itself | ourselves | themselves
Dùng khi người làm và người nhận là **một**, hoặc để nhấn mạnh "tự, chính".
> He introduced himself to the team. | Anh ấy tự giới thiệu với nhóm.
> She wrote the report by herself. | Cô ấy tự viết báo cáo một mình.
> The director himself answered the phone. | Chính giám đốc nghe điện thoại.
# Each other, one another
Nghĩa là "nhau".
> The two teams help each other. | Hai nhóm giúp đỡ nhau.
# Another, other, others, the other
= Từ | Theo sau | Nghĩa
= another | danh từ số ít | một cái khác nữa
= other | danh từ số nhiều hoặc không đếm được | những cái khác
= others | không có danh từ | những cái khác, người khác
= the other | danh từ, hoặc đứng một mình | cái còn lại (trong hai cái)
> Could I have another cup of tea? | Cho tôi thêm một tách trà nữa được không?
> Some staff work here. Others work at home. | Vài nhân viên làm ở đây. Người khác làm ở nhà.
! Chủ ngữ và tân ngữ khác nhau thì **không** dùng -self: \`Lan called him\`, không phải \`Lan called himself\`.
! \`another\` đi được với số nhiều khi có con số: \`another two weeks\` (thêm hai tuần nữa).`,q:[
['Mr. Bell prepared the slides by ___.','himself|him|his','`By himself` là tự một mình.'],
['The two companies compete with ___.','each other|itself|another','Hai công ty cạnh tranh với "nhau".'],
['This shirt is too small. Do you have ___ one?','another|other|others','Trước `one` số ít dùng `another`.'],
['Some guests came by car, and ___ came by train.','others|other|another','Không có danh từ theo sau nên dùng `others`.'],
['Please help ___ to some coffee.','yourself|you|your','Mời "bạn tự lấy" cà phê: `help yourself to`.'],
['We have two offices. One is in Hanoi, and ___ is in Hue.','the other|another|other','Có hai cái, cái còn lại là `the other`.']]},

{id:'cond2',stage:6,vi:'Câu điều kiện loại 3 và Should you',goal:'Hiểu if I had known và Should you have any questions.',body:`
Bài "Câu điều kiện với if" đã có loại 1, loại 2 và \`unless\`. Bài này thêm hai dạng hay gặp trong email và Part 5.
# Loại 3: chuyện đã qua, không đổi được nữa
~ If + had + V3, would have + V3
> If we had left earlier, we would have caught the train. | Nếu đi sớm hơn, chúng tôi đã kịp chuyến tàu. (thật ra đã lỡ tàu)
> If she had called, I would have helped her. | Nếu cô ấy gọi, tôi đã giúp rồi. (thật ra cô ấy không gọi)
# So sánh ba loại
= Loại | Vế if | Vế chính | Khi nào
= 1 | hiện tại đơn | will + V | có thể xảy ra
= 2 | quá khứ đơn | would + V | không có thật bây giờ
= 3 | had + V3 | would have + V3 | không có thật trong quá khứ
# Bỏ if, đảo should và had lên đầu
Rất hay gặp trong thư công việc. Nghĩa vẫn là "nếu".
> Should you have any questions, please call us. | Nếu có câu hỏi, xin gọi cho chúng tôi.
> Had we known, we would have waited. | Nếu biết, chúng tôi đã chờ.
# Các từ khác mang nghĩa "nếu"
\`as long as\` (miễn là), \`provided that\` (với điều kiện là), \`in case\` (phòng khi).
> You can borrow it as long as you return it today. | Bạn mượn được, miễn là trả trong hôm nay.
! Sau \`Should you\` là động từ **nguyên mẫu**: \`Should she need help\`, không phải \`needs\`.`,q:[
['If they had checked the address, the package ___ on time.','would have arrived|will arrive|arrives','Vế `if` là `had` + V3 nên vế chính là `would have` + V3.'],
['If I ___ about the sale, I would have come.','had known|knew|know','Vế chính là `would have come` nên vế `if` dùng `had` + V3.'],
['___ you need more information, please contact us.','Should|Had|Were','`Should you need` là "nếu bạn cần".'],
['You may leave early ___ your work is finished.','as long as|unless|despite','"Miễn là" xong việc: `as long as`.'],
['Take an umbrella ___ it rains.','in case|so that|unless','"Phòng khi trời mưa" là `in case`.'],
['Had the flight ___ on time, we would have made the meeting.','been|was|be','Đảo ngữ của `If the flight had been`.']]},

{id:'subjunctive',stage:6,vi:'Suggest that he go: động từ giữ nguyên mẫu',goal:'Không thêm -s sau recommend that, request that, essential that.',body:`
Sau những từ mang nghĩa **đề nghị, yêu cầu**, động từ trong mệnh đề \`that\` ở dạng **nguyên mẫu**, với mọi chủ ngữ.
~ S + suggest / recommend / request + that + S + động từ nguyên mẫu
> I suggest that he call the client. | Tôi đề nghị anh ấy gọi cho khách hàng.
> We request that all visitors sign in. | Chúng tôi yêu cầu mọi khách ghi tên.
# Động từ hay gặp
= Từ | Nghĩa
= suggest, propose | đề xuất
= recommend | khuyên
= request, ask | yêu cầu
= require, demand | đòi hỏi
= insist | nhất quyết đòi
# Tính từ hay gặp
~ It is + important / essential / necessary + that + S + động từ nguyên mẫu
> It is essential that every form be complete. | Điều cần thiết là mọi mẫu đơn phải đầy đủ.
# Phủ định và to be
Phủ định thêm \`not\` trước động từ: \`that he not be late\`. To be giữ nguyên là \`be\`: \`that it be sent\`.
! Người Anh cũng nói \`that he should call\`. Trong đề TOEIC, thấy \`suggest that, recommend that, request that\` và không có \`should\` thì chọn động từ nguyên mẫu.
! Khi \`suggest\` nghĩa là "cho thấy" và \`insist\` nghĩa là "khẳng định" thì động từ chia bình thường: \`The data suggests that sales are falling\`.`,q:[
['The manager suggested that Tom ___ the training.','attend|attends|attending','Sau `suggested that` dùng động từ nguyên mẫu.'],
['We request that every guest ___ a badge.','wear|wears|wearing','Sau `request that` dùng nguyên mẫu, dù chủ ngữ số ít.'],
['It is important that the report ___ accurate.','be|is being|been','Sau `important that`, to be giữ nguyên là `be`.'],
['The doctor recommended that she ___ more water.','drink|drinks|to drink','Sau `recommended that` dùng nguyên mẫu.'],
['The client asked that the meeting ___ postponed.','be|was being|been','Bị động sau `asked that` là `be` + V3.'],
['The survey suggests that customers ___ happy.','are|be|being','Ở đây `suggests` nghĩa là "cho thấy", nên động từ chia bình thường.']]},

{id:'indirect',stage:6,vi:'Câu hỏi gián tiếp',goal:'Hiểu Could you tell me where the room is?',body:`
Khi câu hỏi nằm **bên trong** một câu khác, thứ tự trở lại như câu thường: chủ ngữ trước, động từ sau. Dạng này gặp nhiều ở Part 2 và Part 3.
= Hỏi thẳng | Hỏi gián tiếp
= Where is the room? | Do you know where the room is?
= When does the store open? | Could you tell me when the store opens?
= What did he say? | I don't know what he said.
> Could you tell me where the elevator is? | Bạn cho tôi biết thang máy ở đâu được không?
> Do you know when the train leaves? | Bạn có biết khi nào tàu chạy không?
# Câu hỏi có, không: thêm if hoặc whether
> Do you know if the bank is open? | Bạn có biết ngân hàng có mở cửa không?
> I wonder whether she got my email. | Tôi không biết cô ấy đã nhận email chưa.
# Whether mạnh hơn if
Sau giới từ, trước \`to\` và ở đầu câu làm chủ ngữ chỉ dùng \`whether\`.
> We talked about whether to move. | Chúng tôi đã bàn xem có nên dời đi không.
# Từ hỏi + to + V
> Please show me how to use this machine. | Hãy chỉ tôi cách dùng máy này.
! Trong câu hỏi gián tiếp không còn \`do, does, did\`. Mẹo Part 2: nghe \`Do you know where...\` thì ý hỏi thật là **where**, hãy tìm câu trả lời về nơi chốn.`,q:[
['Could you tell me where the meeting room ___?','is|does|are being','Câu gián tiếp: chủ ngữ `the meeting room` đứng trước, `is` đứng sau.'],
['Do you know ___ the store is open today?','if|that|what','Câu hỏi có hoặc không nên thêm `if`.'],
['I do not remember what time the flight ___.','leaves|does leave|leaving','Không còn `does`, nên động từ chia thêm -s.'],
['We have not decided ___ to hire more staff.','whether|if|that','Trước `to` + động từ chỉ dùng `whether`.'],
['The guide explains how ___ the printer.','to install|install|installed','`How to` + động từ nguyên mẫu: cách làm gì.'],
['She asked me when the report ___ due.','was|did|has','Câu gián tiếp trong quá khứ: chủ ngữ rồi đến `was`.']]},

{id:'tense2',stage:6,vi:'Các thì hoàn thành nâng cao',goal:'Phân biệt had done, will have done và have been doing.',body:`
# Quá khứ hoàn thành: việc xảy ra trước một việc khác trong quá khứ
~ had + V3
> The train had left when we arrived. | Khi chúng tôi đến thì tàu đã chạy rồi.
Việc nào xong **trước** thì dùng \`had\` + V3. Dấu hiệu: \`before, after, by the time, when, already\`.
# Tương lai hoàn thành: xong trước một mốc trong tương lai
~ will have + V3
> We will have finished by Friday. | Đến thứ Sáu là chúng tôi đã làm xong.
Dấu hiệu: \`by + mốc tương lai\`, \`by the time + hiện tại đơn\`.
# Hoàn thành tiếp diễn: nhấn mạnh việc kéo dài đến bây giờ
~ have / has been + V-ing
> She has been working here for ten years. | Cô ấy đã làm ở đây mười năm nay.
# Bảng dấu hiệu
= Dấu hiệu | Thì
= by next month, by 2030 | will have + V3
= by the time + quá khứ đơn | had + V3
= for, since (vẫn còn tiếp) | have + V3, have been + V-ing
= yesterday, last week, ago | quá khứ đơn
! \`since\` + mốc bắt đầu (\`since 2020\`), \`for\` + khoảng thời gian (\`for two years\`).`,q:[
['By the time the doctor arrived, the patient ___.','had left|leaves|will leave','Bệnh nhân rời đi trước khi bác sĩ đến, nên dùng `had` + V3.'],
['By next June, Ms. Cole ___ here for twenty years.','will have worked|worked|works','`By next June` là mốc tương lai nên dùng `will have` + V3.'],
['They have been ___ the road since Monday.','repairing|repaired|repair','`Have been` + V-ing: việc đang kéo dài.'],
['The company has grown ___ it opened in 2015.','since|for|during','`Since` + mốc bắt đầu.'],
['After he ___ the email, he noticed a mistake.','had sent|sends|will send','Gửi trước, nhận ra lỗi sau, nên dùng `had` + V3.'],
['We ___ the building two years ago.','bought|have bought|had been buying','Có `two years ago` nên dùng quá khứ đơn.']]},

{id:'partic',stage:7,vi:'Before leaving, When using: rút gọn mệnh đề',goal:'Chọn V-ing hay V3 sau after, before, when, while, if, as.',body:`
Khi hai vế có **cùng chủ ngữ**, vế phụ thường được rút gọn. Hướng dẫn và nội quy rất hay viết kiểu này.
# Chủ động: when, while, before, after + V-ing
> When you use this machine, wear gloves. | Khi dùng máy này, hãy đeo găng tay.
> When using this machine, wear gloves. | (cùng nghĩa, đã rút gọn)
> Before leaving, please turn off the lights. | Trước khi về, vui lòng tắt đèn.
# Bị động: when, if, as, unless, once + V3
> If damaged, the item can be returned. | Nếu bị hư, món hàng có thể được trả lại.
> The work was finished as planned. | Công việc đã xong như kế hoạch.
= Cụm cố định | Nghĩa
= as planned, as scheduled | theo kế hoạch, theo lịch
= as mentioned above | như đã nói ở trên
= unless otherwise noted | trừ khi có ghi chú khác
# Đứng đầu câu, không có từ nối
> Located near the station, the hotel is always busy. | Nằm gần nhà ga, khách sạn luôn đông.
> Having finished the report, she went home. | Làm xong báo cáo, cô ấy về nhà.
! Chủ ngữ của vế chính phải là người hoặc vật làm việc ở vế rút gọn. \`Walking to work, I saw an accident\` là đúng, vì chính tôi đang đi bộ.`,q:[
['Please read the manual before ___ the machine.','using|used|use','Sau `before` rút gọn dùng V-ing.'],
['The event will take place as ___.','scheduled|scheduling|schedule','`As scheduled` là theo đúng lịch.'],
['___ in 1950, the theater is still popular.','Built|Building|Builds','Nhà hát "được xây" nên dùng V3.'],
['While ___ for the bus, he read a book.','waiting|waited|waits','Anh ấy tự chờ, nên dùng V-ing sau `while`.'],
['Unless otherwise ___, all items are for sale.','noted|noting|note','`Unless otherwise noted` là trừ khi có ghi chú khác.'],
['After ___ the contract, Ms. Diaz shook hands with us.','signing|signed|signs','Sau `after` rút gọn dùng V-ing. Có tân ngữ `the contract`.']]},

{id:'causative',stage:7,vi:'Have, get, make, let, help',goal:'Biết sau make, let là nguyên mẫu, sau have something là V3.',body:`
Nhóm động từ này nói về việc **khiến, nhờ, để cho** ai làm gì.
= Cấu trúc | Nghĩa | Ví dụ
= make + người + V | bắt, khiến | The boss made us wait.
= let + người + V | để cho | Let me check.
= have + người + V | nhờ, giao cho | I will have Tom call you.
= get + người + **to** V | nhờ, thuyết phục | We got them to agree.
= help + người + (to) V | giúp | This will help you save time.
# Nhờ dịch vụ làm: have / get + vật + V3
> I had my car repaired. | Tôi đã đem xe đi sửa. (người khác sửa)
> We need to get the windows cleaned. | Chúng ta cần thuê lau cửa sổ.
# So với allow, ask, require
Các động từ này cần \`to\`: \`allow / ask / require / encourage / remind\` + người + **to** V.
> The company allows staff to work at home. | Công ty cho nhân viên làm ở nhà.
! Người làm việc thì nguyên mẫu: \`have Tom **fix** it\`. Vật được làm thì V3: \`have it **fixed**\`.`,q:[
['The new software lets us ___ files quickly.','share|to share|sharing','Sau `let` + người là nguyên mẫu, không có `to`.'],
['We had the carpet ___ last week.','cleaned|clean|to clean','Tấm thảm được giặt nên dùng V3.'],
['I will have my assistant ___ you the form.','send|to send|sent','`Have` + người + động từ nguyên mẫu.'],
['The manager got everyone ___ early.','to come|come|came','`Get` + người + `to` + động từ.'],
['The policy requires employees ___ a uniform.','to wear|wear|wearing','`Require` + người + `to` + động từ.'],
['The delay made the customers ___ for an hour.','wait|to wait|waited','Sau `make` + người là nguyên mẫu.']]},

{id:'quant',stage:7,vi:'Few, little, many, much, each, most',goal:'Chọn đúng từ chỉ số lượng.',body:`
Trước hết nhìn danh từ phía sau: **đếm được số nhiều**, **đếm được số ít** hay **không đếm được**.
= Đi với số nhiều | Đi với không đếm được | Nghĩa
= many | much | nhiều
= a few | a little | một ít (vẫn đủ)
= few | little | rất ít (gần như không)
= fewer | less | ít hơn
= a number of | an amount of | một số, một lượng
# Đi với số ít
\`each\`, \`every\`, \`another\`.
> Each room has a desk. | Mỗi phòng có một cái bàn.
# Đi được với cả số nhiều và không đếm được
\`all, most, some, any, a lot of, plenty of, enough, more\`.
> Most customers pay online. | Phần lớn khách trả tiền trên mạng.
# Có of thì phải có the, my, these...
> Most of the customers pay online. | Phần lớn khách hàng này trả tiền trên mạng.
Không nói \`most of customers\`, cũng không nói \`almost customers\`. \`Almost\` là trạng từ: \`almost all customers\`.
> There is little time left. | Gần như không còn thời gian.
> We have a little time. | Chúng ta còn một ít thời gian.
! Danh từ không đếm được hay ra thi: \`information, equipment, furniture, advice, luggage, research, merchandise, staff training\`.`,q:[
['There are only ___ seats left.','a few|a little|much','`Seats` đếm được số nhiều nên dùng `a few`.'],
['We received ___ information about the change.','little|few|many','`Information` không đếm được nên dùng `little`.'],
['___ employee must sign this form.','Each|All|Most','`Employee` số ít nên dùng `each`.'],
['___ of the rooms have a sea view.','Most|Almost|Every','`Most of the` + danh từ số nhiều.'],
['This month we had ___ complaints than last month.','fewer|less|little','`Complaints` đếm được nên dùng `fewer`.'],
['We do not have ___ equipment for everyone.','enough|many|a few','`Equipment` không đếm được. `Enough` dùng được.']]},

{id:'linkadv',stage:7,vi:'Từ nối câu trong Part 6',goal:'Chọn However, Therefore, Moreover, Otherwise theo nghĩa.',body:`
Part 6 hay để trống từ đầu câu, trước dấu phẩy. Ngữ pháp thì từ nào cũng đúng, nên phải **đọc câu trước và câu sau** để chọn theo nghĩa.
= Quan hệ | Từ nối
= Trái ngược | However, Nevertheless, On the other hand
= Kết quả | Therefore, As a result, Consequently
= Thêm ý | In addition, Moreover, Furthermore, Also
= Ví dụ | For example, For instance
= Nếu không | Otherwise
= Thay thế | Instead
= Thứ tự | First, Then, Finally, Meanwhile
> The printer is old. However, it works well. | Máy in cũ rồi. Tuy nhiên nó chạy tốt.
> The road is closed. As a result, buses will be late. | Đường đóng. Kết quả là xe buýt sẽ trễ.
> Please pay today. Otherwise, there will be a fee. | Vui lòng trả hôm nay. Nếu không sẽ có phí.
# Từ nối câu khác liên từ
= Loại | Dấu câu | Ví dụ
= Từ nối câu | Câu 1. However, câu 2. | It is small. However, it is clean.
= Liên từ | Although câu 1, câu 2. | Although it is small, it is clean.
! Gặp chỗ trống giữa hai câu có **dấu chấm** phía trước và **dấu phẩy** phía sau thì chọn từ nối câu. Chỗ trống đứng trước một vế, không có dấu phẩy ngay sau nó, thì chọn liên từ.`,q:[
['The hotel was full. ___, we stayed with friends.','Therefore|However|For example','Khách sạn hết phòng nên ở nhờ bạn: quan hệ kết quả.'],
['The room is small. ___, it has a great view.','However|Therefore|Otherwise','Nhỏ nhưng cảnh đẹp: hai ý trái ngược.'],
['Bring your ticket. ___, you cannot enter.','Otherwise|In addition|However','"Nếu không có vé thì không được vào."'],
['We offer free delivery. ___, all products come with a warranty.','In addition|Instead|Otherwise','Thêm một ưu điểm nữa nên dùng `In addition`.'],
['___ the store is small, it is always busy.','Although|However|Therefore','Không có dấu phẩy ngay sau chỗ trống, và câu có hai vế, nên cần liên từ.'],
['The 9:00 class is full. ___, you can join the class at 11:00.','Instead|As a result of|Although','Lớp chín giờ đầy, "thay vào đó" vào lớp mười một giờ.']]},

{id:'wordform2',stage:5,vi:'Đuôi từ và vị trí từ loại',goal:'Nhìn chỗ trống là biết cần danh từ, động từ, tính từ hay trạng từ.',body:`
Câu về từ loại chiếm nhiều nhất trong Part 5. Bài "Từ loại" đã giới thiệu bốn loại, bài này thêm **đuôi từ** và **vị trí**.
# Đuôi từ hay gặp
= Loại | Đuôi | Ví dụ
= Danh từ | -tion, -sion, -ment, -ness, -ance, -ity | education, decision, payment, illness, assistance, quality
= Danh từ chỉ người | -er, -or, -ist, -ant, -ee | manager, director, artist, applicant, trainee
= Động từ | -ize, -ify, -en, -ate | organize, notify, widen, create
= Tính từ | -ful, -able, -ive, -ous, -al | helpful, reliable, active, famous, legal
= Trạng từ | tính từ + ly | carefully, recently
# Vị trí trong câu
= Chỗ trống ở | Chọn
= sau a, an, the, my, this + trước danh từ | tính từ
= sau a, an, the, my mà không còn danh từ phía sau | danh từ
= sau giới từ (of, for, with) | danh từ hoặc V-ing
= sau be, become, remain, seem, look | tính từ
= cạnh động từ thường, trước tính từ | trạng từ
= giữa have và V3, giữa be và V3 | trạng từ
> The recently opened store is popular. | Cửa hàng mới mở được ưa chuộng.
> Her decision was final. | Quyết định của cô ấy là cuối cùng.
! Vài từ đuôi -ly là **tính từ**: \`friendly, costly, timely, weekly\`. Vài từ đuôi -al, -ive lại là **danh từ**: \`proposal, arrival, approval, representative\`.`,q:[
['We need the manager\'s ___ before we buy it.','approval|approve|approved','Sau sở hữu cách, không còn danh từ phía sau, nên cần danh từ `approval`.'],
['The instructions were very ___.','helpful|help|helpfully','Sau `were` cần tính từ để tả chủ ngữ.'],
['The shipment has been ___ delayed.','slightly|slight|slightest','Giữa `been` và V3 cần trạng từ.'],
['All ___ must bring two photos.','applicants|applications|apply','Người mới mang ảnh theo được, nên chọn danh từ chỉ người.'],
['The staff at this hotel are very ___.','friendly|friend|friendship','`Friendly` có đuôi -ly nhưng là tính từ, đứng sau `are`.'],
['Please ___ us of any address change.','notify|notification|notified','Sau `please` cần động từ nguyên mẫu.']]},

{id:'toving2',stage:6,vi:'Look forward to meeting: to là giới từ',goal:'Phân biệt to + V và to + V-ing, cùng các động từ hai nghĩa.',body:`
Bài "To V hay V-ing" đã có danh sách cơ bản. Bài này gồm những chỗ đề hay gài bẫy.
# To là giới từ: theo sau là V-ing hoặc danh từ
= Cụm | Nghĩa
= look forward to | mong chờ
= be used to, be accustomed to | quen với
= be committed to, be dedicated to | tận tâm với
= in addition to | ngoài việc
= contribute to | góp phần vào
> We look forward to seeing you. | Chúng tôi mong được gặp bạn.
> She is used to working at night. | Cô ấy quen làm việc ban đêm.
# Used to + V lại khác
\`used to\` không có \`be\` nghĩa là "trước đây từng".
> He used to live in Hue. | Trước đây anh ấy từng sống ở Huế.
# Cùng động từ, hai nghĩa
= remember to V | nhớ để làm
= remember V-ing | nhớ là đã làm
= stop to V | dừng lại để làm việc khác
= stop V-ing | ngừng làm việc đó
> Remember to lock the door. | Nhớ khóa cửa nhé.
> I remember locking the door. | Tôi nhớ là đã khóa cửa rồi.
# Sau danh từ và tính từ: thường là to + V
\`a plan to expand\`, \`the ability to learn\`, \`be able to\`, \`be willing to\`, \`be likely to\`.
# Để làm gì: to + V, in order to + V
> We called to confirm the order. | Chúng tôi gọi để xác nhận đơn hàng.
! Gặp \`to\` trước chỗ trống, đừng vội chọn nguyên mẫu. Hãy xem \`to\` đó có thuộc bảng đầu tiên không.`,q:[
['We look forward to ___ from you.','hearing|hear|heard','`To` trong `look forward to` là giới từ nên theo sau là V-ing.'],
['The company is committed to ___ good service.','providing|provide|provided','`Be committed to` + V-ing.'],
['Mr. Lee used to ___ in the sales department.','work|working|worked','Không có `be` phía trước: `used to` + nguyên mẫu, nghĩa là "từng".'],
['Our staff are used to ___ with difficult customers.','dealing|deal|dealt','Có `are` phía trước: `be used to` + V-ing, nghĩa là "quen".'],
['The store plans ___ its hours in June.','to extend|extending|extend','`Plan` + `to` + động từ.'],
['Please remember ___ your name on the form.','to write|writing|write','Việc chưa làm, nhắc để làm: `remember to` + động từ.']]},

{id:'agree2',stage:7,vi:'Hòa hợp chủ ngữ và động từ, phần 2',goal:'Xử lý either or, along with, there is và mệnh đề quan hệ.',body:`
Bài "Hòa hợp chủ ngữ và động từ" đã có \`every, each, one of, a number of\`. Bài này thêm các dạng khó hơn.
# Either A or B, neither A nor B: chia theo từ gần động từ nhất
> Either the manager or the assistants have the key. | Hoặc quản lý hoặc các trợ lý có chìa khóa.
> Neither the assistants nor the manager has the key. | Cả các trợ lý lẫn quản lý đều không có chìa khóa.
# Along with, as well as, together with: bỏ qua
Chủ ngữ thật là danh từ đứng **trước** các cụm này.
> The director, along with two managers, is in the meeting. | Giám đốc cùng hai quản lý đang họp.
# There is, there are: nhìn danh từ phía sau
> There are two problems with the plan. | Kế hoạch có hai vấn đề.
# Who, which, that: chia theo danh từ phía trước
> The people who work here are friendly. | Những người làm ở đây thân thiện.
> The machine that makes the boxes is old. | Cái máy làm thùng đã cũ.
# Số tiền, thời gian, khoảng cách là một khối: số ít
> Two hours is enough. | Hai tiếng là đủ.
# Most of, some of, all of, half of: nhìn danh từ sau of
= Most of the work | is done.
= Most of the workers | are here.
! Tên công ty và môn học dù có s vẫn là số ít: \`Hart Brothers is hiring\`, \`economics is useful\`.`,q:[
['The manager, along with her assistants, ___ at the airport now.','is|are|were','Bỏ qua phần `along with`. Chủ ngữ là `the manager`, số ít.'],
['Neither the printers nor the scanner ___ working today.','is|are|were','Chia theo từ gần nhất là `the scanner`, số ít.'],
['There ___ several reasons for the delay.','are|is|was','Danh từ phía sau `several reasons` là số nhiều.'],
['Customers who ___ early will get a free gift.','arrive|arrives|arriving','`Who` thay cho `customers`, số nhiều.'],
['Most of the furniture ___ made of wood.','is|are|were','`Furniture` không đếm được nên dùng số ít.'],
['Fifty dollars ___ too much for this shirt.','is|are|were','Số tiền được xem là một khối, dùng số ít.']]}
);

/* ---------- thêm sau khi đối chiếu giáo trình đại học Mỹ ---------- */
GRAMMAR.push(
{id:'objpro',stage:2,vi:'Me, him, her, us, them: đại từ sau động từ',goal:'Phân biệt he, him, his. Dạng này rất hay gặp ở Part 5.',body:`
Tiếng Việt nói "tôi biết anh ấy" và "anh ấy biết tôi", chữ không đổi. Tiếng Anh thì từ đứng **trước** động từ và từ đứng **sau** động từ là hai dạng khác nhau.
= Trước động từ | Sau động từ, sau giới từ
= I | me
= you | you
= he | him
= she | her
= it | it
= we | us
= they | them
~ chủ ngữ + động từ + me / him / her / us / them
> I know him. | Tôi biết anh ấy.
> She called me yesterday. | Hôm qua cô ấy gọi cho tôi.
> Please help us. | Xin giúp chúng tôi.
# Sau giới từ cũng vậy
Giới từ là các từ như \`to, for, with, from, about\`.
> This letter is for her. | Lá thư này gửi cho cô ấy.
> Can you go with them? | Bạn đi cùng họ được không?
# Mine, yours, hers: "cái của tôi, của bạn, của cô ấy"
Dùng khi **không** có danh từ theo sau.
= Có danh từ | Không có danh từ
= my desk | mine
= your desk | yours
= his desk | his
= her desk | hers
= our desk | ours
= their desk | theirs
> This seat is mine. | Chỗ này là của tôi.
# Nhìn vị trí chỗ trống
= Chỗ trống ở đâu? | Chọn | Ví dụ
= trước động từ | he | He signed the form.
= sau động từ, sau giới từ | him | We met him.
= trước danh từ | his | his office
! \`her\` có hai việc: \`I met her\` (gặp cô ấy) và \`her desk\` (bàn của cô ấy). Hãy nhìn phía sau có danh từ hay không.`,q:[
['Mr. Lee called ___ this morning.','us|we|our','Sau động từ `called` dùng dạng tân ngữ `us`.'],
['___ work in the sales department.','They|Them|Their','Trước động từ `work` cần chủ ngữ `they`.'],
['I sent the report to ___.','them|they|their','Sau giới từ `to` dùng `them`.'],
['This is my desk, and that one is ___.','hers|her|she','Không có danh từ theo sau nên dùng `hers`, nghĩa là "cái của cô ấy".'],
['The director invited ___ to the meeting.','him|he|his','Sau động từ `invited` dùng `him`.'],
['Please give ___ your phone number.','me|I|my','`Give` + người nhận: dùng dạng tân ngữ `me`.']]},

{id:'pastcont',stage:3,vi:'Quá khứ tiếp diễn và used to',goal:'Kể việc đang làm dở thì có chuyện khác xen vào.',body:`
Dùng khi việc **đang diễn ra** ở một lúc trong quá khứ.
~ was / were + động từ thêm -ing
> I was working at nine last night. | Chín giờ tối qua tôi đang làm việc.
> They were waiting in the lobby. | Lúc đó họ đang chờ ở sảnh.
# Việc đang dở và việc xen vào
~ while + was / were + -ing (việc đang dở)
~ when + quá khứ đơn (việc xen vào)
> While I was driving, the phone rang. | Tôi đang lái xe thì điện thoại reo.
> She was writing an email when the lights went out. | Cô ấy đang viết email thì mất điện.
# So với quá khứ đơn
> I read the report last night. | Tối qua tôi đọc báo cáo (đã đọc xong).
> I was reading the report at ten. | Lúc mười giờ tôi đang đọc báo cáo (còn dở).
# Used to: trước đây hay làm, giờ không còn
~ used to + động từ nguyên mẫu
> I used to work in a hotel. | Trước đây tôi làm ở khách sạn.
> This building used to be a bank. | Tòa nhà này trước đây là ngân hàng.
Phủ định và câu hỏi: \`I didn't use to drive\`, \`Did you use to live here?\`
! Đừng nhầm \`I used to work late\` (trước đây tôi hay làm trễ) với \`I am used to working late\` (tôi quen làm trễ rồi).`,q:[
['She ___ a report when I called her.','was writing|writes|is writing','Việc đang làm dở lúc tôi gọi, dùng `was` + -ing.'],
['While we ___ lunch, the client arrived.','were having|have|are having','Sau `while` là việc đang dở trong quá khứ. `We` đi với `were`.'],
['The computer ___ while I was typing.','stopped|stops|stopping','Việc ngắn xen vào dùng quá khứ đơn.'],
['They ___ dinner at seven last night.','were eating|are eating|eat','Có mốc giờ trong quá khứ và việc đang diễn ra lúc đó.'],
['He ___ to live in Seoul, but now he lives in Busan.','used|uses|using','`Used to` + động từ: trước đây có, giờ không còn.'],
['This shop used to ___ on Sundays.','open|opened|opening','Sau `used to` là động từ nguyên mẫu.']]},

{id:'timecl',stage:4,vi:'When, before, after, until: nói về thời gian',goal:'Nối hai việc xảy ra trước, sau hoặc cùng lúc.',body:`
Phần câu bắt đầu bằng các từ này cho biết việc chính xảy ra **khi nào**. Nó có chủ ngữ và động từ riêng.
= Từ | Nghĩa
= when | khi
= while | trong khi
= before, after | trước khi, sau khi
= until | cho đến khi
= as soon as | ngay khi
= since | từ khi
> Turn off the lights before you leave. | Tắt đèn trước khi bạn về.
> We waited until the rain stopped. | Chúng tôi chờ đến khi mưa tạnh.
> I have worked here since I moved to Boston. | Tôi làm ở đây từ khi chuyển đến Boston.
# Nói về tương lai: sau when, before, after dùng hiện tại
~ when / before / after / until / as soon as + hiện tại đơn, will + động từ
> I will call you when the package arrives. | Khi gói hàng đến, tôi sẽ gọi cho bạn.
> As soon as he finishes, we will leave. | Anh ấy vừa xong là chúng ta đi ngay.
# Until và by the time
\`until\`: việc chính **kéo dài đến** lúc đó. \`by the time\`: đến lúc đó thì việc chính **đã xong rồi**.
> The store will be closed by the time we arrive. | Lúc chúng ta đến thì cửa hàng đã đóng cửa rồi.
# Dấu phẩy
Phần thời gian đứng đầu câu thì có dấu phẩy ở giữa. Đứng sau thì không cần.
! \`when he comes\`, không phải \`when he will come\`. Nhưng khi \`when\` dùng để **hỏi** thì vẫn có will: \`When will he come?\`, \`Do you know when he will come?\``,q:[
['I will email you when I ___ the tickets.','get|will get|got','Nói về tương lai nhưng sau `when` dùng hiện tại đơn.'],
['Please wait here ___ the doctor calls your name.','until|during|by','Chờ kéo dài đến lúc được gọi. `During` và `by` không đi với cả câu.'],
['___ the meeting ends, we will have lunch.','After|During|Despite','Phía sau là cả câu nên cần từ nối `after`.'],
['Check the address before you ___ the package.','send|will send|sending','Sau `before` + chủ ngữ dùng hiện tại đơn, không dùng `will`.'],
['We can start as soon as everyone ___ here.','is|will be|being','Sau `as soon as` dùng hiện tại đơn. `Everyone` là số ít.'],
['She has lived in Hanoi ___ she was a child.','since|until|during','`Since` + mốc bắt đầu, đi với hiện tại hoàn thành.']]},

{id:'reported',stage:6,vi:'She said that...: kể lại lời người khác',goal:'Hiểu said, told, announced trong email, tin tức và Part 7.',body:`
Khi kể lại, lời của người khác thành một phần của câu. Chữ \`that\` có thể bỏ.
> The manager said that the office would be closed. | Quản lý nói rằng văn phòng sẽ đóng cửa.
# Động từ thường lùi về quá khứ một bậc
= Lời nói gốc | Kể lại
= I am busy. | She said she was busy.
= We need help. | They said they needed help.
= I will call you. | He said he would call me.
= I can come. | She said she could come.
= I have finished. | He said he had finished.
Điều gì **vẫn còn đúng** thì giữ hiện tại cũng được: \`He said the store opens at nine\`.
# Say và tell
~ say + (that) + câu
~ tell + người nghe + (that) + câu
> Ms. Park told us that the flight was delayed. | Cô Park báo với chúng tôi là chuyến bay bị hoãn.
# Kể lại lời nhờ, lời dặn
~ ask / tell + người + (not) to + động từ
> He asked me to sign the form. | Ông ấy nhờ tôi ký mẫu đơn.
> They told us not to use the elevator. | Họ dặn chúng tôi không dùng thang máy.
# Kể lại câu hỏi có, không: dùng if hoặc whether
> She asked if the room was ready. | Cô ấy hỏi phòng đã sẵn sàng chưa.
# Các động từ khác đi với that
\`announce\` (thông báo), \`explain\` (giải thích), \`confirm\` (xác nhận), \`mention\` (nhắc đến).
> The company announced that it would hire fifty people. | Công ty thông báo sẽ tuyển năm mươi người.
! \`told\` phải có người nghe: \`told us that\`, không phải \`told that\`. Còn \`said\` thì không: \`said that\`, không phải \`said us\`.
! Riêng \`suggest, recommend, request that\` thì động từ phía sau giữ nguyên mẫu. Xem bài "Suggest that he go".`,q:[
['Ms. Kim ___ us that the order was late.','told|said|spoke','Có người nghe `us` ngay phía sau nên dùng `told`.'],
['He said that he ___ call me back.','would|is|has','`Will` trong lời gốc đổi thành `would`. Sau `would` là động từ nguyên mẫu.'],
['The clerk asked me ___ a form.','to fill out|fill out|filling out','`Ask` + người + `to` + động từ.'],
['She said she ___ the email the day before.','had sent|has sent|sends','Việc gửi xảy ra trước lúc nói nên dùng `had` + V3.'],
['They told visitors ___ touch the paintings.',"not to|don't|no",'Kể lại lời dặn đừng làm: `not to` + động từ.'],
['He asked ___ the bank was open.','if|that|does','Kể lại câu hỏi có, không thì dùng `if` hoặc `whether`.']]},

{id:'pastmodal',stage:7,vi:'Should have, must have và wish',goal:'Nói điều đáng lẽ nên làm, điều chắc đã xảy ra và điều tiếc nuối.',body:`
# Khuyết thiếu + have + V3: nói về chuyện đã qua
= Mẫu | Nghĩa
= should have + V3 | đáng lẽ nên, nhưng đã không làm
= must have + V3 | chắc là đã
= may have, might have + V3 | có lẽ đã
= could have + V3 | đã có thể, nhưng không làm; hoặc: có lẽ đã
> I should have called earlier. | Đáng lẽ tôi nên gọi sớm hơn.
> She must have left already. | Chắc là cô ấy đã về rồi.
> They may have missed the train. | Có lẽ họ đã lỡ tàu.
> You shouldn't have paid twice. | Đáng lẽ bạn không nên trả tiền hai lần (nhưng lỡ trả rồi).
# Đã phải làm: had to
> We had to cancel the tour. | Chúng tôi đã phải hủy chuyến tham quan.
\`We must have canceled the tour\` lại nghĩa khác: "chắc là chúng tôi đã hủy chuyến tham quan".
# Was supposed to: đáng lẽ, theo kế hoạch
> The train was supposed to arrive at six. | Đáng lẽ tàu phải đến lúc sáu giờ.
# Wish: ước điều khác với sự thật
~ wish + quá khứ đơn (ước cho bây giờ)
~ wish + had + V3 (tiếc chuyện đã qua)
> I wish I had a bigger desk. | Ước gì tôi có cái bàn rộng hơn.
> I wish we had booked earlier. | Giá mà chúng tôi đã đặt chỗ sớm hơn.
! Khi nói nhanh, \`should have\` nghe giống "should of". Khi viết luôn là \`should have\`.`,q:[
['I should have ___ an umbrella today.','brought|bring|bringing','Sau `should have` là V3: bring, brought, brought.'],
['The lights are off. They must have ___ home.','gone|go|went','Sau `must have` là V3 của `go`: `gone`.'],
['Last night our flight was canceled, so we ___ stay at a hotel.','had to|must|has to','`Last night` là quá khứ nên "phải" là `had to`.'],
['I wish I ___ more time today.','had|have|will have','Ước cho hiện tại: sau `wish` dùng quá khứ đơn.'],
['The package was supposed ___ yesterday.','to arrive|arriving|arrive','`Be supposed to` + động từ nguyên mẫu.'],
['I missed the call. I ___ have checked my phone.','should|do|am','Tiếc việc đã không làm: `should have` + V3.']]},

{id:'parallel',stage:7,vi:'Cấu trúc song song và so that',goal:'Các phần nối bằng and, or, but phải cùng dạng.',body:`
# Nối với nhau thì phải cùng loại
Các phần nối bằng \`and, or, but\` cần **cùng một dạng**: cùng danh từ, cùng tính từ, cùng -ing hoặc cùng to + V.
= Chưa đúng | Đúng
= hiring and to train | hiring and training
= clean and quietly | clean and quiet
> She is responsible for hiring and training new staff. | Cô ấy phụ trách tuyển và đào tạo nhân viên mới.
> The room was clean and quiet. | Căn phòng sạch và yên tĩnh.
# Với các cặp từ
~ both A and B
~ either A or B, neither A nor B
~ not only A but also B
A và B cũng phải cùng dạng.
> The tour is not only cheap but also interesting. | Chuyến tham quan không chỉ rẻ mà còn thú vị.
> You can either call us or send an email. | Bạn có thể gọi điện hoặc gửi email cho chúng tôi.
# Với so sánh
> Taking the train is faster than driving. | Đi tàu nhanh hơn lái xe.
# Nói mục đích: để làm gì
= Phía sau là | Dùng
= cả câu | so that + chủ ngữ + can, will, could...
= động từ | to, in order to + động từ nguyên mẫu
= cụm danh từ | for
> Please speak slowly so that everyone can understand. | Xin nói chậm để mọi người đều hiểu.
> We left early in order to avoid traffic. | Chúng tôi đi sớm để tránh kẹt xe.
! \`Both\` đi với \`and\`, \`either\` đi với \`or\`, \`neither\` đi với \`nor\`. Thấy một từ trong cặp là tìm ngay từ còn lại.`,q:[
['The new manager is friendly and ___.','helpful|helpfully|help','`Friendly` là tính từ nên phần sau `and` cũng là tính từ.'],
['The job involves answering calls and ___ visitors.','greeting|greet|greeted','`Answering` có -ing nên phần sau `and` cũng có -ing.'],
['You can pay ___ by card or in cash.','either|both|neither','Cặp `either ... or`.'],
['The hotel is not only cheap ___ also comfortable.','but|and|or','Cặp `not only ... but also`.'],
['We saved the file ___ we could use it later.','so that|in order to|because of','Phía sau là cả câu nên dùng `so that`.'],
['We moved the chairs ___ make more space.','in order to|so that|for','Phía sau là động từ nguyên mẫu nên dùng `in order to`.']]}
);
SOUNDS.push(
{id:'tone',stage:2,vi:'Ngữ điệu: lên giọng, xuống giọng',goal:'Nghe ra câu hỏi, câu kể và từ quan trọng trong câu.',body:`
Tiếng Việt dùng dấu để đổi nghĩa **từng chữ**. Tiếng Anh dùng giọng lên, xuống cho **cả câu**.
# Xuống giọng ở cuối
Câu kể, và câu hỏi bắt đầu bằng \`what, when, where, who, why, how\`.
> The meeting is at ten. | Cuộc họp lúc mười giờ. (xuống ở TEN)
> Where is the bank? | Ngân hàng ở đâu? (xuống ở BANK)
# Lên giọng ở cuối
Câu hỏi trả lời bằng có hoặc không.
> Is the bank open? | Ngân hàng có mở cửa không? (lên ở OPEN)
> Do you need help? | Bạn cần giúp không? (lên ở HELP)
# Nhấn từ mang nghĩa
Danh từ, động từ chính, tính từ được đọc rõ và dài hơn. Các từ nhỏ như \`a, the, to, of\` đọc lướt.
> I need a new laptop. | Tôi cần một máy tính xách tay mới. (nhấn NEED, NEW, LAPTOP)
# Ngắt theo cụm
Đọc liền một cụm có nghĩa rồi nghỉ nhẹ, đừng đọc rời từng chữ.
> When you arrive, please call me. | Khi đến nơi, xin gọi cho tôi. (nghỉ sau ARRIVE)
# Cùng một chữ, đổi trọng âm là đổi loại từ
= Danh từ: nhấn tiếng đầu | Động từ: nhấn tiếng sau
= a REcord (hồ sơ) | to reCORD (ghi lại)
= a PREsent (món quà) | to preSENT (trình bày)
= an INcrease (sự tăng) | to inCREASE (tăng)
> Please keep a record of your hours. | Vui lòng ghi lại giờ làm của bạn. (REcord, danh từ)
> We record every phone call. | Chúng tôi ghi âm mọi cuộc gọi. (reCORD, động từ)
! Đây là cách lên xuống thường gặp. Người bản xứ có lúc đổi giọng để tỏ ý ngạc nhiên hay lịch sự, nên hãy nghe cả từ hỏi, đừng chỉ dựa vào giọng. Giọng máy ở các bài khác trên trang cũng có lúc xuống giọng ở câu hỏi có, không.`,q:[
['Is the store open?','lên giọng ở cuối|xuống giọng ở cuối','Câu hỏi có, không thường lên giọng ở cuối.','Nghe cuối câu: giọng lên hay xuống?'],
['The store opens at nine.','xuống giọng ở cuối|lên giọng ở cuối','Câu kể xuống giọng ở cuối.','Nghe cuối câu: giọng lên hay xuống?'],
['Where is the station?','xuống giọng ở cuối|lên giọng ở cuối','Câu hỏi với `where` thường xuống giọng ở cuối.','Nghe cuối câu: giọng lên hay xuống?'],
['Are you ready?','lên giọng ở cuối|xuống giọng ở cuối','Trả lời được bằng có hoặc không nên thường lên giọng.','Nghe cuối câu: giọng lên hay xuống?'],
['They will present the new plan.','preSENT, động từ: trình bày|PREsent, danh từ: món quà','Sau `will` là động từ nên nhấn tiếng sau.','Nghe xem từ present nhấn tiếng nào'],
['I bought a present for my mother.','PREsent, danh từ: món quà|preSENT, động từ: trình bày','Sau `a` là danh từ nên nhấn tiếng đầu.','Nghe xem từ present nhấn tiếng nào']]},

{id:'weak',stage:3,vi:'Từ đọc nhẹ, nói dính và chữ câm',goal:'Nghe kịp khi người bản xứ nói nhanh.',body:`
# /ə/, âm gặp nhiều nhất
Tiếng **không** có trọng âm thường đọc thành /ə/, ngắn và nhẹ như "ơ".
> about | khoảng; về: ơ-BAO-t
> support | hỗ trợ: sơ-PO-t
> problem | vấn đề: PRO-blơm
# Từ nhỏ đọc nhẹ trong câu
= Từ | Khi đọc rõ | Khi ở trong câu
= to | /tuː/ | /tə/
= for | /fɔːr/ | /fər/
= can | /kæn/ | /kən/
= and | /ænd/ | /ən/
= of | /ʌv/ | /əv/
> A cup of tea, please. | Cho tôi một tách trà.
> I am waiting for the bus. | Tôi đang chờ xe buýt.
# Can và can't
\`Can\` ở giữa câu ngắn và nhẹ. \`Can't\` đọc rõ và dài hơn, dù âm /t/ cuối gần như không nghe thấy. Giọng Mỹ đọc /kænt/, giọng Anh và Úc đọc /kɑːnt/.
> I can help you. | Tôi giúp bạn được.
> I can't help you. | Tôi không giúp bạn được.
# Nói nhanh thì dính
= Viết | Nghe giống như
= going to | gonna
= want to | wanna
= did you | "đi-giu"
= next door | "nex door", mất âm /t/
Biết để **nghe**. Khi viết, bạn luôn viết đủ chữ.
# Chữ câm: viết mà không đọc
= Chữ câm | Ví dụ
= k trước n | know, knife
= b sau m | climb, thumb
= g trước n | sign, design
= l | walk, talk, half
= t | listen, castle
= h | hour, honest
= w | write, answer
= p | receipt
> Please sign the receipt. | Vui lòng ký vào biên nhận.
! Nghe Part 2 mà chưa chắc là \`can\` hay \`can't\`, hãy bám vào các từ khác trong câu, vì ngay cả người bản xứ cũng có lúc phải hỏi lại.`,q:[
['I can help you.',"can: giúp được|can't: không giúp được",'`Can` đọc nhẹ thành /kən/, trọng âm rơi vào `help`.','Nghe xem là can hay can\'t'],
["I can't come today.","can't: không đến được|can: đến được","`Can't` đọc rõ âm /æ/.",'Nghe xem là can hay can\'t'],
['receipt','chữ p câm|chữ c câm|chữ t câm','`Receipt` đọc là /rɪˈsiːt/, không có âm /p/.','Nghe xem chữ nào không được đọc'],
['listen','chữ t câm|chữ s câm|chữ n câm','`Listen` đọc là /ˈlɪsən/, không có âm /t/.','Nghe xem chữ nào không được đọc'],
['climb','chữ b câm|chữ c câm|chữ m câm','`Climb` đọc là /klaɪm/, không có âm /b/.','Nghe xem chữ nào không được đọc'],
['answer','chữ w câm|chữ s câm|chữ n câm','`Answer` đọc là /ˈænsər/, không có âm /w/.','Nghe xem chữ nào không được đọc']]}
);
