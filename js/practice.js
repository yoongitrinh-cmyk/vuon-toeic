// Bài luyện theo Part. Đáp án đúng luôn viết ĐẦU TIÊN, trang tự xáo trộn khi hiển thị và khi đọc.
const PARTS = {
1:{skill:'listen',en:'Photographs',vi:'Mô tả tranh',count:6,opts:4,
  what:'Bạn nhìn một bức ảnh và nghe bốn câu. Chọn câu tả đúng nhất. Bốn câu này không in trên đề.',
  how:['Trước khi nghe, nhìn tranh và tự hỏi: ai, đang làm gì, ở đâu, có đồ vật gì.','Nghe kỹ động từ có -ing. Phần lớn câu Part 1 dùng thì hiện tại tiếp diễn.','Nghe xong từng câu thì loại ngay câu có người, vật hoặc hành động không có trong tranh.'],
  trap:'Bẫy hay gặp: nhắc đúng đồ vật trong tranh nhưng sai hành động.'},
2:{skill:'listen',en:'Question-Response',vi:'Hỏi và đáp',count:25,opts:3,
  what:'Bạn nghe một câu hỏi và ba câu trả lời. Không có chữ nào in trên đề, chỉ có tai của bạn.',
  how:['Tập trung vào từ đầu tiên: Who, When, Where, Why, How...','Câu hỏi có từ để hỏi thì loại ngay câu trả lời Yes hoặc No.','Câu trả lời gián tiếp như "I\'m not sure" hay "Ask Tom" thường đúng.'],
  trap:'Bẫy hay gặp: đáp án sai lặp lại một từ nghe giống trong câu hỏi, ví dụ copy và coffee.'},
3:{skill:'listen',en:'Conversations',vi:'Hội thoại ngắn',count:39,opts:4,
  what:'Bạn nghe một đoạn hội thoại rồi trả lời ba câu hỏi. Câu hỏi và đáp án có in trên đề.',
  how:['Đọc lướt ba câu hỏi trước khi nghe, gạch từ khóa như where, problem, next.','Thứ tự câu hỏi thường đi theo thứ tự nội dung bài nghe.','Đáp án đúng hay diễn đạt lại bằng từ khác: call thành phone, buy thành purchase.'],
  trap:'Bẫy hay gặp: hỏi về người đàn ông nhưng đáp án sai lại là việc của người phụ nữ.'},
4:{skill:'listen',en:'Talks',vi:'Bài nói ngắn',count:30,opts:4,
  what:'Một người nói một mình: thông báo, lời nhắn thoại, quảng cáo. Mỗi bài có ba câu hỏi.',
  how:['Câu đầu tiên cho biết người nói là ai và đang ở đâu.','Chú ý con số, giờ giấc, và câu yêu cầu bắt đầu bằng please.','Câu cuối thường nói việc sẽ xảy ra tiếp theo.'],
  trap:'Bẫy hay gặp: có nhiều mốc giờ trong bài, mỗi giờ thuộc về một việc khác nhau.'},
5:{skill:'read',en:'Incomplete Sentences',vi:'Điền vào câu',count:30,opts:4,
  what:'Mỗi câu có một chỗ trống và bốn lựa chọn, kiểm tra ngữ pháp và từ vựng.',
  how:['Nhìn bốn đáp án trước: cùng gốc từ là câu hỏi từ loại, khác gốc là câu hỏi từ vựng.','Câu từ loại thì nhìn ngay trước và sau chỗ trống, không cần dịch cả câu.','Tập làm trong khoảng 20 đến 30 giây mỗi câu.'],
  trap:'Bẫy hay gặp: danh từ chen giữa làm bạn chia nhầm động từ.'},
6:{skill:'read',en:'Text Completion',vi:'Điền vào đoạn văn',count:16,opts:4,
  what:'Bốn đoạn văn ngắn, mỗi đoạn có bốn chỗ trống. Có một chỗ phải chọn cả câu.',
  how:['Đọc cả câu trước và câu sau chỗ trống, đừng chỉ đọc một câu.','Câu hỏi về thì: tìm mốc thời gian ở câu khác trong đoạn.','Câu chọn cả câu: tìm từ nối và từ thay thế như this, it, however.'],
  trap:'Bẫy hay gặp: đáp án đúng ngữ pháp trong câu nhưng sai ý với cả đoạn.'},
7:{skill:'read',en:'Reading Comprehension',vi:'Đọc hiểu',count:54,opts:4,
  what:'Đọc email, thông báo, quảng cáo, tin nhắn, bài báo rồi trả lời câu hỏi. Có bài một đoạn, hai đoạn và ba đoạn.',
  how:['Đọc câu hỏi trước, tìm từ khóa, rồi mới quét bài đọc.','Tiêu đề, người gửi và câu đầu tiên thường trả lời câu "bài này nói về gì".','Câu nào quá khó thì chọn tạm và đi tiếp, đừng để hết giờ.'],
  trap:'Bẫy hay gặp: đáp án dùng đúng từ trong bài nhưng nói sai ý.'}
};

