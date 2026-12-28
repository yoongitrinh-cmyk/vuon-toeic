// Đề đầy đủ 1: 200 câu theo đúng cấu trúc đề thật. Nội dung tự viết, không lấy từ đề của ETS.
// Cách ghi (js/full.js đọc): trong mỗi câu, lựa chọn đầu tiên luôn là đáp án đúng, trang tự xáo khi hiện.
// p2: câu hỏi|đúng|sai|sai|giải thích|dịch.  p5: câu|đúng|sai|sai|sai|giải thích|dịch.
// p3, p4: @tên|giọng, rồi "W: câu|dịch", bảng "g: ô~ô", câu hỏi "? hỏi|đúng|sai|sai|sai|giải thích|dịch câu hỏi".
// p6, p7: @loại|tên, văn bản, "==loại" bắt đầu văn bản kế tiếp, "vi:" bản dịch, "?" câu hỏi.
FULL_RAW[1] = {
p2: `
Where should I put these boxes?|In the storage room, please.|By three o'clock.|No, I didn't open them.|Hỏi \`Where\` nên cần nơi chốn. "By three o'clock" trả lời cho \`When\`, còn \`Where\` không trả lời bằng \`No\`.|Tôi nên để mấy cái thùng này ở đâu? Trong phòng kho nhé.
When does the training session begin?|Right after lunch.|In room twelve.|Yes, it was helpful.|Hỏi \`When\` nên cần thời gian. "In room twelve" là nơi chốn, \`When\` không trả lời bằng \`Yes\`.|Khi nào buổi đào tạo bắt đầu? Ngay sau giờ trưa.
Who's in charge of the new project?|Ms. Alvarez is.|It's free of charge.|On the third floor.|Hỏi \`Who\` nên cần tên người. "Free of charge" lặp từ \`charge\` để đánh lừa, nghĩa là miễn phí.|Ai phụ trách dự án mới? Cô Alvarez.
Why was the flight delayed?|Because of the heavy snow.|At gate seventeen.|For two hours.|Hỏi \`Why\` nên cần lý do. "For two hours" trả lời cho \`How long\`.|Vì sao chuyến bay bị trễ? Vì tuyết rơi dày.
How often do you update the website?|About once a week.|It's very easy to use.|Yes, last night.|Hỏi \`How often\` nên cần tần suất. "Last night" là thời điểm trong quá khứ.|Bạn cập nhật trang web bao lâu một lần? Khoảng một tuần một lần.
Would you like some help with those bags?|That would be great, thanks.|At the shopping center.|They were very expensive.|Đây là lời đề nghị giúp, cần câu nhận lời hoặc từ chối.|Bạn có cần giúp mang mấy cái túi đó không? Vậy thì tốt quá, cảm ơn bạn.
Has the package from the supplier arrived yet?|It came this morning.|Yes, we need more supplies.|A package tour.|Hỏi hàng đã đến chưa. "Supplies" nghe gần giống \`supplier\`, "package tour" lặp từ \`package\`.|Gói hàng của nhà cung cấp đến chưa? Nó đến sáng nay rồi.
Should we take a taxi or the subway?|The subway is faster at this hour.|About ten dollars.|Yes, we should.|Câu hỏi chọn A hoặc B thì không trả lời \`Yes\` hay \`No\`. "Ten dollars" trả lời cho \`How much\`.|Mình nên đi taxi hay tàu điện ngầm? Giờ này đi tàu điện ngầm nhanh hơn.
You've met the new director, haven't you?|Not yet, but I will on Monday.|In a new direction.|The meeting room is occupied.|Câu hỏi đuôi, trả lời "chưa gặp" là hợp lý. "Direction" nghe gần giống \`director\`.|Bạn đã gặp giám đốc mới rồi phải không? Chưa, nhưng thứ Hai tôi sẽ gặp.
Could you send me the sales figures?|I emailed them to you an hour ago.|It figures.|The sale ends on Sunday.|Nhờ gửi số liệu, câu trả lời tự nhiên là "đã gửi rồi". Hai câu kia chỉ lặp từ \`figures\`, \`sale\`.|Bạn gửi tôi số liệu bán hàng được không? Tôi đã gửi email cho bạn một tiếng trước.
What time does the pharmacy close?|I think it's open until nine.|It's close to the bank.|Some cold medicine.|Hỏi giờ đóng cửa. "Close to" ở câu kia nghĩa là "gần", chỉ giống mặt chữ.|Nhà thuốc đóng cửa lúc mấy giờ? Tôi nghĩ mở đến chín giờ.
Didn't you order the salad?|No, I asked for the soup.|In alphabetical order.|It was delicious.|Khách không gọi món đó nên nói \`No\` rồi đính chính. "Alphabetical order" là thứ tự chữ cái.|Bạn đã gọi món xà lách phải không? Không, tôi gọi món súp.
Where can I find the instruction manual?|Have you checked the company website?|She's a yoga instructor.|Every morning at ten.|Trả lời bằng một câu hỏi gợi ý cũng đúng, dạng này rất hay gặp. "Instructor" chỉ giống âm.|Tôi tìm sách hướng dẫn ở đâu? Bạn đã xem trang web công ty chưa?
How did the interview go?|Better than I expected.|I went by bus.|Next Tuesday afternoon.|"How did it go" là hỏi diễn ra thế nào. "By bus" trả lời cho cách đi lại.|Buổi phỏng vấn thế nào? Tốt hơn tôi nghĩ.
Which of these jackets do you prefer?|The blue one with the hood.|I prefer to stay home.|It's getting cold outside.|\`Which\` là chọn một trong các món. "I prefer to stay home" chỉ lặp từ \`prefer\`.|Bạn thích chiếc áo khoác nào? Cái màu xanh có mũ.
Let's go over the budget before the meeting.|Good idea. I'll bring the numbers.|It went over very well.|No, it's under the desk.|Đây là lời rủ, cần câu đồng ý hoặc từ chối. "Under the desk" chơi chữ với \`over\`.|Mình xem lại ngân sách trước cuộc họp nhé. Ý hay đó. Tôi sẽ mang số liệu.
Do you know who left this umbrella here?|It might be Karen's.|Yes, it's raining.|On the left side.|Câu hỏi gián tiếp, ý hỏi là \`who\`. "Left side" là bên trái, khác nghĩa với \`left\` (để quên).|Bạn có biết ai để quên cây dù này ở đây không? Có thể là của Karen.
Why don't we invite the whole team?|The room only holds ten people.|Because they were busy.|I don't have the invitation.|\`Why don't we\` là lời đề xuất, không phải hỏi lý do. Câu đúng ngầm nói "không được vì phòng nhỏ".|Sao mình không mời cả nhóm? Phòng chỉ chứa được mười người.
I can't get the projector to work.|Let me call the technician.|It's a long project.|Yes, I walk to work.|Người nói đang gặp khó khăn, câu hợp lý là đề nghị giúp. "Project" và "walk to work" chỉ giống âm.|Tôi không mở được máy chiếu. Để tôi gọi kỹ thuật viên.
How much does it cost to rent a car for the weekend?|It depends on the size of the car.|From Friday to Sunday.|At the airport counter.|Hỏi giá. "Tùy cỡ xe" là câu trả lời gián tiếp đúng. Hai câu kia nói về thời gian và nơi chốn.|Thuê xe cuối tuần giá bao nhiêu? Tùy cỡ xe.
Is there a printer on this floor?|There's one next to the kitchen.|I'll print ten copies.|The floor was just cleaned.|Hỏi có máy in không, câu đúng chỉ luôn chỗ. Hai câu kia lặp \`print\` và \`floor\`.|Tầng này có máy in không? Có một cái cạnh bếp.
Who's going to pick up the client from the airport?|I thought you were.|At terminal two.|He picked the red one.|Hỏi \`Who\`. "I thought you were" nghĩa là "tôi tưởng là bạn". "Terminal two" là nơi chốn.|Ai sẽ đón khách ở sân bay? Tôi tưởng là bạn chứ.
Can we move the deadline to next Friday?|I'll have to ask the client first.|We moved here last year.|It's a long line.|Xin dời hạn chót, câu đúng là "phải hỏi khách đã". "Line" nghe giống \`deadline\`.|Mình dời hạn chót sang thứ Sáu tuần sau được không? Tôi phải hỏi khách hàng trước đã.
The elevator is still out of order, isn't it?|Yes, we'll have to take the stairs.|I ordered it yesterday.|To the fifth floor, please.|"Out of order" là bị hỏng. "Ordered" ở câu kia là đặt hàng.|Thang máy vẫn còn hỏng phải không? Đúng, mình phải đi thang bộ thôi.
What did you think of the keynote speaker?|I missed the first session, unfortunately.|A set of speakers.|She thinks so.|Hỏi ý kiến, người trả lời nói mình lỡ buổi đó nên không biết. "Speakers" ở câu kia là loa.|Bạn thấy diễn giả chính thế nào? Tiếc là tôi đã lỡ buổi đầu tiên.
`,
p3: `
@Đặt lại lịch hẹn nha sĩ|us
W: Good morning, Lakeside Dental Clinic. How can I help you?|Chào buổi sáng, Phòng khám nha khoa Lakeside. Tôi giúp gì được ạ?
M: Hi, this is Daniel Cho. I have a cleaning scheduled for Thursday at two, but I've just been asked to go on a business trip. Could I move it to next week?|Chào chị, tôi là Daniel Cho. Tôi có hẹn làm sạch răng thứ Năm lúc hai giờ, nhưng vừa được yêu cầu đi công tác. Tôi dời sang tuần sau được không?
W: Let me check. Dr. Patel is fully booked on Monday and Tuesday, but there's an opening on Wednesday at ten thirty.|Để tôi xem. Bác sĩ Patel kín lịch thứ Hai và thứ Ba, nhưng thứ Tư lúc mười giờ rưỡi còn trống.
M: Wednesday works for me. Also, I changed jobs last month, so my insurance is different now.|Thứ Tư thì tôi đi được. Với lại tháng trước tôi đổi việc nên bảo hiểm của tôi giờ khác rồi.
W: No problem. Just bring your new insurance card, and please arrive fifteen minutes early to fill out a form.|Không sao. Anh chỉ cần mang thẻ bảo hiểm mới, và vui lòng đến sớm mười lăm phút để điền mẫu đơn.
? Why is the man calling?|To reschedule an appointment|To ask about a bill|To cancel his insurance|To apply for a job|Anh ấy nói "Could I move it to next week?" tức là muốn dời lịch hẹn. Bảo hiểm và công việc có được nhắc đến nhưng không phải mục đích gọi.|Vì sao người đàn ông gọi điện?
? What did the man do last month?|He started a new job.|He moved to a new city.|He visited Dr. Patel.|He went on a business trip.|Nghe "I changed jobs last month". Chuyến công tác là việc sắp tới, không phải tháng trước.|Tháng trước người đàn ông đã làm gì?
? What does the woman ask the man to do?|Come early|Pay in advance|Send an email|Call back on Monday|Nghe "please arrive fifteen minutes early". \`Arrive early\` được đổi thành \`come early\`.|Người phụ nữ yêu cầu người đàn ông làm gì?
@Máy in hỏng trước giờ họp|uk
M: Emma, do you have a minute? The printer on our floor has stopped working, and I need thirty copies of this handout for my two o'clock meeting.|Emma, cô rảnh một phút không? Máy in tầng mình ngừng chạy rồi, mà tôi cần ba mươi bản tài liệu này cho cuộc họp lúc hai giờ.
W: Oh, it was making strange noises yesterday, too. Have you called the IT department?|Ồ, hôm qua nó cũng kêu lạ lắm. Anh gọi phòng kỹ thuật chưa?
M: I did, but they can't send anyone until this afternoon.|Tôi gọi rồi, nhưng chiều nay họ mới cử người đến được.
W: You could use the one in the marketing department. It's on the fourth floor, and it's much faster than ours. Just make sure you bring your own paper. They're always running out.|Anh dùng máy của phòng tiếp thị được đó. Nó ở tầng bốn và nhanh hơn máy mình nhiều. Nhớ mang theo giấy nhé, bên đó lúc nào cũng hết giấy.
M: Great, I'll go up there right now.|Hay quá, tôi lên đó ngay đây.
? What is the problem?|A machine is not working.|A meeting was canceled.|Some documents are missing.|A room is not available.|Nghe "The printer on our floor has stopped working". \`Printer\` được nói chung là \`machine\`.|Vấn đề là gì?
? What does the woman suggest?|Using another department's equipment|Buying a new printer|Changing the time of a meeting|Sending the handout by email|Cô ấy nói "You could use the one in the marketing department".|Người phụ nữ gợi ý điều gì?
? What does the woman remind the man to bring?|Paper|A key|His computer|An ID card|Nghe "make sure you bring your own paper".|Người phụ nữ nhắc người đàn ông mang theo gì?
@Đặt tiệc cho công ty|us
W: Thank you for calling Bella Garden Restaurant. This is Maria.|Cảm ơn anh đã gọi Nhà hàng Bella Garden. Tôi là Maria.
M: Hello, I'd like to book your private dining room for a company dinner on the twentieth. We're celebrating a colleague's retirement.|Chào chị, tôi muốn đặt phòng ăn riêng cho bữa tối công ty ngày hai mươi. Chúng tôi mừng một đồng nghiệp nghỉ hưu.
W: How nice! How many guests are you expecting?|Hay quá! Anh dự kiến bao nhiêu khách?
M: About twenty-five. A few of them don't eat meat, so I was wondering if you could prepare some vegetarian dishes.|Khoảng hai mươi lăm người. Vài người không ăn thịt, nên tôi muốn hỏi bên chị có làm vài món chay được không.
W: Of course. Our chef can put together a special menu for you. I'll email you some options this afternoon, and you can tell me which one you like.|Dĩ nhiên rồi. Đầu bếp có thể soạn thực đơn riêng cho anh. Chiều nay tôi gửi email vài lựa chọn, anh cho tôi biết thích cái nào nhé.
? What type of event is being planned?|A retirement party|A birthday party|A product launch|A job interview|Nghe "We're celebrating a colleague's retirement".|Sự kiện nào đang được lên kế hoạch?
? What does the man ask about?|Meals without meat|Free parking|Live music|A group discount|"Vegetarian dishes" là món không có thịt, đổi thành \`meals without meat\`.|Người đàn ông hỏi về điều gì?
? What will the woman do this afternoon?|Send some menu choices|Visit the man's office|Prepare a room|Call the chef|Nghe "I'll email you some options this afternoon". \`Options\` đổi thành \`choices\`.|Chiều nay người phụ nữ sẽ làm gì?
@Ba người bàn về chuyến hàng trễ|us
M: Lisa, Ken, have either of you heard from the furniture company? The new desks were supposed to be here this morning.|Lisa, Ken, hai người có nghe tin gì từ công ty nội thất chưa? Bàn mới đáng lẽ phải đến sáng nay.
W: I just got off the phone with them. Their truck broke down on the highway, so the delivery won't come until tomorrow.|Tôi vừa nói chuyện điện thoại với họ xong. Xe tải của họ hỏng trên đường cao tốc, nên mai hàng mới tới.
M2: That's a problem. Six new employees start tomorrow morning, and they'll have nowhere to sit.|Vậy thì rắc rối rồi. Sáng mai sáu nhân viên mới bắt đầu làm mà không có chỗ ngồi.
W: What if we put them in the large conference room for the day? It's free until Thursday.|Hay mình cho họ ngồi phòng họp lớn một ngày? Phòng đó trống đến thứ Năm.
M: Good thinking. Ken, could you set up some computers in there before you leave today?|Ý hay đó. Ken, trước khi về hôm nay anh lắp vài máy tính trong đó được không?
M2: Sure, I'll take care of it now.|Được, tôi làm ngay đây.
? What caused the delay?|A vehicle problem|Bad weather|A wrong address|A payment error|"Their truck broke down" là xe tải bị hỏng, tức là \`a vehicle problem\`.|Điều gì gây ra sự chậm trễ?
? What will happen tomorrow morning?|New staff members will begin work.|A conference will be held.|The company will move.|A computer will be repaired.|Nghe "Six new employees start tomorrow morning".|Sáng mai sẽ có chuyện gì?
? What is Ken asked to do?|Set up some computers|Call the furniture company|Move some desks|Interview some people|Nghe "Ken, could you set up some computers in there".|Ken được nhờ làm gì?
@Mua điện thoại ở cửa hàng|uk
M: Excuse me, I'm interested in this phone, but the sign says it's sold out.|Xin lỗi, tôi thích chiếc điện thoại này, nhưng bảng ghi là hết hàng.
W: I'm afraid it's been very popular since the advertisement came out. We should have more by Saturday.|Tiếc là từ khi có quảng cáo thì nó bán rất chạy. Đến thứ Bảy chúng tôi sẽ có thêm.
M: Hmm, I'm leaving for Singapore on Friday.|Hmm, thứ Sáu tôi đi Singapore rồi.
W: Let me check our other branch. Yes, the shop on Baker Street still has three of them. Shall I ask them to hold one for you?|Để tôi xem chi nhánh khác. Có, cửa hàng trên đường Baker còn ba cái. Tôi nhờ họ giữ cho anh một cái nhé?
M: Yes, please. Will I still get the ten percent discount there?|Vâng, nhờ chị. Mua ở đó tôi vẫn được giảm mười phần trăm chứ?
W: You will, as long as you go before the end of the month.|Có ạ, miễn là anh đến trước cuối tháng.
? Why does the man say, "I'm leaving for Singapore on Friday"?|He cannot wait until Saturday.|He wants to buy a plane ticket.|He needs a larger phone.|He would like a store in Singapore.|Cô ấy vừa nói thứ Bảy mới có hàng. Anh ấy nói thứ Sáu đi rồi, ý là không chờ được đến lúc đó.|Vì sao người đàn ông nói "I'm leaving for Singapore on Friday"?
? What does the woman offer to do?|Contact another store|Order a different model|Mail the phone to his home|Refund his money|Cô ấy nói "Shall I ask them to hold one for you?", tức là liên hệ chi nhánh khác.|Người phụ nữ đề nghị làm gì?
? What does the woman say about the discount?|It ends this month.|It is for new customers only.|It has already finished.|It is only available online.|"As long as you go before the end of the month" nghĩa là hết tháng thì hết giảm giá.|Người phụ nữ nói gì về việc giảm giá?
@Ứng viên hỏi về công việc|us
M: Hello, Ms. Tran. This is Peter Walsh from Greenfield Foods. I'm calling about your application for the assistant manager position.|Chào cô Tran. Tôi là Peter Walsh ở Greenfield Foods. Tôi gọi về đơn ứng tuyển vị trí trợ lý quản lý của cô.
W: Oh, thank you for calling, Mr. Walsh.|Ồ, cảm ơn anh đã gọi, anh Walsh.
M: We were impressed by your resume, especially your experience in hotels. Would you be able to come in for an interview on Thursday morning?|Chúng tôi ấn tượng với hồ sơ của cô, nhất là kinh nghiệm làm khách sạn. Sáng thứ Năm cô đến phỏng vấn được không?
W: I'm working this Thursday morning, but I'm free any time after one.|Sáng thứ Năm này tôi phải làm, nhưng sau một giờ thì lúc nào tôi cũng rảnh.
M: Let's say two o'clock, then. Please bring the names of two people we can contact about your previous work.|Vậy hai giờ nhé. Cô vui lòng mang theo tên hai người mà chúng tôi có thể liên hệ để hỏi về công việc trước đây.
W: I will. Should I come to the main office on Park Avenue?|Vâng ạ. Tôi đến văn phòng chính trên đại lộ Park phải không?
M: That's right. Just give your name at the front desk.|Đúng rồi. Cô chỉ cần báo tên ở quầy lễ tân.
? What was the man impressed by?|The woman's work experience|The woman's education|The woman's language skills|The woman's references|Nghe "impressed by your resume, especially your experience in hotels".|Người đàn ông ấn tượng với điều gì?
? When will the woman go to the interview?|On Thursday afternoon|On Thursday morning|On Friday morning|On Friday afternoon|Buổi sáng cô ấy bận, hai người chốt "two o'clock" thứ Năm, tức là buổi chiều.|Khi nào người phụ nữ đi phỏng vấn?
? What is the woman asked to bring?|Contact information for two people|A copy of her certificate|A photo of herself|A completed form|"The names of two people we can contact" là thông tin liên hệ của hai người.|Người phụ nữ được yêu cầu mang gì?
@Sửa sang văn phòng|us
W: Hi, Marcus. I walked through the third floor this morning. The new windows look wonderful.|Chào Marcus. Sáng nay tôi đi qua tầng ba. Cửa sổ mới đẹp lắm.
M: Thanks. My crew worked all weekend on them. We're a few days ahead of schedule now.|Cảm ơn chị. Đội của tôi làm suốt cuối tuần. Giờ chúng tôi nhanh hơn lịch vài ngày.
W: That's good news. Is there anything left to do besides painting?|Tin tốt quá. Ngoài sơn ra còn gì phải làm không?
M: Just the lights. We're waiting for them to be shipped from Germany. By the way, have you chosen a paint color yet? I need to order it by tomorrow.|Chỉ còn đèn. Chúng tôi đang chờ hàng gửi từ Đức. À, chị chọn màu sơn chưa? Mai tôi phải đặt rồi.
W: We're between light gray and white. I'll ask the director at lunch and let you know this afternoon.|Chúng tôi đang phân vân giữa xám nhạt và trắng. Tôi sẽ hỏi giám đốc lúc ăn trưa rồi chiều nay báo anh.
? Who most likely is the man?|A builder|A painter's client|A delivery driver|An office manager|Anh ấy nói "My crew worked all weekend" trên cửa sổ mới, vậy anh ấy là người của bên thi công.|Người đàn ông có lẽ là ai?
? What does the man say about the project?|It is moving faster than planned.|It is too expensive.|It needs more workers.|It will be finished tomorrow.|"Ahead of schedule" là nhanh hơn kế hoạch.|Người đàn ông nói gì về dự án?
? What does the man need by tomorrow?|A decision about a color|A signed contract|A key to the building|A payment|Anh ấy hỏi màu sơn và nói "I need to order it by tomorrow".|Đến ngày mai người đàn ông cần gì?
@Thẻ thư viện|uk
W: Hello, I'd like to borrow these three books, but I've left my library card at home.|Chào anh, tôi muốn mượn ba quyển này, nhưng tôi để quên thẻ thư viện ở nhà.
M: That's all right. I can look up your account if you tell me your name and phone number.|Không sao. Chị cho tôi tên và số điện thoại, tôi tra được tài khoản.
W: It's Helen Moore, and my number ends in four four seven two.|Tôi là Helen Moore, số của tôi có đuôi là bốn bốn bảy hai.
M: Found it. Oh, it looks like you have a book that was due last Friday. It's called Modern Gardens.|Tìm thấy rồi. Ồ, hình như chị có một quyển đến hạn từ thứ Sáu tuần trước. Tên là Modern Gardens.
W: Really? I returned that one last week. I put it in the box outside the entrance.|Vậy sao? Tôi trả quyển đó tuần trước rồi. Tôi bỏ vào thùng ngoài cửa.
M: In that case, it's probably still on the cart in the back. I'll go and have a look.|Vậy thì chắc nó còn trên xe đẩy phía sau. Để tôi đi xem.
? What did the woman forget?|Her library card|Her phone|Her glasses|A book|Nghe "I've left my library card at home".|Người phụ nữ quên gì?
? What does the woman say she did last week?|She returned a book.|She visited a garden.|She paid a fine.|She changed her phone number.|Nghe "I returned that one last week". "Modern Gardens" chỉ là tên sách.|Người phụ nữ nói tuần trước cô đã làm gì?
? What will the man do next?|Look for an item|Print a new card|Call a customer|Lock the entrance|"I'll go and have a look" là đi tìm quyển sách trên xe đẩy.|Người đàn ông sẽ làm gì tiếp theo?
@Kế hoạch quảng cáo|us
M: Thanks for coming in, Grace. I've read your proposal for the summer campaign, and I like it. I do have one concern, though.|Cảm ơn cô đã đến, Grace. Tôi đã đọc đề xuất của cô cho chiến dịch hè và tôi thích. Nhưng tôi có một điều lo.
W: Is it the cost?|Về chi phí ạ?
M: No, the budget is fine. It's the schedule. You want to start the TV commercials in May, but our new drinks won't be in stores until the middle of June.|Không, ngân sách ổn. Là lịch trình. Cô muốn chạy quảng cáo tivi từ tháng Năm, nhưng nước uống mới của mình giữa tháng Sáu mới có ở cửa hàng.
W: Oh, I didn't know that. I was told the first of May.|Ồ, tôi không biết. Người ta bảo tôi là ngày một tháng Năm.
M: The factory needed more time. Could you change the dates and send me a new version by Wednesday? I'm presenting it to the board on Thursday.|Nhà máy cần thêm thời gian. Cô đổi ngày rồi gửi tôi bản mới trước thứ Tư được không? Thứ Năm tôi trình bày với hội đồng quản trị.
W: Of course. I'll start on it right away.|Dĩ nhiên ạ. Tôi làm ngay.
? What are the speakers discussing?|An advertising plan|A factory visit|A store opening|A travel schedule|\`Campaign\`, \`TV commercials\` cho thấy đây là kế hoạch quảng cáo.|Hai người đang bàn về điều gì?
? What is the man concerned about?|The timing|The cost|The design|The number of staff|Anh ấy nói "the budget is fine. It's the schedule". Chi phí là cái bẫy.|Người đàn ông lo về điều gì?
? What will the man do on Thursday?|Give a presentation|Visit a factory|Hire a designer|Go on vacation|Nghe "I'm presenting it to the board on Thursday".|Thứ Năm người đàn ông sẽ làm gì?
@Ba người ở quầy thuê xe|uk
W: Good afternoon. We have a reservation under the name Collins, for a small car.|Chào anh. Chúng tôi có đặt xe tên Collins, loại xe nhỏ.
M: Welcome. Let me see. Yes, Ms. Collins, a small car for three days. Will you be the only driver?|Chào mừng chị. Để tôi xem. Vâng, chị Collins, xe nhỏ thuê ba ngày. Chỉ có chị lái thôi ạ?
W: No, my colleague Hana will drive as well.|Không, đồng nghiệp Hana của tôi cũng lái.
W2: Here's my license. Actually, we've got four large suitcases. Do you think a small car will be big enough?|Bằng lái của tôi đây. Thật ra chúng tôi có bốn va li lớn. Anh nghĩ xe nhỏ có đủ chỗ không?
M: Probably not. We do have a larger one available. It's fifteen dollars more a day.|Chắc là không. Chúng tôi có một chiếc lớn hơn. Thêm mười lăm đô một ngày.
W: That's fine. The company is paying for it.|Được. Công ty trả tiền mà.
M: All right. Please sign here, and I'll bring the car to the front door.|Vâng. Chị ký vào đây, tôi sẽ lái xe ra cửa trước.
? Where most likely are the speakers?|At a car rental office|At a hotel|At a driving school|At a repair shop|Có \`reservation\`, \`small car for three days\`, \`driver\`: đây là chỗ thuê xe.|Những người nói có lẽ đang ở đâu?
? What problem does Hana mention?|They have a lot of luggage.|They lost a reservation.|She forgot her license.|The car is too expensive.|Hana nói "we've got four large suitcases", tức là nhiều hành lý.|Hana nêu vấn đề gì?
? What will the man do next?|Bring a vehicle|Carry the suitcases|Call a taxi|Check a license|Nghe "I'll bring the car to the front door". \`Car\` đổi thành \`vehicle\`.|Người đàn ông sẽ làm gì tiếp theo?
@Chọn phòng họp|us|g: Room~Seats~~Oak~8~~Maple~12~~Pine~20~~Cedar~40
W: Jason, have you booked a room for Monday's workshop? The sign-up list closed this morning.|Jason, anh đặt phòng cho buổi học thứ Hai chưa? Sáng nay đã đóng danh sách đăng ký rồi.
M: I reserved the room with twelve seats, since that's how many people signed up last time.|Tôi đặt phòng mười hai chỗ, vì lần trước có chừng đó người đăng ký.
W: We have more this time. Eighteen people are coming.|Lần này đông hơn. Mười tám người đến.
M: Then I'll change it to the next larger room. Forty seats would be too many.|Vậy tôi đổi sang phòng lớn hơn kế tiếp. Bốn mươi chỗ thì nhiều quá.
W: Good. And could you ask the cafeteria to bring coffee at ten?|Được. Anh nhờ căn tin mang cà phê lúc mười giờ được không?
M: Sure. I'll stop by there on my way to lunch.|Được. Tôi ghé đó trên đường đi ăn trưa.
? What did the man do?|He reserved a room.|He canceled a workshop.|He closed an account.|He ordered some chairs.|Anh ấy nói "I reserved the room with twelve seats".|Người đàn ông đã làm gì?
? Look at the graphic. Which room will the speakers use?|Pine|Oak|Maple|Cedar|Có mười tám người. Phòng mười hai chỗ (Maple) không đủ, bốn mươi chỗ (Cedar) quá nhiều, nên là Pine, hai mươi chỗ.|Nhìn bảng. Họ sẽ dùng phòng nào?
? What will the man ask the cafeteria to do?|Provide drinks|Open earlier|Prepare lunch boxes|Clean a room|"Bring coffee" được đổi thành \`provide drinks\`.|Người đàn ông sẽ nhờ căn tin làm gì?
@Mua vé tàu|uk|g: Train~Leaves~~204~8:15~~316~9:40~~428~11:05~~530~1:20
M: Good morning. Two tickets to Bristol, please. We have to be there before noon.|Chào chị. Cho tôi hai vé đi Bristol. Chúng tôi phải đến đó trước mười hai giờ trưa.
W: Let me see. The eight fifteen has just left, and the trip takes about two hours.|Để tôi xem. Chuyến tám giờ mười lăm vừa chạy, mà đi mất khoảng hai tiếng.
M: Then the next one should get us there in time.|Vậy chuyến kế tiếp chắc đến kịp.
W: Yes, it will. Would you like seats by the window?|Vâng, kịp ạ. Anh có muốn ngồi cạnh cửa sổ không?
M: If possible. We'd also like to sit at a table, because we have to prepare for a meeting.|Nếu được. Chúng tôi cũng muốn ngồi chỗ có bàn, vì phải chuẩn bị cho cuộc họp.
W: All right. That'll be sixty-four pounds. The train leaves from platform three today, not platform five.|Được ạ. Của anh là sáu mươi bốn bảng. Hôm nay tàu chạy từ sân ga số ba, không phải số năm.
? Look at the graphic. Which train will the man take?|Train 316|Train 204|Train 428|Train 530|Chuyến 8:15 đã chạy, họ lấy chuyến kế tiếp là 9:40, tức là tàu 316. Chuyến 11:05 thì quá mười hai giờ trưa mới tới.|Nhìn bảng. Người đàn ông sẽ đi tàu nào?
? What does the man want to do on the train?|Work|Sleep|Eat a meal|Watch a film|"We have to prepare for a meeting" tức là làm việc.|Người đàn ông muốn làm gì trên tàu?
? What does the woman say has changed?|The platform|The price|The arrival time|The number of seats|Nghe "from platform three today, not platform five".|Người phụ nữ nói điều gì đã thay đổi?
@Bản đồ hội chợ|us|g: Booth~Company~~1~Sun Coffee~~2~Delta Print~~3~(free)~~4~Hill Bank
W: Hi, I'm Rosa Lin from Bright Toys. We signed up for the trade fair next month, and I have a question about our booth.|Chào anh, tôi là Rosa Lin ở Bright Toys. Chúng tôi đăng ký hội chợ tháng sau, và tôi có câu hỏi về gian hàng.
M: Hi, Ms. Lin. I have the floor plan right here. You were next to the food area, weren't you?|Chào cô Lin. Tôi có sơ đồ đây. Gian của cô ở cạnh khu đồ ăn phải không?
W: Yes, and that's the problem. We'll be showing toys that make sounds, and I think it'll be too noisy there. Is there anything closer to the main entrance?|Đúng, và vấn đề là vậy. Chúng tôi sẽ giới thiệu đồ chơi có tiếng, tôi nghĩ chỗ đó ồn quá. Có chỗ nào gần cửa chính hơn không?
M: You're in luck. One company canceled yesterday, so the booth between Delta Print and Hill Bank is open.|Cô may đó. Hôm qua một công ty hủy, nên gian giữa Delta Print và Hill Bank đang trống.
W: Perfect. Is the price the same?|Tuyệt. Giá vẫn như cũ chứ?
M: It's a little higher, but I can give you the old price since you signed up early.|Cao hơn một chút, nhưng cô đăng ký sớm nên tôi tính giá cũ cho.
? Why does the woman want a different booth?|Her first location is too noisy.|Her first booth is too small.|She wants to be near the food.|She wants to pay less.|Nghe "I think it'll be too noisy there".|Vì sao người phụ nữ muốn đổi gian hàng?
? Look at the graphic. Which booth will the woman use?|Booth 3|Booth 1|Booth 2|Booth 4|Gian nằm giữa Delta Print (2) và Hill Bank (4) là gian 3.|Nhìn bảng. Người phụ nữ sẽ dùng gian nào?
? What does the man offer the woman?|A lower price|Free coffee|An extra table|A new sign|Giá gian này cao hơn nhưng anh ấy tính "the old price", tức là thấp hơn giá thật.|Người đàn ông đề nghị gì với người phụ nữ?
`,
p4: `
@Tin nhắn thoại về hóa đơn|W-us
W: Hello, this message is for Mr. Edwards. This is Nina from City Power. Thank you for paying your March bill online. Unfortunately, it seems you paid it twice, once on the third and again on the fifth.|Xin chào, tin nhắn này gửi ông Edwards. Tôi là Nina ở City Power. Cảm ơn ông đã trả hóa đơn tháng Ba trên mạng. Tiếc là hình như ông trả hai lần, một lần ngày mùng ba và một lần ngày mùng năm.
W: We can return the extra money to your bank account, or we can use it to pay your April bill. Please let us know which you prefer.|Chúng tôi có thể trả lại số tiền dư vào tài khoản ngân hàng của ông, hoặc dùng nó trả hóa đơn tháng Tư. Vui lòng cho chúng tôi biết ông muốn cách nào.
W: You can reach me at 555-0142. I'm in the office until five today, and I'll be back on Monday. Thank you.|Ông có thể gọi tôi ở số 555-0142. Hôm nay tôi ở văn phòng đến năm giờ, và thứ Hai sẽ có mặt lại. Cảm ơn ông.
? What is the message about?|A payment mistake|A new service|A late bill|A power failure|Khách trả hóa đơn hai lần, đó là \`a payment mistake\`. Hóa đơn không trễ, ngược lại còn trả dư.|Tin nhắn nói về điều gì?
? What does the speaker ask Mr. Edwards to do?|Make a choice|Visit an office|Send a receipt|Change his password|"Please let us know which you prefer" là chọn một trong hai cách.|Người nói yêu cầu ông Edwards làm gì?
? What does the speaker say about Monday?|She will be available.|The office will be closed.|A bill will be mailed.|The price will change.|"I'll be back on Monday" nghĩa là cô ấy có mặt.|Người nói nói gì về thứ Hai?
@Thông báo trên tàu|M-uk
M: Good evening, ladies and gentlemen. This is your train manager speaking. Welcome aboard the six thirty service to Edinburgh, stopping at York and Newcastle.|Kính chào quý khách. Tôi là trưởng tàu. Chào mừng quý khách lên chuyến sáu giờ rưỡi đi Edinburgh, dừng ở York và Newcastle.
M: Because of repair work near York, we are running about twenty minutes late. We're sorry for the inconvenience. If you need to change trains at Newcastle, please speak to a member of staff, who can help you find another connection.|Vì có sửa chữa gần York, tàu chúng ta trễ khoảng hai mươi phút. Chúng tôi xin lỗi vì sự bất tiện. Quý khách nào cần đổi tàu ở Newcastle, vui lòng nói với nhân viên để được giúp tìm chuyến khác.
M: The cafe in coach four is now open. Tonight, all hot drinks are half price. Thank you for travelling with us.|Quán cà phê ở toa số bốn đang mở cửa. Tối nay, mọi thức uống nóng giảm nửa giá. Cảm ơn quý khách đã đi cùng chúng tôi.
? What has caused the delay?|Repairs|Heavy snow|A sick passenger|A missing driver|Nghe "Because of repair work near York".|Điều gì gây ra sự chậm trễ?
? Who should speak to a staff member?|Passengers who are changing trains|Passengers without tickets|Passengers with children|Passengers going to York|Nghe "If you need to change trains at Newcastle, please speak to a member of staff".|Ai nên nói chuyện với nhân viên?
? What is offered tonight?|Cheaper drinks|Free meals|Better seats|A city map|"All hot drinks are half price" tức là thức uống rẻ hơn.|Tối nay có ưu đãi gì?
@Hướng dẫn tham quan nhà máy|W-us
W: Welcome to the Sweet Valley chocolate factory. I'm Carla, and I'll be your guide this morning. Our company started in 1962 in a small kitchen just across the street. Today, we make more than two million chocolate bars a year.|Chào mừng quý khách đến nhà máy sô-cô-la Sweet Valley. Tôi là Carla, hướng dẫn viên sáng nay. Công ty bắt đầu năm 1962 trong một gian bếp nhỏ ngay bên kia đường. Ngày nay, chúng tôi làm hơn hai triệu thanh sô-cô-la một năm.
W: Before we go in, everyone needs to put on a hat and a white coat. You'll find them on the shelf behind you. You're welcome to take pictures, but please don't touch the machines.|Trước khi vào, mọi người cần đội mũ và mặc áo trắng. Quý khách sẽ thấy trên kệ phía sau. Quý khách cứ chụp ảnh, nhưng xin đừng chạm vào máy móc.
W: The tour takes about forty minutes. And here's the part everyone loves. At the end, you'll each get to make your own chocolate bar to take home.|Buổi tham quan mất khoảng bốn mươi phút. Và đây là phần ai cũng thích: cuối buổi, mỗi người sẽ được tự làm một thanh sô-cô-la mang về.
? What does the speaker say about the company?|It began in a kitchen.|It has two factories.|It opened last year.|It sells kitchen equipment.|Nghe "Our company started in 1962 in a small kitchen".|Người nói nói gì về công ty?
? What are the listeners asked to do first?|Put on special clothing|Turn off their phones|Wash their hands|Buy a ticket|"Put on a hat and a white coat" là mặc đồ bảo hộ.|Người nghe được yêu cầu làm gì trước tiên?
? What will the listeners do at the end of the tour?|Make some candy|Watch a video|Meet the owner|Take a group photo|Nghe "you'll each get to make your own chocolate bar".|Cuối buổi tham quan người nghe sẽ làm gì?
@Quảng cáo phòng tập|M-us
M: Do you spend all day sitting at a desk? Then it's time to visit Active Life Fitness Center, now open on Route 9, next to the Riverside Mall.|Bạn ngồi bàn giấy cả ngày? Vậy đã đến lúc ghé Trung tâm thể hình Active Life, nay đã mở trên Đường 9, cạnh Riverside Mall.
M: What makes us different? We're the only gym in town that's open twenty-four hours a day, so you can exercise before work, after work, or even in the middle of the night. Our friendly trainers will help you make a plan that fits your life.|Chúng tôi khác ở điểm nào? Chúng tôi là phòng tập duy nhất trong thị trấn mở cửa hai mươi bốn giờ, nên bạn có thể tập trước giờ làm, sau giờ làm, hay cả lúc nửa đêm. Các huấn luyện viên thân thiện sẽ giúp bạn lập kế hoạch hợp với mình.
M: Join before the end of January, and your first month is free. To see our class schedule, go to our website today.|Đăng ký trước cuối tháng Một, bạn được miễn phí tháng đầu. Để xem lịch lớp học, hãy vào trang web của chúng tôi hôm nay.
? What is being advertised?|A gym|A desk|A shopping mall|An office building|Có \`fitness center\`, \`exercise\`, \`trainers\`. \`Mall\` chỉ là chỗ ở gần đó.|Điều gì đang được quảng cáo?
? According to the speaker, what is special about the business?|It never closes.|It has a swimming pool.|It is the cheapest in town.|It is near a train station.|"Open twenty-four hours a day" nghĩa là không bao giờ đóng cửa.|Theo người nói, nơi này có gì đặc biệt?
? How can listeners get a free month?|By joining in January|By bringing a friend|By taking a class|By completing a survey|Nghe "Join before the end of January, and your first month is free".|Làm sao để được một tháng miễn phí?
@Họp nhân viên cửa hàng|W-uk
W: Good morning, everyone. Before we open, I have a few quick announcements. First, thank you all for your work during the holiday sale. We served more customers last week than in the whole month of October.|Chào mọi người. Trước khi mở cửa, tôi có vài thông báo ngắn. Trước hết, cảm ơn mọi người đã làm việc trong đợt giảm giá dịp lễ. Tuần rồi mình phục vụ nhiều khách hơn cả tháng Mười.
W: Second, several customers have told us they couldn't find the lifts. So this afternoon, new signs will be put up near the entrance and on every floor.|Thứ hai, vài khách nói họ không tìm thấy thang máy. Vì vậy chiều nay sẽ có bảng chỉ dẫn mới ở gần cửa vào và mỗi tầng.
W: Finally, we need two people to help count the stock on Sunday morning. I know it's early, but you'll be paid extra. If you're interested, please see me after this meeting.|Cuối cùng, chúng tôi cần hai người giúp kiểm hàng sáng Chủ nhật. Tôi biết là sớm, nhưng các bạn sẽ được trả thêm tiền. Ai quan tâm thì gặp tôi sau buổi họp này nhé.
? What does the speaker say about last week?|The store was very busy.|The store was closed.|A new manager started.|A sale was canceled.|"We served more customers last week than in the whole month of October" nghĩa là rất đông khách.|Người nói nói gì về tuần rồi?
? What will happen this afternoon?|Signs will be installed.|Lifts will be repaired.|Stock will be counted.|Customers will be interviewed.|"New signs will be put up" là lắp bảng chỉ dẫn. Kiểm hàng là sáng Chủ nhật.|Chiều nay sẽ có chuyện gì?
? Why does the speaker say, "you'll be paid extra"?|To encourage people to help|To correct a mistake|To explain a new law|To thank someone for a gift|Cô ấy biết giờ đó sớm nên nói thêm tiền để mọi người chịu giúp.|Vì sao người nói nói "you'll be paid extra"?
@Bản tin thời tiết và giao thông|M-us
M: This is Tom Reyes with your seven o'clock traffic report on Radio 88. If you're driving into the city this morning, you should know that Harbor Bridge is closed in both directions because of last night's storm. Workers are clearing trees from the road, and they expect to open it again by noon.|Tôi là Tom Reyes với bản tin giao thông bảy giờ trên Radio 88. Nếu sáng nay bạn lái xe vào thành phố, xin lưu ý là cầu Harbor đóng cả hai chiều vì cơn bão tối qua. Công nhân đang dọn cây trên đường, và dự kiến mở lại trước trưa.
M: Until then, drivers should use the tunnel on Grand Street. It'll be busy, so leave home a little earlier than usual. The good news is that the trains are running normally, and the city has made them free for the day.|Từ giờ đến lúc đó, tài xế nên đi đường hầm trên phố Grand. Ở đó sẽ đông, nên hãy rời nhà sớm hơn thường lệ một chút. Tin vui là tàu chạy bình thường, và thành phố cho đi miễn phí cả ngày.
M: Next, Julia Stone will be here with the weekend weather. Stay with us.|Tiếp theo, Julia Stone sẽ nói về thời tiết cuối tuần. Hãy tiếp tục theo dõi.
? Why is the bridge closed?|There are trees on the road.|There was a car accident.|It is being painted.|A race is taking place.|Nghe "Workers are clearing trees from the road" sau cơn bão.|Vì sao cây cầu bị đóng?
? What does the speaker say about the trains?|They are free today.|They are running late.|They are very crowded.|They do not stop downtown.|Nghe "the city has made them free for the day". Chính đường hầm mới đông.|Người nói nói gì về tàu?
? What will listeners hear next?|A weather report|A song|An interview|A sports report|Nghe "Julia Stone will be here with the weekend weather".|Người nghe sẽ nghe gì tiếp theo?
@Giới thiệu người nhận giải|W-us
W: Good evening, and thank you all for joining us. It's my pleasure to announce this year's Employee of the Year. This person joined our customer service team only two years ago. Since then, she has answered over nine thousand calls.|Chào buổi tối, cảm ơn mọi người đã đến. Tôi hân hạnh công bố Nhân viên của năm. Người này mới vào nhóm chăm sóc khách hàng hai năm trước. Từ đó đến nay, cô ấy đã trả lời hơn chín nghìn cuộc gọi.
W: But the number of calls is not why she's getting this award. Last spring, she noticed that many customers were asking the same questions, so she created a simple online guide. As a result, we now receive thirty percent fewer calls, and our customers are happier.|Nhưng số cuộc gọi không phải lý do cô ấy nhận giải. Mùa xuân rồi, cô ấy nhận ra nhiều khách hỏi giống nhau, nên đã làm một bản hướng dẫn đơn giản trên mạng. Nhờ vậy, giờ chúng tôi nhận ít hơn ba mươi phần trăm cuộc gọi, và khách hàng hài lòng hơn.
W: Next month, she'll begin training teams at our offices in Spain and Italy. Please help me welcome Ms. Joanna Price.|Tháng sau, cô ấy sẽ bắt đầu đào tạo các nhóm ở văn phòng Tây Ban Nha và Ý. Xin cùng tôi chào đón cô Joanna Price.
? Where is the speech most likely being given?|At an awards dinner|At a job fair|At a training class|At a store opening|Có "Employee of the Year" và "getting this award", nói vào buổi tối.|Bài nói này có lẽ diễn ra ở đâu?
? What did Ms. Price create?|An online guide|A phone system|A training video|A customer survey|Nghe "she created a simple online guide".|Cô Price đã tạo ra gì?
? What will Ms. Price do next month?|Work in other countries|Leave the company|Join a new team in sales|Take a long vacation|Cô ấy sẽ đào tạo ở "our offices in Spain and Italy", tức là nước khác.|Tháng sau cô Price sẽ làm gì?
@Lịch hội thảo|M-uk|g: Time~Speaker~~9:00~Dr. Shah~~10:30~Mr. Owen~~1:00~Ms. Bauer~~2:30~Mr. Kim
M: Good morning, and welcome to the Small Business Conference. My name is Alan Frost, and I'm one of the organisers. I hope you've all picked up your name badge and a programme at the front desk.|Chào buổi sáng và chào mừng quý vị đến Hội nghị doanh nghiệp nhỏ. Tôi là Alan Frost, thuộc ban tổ chức. Hy vọng mọi người đã nhận thẻ tên và chương trình ở quầy phía trước.
M: There's one change to today's schedule. Our one o'clock speaker has missed her flight, so she'll join us by video instead. Her talk will still be in the main hall at the same time.|Lịch hôm nay có một thay đổi. Diễn giả lúc một giờ bị lỡ chuyến bay, nên cô ấy sẽ tham gia qua video. Bài nói vẫn ở hội trường chính, cùng giờ.
M: Lunch will be served in the garden at noon. And please remember to complete the feedback form in your bag. Everyone who does will have a chance to win a tablet computer.|Bữa trưa phục vụ ở khu vườn lúc mười hai giờ. Và xin nhớ điền phiếu góp ý trong túi. Ai điền cũng có cơ hội trúng một máy tính bảng.
? Look at the graphic. Who will give a talk by video?|Ms. Bauer|Dr. Shah|Mr. Owen|Mr. Kim|Người nói bảo diễn giả lúc một giờ lỡ chuyến bay. Trong bảng, 1:00 là Ms. Bauer.|Nhìn bảng. Ai sẽ nói chuyện qua video?
? What will take place in the garden?|A meal|A concert|A photo session|A tour|Nghe "Lunch will be served in the garden".|Điều gì sẽ diễn ra trong vườn?
? How can listeners win a prize?|By filling out a form|By answering a question|By buying a ticket|By arriving early|"Complete the feedback form" đổi thành \`filling out a form\`.|Làm sao người nghe có thể trúng giải?
@Tin nhắn cho nhân viên về chuyến đi|M-us|g: Hotel~Price per night~~Grand Plaza~$210~~Station Inn~$140~~City View~$165~~Park Lodge~$120
M: Hi, Susan. It's Victor from the travel desk. I'm working on your trip to Boston next week. Your flights are booked. You leave at seven on Tuesday morning and come back on Thursday night.|Chào Susan. Tôi là Victor ở bộ phận công tác. Tôi đang lo chuyến đi Boston tuần sau của chị. Vé máy bay đặt xong rồi. Chị đi bảy giờ sáng thứ Ba và về tối thứ Năm.
M: Now, about the hotel. I know you like the Grand Plaza, but company rules say we can't spend more than one hundred and fifty dollars a night. The cheapest one is too far from your client's office, so I've booked the other hotel that fits our budget.|Còn về khách sạn. Tôi biết chị thích Grand Plaza, nhưng quy định công ty là không quá một trăm năm mươi đô một đêm. Chỗ rẻ nhất thì xa văn phòng khách hàng quá, nên tôi đã đặt khách sạn còn lại vừa với ngân sách.
M: One more thing. Please keep all your receipts, because the accounting department now needs them within five days of your return. Have a good trip.|Một việc nữa. Chị giữ hết biên lai nhé, vì phòng kế toán giờ cần nhận trong vòng năm ngày sau khi chị về. Chúc chị đi vui.
? When will Susan return from her trip?|On Thursday|On Tuesday|On Friday|On Monday|Nghe "come back on Thursday night". Thứ Ba là ngày đi.|Khi nào Susan đi công tác về?
? Look at the graphic. Which hotel did the speaker reserve?|Station Inn|Grand Plaza|City View|Park Lodge|Không quá 150 đô: còn Station Inn (140) và Park Lodge (120). Chỗ rẻ nhất (Park Lodge) quá xa, nên là Station Inn.|Nhìn bảng. Người nói đã đặt khách sạn nào?
? What is Susan reminded to do?|Keep her receipts|Call her client|Print her ticket|Arrive early|Nghe "Please keep all your receipts".|Susan được nhắc làm gì?
@Thay đổi giờ làm ở thư viện|W-uk
W: Good afternoon, team. As you know, the city council has decided to keep the library open until nine in the evening, starting in September. Many people work during the day, and they've been asking for this for years.|Chào cả nhóm. Như mọi người biết, hội đồng thành phố quyết định cho thư viện mở đến chín giờ tối, bắt đầu từ tháng Chín. Nhiều người đi làm ban ngày, và họ đã đề nghị điều này nhiều năm rồi.
W: Now, some of you are worried about working late. Don't be. We're hiring four new part-time assistants, and they'll take most of the evening hours.|Một số bạn lo phải làm khuya. Đừng lo. Chúng tôi đang tuyển bốn trợ lý bán thời gian, và họ sẽ làm phần lớn giờ buổi tối.
W: However, the new staff will need training, and that's where you come in. I'd like each of you to spend two hours with a new assistant in August. There's a calendar on my desk. Please write your name next to the day that suits you.|Tuy nhiên, nhân viên mới cần được đào tạo, và đó là lúc cần đến các bạn. Tôi muốn mỗi người dành hai tiếng cho một trợ lý mới trong tháng Tám. Trên bàn tôi có tờ lịch. Hãy ghi tên cạnh ngày phù hợp với bạn.
? What will change in September?|The opening hours|The location|The director|The membership fee|Nghe "keep the library open until nine in the evening, starting in September".|Tháng Chín điều gì sẽ thay đổi?
? What does the speaker mean when she says, "that's where you come in"?|The listeners' help is needed.|The listeners should use another door.|The listeners arrived late.|The listeners will get new jobs.|"That's where you come in" là cách nói "đây là lúc cần đến bạn", vì nhân viên mới cần được đào tạo.|Người nói có ý gì khi nói "that's where you come in"?
? What should the listeners write on the calendar?|Their names|Their phone numbers|Their vacation dates|Their questions|Nghe "Please write your name next to the day that suits you".|Người nghe nên viết gì lên lịch?
`,
p5: `
The quarterly report must be ___ by Friday afternoon.|submitted|submit|submitting|submits|Sau \`must be\` cần V3 vì báo cáo "được nộp". \`Submit\` và \`submits\` là động từ chia, \`submitting\` mang nghĩa chủ động.|Báo cáo quý phải được nộp trước chiều thứ Sáu.
Ms. Ortega is responsible ___ training new employees.|for|to|with|at|Cụm cố định \`be responsible for\` + V-ing. Các giới từ kia không đi với \`responsible\` theo nghĩa này.|Cô Ortega chịu trách nhiệm đào tạo nhân viên mới.
The hotel offers a ___ breakfast to all guests.|complimentary|compliment|compliments|complimented|Trước danh từ \`breakfast\` cần tính từ. \`Complimentary\` là miễn phí. \`Compliment\` là lời khen, \`complimented\` là được khen.|Khách sạn có bữa sáng miễn phí cho mọi khách.
___ the heavy rain, the outdoor concert was not canceled.|Despite|Although|Because|However|Phía sau là cụm danh từ và nghĩa trái ngược nên dùng \`despite\`. \`Although\` và \`because\` cần cả câu, \`however\` cần dấu phẩy theo sau.|Bất chấp mưa lớn, buổi hòa nhạc ngoài trời không bị hủy.
Our technicians will respond to your request as ___ as possible.|quickly|quick|quicker|quickness|Bổ nghĩa cho động từ \`respond\` nên cần trạng từ. \`Quick\` là tính từ, \`quicker\` là so sánh hơn, \`quickness\` là danh từ.|Kỹ thuật viên sẽ phản hồi yêu cầu của bạn nhanh nhất có thể.
The new software makes it ___ to track customer orders.|easier|easily|ease|more easily|Cấu trúc \`make it\` + tính từ + \`to\` V. \`Easily\` và \`more easily\` là trạng từ, \`ease\` là danh từ hoặc động từ.|Phần mềm mới giúp theo dõi đơn hàng dễ hơn.
All passengers are asked to keep ___ seat belts fastened.|their|them|they|theirs|Trước danh từ \`seat belts\` cần tính từ sở hữu \`their\`. \`Them\` là tân ngữ, \`theirs\` đứng một mình.|Mọi hành khách được yêu cầu giữ dây an toàn luôn thắt.
Mr. Dale ___ the Tokyo office twice since January.|has visited|visited|visits|will visit|\`Since January\` kéo dài đến hiện tại nên dùng hiện tại hoàn thành. \`Visited\` đi với mốc đã chấm dứt như \`last January\`.|Ông Dale đã thăm văn phòng Tokyo hai lần kể từ tháng Một.
The library will be closed next week ___ the staff can install new shelves.|so that|in order to|due to|instead of|Phía sau là một câu có chủ ngữ \`the staff\` và \`can\`, chỉ mục đích nên dùng \`so that\`. \`In order to\` + động từ, \`due to\` và \`instead of\` + danh từ.|Thư viện đóng cửa tuần sau để nhân viên lắp kệ mới.
Customers ___ purchase two items will receive a third one free.|who|whose|which|whom|Thay cho người và làm chủ ngữ của \`purchase\` nên dùng \`who\`. \`Whom\` làm tân ngữ, \`whose\` đi với danh từ, \`which\` chỉ vật.|Khách mua hai món sẽ được tặng món thứ ba.
The marketing team is looking for ___ ways to reach young customers.|creative|creatively|create|creation|Trước danh từ \`ways\` cần tính từ. \`Creatively\` là trạng từ, \`create\` là động từ, \`creation\` là danh từ.|Nhóm tiếp thị đang tìm những cách sáng tạo để tiếp cận khách trẻ.
Please contact the front desk if you would like to ___ your stay.|extend|expand|raise|grow|\`Extend your stay\` là ở thêm, kéo dài thời gian. \`Expand\` là mở rộng quy mô, \`raise\` là nâng lên, \`grow\` là phát triển.|Vui lòng liên hệ lễ tân nếu bạn muốn ở thêm.
The company picnic will be held ___ Saturday, June 14.|on|in|at|by|Ngày cụ thể đi với \`on\`. \`In\` đi với tháng và năm, \`at\` đi với giờ, \`by\` là hạn chót.|Buổi dã ngoại của công ty sẽ tổ chức vào thứ Bảy, 14 tháng Sáu.
Sales of electric bicycles have increased ___ over the past year.|significantly|significant|significance|more significant|Bổ nghĩa cho động từ \`have increased\` nên cần trạng từ. Ba từ kia là tính từ hoặc danh từ.|Doanh số xe đạp điện đã tăng đáng kể trong năm qua.
Neither the manager ___ the assistant was available yesterday.|nor|or|and|but|Đi cặp \`neither ... nor\`. \`Or\` đi với \`either\`, \`and\` đi với \`both\`.|Cả quản lý lẫn trợ lý hôm qua đều không có mặt.
Before ___ the building, visitors must return their badges.|leaving|leave|left|to leave|Sau \`before\` rút gọn dùng V-ing. Các dạng kia không đứng ngay sau \`before\` được.|Trước khi rời tòa nhà, khách phải trả lại thẻ.
The museum's new wing is ___ larger than the old one.|much|very|so|too|Nhấn mạnh so sánh hơn dùng \`much\`. \`Very\`, \`so\`, \`too\` đi với tính từ gốc, không đi với \`larger\`.|Khu mới của bảo tàng lớn hơn khu cũ nhiều.
Employees should turn off their computers ___ they go home.|before|during|until|despite|"Trước khi" về nhà là \`before\` + câu. \`During\` và \`despite\` đi với danh từ, \`until\` là "cho đến khi", sai nghĩa.|Nhân viên nên tắt máy tính trước khi về nhà.
Dr. Kim's ___ on workplace safety was very informative.|presentation|present|presented|presenter|Sau sở hữu cách \`Dr. Kim's\` cần danh từ chỉ bài nói. \`Presenter\` là người trình bày, không hợp nghĩa với \`on workplace safety\`.|Bài trình bày của bác sĩ Kim về an toàn lao động rất bổ ích.
The restaurant has ___ so many good reviews that it is always full.|received|receiving|receive|been received|Sau \`has\` cần V3 chủ động vì có tân ngữ \`so many good reviews\`. \`Been received\` là bị động.|Nhà hàng nhận được nhiều đánh giá tốt đến mức lúc nào cũng đông.
If the shipment ___ by noon, we will call the supplier.|does not arrive|will not arrive|did not arrive|not arrive|Vế \`if\` loại 1 dùng hiện tại đơn. Không dùng \`will\` trong vế này, và phủ định cần \`does not\`.|Nếu lô hàng không đến trước trưa, chúng tôi sẽ gọi nhà cung cấp.
Mr. Lopez recommended that the meeting ___ until next week.|be postponed|is postponed|postpones|was postponed|Sau \`recommended that\` động từ ở dạng nguyên mẫu, bị động là \`be\` + V3.|Ông Lopez đề nghị dời cuộc họp sang tuần sau.
The apartment is conveniently ___ near two subway stations.|located|locating|location|locate|\`Be located\` là nằm ở. \`Location\` là danh từ, không đứng sau trạng từ \`conveniently\`.|Căn hộ nằm ở chỗ thuận tiện, gần hai ga tàu điện ngầm.
We have to order more paper because there is very ___ left.|little|few|a few|many|\`Paper\` (giấy) không đếm được nên dùng \`little\`. \`Few\`, \`a few\`, \`many\` đi với danh từ đếm được số nhiều.|Chúng ta phải đặt thêm giấy vì gần hết rồi.
The architect revised the plans ___ to the client's comments.|according|accord|accordance|accordingly|Cụm \`according to\` là theo. \`Accordance\` đi trong \`in accordance with\`, \`accordingly\` là trạng từ không đi với \`to\`.|Kiến trúc sư đã sửa bản vẽ theo góp ý của khách hàng.
Each of the applicants ___ required to take a short test.|is|are|were|have been|Chủ ngữ là \`each\`, số ít, nên dùng \`is\`. \`Applicants\` nằm sau \`of\` nên không phải chủ ngữ.|Mỗi ứng viên phải làm một bài kiểm tra ngắn.
Ms. Hart runs the bakery by ___ on weekends.|herself|her|she|hers|\`By herself\` là tự một mình. Các dạng kia không đi với \`by\` theo nghĩa này.|Cuối tuần cô Hart tự trông tiệm bánh một mình.
The store will ___ a full refund if you return the item within thirty days.|issue|ask|spend|borrow|\`Issue a refund\` là hoàn tiền. \`Ask\` là hỏi, \`spend\` là chi tiêu, \`borrow\` là mượn.|Cửa hàng sẽ hoàn tiền đầy đủ nếu bạn trả hàng trong ba mươi ngày.
Our prices are lower than those of our ___.|competitors|competition|competitive|compete|\`Those of our\` + danh từ chỉ người hoặc công ty đối thủ, số nhiều. \`Competition\` là sự cạnh tranh, \`competitive\` là tính từ.|Giá của chúng tôi thấp hơn giá của các đối thủ.
By the time the guests arrived, the staff ___ the tables.|had set|sets|will set|have set|Việc dọn bàn xong trước khi khách đến (quá khứ) nên dùng \`had\` + V3.|Khi khách đến, nhân viên đã dọn bàn xong.
`,
p6: `
@Email|Đơn hàng bị trễ
To: Paul Grant
From: Customer Service, Homeline Furniture
Subject: Your order

Dear Mr. Grant,

Thank you for your recent order of a wooden dining table. We are writing to [[1]] you that delivery will take longer than expected. Our supplier is currently out of the type of wood used for this table. [[2]], your table will be delivered on April 18 instead of April 4.

We are very sorry for the inconvenience. If you do not wish to wait, you may cancel your order and receive a full refund. [[3]]. You may also choose a similar table from our website, and we will deliver it within five days at no [[4]] cost.

Sincerely,
Anna Bell
vi: Kính gửi ông Grant, cảm ơn ông vừa đặt chiếc bàn ăn bằng gỗ. Chúng tôi viết thư báo rằng việc giao hàng sẽ lâu hơn dự kiến. Nhà cung cấp hiện hết loại gỗ dùng cho bàn này. Vì vậy, bàn sẽ được giao ngày 18 tháng Tư thay vì 4 tháng Tư. Chúng tôi rất xin lỗi vì sự bất tiện. Nếu không muốn chờ, ông có thể hủy đơn và được hoàn tiền đầy đủ. Để làm việc này, vui lòng gọi cho chúng tôi trước ngày 1 tháng Tư. Ông cũng có thể chọn một chiếc bàn tương tự trên trang web, chúng tôi sẽ giao trong năm ngày mà không tính thêm phí.
? inform|informs|information|informative|Sau \`to\` cần động từ nguyên mẫu. \`Information\` là danh từ, \`informative\` là tính từ.
? As a result|However|For example|Otherwise|Hết gỗ nên bàn giao trễ, đây là quan hệ kết quả.
? To do this, please call us before April 1|The table seats six people|We hope you enjoy your new table|Wooden tables are easy to clean|Câu trước nói về việc hủy đơn, nên câu tiếp theo hợp nhất là cách hủy. Các câu kia lạc ý.
? additional|addition|additionally|add|Trước danh từ \`cost\` cần tính từ. \`Addition\` là danh từ, \`additionally\` là trạng từ.
@Thông báo|Cải tạo bãi đỗ xe
NOTICE TO ALL TENANTS

The parking garage at Lincoln Tower will be repaired from May 6 to May 10. During this time, the garage will be [[1]] to all vehicles. Tenants may use the parking lot on Fifth Street free of charge. To enter the lot, please show the guard your building pass. [[2]].

The work is necessary because the floor of the garage was [[3]] by water last winter. We expect the garage to open again on Monday, May 11. We appreciate your [[4]] while this work is being done.

Lincoln Tower Management
vi: Gửi tất cả người thuê. Nhà để xe của Lincoln Tower sẽ được sửa từ ngày 6 đến ngày 10 tháng Năm. Trong thời gian này, nhà xe đóng cửa với mọi loại xe. Người thuê có thể dùng bãi xe trên phố Fifth miễn phí. Để vào bãi, vui lòng cho bảo vệ xem thẻ tòa nhà. Nếu bạn làm mất thẻ, văn phòng quản lý có thể in thẻ mới. Việc sửa chữa là cần thiết vì sàn nhà xe bị nước làm hư mùa đông vừa rồi. Dự kiến nhà xe mở lại vào thứ Hai, 11 tháng Năm. Cảm ơn sự kiên nhẫn của bạn trong lúc thi công.
? closed|close|closing|closes|\`Will be\` + tính từ: \`closed\` là đóng cửa. \`Will be closing to\` không hợp nghĩa ở đây.
? If you have lost your pass, the management office can print a new one|The tower has twenty floors|The guard works from nine to five|Tickets are sold at the entrance|Câu trước nhắc đến thẻ tòa nhà, nên câu nói về mất thẻ nối tiếp hợp lý.
? damaged|repaired|cleaned|painted|Phải sửa vì sàn "bị hư" do nước. Ba từ kia không phải lý do để sửa.
? patience|patient|patiently|patients|Sau \`your\` cần danh từ. \`Patience\` là sự kiên nhẫn, \`patients\` là bệnh nhân.
@Bài báo|Quán cà phê địa phương mở rộng
Local Coffee Shop to Grow

Morning Cup, a family business that opened on Mill Road ten years ago, [[1]] two new shops this fall. One will be near the university, and the other will be inside Central Station.

"We were surprised by how fast we grew," said owner Rita Gomez. "At first, we had only four tables. [[2]]." Ms. Gomez says that using coffee from small farms is the [[3]] reason for the company's success.

The new shops will create about twenty jobs. People who are [[4]] in working for Morning Cup can apply online starting next week.
vi: Quán cà phê địa phương sẽ mở rộng. Morning Cup, một cơ sở gia đình mở trên đường Mill mười năm trước, sẽ mở hai quán mới vào mùa thu này. Một quán gần trường đại học, quán kia ở trong Ga Trung tâm. Bà chủ Rita Gomez nói: "Chúng tôi bất ngờ vì lớn nhanh như vậy. Ban đầu chúng tôi chỉ có bốn cái bàn. Bây giờ mỗi ngày chúng tôi phục vụ năm trăm khách." Bà Gomez nói dùng cà phê từ các nông trại nhỏ là lý do chính cho thành công của công ty. Các quán mới sẽ tạo ra khoảng hai mươi việc làm. Ai muốn làm cho Morning Cup có thể nộp đơn trên mạng từ tuần sau.
? will open|opened|has opened|opening|\`This fall\` và các câu sau đều nói về tương lai (\`will be\`), nên dùng \`will open\`.
? Now we serve five hundred customers a day|The tables were made of wood|Our coffee comes from Brazil|We close at six on Sundays|"At first... only four tables" cần câu đối chiếu với hiện tại: \`Now...\`.
? main|mainly|mostly|almost|Trước danh từ \`reason\` cần tính từ. Ba từ kia là trạng từ.
? interested|interesting|interest|interests|Người có sự quan tâm: \`be interested in\`. \`Interesting\` tả thứ gây hứng thú.
@Bản ghi nhớ|Hệ thống chấm công mới
To: All staff
From: Human Resources
Date: August 20

Starting September 1, we will use a new system to record working hours. Instead of filling out paper time sheets, employees will [[1]] in and out with their ID cards. Card readers have already been [[2]] at both entrances.

Short training sessions will be held on August 27 and 28. All employees must attend one session, [[3]] takes about twenty minutes. Please sign up on the list outside the cafeteria. [[4]].

If you have any questions, contact Leo Marsh at extension 214.
vi: Gửi toàn thể nhân viên. Từ ngày 1 tháng Chín, chúng ta sẽ dùng hệ thống mới để ghi giờ làm. Thay vì điền bảng chấm công giấy, nhân viên sẽ quẹt thẻ nhân viên khi vào và ra. Máy đọc thẻ đã được lắp ở cả hai lối vào. Các buổi hướng dẫn ngắn sẽ diễn ra ngày 27 và 28 tháng Tám. Mọi nhân viên phải dự một buổi, mỗi buổi khoảng hai mươi phút. Vui lòng ghi tên vào danh sách bên ngoài căn tin. Mỗi buổi chỉ có mười lăm chỗ. Nếu có câu hỏi, liên hệ Leo Marsh, số máy lẻ 214.
? sign|signs|signed|signing|Sau \`will\` là động từ nguyên mẫu. \`Sign in\` là ghi giờ vào.
? installed|invited|informed|invested|Máy đọc thẻ thì "được lắp". \`Invited\` là được mời, \`informed\` là được báo, \`invested\` là được đầu tư.
? which|who|it|where|Thay cho \`session\` (vật) và nối hai câu nên dùng \`which\`. \`It\` không nối được hai câu.
? Each session is limited to fifteen people|The cafeteria opens at eleven|Paper is stored in the basement|Mr. Marsh joined us in May|Câu trước bảo ghi tên vào danh sách, nên câu nói số chỗ có hạn là hợp nhất.
`,
p7: `
@Quảng cáo|Ưu đãi của tiệm giặt
FRESH & CLEAN LAUNDRY
48 Orchard Street

Open every day, 6 A.M. to 10 P.M.

New customer offer: Bring this ad and get 20% off your first visit!

- Shirts washed and ironed: $3 each
- Coats and suits: from $12
- Same-day service if you arrive before 9 A.M. (Monday to Friday only)

We also pick up and deliver within three miles. Call 555-0177.
vi: Tiệm giặt Fresh & Clean, 48 phố Orchard. Mở cửa mỗi ngày từ 6 giờ sáng đến 10 giờ tối. Ưu đãi khách mới: mang quảng cáo này đến để được giảm 20% cho lần đầu. Áo sơ mi giặt và ủi: 3 đô một cái. Áo khoác và bộ vest: từ 12 đô. Lấy trong ngày nếu đến trước 9 giờ sáng (chỉ thứ Hai đến thứ Sáu). Chúng tôi cũng nhận và giao trong vòng ba dặm. Gọi 555-0177.
? How can customers get a discount?|By bringing the advertisement|By calling before 9 A.M.|By washing three shirts|By visiting on the weekend|Dòng "Bring this ad and get 20% off your first visit".|Làm sao để khách được giảm giá?
? What is true about same-day service?|It is not available on Sundays.|It costs $12.|It is only for shirts.|It is for customers within three miles.|Trong ngoặc ghi "Monday to Friday only", vậy Chủ nhật không có.|Điều gì đúng về dịch vụ lấy trong ngày?
@Chuỗi tin nhắn|Đến trễ cuộc họp
Lena Ford (8:42 A.M.)
Hi, Omar. I'm still on the train. It stopped outside Westfield ten minutes ago, and nobody knows why.

Omar Said (8:44 A.M.)
Oh no. The clients are arriving at 9:15.

Lena Ford (8:45 A.M.)
I know. Could you start without me? The slides are in the shared folder.

Omar Said (8:46 A.M.)
No problem. I helped you write them, after all.

Lena Ford (8:47 A.M.)
You're the best. Please also ask Dina to print the price lists. I need twelve copies.

Omar Said (8:49 A.M.)
She's doing it now. See you soon.
vi: Lena: Chào Omar. Tôi vẫn trên tàu. Nó dừng ngoài Westfield mười phút trước và không ai biết vì sao. Omar: Ôi không. Khách đến lúc 9:15. Lena: Tôi biết. Anh bắt đầu trước giùm tôi được không? Bài trình chiếu ở trong thư mục chung. Omar: Không sao. Dù gì tôi cũng giúp cô viết nó mà. Lena: Anh tuyệt nhất. Nhờ Dina in bảng giá nữa nhé. Tôi cần mười hai bản. Omar: Cô ấy đang in rồi. Gặp cô sau.
? Why did Ms. Ford write to Mr. Said?|She will be late for a meeting.|She lost some slides.|She needs a train ticket.|She wants to change a price.|Tàu dừng nên cô ấy nhờ "Could you start without me?", tức là sẽ đến trễ.|Vì sao cô Ford nhắn cho anh Said?
? At 8:46 A.M., what does Mr. Said most likely mean when he writes, "No problem"?|He can give the presentation.|He will meet Ms. Ford at the station.|He has fixed the train.|He will call the clients.|Cô ấy nhờ bắt đầu trước, anh ấy nói "không sao" vì đã giúp viết bài đó. Vậy anh ấy trình bày được.|Lúc 8:46, anh Said có ý gì khi viết "No problem"?
@Thư mời|Khai trương phòng tranh
You are invited!

Please join us for the opening of

COLORS OF THE SEA
paintings by Isabel Marin

Friday, March 9, 6:00 P.M. to 9:00 P.M.
Harbor Gallery, 210 Water Street

Ms. Marin will talk about her work at 7:00 P.M. Light refreshments will be served. Admission is free this evening only. From March 10, tickets will cost $8.

Space is limited. Please reply by March 2 to events@harborgallery.example.
vi: Trân trọng kính mời! Mời bạn đến dự khai mạc "Màu sắc của biển", tranh của Isabel Marin. Thứ Sáu, 9 tháng Ba, 6 giờ đến 9 giờ tối. Phòng tranh Harbor, 210 phố Water. Cô Marin sẽ nói về tác phẩm lúc 7 giờ. Có đồ ăn nhẹ. Chỉ riêng tối này miễn phí vào cửa. Từ 10 tháng Ba, vé là 8 đô. Số chỗ có hạn. Vui lòng trả lời trước hoặc trong ngày 2 tháng Ba.
? Who most likely is Ms. Marin?|An artist|A chef|A gallery owner|A sailor|"Paintings by Isabel Marin" cho biết cô ấy là họa sĩ.|Cô Marin có lẽ là ai?
? What is indicated about March 9?|Visitors will not have to pay.|The gallery will close at 7:00 P.M.|Tickets will cost $8.|A dinner will be served.|"Admission is free this evening only". Vé 8 đô bắt đầu từ ngày 10.|Điều gì được nói về ngày 9 tháng Ba?
@Email|Phản hồi của khách sạn
To: Robert Hale
From: Mei Tanaka, Seaside Hotel
Date: July 8
Subject: Your recent stay

Dear Mr. Hale,

Thank you for staying with us from July 1 to July 4 and for taking the time to complete our survey. We were happy to read that you enjoyed the food and the view from your room.

We were sorry to learn that the air conditioner was noisy at night. Our maintenance team checked it yesterday and replaced one part. It is working quietly now.

To thank you for your helpful comments, we would like to offer you a free night on your next visit. The enclosed code can be used until the end of this year. Just enter it when you book on our website.

We hope to see you again soon.

Mei Tanaka
Guest Relations Manager
vi: Kính gửi ông Hale, cảm ơn ông đã ở với chúng tôi từ 1 đến 4 tháng Bảy và dành thời gian điền khảo sát. Chúng tôi vui khi biết ông thích đồ ăn và khung cảnh từ phòng. Chúng tôi rất tiếc khi biết máy lạnh ồn vào ban đêm. Đội bảo trì đã kiểm tra hôm qua và thay một bộ phận. Giờ nó chạy êm rồi. Để cảm ơn góp ý hữu ích của ông, chúng tôi xin tặng một đêm miễn phí cho lần sau. Mã gửi kèm dùng được đến hết năm nay. Ông chỉ cần nhập mã khi đặt trên trang web.
? What is the purpose of the email?|To respond to a guest's comments|To confirm a reservation|To ask for payment|To advertise a new restaurant|Email trả lời các ý khách ghi trong khảo sát và báo đã sửa máy lạnh.|Mục đích của email là gì?
? What was the problem with the room?|A machine made too much noise.|The view was not good.|The bed was uncomfortable.|The food was cold.|"The air conditioner was noisy at night". Khung cảnh và đồ ăn thì khách thích.|Phòng gặp vấn đề gì?
? What is Mr. Hale offered?|A free night|A free meal|A larger room|A cash refund|Câu "we would like to offer you a free night on your next visit".|Ông Hale được tặng gì?
@Thông báo|Lớp học ở trung tâm cộng đồng
Riverdale Community Center
WINTER CLASSES

Photography for Beginners
Mondays, 7:00 P.M., $60
Bring your own camera. Phones are fine, too!

Italian Cooking
Wednesdays, 6:30 P.M., $95
Price includes all ingredients.

Yoga
Saturdays, 9:00 A.M., $40
Please bring a mat.

All classes run for six weeks, beginning the week of January 12. Members of the center pay 10% less. Register at the front desk or by phone at 555-0128. Classes with fewer than five students will be canceled, and your money will be returned.
vi: Trung tâm cộng đồng Riverdale, lớp học mùa đông. Nhiếp ảnh cho người mới: thứ Hai, 7 giờ tối, 60 đô, tự mang máy ảnh, dùng điện thoại cũng được. Nấu món Ý: thứ Tư, 6 giờ rưỡi tối, 95 đô, giá gồm mọi nguyên liệu. Yoga: thứ Bảy, 9 giờ sáng, 40 đô, vui lòng mang thảm. Mọi lớp kéo dài sáu tuần, bắt đầu từ tuần 12 tháng Một. Hội viên được giảm 10%. Đăng ký ở quầy hoặc gọi 555-0128. Lớp nào dưới năm người sẽ bị hủy và bạn được trả lại tiền.
? What is included in the price of the cooking class?|Food|A cookbook|A membership|An apron|"Price includes all ingredients", nguyên liệu chính là đồ ăn.|Giá lớp nấu ăn gồm gì?
? What is NOT mentioned about the classes?|They are taught by professionals.|They last six weeks.|They cost less for members.|They may be canceled.|Bài không nói gì về người dạy. Ba ý kia đều có trong đoạn cuối.|Điều gì KHÔNG được nhắc đến?
@Bài báo|Công viên trên mái nhà
Greenville, May 3. Three years ago, the roof of the old Harrison Department Store was empty. Today, it is a garden with two hundred trees, a walking path, and a small cafe. The Harrison Roof Park opened to the public last Saturday, and more than four thousand people came on the first day.

The idea came from Julie Park, a teacher who lives across the street. "I looked at that gray roof every morning," she said. "I thought it was a waste of space." Ms. Park wrote a letter to the store's owner, who agreed to give the roof to the city.

The project cost two million dollars. The city paid half, and local businesses gave the rest. [1] Volunteers planted most of the trees last fall. [2]

The park is open daily from 8 A.M. to sunset. [3] Entry is free, but visitors are asked not to bring dogs. [4]
vi: Greenville, 3 tháng Năm. Ba năm trước, mái của Cửa hàng bách hóa Harrison cũ còn trống. Hôm nay nó là khu vườn với hai trăm cây, lối đi bộ và một quán cà phê nhỏ. Công viên mái nhà Harrison mở cửa thứ Bảy vừa rồi, hơn bốn nghìn người đến trong ngày đầu. Ý tưởng là của Julie Park, một giáo viên sống bên kia đường. Cô nói: "Sáng nào tôi cũng nhìn cái mái xám đó. Tôi nghĩ thật phí chỗ." Cô Park viết thư cho chủ cửa hàng, và người này đồng ý tặng mái nhà cho thành phố. Dự án tốn hai triệu đô. Thành phố trả một nửa, doanh nghiệp địa phương góp phần còn lại. Tình nguyện viên trồng phần lớn cây vào mùa thu năm ngoái. Công viên mở hằng ngày từ 8 giờ sáng đến lúc mặt trời lặn. Vào cửa miễn phí, nhưng khách được yêu cầu không mang chó.
? What is the article mainly about?|A new park|A store opening|A teacher's career|A city budget|Cả bài nói về công viên mới trên mái nhà.|Bài báo chủ yếu nói về điều gì?
? Who suggested the project?|A resident of the area|The owner of a store|A city worker|A cafe owner|Julie Park "lives across the street", tức là người dân trong khu.|Ai đề xuất dự án?
? In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "In winter, it closes at 5 P.M."|[3]|[1]|[2]|[4]|Câu này nói về giờ đóng cửa, nên đứng ngay sau câu "open daily from 8 A.M. to sunset".|Câu "Mùa đông, nơi này đóng cửa lúc 5 giờ chiều" đặt vào chỗ nào hợp nhất?
@Trang web|Dịch vụ chuyển nhà
www.swiftmovers.example

SWIFT MOVERS: We make moving easy

For more than fifteen years, families and businesses have trusted Swift Movers. Our trained team will pack, carry, and deliver your things safely.

What our price includes:
- Boxes and packing paper
- A truck and three movers
- Insurance up to $5,000

How it works:
1. Fill out our online form. Tell us your address and moving date.
2. We visit your home to see how much you have. This visit is free and takes about thirty minutes.
3. Within two days, we send you a written price. It will not change later.

Moving on a weekday? You will save 15%. Weekends in June and July are our busiest times, so please book at least one month ahead.
vi: Swift Movers, chuyển nhà thật dễ. Hơn mười lăm năm qua, các gia đình và doanh nghiệp đã tin tưởng chúng tôi. Đội ngũ được đào tạo sẽ đóng gói, khiêng và giao đồ an toàn. Giá gồm: thùng và giấy gói, một xe tải và ba nhân viên, bảo hiểm đến 5.000 đô. Cách làm: 1. Điền mẫu trên mạng, cho biết địa chỉ và ngày chuyển. 2. Chúng tôi đến nhà xem bạn có bao nhiêu đồ, miễn phí, khoảng ba mươi phút. 3. Trong hai ngày, chúng tôi gửi giá bằng văn bản. Giá này không đổi về sau. Chuyển vào ngày thường được giảm 15%. Cuối tuần tháng Sáu và Bảy là lúc bận nhất, xin đặt trước ít nhất một tháng.
? What will happen after a customer completes the form?|Someone will visit the customer's home.|A truck will arrive.|The customer will pay a deposit.|Boxes will be mailed.|Bước 2 sau khi điền mẫu là "We visit your home".|Sau khi khách điền mẫu thì điều gì xảy ra?
? What is indicated about the written price?|It is final.|It is sent the same day.|It does not include insurance.|It is higher on weekdays.|"It will not change later" nghĩa là giá cuối cùng. Ngày thường còn rẻ hơn.|Điều gì được nói về giá bằng văn bản?
? The word "ahead" in the last paragraph is closest in meaning to|in advance|in front|in charge|in total|\`Book one month ahead\` là đặt trước một tháng, bằng nghĩa với \`in advance\`.|Từ "ahead" ở đoạn cuối gần nghĩa nhất với
@Trò chuyện nhóm trên mạng|Kế hoạch ra mắt sản phẩm
Priya Nair (10:02 A.M.)
Good morning. How are we doing with the launch of the new backpack?

Sam Cole (10:03 A.M.)
The photos are ready. I sent them to the web team last night.

Dora Weiss (10:05 A.M.)
We've put them on the site, but we're still waiting for the product description.

Priya Nair (10:06 A.M.)
That's my job. You'll have it by noon. Sam, did you include a picture of the blue one?

Sam Cole (10:08 A.M.)
Not yet. The factory sent us only the black and green ones. The blue one should come tomorrow.

Dora Weiss (10:09 A.M.)
Should we wait? We could move the launch to Friday.

Priya Nair (10:11 A.M.)
Let's keep Thursday. We already told our customers. We can add the blue one later.

Dora Weiss (10:12 A.M.)
Fair enough. I'll write "blue coming soon" on the page.
vi: Priya: Chào buổi sáng. Việc ra mắt ba lô mới tới đâu rồi? Sam: Ảnh xong rồi. Tối qua tôi gửi cho nhóm web. Dora: Chúng tôi đưa ảnh lên trang rồi, nhưng vẫn đang chờ phần mô tả sản phẩm. Priya: Việc đó của tôi. Trước trưa các bạn sẽ có. Sam, có ảnh cái màu xanh dương chưa? Sam: Chưa. Nhà máy chỉ gửi cái đen và xanh lá. Cái xanh dương chắc mai tới. Dora: Mình có nên chờ không? Có thể dời ra mắt sang thứ Sáu. Priya: Cứ giữ thứ Năm. Mình đã báo khách rồi. Cái xanh dương thêm sau cũng được. Dora: Hợp lý. Tôi sẽ ghi "màu xanh dương sắp có" trên trang.
? What will Ms. Nair do by noon?|Write a description|Take some photos|Call the factory|Design a backpack|"We're still waiting for the product description" rồi cô ấy đáp "That's my job. You'll have it by noon".|Trước trưa cô Nair sẽ làm gì?
? Why is there no picture of the blue backpack?|It has not arrived yet.|It sold out.|It was damaged.|It is not popular.|Sam nói nhà máy mới gửi cái đen và xanh lá, cái xanh dương "should come tomorrow".|Vì sao chưa có ảnh ba lô xanh dương?
? At 10:12 A.M., what does Ms. Weiss most likely mean when she writes, "Fair enough"?|She agrees with a decision.|She thinks the price is fair.|She wants to change the photos.|She needs more time.|Cô ấy đề nghị dời, Priya giải thích giữ thứ Năm, cô ấy nói "hợp lý" tức là đồng ý.|Lúc 10:12, cô Weiss có ý gì khi viết "Fair enough"?
? When will the backpack be launched?|On Thursday|On Friday|Tomorrow at noon|Next month|"Let's keep Thursday". Thứ Sáu chỉ là đề xuất không được chọn.|Khi nào ba lô ra mắt?
@Thư|Thông báo tăng tiền thuê
Oakwood Apartments
77 Pine Avenue

October 1

Dear Ms. Reed,

Your lease for Apartment 5B ends on December 31. We would be pleased to have you stay for another year.

Because of higher energy costs, the rent for all apartments will go up on January 1. Your new rent will be $1,150 a month, which is $50 more than you pay now. However, if you sign a two-year lease, you will keep your current rent for both years.

This winter we will also make some improvements. We will put new washing machines in the laundry room and paint the hallways.

Please let us know your decision by November 15. If you plan to move out, we need to receive a letter from you by that date as well. You can bring it to the office or leave it in the box beside the elevator.

Sincerely,
Frank Doyle, Building Manager
vi: Kính gửi cô Reed, hợp đồng thuê căn hộ 5B của cô hết hạn 31 tháng Mười Hai. Chúng tôi rất vui nếu cô ở thêm một năm. Do chi phí năng lượng cao hơn, tiền thuê mọi căn sẽ tăng từ 1 tháng Một. Tiền thuê mới của cô là 1.150 đô một tháng, nhiều hơn hiện nay 50 đô. Tuy nhiên, nếu cô ký hợp đồng hai năm, cô được giữ giá thuê hiện nay suốt hai năm. Mùa đông này chúng tôi cũng sẽ cải thiện vài thứ: đặt máy giặt mới trong phòng giặt và sơn hành lang. Xin cho chúng tôi biết quyết định trước hoặc trong ngày 15 tháng Mười Một. Nếu cô định dọn đi, chúng tôi cũng cần nhận thư của cô trong hạn đó. Cô có thể mang đến văn phòng hoặc bỏ vào hộp cạnh thang máy.
? Why was the letter written?|To give information about a lease|To complain about noise|To advertise an empty apartment|To explain a repair bill|Thư nói hợp đồng sắp hết hạn, tiền thuê mới và cách gia hạn.|Thư được viết để làm gì?
? How much does Ms. Reed pay now?|$1,100 a month|$1,150 a month|$1,200 a month|$50 a month|Tiền mới 1.150 đô, "$50 more than you pay now", vậy hiện nay là 1.100 đô.|Hiện nay cô Reed trả bao nhiêu?
? How can Ms. Reed avoid a higher rent?|By signing a longer lease|By paying early|By moving to another floor|By writing a letter|"If you sign a two-year lease, you will keep your current rent".|Làm sao cô Reed tránh bị tăng tiền thuê?
? What must Ms. Reed do by November 15?|Tell the manager her plans|Pay the December rent|Paint her apartment|Buy a washing machine|"Please let us know your decision by November 15".|Đến 15 tháng Mười Một cô Reed phải làm gì?
@Bài báo|Làm việc bốn ngày một tuần
A Shorter Week at Northway Design

Last year, Northway Design tried something new. The company, which makes websites for small shops, asked its forty employees to work four days a week instead of five, for the same pay. The test was planned for six months. It never ended.

"I was nervous," says company president Ellen Voss. "I thought we would finish fewer projects. In fact, we finished more." According to Ms. Voss, people now spend less time in meetings, and they plan their days more carefully. The number of sick days also fell by a third.

Not everything was easy. Some clients complained when they could not reach anyone on Fridays. To solve this problem, the company divided its staff into two groups. One group is off on Fridays, and the other is off on Mondays, so someone is always there to answer the phone.

Other companies are watching closely. Ms. Voss says she has received more than sixty calls from business owners who want to know how it works. She is now writing a short guide, which will be free on the company's website in the spring.
vi: Tuần làm việc ngắn hơn ở Northway Design. Năm ngoái, Northway Design thử điều mới. Công ty chuyên làm trang web cho cửa hàng nhỏ này cho bốn mươi nhân viên làm bốn ngày một tuần thay vì năm, lương giữ nguyên. Cuộc thử dự kiến sáu tháng. Nó không bao giờ kết thúc. Chủ tịch Ellen Voss nói: "Tôi đã lo. Tôi nghĩ mình sẽ hoàn thành ít dự án hơn. Thực tế lại nhiều hơn." Theo bà Voss, mọi người giờ ít họp hơn và lên kế hoạch ngày làm kỹ hơn. Số ngày nghỉ ốm cũng giảm một phần ba. Không phải mọi thứ đều dễ. Vài khách hàng phàn nàn vì thứ Sáu không liên lạc được ai. Để giải quyết, công ty chia nhân viên thành hai nhóm. Một nhóm nghỉ thứ Sáu, nhóm kia nghỉ thứ Hai, nên lúc nào cũng có người nghe điện thoại. Các công ty khác đang theo dõi sát. Bà Voss nói đã nhận hơn sáu mươi cuộc gọi từ các chủ doanh nghiệp muốn biết cách làm. Bà đang viết một bản hướng dẫn ngắn, sẽ có miễn phí trên trang web công ty vào mùa xuân.
? What does Northway Design do?|It creates websites.|It sells clothes.|It trains managers.|It repairs phones.|"The company, which makes websites for small shops".|Northway Design làm gì?
? What does the article suggest about the six-month test?|It was successful.|It was stopped early.|It cost too much.|It was suggested by clients.|"It never ended" và "we finished more" cho thấy kết quả tốt nên làm luôn.|Bài báo cho thấy điều gì về cuộc thử sáu tháng?
? Why did the company divide its staff into two groups?|So that clients can always reach someone|So that employees can learn new skills|To save money on office space|To hold more meetings|Khách không gọi được vào thứ Sáu, nên chia nhóm để "someone is always there to answer the phone".|Vì sao công ty chia nhân viên thành hai nhóm?
? What will Ms. Voss do in the spring?|Share a guide online|Hire sixty people|Open a new office|Start another test|Bản hướng dẫn "will be free on the company's website in the spring".|Mùa xuân bà Voss sẽ làm gì?
@Quảng cáo và email|Tìm phòng tổ chức họp mặt
MEADOW HALL
The perfect place for your next event

Garden Room: up to 40 guests, $300 a day
Lake Room: up to 80 guests, $550 a day
Grand Room: up to 200 guests, $1,200 a day

All rooms come with tables, chairs, and a sound system. Food is not included, but we can suggest good local caterers. Reserve at least three weeks before your event and get free use of our projector. To see the rooms, visit us any weekday between 10 A.M. and 4 P.M.
==Email
To: info@meadowhall.example
From: Carl Jensen
Date: September 2
Subject: Room for October 15

Hello,

I am planning a dinner for the employees of Jensen Travel on October 15. We expect about sixty people. I would like to reserve a room for the whole day, because we need the morning to decorate.

We also want to show a short film about our company, so we will need a projector. Could you send me the names of two or three caterers? Several of our employees do not eat seafood, so I would like to talk to them about the menu.

My assistant, Beth, would like to see the room. She is free this Saturday morning. Would that be possible?

Thank you,
Carl Jensen
vi: Quảng cáo: Meadow Hall, nơi hoàn hảo cho sự kiện của bạn. Phòng Garden: tối đa 40 khách, 300 đô một ngày. Phòng Lake: tối đa 80 khách, 550 đô. Phòng Grand: tối đa 200 khách, 1.200 đô. Phòng nào cũng có bàn, ghế và dàn âm thanh. Chưa gồm đồ ăn, nhưng chúng tôi có thể giới thiệu nơi nấu tiệc tốt. Đặt trước ít nhất ba tuần thì được dùng máy chiếu miễn phí. Muốn xem phòng, mời đến ngày thường từ 10 giờ sáng đến 4 giờ chiều. Email: Tôi đang chuẩn bị bữa tối cho nhân viên Jensen Travel ngày 15 tháng Mười, khoảng sáu mươi người. Tôi muốn thuê phòng cả ngày vì cần buổi sáng để trang trí. Chúng tôi cũng muốn chiếu phim ngắn về công ty nên cần máy chiếu. Cho tôi xin tên hai ba nơi nấu tiệc nhé. Vài nhân viên không ăn hải sản nên tôi muốn bàn với họ về thực đơn. Trợ lý Beth của tôi muốn xem phòng. Cô ấy rảnh sáng thứ Bảy này. Có được không?
? What is NOT included in the price of a room?|Food|Chairs|Tables|A sound system|"Food is not included". Ba món kia đều có sẵn trong phòng.|Giá phòng KHÔNG gồm gì?
? How much will Mr. Jensen most likely pay for a room?|$550|$300|$1,200|$850|Khoảng 60 người: phòng Garden (40) không đủ, phòng Lake (tối đa 80) vừa, giá 550 đô. Cần ghép hai bài.|Ông Jensen có lẽ phải trả bao nhiêu tiền phòng?
? What is indicated about the projector?|Mr. Jensen can use it for free.|Mr. Jensen must bring his own.|It is only in the Grand Room.|It costs $300.|Ông ấy viết ngày 2 tháng Chín cho sự kiện 15 tháng Mười, sớm hơn ba tuần nên được dùng miễn phí.|Điều gì được nói về máy chiếu?
? Why does Mr. Jensen want to talk to the caterers?|Some guests do not eat certain foods.|He wants a lower price.|He needs more chairs.|The dinner will start late.|"Several of our employees do not eat seafood".|Vì sao ông Jensen muốn nói chuyện với nơi nấu tiệc?
? What problem will Beth most likely have?|The hall does not show rooms on Saturdays.|The room will be too small.|She does not know the address.|She is busy in the morning.|Quảng cáo ghi chỉ cho xem "any weekday", mà Beth rảnh sáng thứ Bảy.|Beth có lẽ sẽ gặp vấn đề gì?
@Lịch trình và email|Chuyến tham quan nhà máy
Visit of the Lindo Foods Team
Tuesday, June 3

9:00 A.M.  Welcome and coffee (Lobby)
9:30 A.M.  Talk by plant manager Ruth Adler (Room 2)
10:30 A.M.  Tour of the packing area
12:00 noon  Lunch (Cafeteria)
1:30 P.M.  Meeting about delivery times (Room 2)
3:00 P.M.  Taxi to the airport
==Email
To: Ruth Adler
From: Miguel Santos, Lindo Foods
Date: May 30
Subject: Tuesday's visit

Dear Ms. Adler,

Thank you for sending the schedule. My team and I are looking forward to seeing your plant.

I have two small requests. First, our flight home has been changed, and it now leaves at 3:30 P.M. That means we must leave your plant by one o'clock at the latest. Could we have the meeting about delivery times before lunch and take the tour a little earlier? Perhaps the talk could be shorter.

Second, there will be five of us, not four. Our new quality manager, Ines Duarte, has just joined the company, and this visit would be a good chance for her to learn about your products.

I am sorry for the late changes. Please let me know if this is a problem.

Best regards,
Miguel Santos
vi: Lịch: Chuyến thăm của nhóm Lindo Foods, thứ Ba 3 tháng Sáu. 9:00 đón tiếp và cà phê (sảnh). 9:30 bài nói của quản lý nhà máy Ruth Adler (phòng 2). 10:30 tham quan khu đóng gói. 12:00 ăn trưa (căn tin). 1:30 họp về thời gian giao hàng (phòng 2). 3:00 taxi ra sân bay. Email: Cảm ơn cô đã gửi lịch. Tôi và nhóm mong được xem nhà máy. Tôi có hai đề nghị nhỏ. Thứ nhất, chuyến bay về đã đổi, giờ bay lúc 3:30 chiều. Nghĩa là chậm nhất một giờ chúng tôi phải rời nhà máy. Mình họp về giao hàng trước bữa trưa và đi tham quan sớm hơn một chút được không? Có lẽ bài nói có thể ngắn hơn. Thứ hai, chúng tôi có năm người, không phải bốn. Quản lý chất lượng mới, Ines Duarte, vừa vào công ty, và đây là dịp tốt để cô ấy tìm hiểu sản phẩm của cô. Xin lỗi vì báo đổi trễ.
? What is the main purpose of the email?|To ask for changes to a plan|To cancel a visit|To order some products|To introduce a new plant|Email có "two small requests" để đổi lịch và số người.|Mục đích chính của email là gì?
? Why does Mr. Santos want to leave earlier?|His flight time has changed.|He has another meeting.|The airport is closed.|He does not want lunch.|"Our flight home has been changed, and it now leaves at 3:30 P.M."|Vì sao ông Santos muốn về sớm hơn?
? Which event does Mr. Santos want to move to the morning?|The meeting in Room 2|The coffee in the lobby|The lunch in the cafeteria|The talk by Ms. Adler|Cuộc họp về giao hàng đang ở 1:30 chiều, phòng 2 (theo lịch), ông muốn họp trước bữa trưa.|Ông Santos muốn chuyển việc nào sang buổi sáng?
? What part of the day does Mr. Santos suggest making shorter?|The talk|The tour|The lunch|The meeting|"Perhaps the talk could be shorter".|Ông Santos gợi ý rút ngắn phần nào?
? What is suggested about Ms. Duarte?|She is a new employee.|She works for Ms. Adler.|She will arrive later than the others.|She has visited the plant before.|"Our new quality manager, Ines Duarte, has just joined the company".|Điều gì được cho biết về cô Duarte?
@Ba văn bản|Mua máy pha cà phê
BrewMaster 300 Coffee Maker
$89.99

- Makes up to 10 cups
- Timer: wake up to hot coffee
- Easy to clean
- Two-year warranty
- Colors: black, white, red

Free shipping on orders over $75. Items can be returned within 30 days. To return an item, you must have the original box.
==Customer review
Review by Nadia K.
Four stars out of five

I bought this machine for our small office, and everyone loves it. The coffee is hot and tastes great. The timer is my favorite part, because the coffee is ready when we come in at eight.

I took away one star because of the color. I ordered the red one, but it looks more like orange. I thought about sending it back, but I had already thrown away the box. Also, ten cups is not enough for us on busy days, so I sometimes have to make coffee twice.
==Reply from the seller
Hello, Nadia.

Thank you for your review. We are glad that your office enjoys the BrewMaster 300. We are sorry about the color. You are not the first person to tell us this, and we are taking new photos for our website this week.

You may be interested in the BrewMaster 500, which will come out in November. It makes twice as many cups as your machine. As a thank-you for your comments, we would like to give you 20% off when it goes on sale. Please write to us at help@brewmaster.example, and we will send you a code.

The BrewMaster Team
vi: Sản phẩm: Máy pha cà phê BrewMaster 300, 89,99 đô. Pha tối đa 10 tách. Có hẹn giờ. Dễ lau chùi. Bảo hành hai năm. Màu đen, trắng, đỏ. Miễn phí giao hàng cho đơn trên 75 đô. Trả hàng trong 30 ngày, phải còn hộp gốc. Đánh giá của Nadia K., bốn trên năm sao: Tôi mua cho văn phòng nhỏ, ai cũng thích. Cà phê nóng và ngon. Tôi thích nhất phần hẹn giờ vì cà phê sẵn sàng khi chúng tôi đến lúc tám giờ. Tôi trừ một sao vì màu. Tôi đặt màu đỏ nhưng nhìn giống cam hơn. Tôi định trả lại, nhưng đã lỡ vứt hộp rồi. Ngoài ra ngày bận thì mười tách không đủ, nên đôi khi tôi phải pha hai lần. Người bán trả lời: Cảm ơn bạn. Chúng tôi vui vì văn phòng bạn thích máy. Xin lỗi về màu sắc. Bạn không phải người đầu tiên nói vậy, và tuần này chúng tôi đang chụp ảnh mới cho trang web. Có thể bạn sẽ thích BrewMaster 500, ra mắt tháng Mười Một. Nó pha được số tách gấp đôi máy của bạn. Để cảm ơn, chúng tôi tặng bạn giảm 20% khi máy lên kệ. Hãy viết cho chúng tôi để nhận mã.
? What does Nadia like most about the machine?|The timer|The size|The color|The price|"The timer is my favorite part".|Nadia thích nhất điều gì ở máy?
? Why did Nadia most likely keep the machine?|She did not have the box.|She liked the color.|The warranty had ended.|Shipping was too expensive.|Trang sản phẩm đòi hộp gốc mới cho trả, mà cô ấy "had already thrown away the box". Cần ghép hai bài.|Vì sao Nadia có lẽ đã giữ lại máy?
? What does the seller say about the color problem?|Other customers have mentioned it.|It is caused by the light.|It will be fixed in November.|It affects only one machine.|"You are not the first person to tell us this".|Người bán nói gì về vấn đề màu sắc?
? How many cups can the BrewMaster 500 make?|20|10|15|30|Máy 300 pha 10 tách (bài 1), máy 500 "makes twice as many cups" (bài 3), vậy là 20.|BrewMaster 500 pha được bao nhiêu tách?
? What should Nadia do to get a discount?|Send an email|Write another review|Return her machine|Visit a store|"Please write to us at help@brewmaster.example, and we will send you a code".|Nadia nên làm gì để được giảm giá?
@Ba văn bản|Tuyển trợ lý văn phòng
JOB OPENING: OFFICE ASSISTANT
Parkside Medical Center

Full-time, Monday to Friday, 8:00 A.M. to 4:30 P.M.

Duties: answer phones, greet patients, keep records up to date

Requirements:
- At least one year of office experience
- Good computer skills
- Spanish is helpful but not required

Send your resume to Olivia Stone, Human Resources, by February 20.
==Email
To: Olivia Stone
From: Kevin Tran
Date: February 16
Subject: Office assistant position

Dear Ms. Stone,

I would like to apply for the position of office assistant. I have worked at the front desk of a hotel for three years, so I am used to talking with many different people every day. I also keep our guest records on the computer.

I speak Spanish and Vietnamese. I am now taking an evening course in medical office work, which ends in May.

My resume is attached. I am free for an interview any day after 2:00 P.M.

Kevin Tran
==Email
To: Kevin Tran
From: Olivia Stone
Date: February 23
Subject: Re: Office assistant position

Dear Mr. Tran,

Thank you for coming in yesterday. Dr. Lewis and I enjoyed talking with you, and we would like to offer you the job. Your hotel experience and your language skills will be very useful to our patients.

As we discussed, you would start on March 9. Because your course is at 5:00 P.M. on Tuesdays and Thursdays, you may leave thirty minutes early on those two days until it ends.

Please call me by February 27 to let us know your decision. We hope you will join us.

Olivia Stone
vi: Tin tuyển dụng: Trợ lý văn phòng, Trung tâm y tế Parkside. Toàn thời gian, thứ Hai đến thứ Sáu, 8:00 sáng đến 4:30 chiều. Việc làm: nghe điện thoại, đón bệnh nhân, cập nhật hồ sơ. Yêu cầu: ít nhất một năm kinh nghiệm văn phòng, dùng máy tính tốt, biết tiếng Tây Ban Nha là lợi thế nhưng không bắt buộc. Gửi hồ sơ cho Olivia Stone trước hoặc trong ngày 20 tháng Hai. Email 1: Tôi muốn ứng tuyển vị trí trợ lý. Tôi đã làm lễ tân khách sạn ba năm nên quen nói chuyện với nhiều người mỗi ngày. Tôi cũng quản lý hồ sơ khách trên máy tính. Tôi nói tiếng Tây Ban Nha và tiếng Việt. Tôi đang học một khóa buổi tối về công việc văn phòng y tế, kết thúc vào tháng Năm. Hồ sơ đính kèm. Tôi rảnh phỏng vấn mọi ngày sau 2 giờ chiều. Email 2: Cảm ơn anh đã đến hôm qua. Bác sĩ Lewis và tôi rất thích nói chuyện với anh, và chúng tôi muốn mời anh nhận việc. Kinh nghiệm khách sạn và khả năng ngôn ngữ của anh sẽ rất có ích cho bệnh nhân. Như đã bàn, anh bắt đầu từ 9 tháng Ba. Vì lớp của anh lúc 5 giờ chiều thứ Ba và thứ Năm, hai ngày đó anh được về sớm ba mươi phút cho đến khi khóa học kết thúc. Vui lòng gọi tôi trước hoặc trong ngày 27 tháng Hai để báo quyết định.
? What is one duty of the office assistant?|Welcoming patients|Giving medicine|Cleaning rooms|Teaching Spanish|\`Greet patients\` là chào đón bệnh nhân.|Một nhiệm vụ của trợ lý văn phòng là gì?
? What does Mr. Tran do now?|He works at a hotel.|He works at a school.|He is a doctor.|He is a computer teacher.|"I have worked at the front desk of a hotel for three years".|Hiện nay anh Tran làm gì?
? What skill does Mr. Tran have that is not required for the job?|Speaking Spanish|Using a computer|Answering phones|Keeping records|Tin tuyển ghi tiếng Tây Ban Nha "helpful but not required", và anh ấy biết tiếng này.|Anh Tran có kỹ năng nào mà công việc không bắt buộc?
? When did Mr. Tran most likely have his interview?|On February 22|On February 16|On February 20|On February 27|Email ngày 23 viết "Thank you for coming in yesterday", vậy là ngày 22.|Anh Tran có lẽ phỏng vấn ngày nào?
? What time will Mr. Tran finish work on Tuesdays in March?|At 4:00 P.M.|At 4:30 P.M.|At 5:00 P.M.|At 2:00 P.M.|Giờ tan làm là 4:30 (bài 1), thứ Ba được về sớm ba mươi phút (bài 3), vậy là 4:00.|Thứ Ba trong tháng Ba anh Tran tan làm lúc mấy giờ?
@Ba văn bản|Lễ hội đường phố
ELM STREET FESTIVAL
Saturday, August 16, 10 A.M. to 8 P.M.

Come and enjoy food, music, and games for the whole family!

11:00 A.M.  Children's art contest
1:00 P.M.  Dance show
3:00 P.M.  Cooking demonstration by Chef Louis Blanc
6:00 P.M.  Live music by the Red Kites

Elm Street will be closed to cars all day. Free buses will run from City Hall every twenty minutes. If it rains, the festival will be held on Sunday, August 17.
==Email
To: All festival volunteers
From: Tina Brooks
Date: August 14
Subject: Important update

Hello, everyone,

The weather report says it will rain all day on Saturday, so we have decided to use our second date. All events will take place at the same times, with one exception. Chef Blanc has to be at his restaurant on Sunday afternoon, so he will come at noon instead.

Volunteers should meet at the information tent at 8:30 A.M. to pick up their T-shirts. If you can no longer help because of the change, please tell me by tomorrow evening.

Thank you for your help!

Tina
==Article
Elm Street Festival Breaks Record

More than six thousand people visited the Elm Street Festival this year, the highest number since it began in 2011. "The sun came out, and so did everyone in town," said organizer Tina Brooks.

The most popular event was the cooking demonstration, where visitors learned to make French onion soup. The day ended with a concert, but not by the band on the program. The Red Kites could not play on the new date, so a local school band, the Blue Notes, took their place. The crowd loved them.

The festival raised $12,000 for the children's library.
vi: Quảng cáo: Lễ hội phố Elm, thứ Bảy 16 tháng Tám, 10 giờ sáng đến 8 giờ tối. 11:00 thi vẽ thiếu nhi. 1:00 múa. 3:00 đầu bếp Louis Blanc trình diễn nấu ăn. 6:00 nhạc sống của Red Kites. Phố Elm cấm xe cả ngày. Xe buýt miễn phí chạy từ Tòa thị chính hai mươi phút một chuyến. Nếu trời mưa, lễ hội dời sang Chủ nhật 17 tháng Tám. Email: Dự báo thứ Bảy mưa cả ngày nên chúng tôi dùng ngày thứ hai. Mọi hoạt động giữ giờ cũ, trừ một. Đầu bếp Blanc phải có mặt ở nhà hàng chiều Chủ nhật nên sẽ đến lúc mười hai giờ trưa. Tình nguyện viên gặp ở lều thông tin lúc 8:30 sáng để nhận áo. Ai không giúp được nữa vì đổi ngày thì báo tôi trước tối mai. Bài báo: Lễ hội phố Elm phá kỷ lục. Hơn sáu nghìn người đến năm nay, cao nhất từ khi bắt đầu năm 2011. Hoạt động được thích nhất là trình diễn nấu ăn, khách học nấu súp hành kiểu Pháp. Ngày hội kết thúc bằng buổi hòa nhạc, nhưng không phải ban nhạc trong chương trình. Red Kites không chơi được vào ngày mới nên ban nhạc của một trường địa phương, Blue Notes, chơi thay. Khán giả rất thích. Lễ hội quyên được 12.000 đô cho thư viện thiếu nhi.
? How can people get to the festival for free?|By bus|By train|By taxi|By bicycle|"Free buses will run from City Hall every twenty minutes".|Mọi người đến lễ hội miễn phí bằng cách nào?
? When was the festival held?|On August 17|On August 14|On August 15|On August 16|Email báo thứ Bảy mưa nên dùng "our second date", quảng cáo ghi ngày dự phòng là Chủ nhật 17.|Lễ hội được tổ chức ngày nào?
? What time did the cooking demonstration begin?|At noon|At 1:00 P.M.|At 3:00 P.M.|At 11:00 A.M.|Lịch cũ là 3:00, nhưng email viết đầu bếp "will come at noon instead".|Buổi trình diễn nấu ăn bắt đầu lúc mấy giờ?
? What are volunteers asked to do?|Go to the information tent|Bring their own T-shirts|Learn to make soup|Drive visitors from City Hall|"Volunteers should meet at the information tent at 8:30 A.M."|Tình nguyện viên được yêu cầu làm gì?
? What is indicated about the Red Kites?|They did not perform at the festival.|They played at noon.|They are a school band.|They won a contest.|"The Red Kites could not play on the new date", ban Blue Notes chơi thay.|Điều gì được nói về Red Kites?
`};