// Part 1: img là tên tranh trong art.js
const P1 = [
{img:'laptop',o:['The cat is typing on a laptop.','The cat is closing a window.','The cat is drinking from a cup.','The cat is carrying a laptop.'],vi:'Con mèo đang gõ máy tính xách tay.',ex:'Có laptop trong tranh nhưng hành động là gõ (typing), không phải mang đi (carrying).'},
{img:'coffee',o:['The bear is pouring coffee into a cup.','The bear is washing a cup.','The bear is sitting at a table.','The bear is buying some bread.'],vi:'Con gấu đang rót cà phê vào tách.',ex:'`Pour` là rót. Trong tranh gấu đứng, không ngồi.'},
{img:'plants',o:['The rabbit is watering some plants.','The rabbit is cutting some flowers.','The rabbit is swimming in the water.','The rabbit is planting a tree.'],vi:'Con thỏ đang tưới cây.',ex:'`Water` ở đây là động từ "tưới". Đừng nhầm với nước để bơi hay `planting` (trồng).'},
{img:'bike',o:['The frog is riding a bicycle.','The frog is repairing a bicycle.','The frog is waiting for a bus.','The frog is parking a car.'],vi:'Con ếch đang đạp xe.',ex:'`Riding` là đang chạy xe, `repairing` là đang sửa xe.'},
{img:'cart',o:['The penguin is pushing a shopping cart.','The penguin is paying for some items.','The penguin is putting fruit on a shelf.','The penguin is getting into a car.'],vi:'Chim cánh cụt đang đẩy xe mua hàng.',ex:'`Cart` (xe đẩy) và `car` (ô tô) nghe rất giống nhau, là bẫy âm quen thuộc.'},
{img:'table',o:['They are sitting across from each other.','They are standing next to a table.','They are setting the table.','They are looking out the window.'],vi:'Họ đang ngồi đối diện nhau.',ex:'`Across from each other` là đối diện nhau. `Sitting` và `setting` nghe gần giống nhau.'},
{img:'shelf',o:['Some books are on the shelves.','Some people are reading books.','A shelf is being painted.','The books are being put into boxes.'],vi:'Có vài quyển sách trên kệ.',ex:'Tranh không có người, nên các câu có người hoặc `is being` + V3 đều sai.'},
{img:'bus',o:['They are waiting at a bus stop.','They are getting on a bus.','They are crossing the street.','They are closing their umbrellas.'],vi:'Họ đang chờ ở trạm xe buýt.',ex:'Có trạm xe buýt nhưng chưa có xe, nên không thể đang lên xe.'}
];

// Part 2: [câu hỏi, 'đúng|sai|sai', giải thích, dịch câu hỏi + đáp án]
const P2 = [
['Where is the meeting room?','On the second floor.|At ten o\'clock.|Yes, I met him.','`Where` hỏi nơi chốn.','Phòng họp ở đâu? Ở tầng hai.'],
['When does the store close?','At nine tonight.|It\'s close to the bank.|Mr. Lee does.','`When` hỏi thời gian. `Close` (gần) là bẫy đồng âm chữ viết.','Khi nào cửa hàng đóng cửa? Chín giờ tối nay.'],
['Who is your new manager?','Ms. Garcia.|In the office.|Yes, it\'s new.','`Who` hỏi người.','Ai là quản lý mới của bạn? Cô Garcia.'],
['Do you have a pen?','Yes, here you are.|It\'s open now.|Ten dollars.','Câu hỏi Yes hoặc No. `Pen` và `open` nghe na ná.','Bạn có bút không? Có, của bạn đây.'],
['How much is this bag?','It\'s thirty dollars.|It\'s very heavy.|Two bags, please.','`How much` hỏi giá tiền.','Cái túi này bao nhiêu tiền? Ba mươi đô.'],
['Would you like some coffee?','Yes, please.|I made a copy.|He likes it.','Lời mời. `Coffee` và `copy` là cặp bẫy âm nổi tiếng.','Bạn dùng cà phê nhé? Vâng, cho tôi xin.'],
['Why is the office closed today?','Because it\'s a holiday.|At the front door.|Please close it.','`Why` hỏi lý do.','Sao hôm nay văn phòng đóng cửa? Vì là ngày lễ.'],
['Can you help me with this box?','Sure, no problem.|The mailbox is outside.|It was helpful.','Lời nhờ giúp đỡ.','Bạn giúp tôi cái thùng này được không? Được chứ.'],
['How do you get to work?','I take the bus.|At eight thirty.|I work at a bank.','`How` hỏi cách thức.','Bạn đi làm bằng gì? Tôi đi xe buýt.'],
['Is Mr. Tanaka in his office?','No, he\'s at lunch.|It\'s a big office.|Two hours ago.','Câu hỏi Yes hoặc No về một người.','Ông Tanaka có ở văn phòng không? Không, ông ấy đi ăn trưa.'],
['When will the package arrive?','Tomorrow morning.|To the airport.|A large package.','`When` hỏi thời gian.','Khi nào gói hàng đến? Sáng mai.'],
['Which room is mine?','The one on the left.|Yes, it is.|I\'ll be there soon.','`Which` hỏi lựa chọn, `the one` thay cho "phòng".','Phòng nào là của tôi? Phòng bên trái.'],
['Did you finish the report?','Not yet.|On page three.|A good reporter.','Trả lời ngắn "chưa". `Report` và `reporter` là bẫy âm.','Bạn làm xong báo cáo chưa? Chưa.'],
['Do you want tea or water?','Water, please.|Yes, I do.|It\'s in the kitchen.','Câu hỏi lựa chọn, không trả lời Yes hay No.','Bạn muốn trà hay nước? Cho tôi nước.'],
['How long is the flight?','About two hours.|At gate five.|It\'s a light color.','`How long` hỏi khoảng thời gian. `Flight` và `light` là bẫy âm.','Chuyến bay bao lâu? Khoảng hai tiếng.'],
['Who is going to the conference?','I\'m not sure. Ask Tom.|In the conference room.|Next Friday.','Câu trả lời gián tiếp vẫn đúng.','Ai sẽ đi hội nghị? Tôi không chắc, hỏi Tom xem.'],
['Why don\'t we take a break?','That\'s a good idea.|Because it\'s broken.|I took it home.','`Why don\'t we` là lời rủ, không phải hỏi lý do.','Chúng ta nghỉ một chút nhé? Ý hay đó.'],
['The printer isn\'t working.','I\'ll call the technician.|I work on Mondays.|Fifty copies, please.','Đây là câu kể, chọn phản hồi hợp lý.','Máy in không hoạt động. Tôi sẽ gọi kỹ thuật viên.'],
['Where should I put these files?','On my desk is fine.|Yes, you should.|Five or six files.','`Where` hỏi nơi chốn.','Tôi nên để mấy hồ sơ này ở đâu? Trên bàn tôi là được.'],
['You\'re from the sales team, aren\'t you?','Yes, I started last week.|The sale ends today.|They won the game.','Câu hỏi đuôi trả lời như câu Yes, No. `Sales` và `sale` là bẫy âm.','Bạn ở nhóm kinh doanh phải không? Vâng, tôi mới vào tuần trước.'],
['Where can I park my car?','Behind the building.|For two hours.|The park is lovely.','`Where` hỏi nơi chốn. `Park` ở đây là đỗ xe.','Tôi đỗ xe ở đâu được? Phía sau tòa nhà.'],
['When is the interview?','This Thursday at two.|With the manager.|It has a nice view.','`When` hỏi thời gian. `Interview` và `view` là bẫy âm.','Khi nào phỏng vấn? Hai giờ thứ Năm này.'],
['Could you send me the address?','Of course, right away.|A blue dress.|She lives alone.','Lời nhờ. `Address` và `dress` là bẫy âm.','Bạn gửi tôi địa chỉ được không? Được, gửi ngay.'],
['Who ordered the new chairs?','Maria did.|They\'re comfortable.|In alphabetical order.','`Who` hỏi người, `did` thay cho `ordered`.','Ai đã đặt ghế mới? Maria.'],
['How many people are coming?','At least twenty.|By train.|They came early.','`How many` hỏi số lượng.','Bao nhiêu người sẽ đến? Ít nhất hai mươi.'],
['Should we meet today or tomorrow?','Tomorrow is better for me.|Yes, we should.|Nice to meet you.','Câu hỏi lựa chọn, không trả lời Yes hay No.','Chúng ta gặp hôm nay hay ngày mai? Ngày mai tiện cho tôi hơn.']
];

// Part 3 và 4: lines = [người nói, câu tiếng Anh, dịch]; W = nữ, M = nam
const P3 = [
{t:'Đặt bàn nhà hàng',lines:[['M','Hello, Green Garden Restaurant. How can I help you?','Xin chào, nhà hàng Green Garden xin nghe.'],['W','Hi. I\'d like to reserve a table for four this Friday.','Chào anh. Tôi muốn đặt bàn cho bốn người thứ Sáu này.'],['M','Sure. What time would you like to come?','Được ạ. Chị muốn đến lúc mấy giờ?'],['W','Seven o\'clock, please. And can we sit outside?','Bảy giờ. Và chúng tôi ngồi ngoài trời được không?'],['M','I\'m sorry, the garden is closed this week. But I can give you a table by the window.','Rất tiếc, tuần này sân vườn đóng cửa. Nhưng tôi có thể xếp bàn cạnh cửa sổ.']],
 q:[['Why is the woman calling?','To reserve a table|To cancel a meal|To ask for a job|To order flowers','Chị nói: `I\'d like to reserve a table`.'],['When will the woman visit?','On Friday|On Thursday|On Saturday|On Sunday','Chị nói `this Friday`.'],['What is the problem?','The garden is closed.|The food is cold.|The window is broken.|The restaurant is full.','Người đàn ông nói `the garden is closed this week`.']]},
{t:'Máy in bị hỏng',lines:[['W','David, the printer isn\'t working again. I need ten copies for my meeting.','David ơi, máy in lại hỏng rồi. Tôi cần mười bản cho cuộc họp.'],['M','Oh no. When is your meeting?','Ôi. Khi nào chị họp?'],['W','In thirty minutes.','Ba mươi phút nữa.'],['M','You can use the printer on the third floor. I\'ll call the technician now.','Chị dùng máy in ở tầng ba đi. Tôi gọi kỹ thuật viên ngay.']],
 q:[['What is the woman\'s problem?','A printer is broken.|She lost a document.|She is late for work.|A room is locked.','`The printer isn\'t working` được diễn đạt lại thành `is broken`.'],['When does the meeting start?','In thirty minutes|In ten minutes|In one hour|Tomorrow morning','`Ten` là số bản in, không phải thời gian.'],['What will the man do next?','Call a technician|Print some copies|Go to the third floor|Cancel the meeting','Câu cuối: `I\'ll call the technician now`.']]},
{t:'Đổi áo ở cửa hàng',lines:[['M','Excuse me. I bought this shirt yesterday, but it\'s too small.','Xin lỗi, hôm qua tôi mua áo này nhưng nó chật quá.'],['W','I see. Do you have your receipt?','Vâng. Anh có biên lai không?'],['M','Yes, here it is. Do you have a larger size in blue?','Có, đây ạ. Chị có cỡ lớn hơn màu xanh không?'],['W','We don\'t have blue in that size, but we have it in white. Would you like to try it on?','Cỡ đó không có màu xanh, nhưng có màu trắng. Anh muốn thử không?'],['M','Yes, please. That sounds good.','Có, cho tôi thử. Nghe hay đó.']],
 q:[['Where are the speakers?','In a clothing store|In a hotel|In a post office|At an airport','Từ khóa: `shirt`, `size`, `try it on`.'],['What is wrong with the shirt?','It is too small.|It is dirty.|It is the wrong color.|It is too expensive.','Người đàn ông nói `it\'s too small`.'],['What will the man probably do next?','Try on a white shirt|Get a refund|Look for his receipt|Buy a blue shirt','Áo xanh không có cỡ, anh đồng ý thử áo trắng.']]},
{t:'Chuẩn bị cuộc họp',lines:[['W','Tom, are you ready for the meeting with our client tomorrow?','Tom, anh sẵn sàng cho buổi gặp khách ngày mai chưa?'],['M','Almost. I finished the presentation, but I still need the sales numbers.','Gần xong. Tôi làm xong bài thuyết trình rồi nhưng vẫn cần số liệu bán hàng.'],['W','Linda has them. She\'s in the accounting department.','Linda có đó. Cô ấy ở phòng kế toán.'],['M','Great, I\'ll email her right now. What time does the client arrive?','Tuyệt, tôi email cho cô ấy ngay. Mấy giờ khách đến?'],['W','At nine thirty. Let\'s meet in the lobby at nine.','Chín giờ rưỡi. Mình gặp nhau ở sảnh lúc chín giờ nhé.']],
 q:[['What does the man need?','Sales numbers|A new computer|A meeting room|Some office supplies','Anh nói `I still need the sales numbers`.'],['Who is Linda?','A coworker|A client|A receptionist|A customer','Linda làm ở phòng kế toán cùng công ty nên là đồng nghiệp.'],['What time will the speakers meet in the lobby?','At 9:00|At 9:30|At 10:00|At 8:30','9:30 là giờ khách đến, còn hai người gặp nhau lúc 9:00.']]},
{t:'Hỏi đường tới nhà ga',test:1,lines:[['W','Excuse me, how do I get to the train station?','Xin lỗi, đến nhà ga đi đường nào ạ?'],['M','Go straight and turn left at the bank. It takes about ten minutes on foot.','Đi thẳng rồi rẽ trái ở ngân hàng. Đi bộ khoảng mười phút.'],['W','Oh, my train leaves in fifteen minutes, and my luggage is heavy.','Ôi, mười lăm phút nữa tàu chạy, mà hành lý của tôi nặng quá.'],['M','Then you should take a taxi. There\'s a taxi stand in front of that hotel.','Vậy chị nên đi taxi. Có bến taxi trước khách sạn kia.'],['W','Thank you so much. I\'ll do that.','Cảm ơn anh nhiều. Tôi sẽ làm vậy.']],
 q:[['Where does the woman want to go?','To the train station|To the bank|To a hotel|To the airport','Câu đầu: `how do I get to the train station`.'],['What does the woman say about her luggage?','It is heavy.|It is lost.|It is at the hotel.|It is new.','Chị nói `my luggage is heavy`.'],['What will the woman do next?','Take a taxi|Walk to the station|Check in at a hotel|Buy a map','`I\'ll do that` nghĩa là làm theo lời khuyên đi taxi.']]}
];
const P4 = [
{t:'Thông báo trong cửa hàng',lines:[['W','Attention, shoppers. Our store will close in fifteen minutes.','Quý khách chú ý. Cửa hàng sẽ đóng cửa sau mười lăm phút nữa.'],['W','Please bring your items to the front counter now.','Vui lòng mang hàng đến quầy phía trước ngay bây giờ.'],['W','Don\'t forget, all fruit and vegetables are twenty percent off tomorrow.','Đừng quên, ngày mai tất cả trái cây và rau củ giảm hai mươi phần trăm.'],['W','We open at eight in the morning. Thank you for shopping with us.','Chúng tôi mở cửa lúc tám giờ sáng. Cảm ơn quý khách.']],
 q:[['Where is this announcement taking place?','In a supermarket|In a train station|In a library|In a restaurant','Từ khóa: `shoppers`, `fruit and vegetables`.'],['What are listeners asked to do?','Go to the front counter|Leave their bags|Show their tickets|Wait outside','`Please bring your items to the front counter`.'],['What will happen tomorrow?','Some items will be cheaper.|The store will be closed.|A new store will open.|There will be free drinks.','`Twenty percent off` nghĩa là rẻ hơn.']]},
{t:'Lời nhắn thoại',lines:[['M','Hello, Ms. Brown. This is Kevin from City Dental Clinic.','Chào cô Brown. Tôi là Kevin ở phòng khám nha khoa City.'],['M','I\'m calling about your appointment on Tuesday at three.','Tôi gọi về lịch hẹn của cô lúc ba giờ thứ Ba.'],['M','I\'m sorry, but the doctor will be away that day. Can you come on Wednesday at the same time?','Rất tiếc, hôm đó bác sĩ đi vắng. Cô đến vào thứ Tư cùng giờ được không?'],['M','Please call us back at 555-0142. Thank you.','Vui lòng gọi lại cho chúng tôi số 555-0142. Cảm ơn cô.']],
 q:[['Where does the speaker work?','At a dental clinic|At a bank|At a school|At a travel agency','Câu đầu giới thiệu `City Dental Clinic`.'],['What is the problem?','The doctor will be away.|The clinic is moving.|The bill is wrong.|The phone is broken.','`The doctor will be away that day`.'],['What is Ms. Brown asked to do?','Return a call|Send an email|Pay a bill|Come on Tuesday','`Please call us back` được diễn đạt lại thành `return a call`.']]},
{t:'Hướng dẫn viên du lịch',lines:[['W','Good morning, everyone, and welcome to the Lakeside Museum tour. My name is Anna.','Chào buổi sáng, chào mừng đến với chuyến tham quan bảo tàng Lakeside. Tôi là Anna.'],['W','The tour takes one hour. First, we will see the paintings on the second floor.','Chuyến tham quan dài một tiếng. Đầu tiên chúng ta xem tranh ở tầng hai.'],['W','You may take photos, but please don\'t touch anything.','Bạn được chụp ảnh nhưng xin đừng chạm vào hiện vật.'],['W','After the tour, you can visit our gift shop next to the entrance.','Sau đó bạn có thể ghé cửa hàng lưu niệm cạnh lối vào.']],
 q:[['Who most likely is the speaker?','A tour guide|A painter|A bus driver|A shop owner','`Welcome to the ... tour` cho biết đây là hướng dẫn viên.'],['How long is the tour?','One hour|Two hours|Thirty minutes|Half a day','`The tour takes one hour`.'],['What are listeners told not to do?','Touch things|Take photos|Visit the shop|Go upstairs','`Please don\'t touch anything`. Chụp ảnh thì được phép.']]},
{t:'Thông báo ở sân bay',test:1,lines:[['M','Good afternoon, passengers. This is an announcement for Flight 27 to Singapore.','Chào buổi chiều quý khách. Đây là thông báo cho chuyến bay 27 đi Singapore.'],['M','Because of bad weather, the flight will leave one hour late, at four thirty.','Vì thời tiết xấu, chuyến bay sẽ khởi hành trễ một tiếng, lúc bốn giờ rưỡi.'],['M','The gate has also changed. Please go to gate twelve, not gate two.','Cổng cũng đã đổi. Vui lòng đến cổng 12, không phải cổng 2.'],['M','Free drinks are available near the gate. We are sorry for the delay.','Có nước uống miễn phí gần cổng. Chúng tôi xin lỗi vì sự chậm trễ.']],
 q:[['Why is the flight late?','The weather is bad.|The plane needs repairs.|The pilot is sick.|The airport is busy.','`Because of bad weather`.'],['What time will the flight leave?','At 4:30|At 3:30|At 12:00|At 2:00','Trễ một tiếng, khởi hành lúc `four thirty`.'],['What can passengers get for free?','Drinks|Magazines|Tickets|A hotel room','`Free drinks are available`.']]}
];

// Part 5: [câu, 'đúng|sai|sai|sai', giải thích, dịch]
const P5 = [
['Ms. Lopez ___ to work by train every day.','goes|go|going|gone','Thói quen, chủ ngữ số ít nên động từ thêm -es.','Cô Lopez đi làm bằng tàu mỗi ngày.'],
['Please ___ the door when you leave.','close|closes|closing|closed','Câu mệnh lệnh sau `please` dùng động từ nguyên mẫu.','Vui lòng đóng cửa khi bạn rời đi.'],
['The meeting will begin ___ 10 a.m.','at|on|in|to','Giờ dùng `at`.','Cuộc họp sẽ bắt đầu lúc 10 giờ sáng.'],
['Mr. Kim forgot ___ passport at the hotel.','his|he|him|himself','Trước danh từ `passport` cần tính từ sở hữu.','Ông Kim để quên hộ chiếu ở khách sạn.'],
['There are five ___ in the marketing team.','employees|employee|employ|employing','Sau `five` cần danh từ số nhiều.','Có năm nhân viên trong nhóm tiếp thị.'],
['The new office is much ___ than the old one.','larger|large|largest|largely','Có `than` nên dùng so sánh hơn.','Văn phòng mới rộng hơn nhiều so với văn phòng cũ.'],
['We ___ the package last Tuesday.','received|receive|receiving|will receive','`Last Tuesday` là quá khứ.','Chúng tôi nhận gói hàng thứ Ba tuần trước.'],
['The hotel offers ___ breakfast to all guests.','free|freely|freedom|frees','Trước danh từ `breakfast` cần tính từ.','Khách sạn phục vụ bữa sáng miễn phí cho mọi khách.'],
['Employees must ___ their ID cards at all times.','wear|wears|wearing|wore','Sau `must` là động từ nguyên mẫu.','Nhân viên phải luôn đeo thẻ.'],
['The train was late ___ the heavy snow.','because of|because|although|so','Phía sau là cụm danh từ.','Tàu trễ vì tuyết rơi dày.'],
['She speaks English very ___.','well|good|better|best','Bổ nghĩa cho động từ `speaks` cần trạng từ, `well` là trạng từ của `good`.','Cô ấy nói tiếng Anh rất tốt.'],
['The store is open every day ___ Monday.','except|between|during|along','`Except` là "ngoại trừ".','Cửa hàng mở cửa mỗi ngày trừ thứ Hai.'],
['The report ___ by the accountant yesterday.','was checked|checked|checks|is checking','Bị động quá khứ, có `by`.','Báo cáo đã được kế toán kiểm tra hôm qua.'],
['Please contact us if you have more ___.','questions|question|questioning|questioned','`More` + danh từ đếm được số nhiều.','Vui lòng liên hệ nếu bạn có thêm câu hỏi.'],
['Mr. Chen has worked here ___ 2019.','since|for|during|by','Mốc bắt đầu dùng `since`.','Ông Chen làm việc ở đây từ năm 2019.'],
['The manager asked everyone ___ on time.','to arrive|arrive|arriving|arrived','`Ask` + người + to + V.','Quản lý yêu cầu mọi người đến đúng giờ.'],
['Our products are sold ___ online and in stores.','both|either|neither|each','Đi cặp `both ... and`.','Sản phẩm của chúng tôi được bán cả trên mạng lẫn tại cửa hàng.'],
['The ___ of the new bridge took two years.','construction|construct|constructive|constructed','Sau `the`, trước `of` cần danh từ.','Việc xây cây cầu mới mất hai năm.'],
['Customers ___ order online will get a discount.','who|which|whose|where','Chỉ người, làm chủ ngữ của `order`.','Khách đặt hàng trên mạng sẽ được giảm giá.'],
['Please send your application ___ May 31.','by|until|in|at','Hạn chót dùng `by`.','Vui lòng gửi đơn muộn nhất ngày 31 tháng Năm.'],
['The staff was very ___ and answered all my questions.','helpful|help|helpfully|helped','Sau `was very` cần tính từ. `Staff` đi với `was` theo tiếng Anh Mỹ, còn tiếng Anh Anh hay dùng `were`.','Nhân viên rất nhiệt tình và trả lời mọi câu hỏi của tôi.'],
['I look forward to ___ you next week.','seeing|see|saw|seen','`Look forward to` đi với V-ing.','Tôi mong gặp bạn tuần tới.'],
['One of the computers ___ not working today.','is|are|were|be','`One of` + số nhiều đi với động từ số ít.','Một trong các máy tính hôm nay không hoạt động.'],
['The restaurant is ___ located near the station.','conveniently|convenient|convenience|conveniences','Bổ nghĩa cho `located` cần trạng từ.','Nhà hàng nằm ở vị trí thuận tiện gần nhà ga.'],
['We need to order more office ___.','supplies|discounts|positions|flights','Câu từ vựng: `office supplies` là văn phòng phẩm.','Chúng ta cần đặt thêm văn phòng phẩm.'],
['If the item is damaged, you can ask for a ___.','refund|salary|deadline|gate','Câu từ vựng: hàng hư thì xin hoàn tiền.','Nếu hàng bị hư, bạn có thể yêu cầu hoàn tiền.'],
['Ms. Park was ___ to sales manager last month.','promoted|delivered|reserved|installed','Câu từ vựng: `promoted to` là được thăng chức lên.','Cô Park được thăng chức quản lý kinh doanh tháng trước.'],
['The conference was ___ because the speaker was ill.','postponed|purchased|employed|attached','Câu từ vựng: `postponed` là bị hoãn.','Hội nghị bị hoãn vì diễn giả ốm.'],
['___ the price was high, she bought the coat.','Although|Because|Despite|So','Phía sau là một câu, nghĩa "mặc dù".','Mặc dù giá cao, cô ấy vẫn mua chiếc áo khoác.'],
['All visitors should ___ at the front desk.','register|registration|registered|registering','Sau `should` là động từ nguyên mẫu.','Mọi khách nên đăng ký ở quầy lễ tân.'],
['Mr. Silva ___ an email to the client this morning.','sent|sending|send|sends to','Việc đã xong sáng nay, quá khứ đơn.','Ông Silva đã gửi email cho khách sáng nay.'],
['The documents are ___ the top shelf.','on|at|to|of','Trên bề mặt dùng `on`.','Tài liệu ở trên kệ trên cùng.'],
['This is the most ___ restaurant in town.','popular|popularly|popularity|more popular','`The most` + tính từ dài.','Đây là nhà hàng được ưa thích nhất thị trấn.'],
['They are planning ___ a new branch in Da Nang.','to open|opening|opened|open','`Plan` đi với to + V.','Họ dự định mở chi nhánh mới ở Đà Nẵng.'],
['Lunch ___ in the cafeteria from noon to two.','is served|serves|serving|are serving','Bữa trưa được phục vụ, bị động.','Bữa trưa được phục vụ tại căng tin từ 12 đến 2 giờ.'],
['We are looking for a person with good computer ___.','skills|receipts|menus|floors','Câu từ vựng: `computer skills` là kỹ năng máy tính.','Chúng tôi tìm người có kỹ năng máy tính tốt.'],
['The sign was written ___ in three languages.','clearly|clear|clearer|clearness','Bổ nghĩa cho động từ `written` cần trạng từ.','Tấm biển được viết rõ ràng bằng ba thứ tiếng.'],
['Neither the manager ___ the assistant was in the office.','nor|or|and|but','Đi cặp `neither ... nor`.','Cả quản lý lẫn trợ lý đều không có ở văn phòng.']
];

// Part 6: [[1]] ... [[4]] là chỗ trống; q: [đáp án, giải thích]
const P6 = [
{kind:'Email',t:'Xác nhận đơn hàng',text:`To: Ms. Nguyen
Subject: Your order

Dear Ms. Nguyen,

Thank you for [[1]] with Sunny Books. We received your order this morning. Your books will be [[2]] tomorrow, and they should arrive within three days. [[3]]

If you have any questions, please [[4]] us at any time.

Best regards,
Sunny Books`,vi:'Cảm ơn chị đã mua sắm tại Sunny Books. Chúng tôi đã nhận đơn hàng sáng nay. Sách sẽ được gửi đi ngày mai và sẽ đến trong vòng ba ngày. Chị sẽ nhận email có mã theo dõi. Nếu có câu hỏi, vui lòng liên hệ bất cứ lúc nào.',
 q:[['shopping|shop|shopped|to shop','Sau giới từ `for` là V-ing.'],['shipped|ship|shipping|shipment','`Will be` + V3: sách sẽ được gửi đi.'],['You will get an email with a tracking number.|We are looking for a new manager.|The restaurant opens at ten.|Our meeting was very long.','Đoạn đang nói về giao hàng, nên câu về mã theo dõi là hợp ý.'],['contact|contacts|contacting|contacted','Sau `please` là động từ nguyên mẫu.']]},
{kind:'Thông báo nội bộ',t:'Sửa thang máy',text:`To: All staff
Subject: Elevator repairs

The elevator in our building [[1]] repaired this Saturday. The work will start at 8 a.m. and finish at about 4 p.m. [[2]] this time, please use the stairs.

[[3]] If you need to move heavy boxes, please do it [[4]] Friday afternoon.

Thank you for your understanding.`,vi:'Thang máy trong tòa nhà sẽ được sửa thứ Bảy này. Công việc bắt đầu lúc 8 giờ sáng và xong khoảng 4 giờ chiều. Trong thời gian này, vui lòng đi cầu thang bộ. Chúng tôi biết điều này có thể gây bất tiện. Nếu cần chuyển thùng nặng, vui lòng làm trước chiều thứ Sáu.',
 q:[['will be|was|has been|to be','`This Saturday` ở tương lai, bị động là `will be` + V3.'],['During|While|Because|Although','Phía sau là danh từ `this time`.'],['We know this may be difficult for some of you.|The new menu looks delicious.|Please buy your ticket online.|She has worked here for ten years.','Câu này nối ý xin thông cảm vì mất thang máy.'],['before|between|among|above','Chuyển đồ trước khi thang máy ngừng.']]},
{kind:'Thư mời',t:'Mời dự sự kiện',test:1,text:`Dear Mr. Adams,

We would like to [[1]] you to the opening of our new store on June 12. The event will start at 6 p.m. Our manager will give a short speech, and there will be free food and drinks. [[2]], all guests will receive a small gift.

[[3]] Please let us know [[4]] June 5 if you can come.

Sincerely,
Emma Reed`,vi:'Chúng tôi muốn mời ông đến lễ khai trương cửa hàng mới ngày 12 tháng 6. Sự kiện bắt đầu lúc 6 giờ tối. Quản lý sẽ phát biểu ngắn, có đồ ăn thức uống miễn phí. Ngoài ra, mọi khách đều nhận một món quà nhỏ. Chúng tôi hy vọng được gặp ông ở đó. Vui lòng báo trước ngày 5 tháng 6 nếu ông đến được.',
 q:[['invite|invitation|inviting|invited','`Would like to` + động từ nguyên mẫu.'],['In addition|However|For example|Instead','Thêm một ý cùng hướng: ngoài ra.'],['We hope to see you there.|The store closed last year.|Your order is not ready.|It was a long flight.','Hợp với thư mời.'],['by|since|until|for','Hạn chót dùng `by`.']]}
];

// Part 7
const P7 = [
{kind:'Tờ thông báo',t:'Giờ mở cửa thư viện',text:`GREEN CITY LIBRARY

Monday to Friday: 8 a.m. – 8 p.m.
Saturday: 9 a.m. – 5 p.m.
Sunday: Closed

The library will be closed on Friday, April 30, for a holiday.
You can return books at any time in the blue box next to the front door.`,vi:'Thư viện Green City. Thứ Hai đến thứ Sáu: 8 giờ sáng đến 8 giờ tối. Thứ Bảy: 9 giờ sáng đến 5 giờ chiều. Chủ nhật đóng cửa. Thư viện nghỉ lễ thứ Sáu 30 tháng 4. Bạn có thể trả sách bất cứ lúc nào vào thùng xanh cạnh cửa chính.',
 q:[['What time does the library close on Saturday?','At 5 p.m.|At 8 p.m.|At 9 a.m.|It is closed all day.','Dòng `Saturday: 9 a.m. – 5 p.m.`'],['Why will the library be closed on April 30?','It is a holiday.|It is being repaired.|It is moving.|There is an event.','`Closed ... for a holiday`.'],['Where can people return books when the library is closed?','In a box near the door|At the post office|On the second floor|At the front desk','`The blue box next to the front door`.']]},
{kind:'Quảng cáo',t:'Tuyển nhân viên quán cà phê',text:`HELP WANTED – Happy Cup Cafe

We are looking for a part-time waiter or waitress for our cafe on King Street.

• Work on weekends, 7 a.m. to 1 p.m.
• No experience needed. We will train you.
• Free lunch every working day

To apply, send your resume to jobs@happycup.example before March 15.`,vi:'Quán Happy Cup cần người phục vụ bán thời gian ở đường King. Làm cuối tuần từ 7 giờ sáng đến 1 giờ chiều. Không cần kinh nghiệm, quán sẽ đào tạo. Miễn phí bữa trưa mỗi ngày làm. Để ứng tuyển, gửi sơ yếu lý lịch đến email trước ngày 15 tháng 3.',
 q:[['What job is advertised?','A waiter at a cafe|A cook at a hotel|A driver|A teacher','`Looking for a part-time waiter or waitress`.'],['What will workers receive?','Free lunch|A uniform|A free phone|A company car','Dòng `Free lunch every working day`.'],['How can people apply?','By sending an email|By calling the cafe|By visiting the cafe|By filling out a form online','`Send your resume to` + địa chỉ email.']]},
{kind:'Tin nhắn',t:'Trễ xe buýt',text:`Mai (8:42 a.m.)
Hi Ben. My bus is stuck in traffic. I'll be about 20 minutes late.

Ben (8:44 a.m.)
No problem. The client isn't here yet.

Mai (8:45 a.m.)
Great. Could you print the contract for me? It's in the shared folder.

Ben (8:46 a.m.)
Sure thing. I'll make three copies.`,vi:'Mai: Chào Ben. Xe buýt của mình kẹt đường, mình trễ khoảng 20 phút. Ben: Không sao, khách chưa đến. Mai: Tốt quá. Bạn in hợp đồng giúp mình nhé? Nó ở thư mục chung. Ben: Được chứ, mình in ba bản.',
 q:[['Why is Mai late?','There is a lot of traffic.|She missed her bus.|She is sick.|She is with a client.','`My bus is stuck in traffic`.'],['What does Mai ask Ben to do?','Print a document|Call the client|Buy some folders|Sign the contract','`Could you print the contract for me?`'],['At 8:46 a.m., what does Ben mean when he writes, "Sure thing"?','He will help Mai.|He is certain about the time.|He found a folder.|He has met the client.','`Sure thing` là cách nói "được chứ", đồng ý giúp.']]},
{kind:'Email',t:'Đổi lịch hẹn',text:`From: Laura Hill
To: Daniel Cho
Subject: Tuesday meeting

Hi Daniel,

I'm sorry, but I can't meet on Tuesday. I have to go to our Busan office that day because a colleague is ill. Are you free on Thursday at 2 p.m.? We can use Meeting Room B because Room A is being painted.

Also, please bring the new product samples. I want to show them to the sales team.

Thanks,
Laura`,vi:'Chào Daniel. Rất tiếc tôi không gặp được vào thứ Ba. Hôm đó tôi phải đến văn phòng Busan vì một đồng nghiệp bị ốm. Anh rảnh 2 giờ chiều thứ Năm không? Ta có thể dùng phòng họp B vì phòng A đang sơn. Nhớ mang mẫu sản phẩm mới, tôi muốn cho nhóm kinh doanh xem.',
 q:[['Why did Laura write the email?','To change a meeting day|To invite Daniel to lunch|To introduce a colleague|To order samples','Chị không gặp được thứ Ba và đề nghị thứ Năm.'],['Why can\'t they use Room A?','It is being painted.|It is too small.|Another team is using it.|It is in Busan.','`Room A is being painted`.'],['What should Daniel bring?','Product samples|A contract|Some paint|A train ticket','`Please bring the new product samples`.']]},
{kind:'Quảng cáo',t:'Giảm giá cửa hàng điện máy',test:1,text:`TECH WORLD – SUMMER SALE
July 1 – July 7

• All printers: 30% off
• Laptops: 10% off
• Buy any phone and get a free phone case

Tech World members receive an extra 5% off. Membership is free. Sign up at any store.

Sale prices are for in-store purchases only.`,vi:'Tech World giảm giá mùa hè từ 1 đến 7 tháng 7. Máy in giảm 30%, laptop giảm 10%, mua điện thoại tặng ốp lưng. Hội viên giảm thêm 5%. Đăng ký hội viên miễn phí tại cửa hàng. Giá giảm chỉ áp dụng khi mua tại cửa hàng.',
 q:[['How long is the sale?','One week|One day|Two weeks|One month','Từ 1 đến 7 tháng 7 là một tuần.'],['What do customers get when they buy a phone?','A free case|A 30% discount|A free printer|A membership card','`Get a free phone case`.'],['What is true about the sale?','It is not for online orders.|It is only for members.|Laptops are 30% off.|Membership costs money.','`For in-store purchases only`, tức là không áp dụng trên mạng.']]},
{kind:'Bài báo ngắn',t:'Tiệm bánh mở chi nhánh',test:1,text:`LOCAL BAKERY OPENS SECOND SHOP

Rose Bakery opened its second shop on Park Avenue last Saturday. The owner, Helen Rose, started the business ten years ago with only two employees. Today, the bakery has twenty-five workers.

"Many customers told us that our first shop was too small," Ms. Rose said. "The new one has forty seats, so people can sit and enjoy their coffee."

The bakery is famous for its lemon cake.`,vi:'Tiệm bánh Rose mở cửa hàng thứ hai trên đại lộ Park thứ Bảy tuần trước. Chủ tiệm Helen Rose bắt đầu kinh doanh mười năm trước với chỉ hai nhân viên. Nay tiệm có 25 người. "Nhiều khách nói cửa hàng đầu quá nhỏ. Cửa hàng mới có 40 chỗ ngồi để mọi người thưởng thức cà phê." Tiệm nổi tiếng với bánh chanh.',
 q:[['What is the article mainly about?','A new shop|A cake recipe|A job opening|A street festival','Tiêu đề nói mở cửa hàng thứ hai.'],['How many workers does the bakery have now?','25|2|10|40','`Twenty-five workers`. 2 là lúc mới mở, 40 là số chỗ ngồi.'],['What did customers say about the first shop?','It was too small.|It was too expensive.|It was hard to find.|It was noisy.','`Our first shop was too small`.']]}
];
