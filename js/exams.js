// Câu hỏi riêng cho 12 đề thi hằng tuần, nối tiếp vào P1–P7 (không trùng bài luyện và đề mini).
// Tuần k dùng: 2 câu P1, 4 câu P2, một bài P3 (tuần lẻ) hoặc P4 (tuần chẵn), 6 câu P5, một bài P6 (từ tuần 7), một bài P7.
const EXAM0 = {p1: P1.length, p2: P2.length, p3: P3.length, p4: P4.length, p5: P5.length, p6: P6.length, p7: P7.length};
const pic = (img, o, vi, ex) => ({img, o: o.split('|'), vi, ex});
P1.push(
/*1*/ pic('reading','The cat is reading a book.|The cat is writing a letter.|The cat is buying a book.|The cat is standing by the door.','Con mèo đang đọc sách.','Có quyển sách trong tranh nhưng hành động là đọc (reading), không phải mua (buying).'),
pic('phone','The rabbit is talking on the phone.|The rabbit is taking a photo.|The rabbit is opening a box.|The rabbit is drinking water.','Con thỏ đang nói chuyện điện thoại.','`Phone` và `photo` nghe na ná nhau.'),
/*2*/ pic('cook','The frog is cooking in the kitchen.|The frog is washing the dishes.|The frog is eating at a table.|The frog is looking out the window.','Con ếch đang nấu ăn trong bếp.','`Cooking` là đang nấu. Trong tranh có nồi trên bếp.'),
pic('laptop','There is a clock on the wall.|There is a cat under the table.|There are two computers on the desk.|There is a lamp on the desk.','Có một cái đồng hồ trên tường.','Câu tả đồ vật: chỉ có một máy tính và không có đèn.'),
/*3*/ pic('carry','The bear is carrying a box.|The bear is opening a box.|The bear is sitting on a box.|The bear is paying for a box.','Con gấu đang bê một cái thùng.','`Carry` là mang, bê.'),
pic('paint','The chick is painting a fence.|The chick is climbing a fence.|The chick is planting flowers.|The chick is closing a door.','Gà con đang sơn hàng rào.','`Painting` (sơn) và `planting` (trồng) nghe gần giống nhau.'),
/*4*/ pic('cart','There is some fruit in the cart.|There are some clothes in the cart.|The cart is empty.|The cart is in front of a house.','Có một ít trái cây trong xe đẩy.','Xe có trái cây nên không trống (empty).'),
pic('plants','There are three plants in pots.|There are three birds in a tree.|The plants are on a shelf.|The rabbit is carrying a pot.','Có ba cái cây trong chậu.','Cây đặt dưới đất, không ở trên kệ.'),
/*5*/ pic('bus','They are standing side by side.|They are sitting on a bench.|They are running in the rain.|They are getting out of a car.','Họ đang đứng cạnh nhau.','`Side by side` là cạnh nhau. Trời mưa nhưng họ đứng, không chạy.'),
pic('table','There is a flower on the table.|There is a menu on the wall.|The chairs are on the table.|The cups are on the floor.','Có một bông hoa trên bàn.','Chú ý giới từ: `on the table`, `on the wall`, `on the floor`.'),
/*6*/ pic('present','The penguin is pointing at a chart.|The penguin is turning off a light.|The penguin is painting a picture.|The penguin is moving a desk.','Chim cánh cụt đang chỉ vào biểu đồ.','`Point at` là chỉ vào. `Pointing` và `painting` nghe gần giống nhau.'),
pic('reading','There is a lamp next to the sofa.|There is a dog on the sofa.|Some books are on the floor.|The cat is sleeping on a bed.','Có một cái đèn cạnh ghế sofa.','`Next to` là bên cạnh. Con mèo đang thức và ngồi trên sofa.'),
/*7*/ pic('coffee','The bear is holding a coffee pot.|The bear is cleaning a shelf.|The bear is ordering coffee.|The bear is putting on a hat.','Con gấu đang cầm bình cà phê.','`Coffee pot` là bình cà phê. Gấu đang rót chứ không gọi món.'),
pic('carry','Some boxes are stacked on the floor.|Some boxes are being opened.|The bear is loading a truck.|The shelves are full of books.','Vài cái thùng được xếp chồng trên sàn.','`Stacked` là được xếp chồng lên nhau, từ rất hay gặp ở Part 1.'),
/*8*/ pic('bike','There are trees along the path.|The bicycle is parked next to a tree.|The frog is walking on the path.|Some people are sitting under a tree.','Có cây dọc theo con đường.','`Along` là dọc theo. Xe đang chạy nên không phải `parked`.'),
pic('cook','Some vegetables are on the counter.|Some vegetables are being washed.|The pot is in the sink.|The frog is opening the refrigerator.','Có một ít rau củ trên mặt bếp.','`Being washed` là đang được rửa, trong tranh không ai rửa rau.'),
/*9*/ pic('shelf','A plant has been placed on a shelf.|The books are being moved.|The shelves are empty.|A picture is hanging above the shelves.','Một chậu cây đã được đặt trên kệ.','`Has been placed` tả kết quả đã xong, không cần có người trong tranh.'),
pic('laptop','A cup has been left on the desk.|The window is being cleaned.|The laptop is being repaired.|The desk is covered with papers.','Một cái tách được để trên bàn.','`Has been left` là đã được để lại. Các câu `is being` cần có người đang làm.'),
/*10*/ pic('phone','The rabbit is holding a phone to its ear.|The rabbit is putting a phone in a bag.|The rabbit is looking for a phone.|The rabbit is writing on a board.','Con thỏ đang áp điện thoại vào tai.','Cả ba câu đầu đều có `phone`, phải nghe kỹ động từ.'),
pic('table','A picture is hanging on the wall.|A picture is being painted.|The table is being cleared.|They are leaving the room.','Có một bức tranh treo trên tường.','`Is hanging` là đang được treo sẵn.'),
/*11*/ pic('paint','The fence is being painted.|The fence has fallen down.|The fence is being built.|Some paint is being sold.','Hàng rào đang được sơn.','`Is being painted` đúng vì có người đang sơn.'),
pic('bus','They are holding umbrellas.|They are folding their umbrellas.|They are boarding a bus.|They are buying tickets.','Họ đang cầm ô.','`Holding` (cầm) và `folding` (gấp) nghe gần giống nhau.'),
/*12*/ pic('present','A presentation is being given.|The screen has been turned off.|The penguin is handing out papers.|The penguin is leaving the room.','Một bài thuyết trình đang diễn ra.','`Give a presentation` là thuyết trình, ở đây dùng dạng bị động.'),
pic('cart','A shopper is pushing a cart past some shelves.|A shopper is paying at the counter.|Some shelves are being painted.|The items are being put into a bag.','Một khách mua hàng đang đẩy xe qua các kệ.','`Past` là đi ngang qua. `Shopper` là người đi mua hàng.')
);
P2.push(
/*1*/ ['What is your name?','I\'m Linda.|It\'s Monday.|She\'s my friend.','Hỏi tên thì trả lời tên.','Bạn tên gì? Mình là Linda.'],
['How are you today?','I\'m fine, thank you.|I\'m a teacher.|Today is Friday.','Câu hỏi thăm sức khỏe.','Hôm nay bạn khỏe không? Mình khỏe, cảm ơn.'],
['Where are you from?','I\'m from Vietnam.|I\'m twenty years old.|For two weeks.','`Where are you from` hỏi quê quán.','Bạn đến từ đâu? Mình đến từ Việt Nam.'],
['Is today Tuesday?','No, it\'s Wednesday.|Yes, two days.|At ten o\'clock.','Câu hỏi Yes hoặc No về thứ trong tuần.','Hôm nay là thứ Ba à? Không, thứ Tư.'],
/*2*/ ['Is this your key?','Yes, it is. Thank you.|It\'s at three.|She\'s in the kitchen.','Câu hỏi với to be.','Đây là chìa khóa của bạn à? Đúng rồi, cảm ơn.'],
['Who is that woman?','She\'s my sister.|It\'s a window.|In the living room.','`Who` hỏi người. `Woman` và `window` nghe na ná.','Người phụ nữ kia là ai? Chị mình đó.'],
['Where are my glasses?','On the table.|They\'re new.|Two glasses of water.','`Where` hỏi nơi chốn. `Glasses` vừa là kính vừa là cái ly.','Kính của mình đâu? Trên bàn.'],
['Are your parents at home?','No, they\'re at work.|Yes, it\'s a big house.|My home is near here.','Câu hỏi Yes hoặc No về người.','Bố mẹ bạn có nhà không? Không, họ đi làm.'],
/*3*/ ['Do you study English every day?','Yes, in the evening.|He\'s a student.|It\'s an English book.','Câu hỏi với `do`.','Bạn học tiếng Anh mỗi ngày à? Ừ, buổi tối.'],
['How much is this pen?','Two dollars.|Ten people.|It\'s open.','`How much` hỏi giá.','Cây bút này bao nhiêu? Hai đô.'],
['What time do you get up?','At six thirty.|By bus.|I\'m up here.','`What time` hỏi giờ.','Bạn dậy lúc mấy giờ? Sáu giờ rưỡi.'],
['Does he work on Saturday?','No, only on weekdays.|He walks fast.|It works well.','`Work` và `walk` nghe gần giống nhau.','Anh ấy có làm thứ Bảy không? Không, chỉ ngày thường.'],
/*4*/ ['Are you ready to order?','Yes, I\'d like the fish.|The order is late.|I read it yesterday.','Phục vụ hỏi khách gọi món. `Ready` và `read` là bẫy âm.','Quý khách gọi món chưa? Vâng, cho tôi món cá.'],
['What are you doing?','I\'m writing an email.|I\'m fine, thanks.|He does it well.','Hỏi việc đang làm, trả lời bằng -ing.','Bạn đang làm gì? Mình đang viết email.'],
['Is there any coffee left?','Yes, a little.|Turn left here.|It\'s a coffee shop.','`Left` ở đây là "còn lại", không phải bên trái.','Còn cà phê không? Còn một ít.'],
['How was your lunch?','It was delicious.|At twelve thirty.|With my boss.','`How was` hỏi cảm nhận.','Bữa trưa thế nào? Ngon lắm.'],
/*5*/ ['How do I get to the station?','Turn right at the corner.|It takes money.|The train is new.','Hỏi đường đi.','Đến nhà ga đi đường nào? Rẽ phải ở góc đường.'],
['Which floor is the office on?','The fifth floor.|The door is open.|Yes, it\'s official.','`Floor` và `door` là bẫy âm.','Văn phòng ở tầng mấy? Tầng năm.'],
['Why are you late?','The traffic was heavy.|At nine o\'clock.|See you later.','`Why` hỏi lý do, câu trả lời không cần chữ because.','Sao bạn trễ vậy? Đường đông quá.'],
['What does your father do?','He\'s a driver.|He\'s fine.|He\'s doing it now.','`What does he do` là hỏi nghề nghiệp.','Bố bạn làm nghề gì? Bố mình là tài xế.'],
/*6*/ ['Did you call the customer?','Yes, this morning.|It\'s a custom.|I\'ll wear a coat.','Trả lời có kèm mốc thời gian đã qua.','Bạn gọi cho khách chưa? Rồi, sáng nay.'],
['When will the report be ready?','By five o\'clock.|I\'m ready.|On your desk.','`When` hỏi thời gian. `By five` là trước năm giờ.','Khi nào báo cáo xong? Trước năm giờ.'],
['Who used the printer last?','I think Daniel did.|It\'s the last page.|Twenty copies.','`Who` hỏi người.','Ai dùng máy in sau cùng? Hình như là Daniel.'],
['Could you help me move this desk?','Sure, just a minute.|It was very helpful.|A movie ticket.','Lời nhờ. `Move` và `movie` là bẫy âm.','Bạn giúp mình dời cái bàn được không? Được, chờ chút.'],
/*7*/ ['Can we change the meeting to Thursday?','Let me check my schedule.|I need some change.|There were thirty.','Trả lời gián tiếp. `Thursday` và `thirty` là bẫy âm.','Dời họp sang thứ Năm được không? Để tôi xem lịch.'],
['Would you like to try it on?','Yes, where is the fitting room?|It\'s not on yet.|I\'ll try to call.','`Try on` là mặc thử.','Anh muốn mặc thử không? Có, phòng thử đồ ở đâu?'],
['How many people attended the presentation?','About thirty.|For two hours.|It was a nice present.','`Presentation` và `present` (quà) là bẫy âm.','Có bao nhiêu người dự thuyết trình? Khoảng ba mươi.'],
['Is the store having a sale?','Yes, until Sunday.|I like sailing.|It\'s for you.','`Sale` và `sailing` là bẫy âm.','Cửa hàng đang giảm giá à? Ừ, đến Chủ nhật.'],
/*8*/ ['Have you ever been to Japan?','Yes, twice.|I\'m not Japanese.|A plane ticket.','`Have you ever been` hỏi trải nghiệm.','Bạn từng đến Nhật chưa? Rồi, hai lần.'],
['What time does your flight leave?','At six in the evening.|It was a nice flight.|From gate nine.','`What time` hỏi giờ.','Mấy giờ chuyến bay của bạn cất cánh? Sáu giờ tối.'],
['Is breakfast included in the price?','Yes, it\'s free for guests.|I ate it fast.|The prize is a car.','`Price` và `prize` là bẫy âm.','Giá đã gồm bữa sáng chưa? Rồi, miễn phí cho khách.'],
['Which hotel is closer to the airport?','The Star Hotel.|Yes, it\'s closed.|By taxi.','`Closer` (gần hơn) và `closed` (đóng cửa) là bẫy âm.','Khách sạn nào gần sân bay hơn? Khách sạn Star.'],
/*9*/ ['When was the package delivered?','Yesterday afternoon.|To the front desk.|It\'s very heavy.','`When` hỏi thời gian.','Gói hàng được giao khi nào? Chiều hôm qua.'],
['Who is interviewing the applicants?','Ms. Rivera is.|For the sales position.|Next to my office.','`Who` hỏi người.','Ai phỏng vấn các ứng viên? Cô Rivera.'],
['Why was the order canceled?','The item was out of stock.|In alphabetical order.|At the warehouse.','`Order` có hai nghĩa: đơn hàng và thứ tự.','Sao đơn hàng bị hủy? Vì hết hàng.'],
['Has the new assistant been hired yet?','No, we\'re still looking.|It\'s a higher floor.|She assisted me.','`Hired` và `higher` là bẫy âm.','Đã tuyển được trợ lý mới chưa? Chưa, vẫn đang tìm.'],
/*10*/ ['Would you mind closing the window?','Not at all.|It\'s close to here.|Yes, it\'s windy.','`Would you mind` nghĩa là "có phiền không", đồng ý thì nói `Not at all`.','Bạn đóng cửa sổ giúp được không? Được chứ.'],
['How should we advertise the new product?','Maybe on social media.|I\'ll take your advice.|It was produced in May.','`Advertise` và `advice` là bẫy âm.','Mình nên quảng cáo sản phẩm mới thế nào? Có lẽ trên mạng xã hội.'],
['The sales report looks great, doesn\'t it?','Yes, much better than last month.|It\'s on sale now.|I looked for it.','Câu hỏi đuôi trả lời như câu Yes, No.','Báo cáo doanh số đẹp đấy nhỉ? Ừ, tốt hơn tháng trước nhiều.'],
['Should I pay now or when I check out?','Either is fine.|Check the list, please.|Yes, I paid.','Câu hỏi lựa chọn. `Either is fine` là cách nào cũng được.','Tôi trả tiền bây giờ hay lúc trả phòng? Lúc nào cũng được.'],
/*11*/ ['Do you know who signed the contract?','I think Mr. Bell did.|The sign is over there.|Contact me by email.','`Contract` và `contact`, `signed` và `sign` là bẫy âm.','Bạn có biết ai ký hợp đồng không? Hình như ông Bell.'],
['When does the warranty expire?','In two years.|It isn\'t worth it.|At the repair shop.','`When` hỏi thời gian.','Khi nào hết bảo hành? Hai năm nữa.'],
['The machine is making a strange noise.','I\'ll have someone look at it.|He\'s a stranger.|It\'s made of steel.','Câu kể một vấn đề, chọn cách xử lý hợp lý.','Cái máy kêu lạ quá. Tôi sẽ nhờ người xem.'],
['What if it rains on Saturday?','We\'ll hold the event inside.|The train was late.|I did it last Saturday.','`Rains` và `train` là bẫy âm.','Nếu thứ Bảy mưa thì sao? Mình tổ chức bên trong.'],
/*12*/ ['Has everyone received an invitation?','All except the new clients.|Yes, every day.|It\'s an invitation card.','`Everyone` đi với động từ số ít `has`.','Mọi người nhận thiệp mời chưa? Hết rồi, trừ khách mới.'],
['Where will the award ceremony be held?','At the Grand Hotel.|She won an award.|On Friday evening.','`Where` hỏi nơi chốn.','Lễ trao giải tổ chức ở đâu? Khách sạn Grand.'],
['How often should I take this medicine?','Twice a day.|From the pharmacy.|It tastes bad.','`How often` hỏi mức độ thường xuyên.','Tôi nên uống thuốc này bao lâu một lần? Hai lần mỗi ngày.'],
['Aren\'t you going to register for the workshop?','I already did.|It\'s in the shop.|The cash register is broken.','Câu hỏi phủ định, trả lời theo sự thật. `Register` còn nghĩa là máy tính tiền.','Bạn không đăng ký hội thảo à? Mình đăng ký rồi.']
);
P3.push(
/*1*/ {t:'Gặp đồng nghiệp mới',lines:[['M','Good morning. My name is Peter.','Chào buổi sáng. Tôi tên Peter.'],['W','Nice to meet you, Peter. I\'m Anna. Are you new here?','Rất vui được gặp anh. Tôi là Anna. Anh mới vào à?'],['M','Yes, today is my first day.','Vâng, hôm nay là ngày đầu của tôi.'],['W','Welcome! Your desk is next to the window.','Chào mừng anh! Bàn của anh ở cạnh cửa sổ.']],
 q:[['Who is Peter?','A new worker|A teacher|A customer|A doctor','`Today is my first day` cho biết anh mới đi làm.'],['When does the conversation take place?','In the morning|In the afternoon|In the evening|At night','Câu đầu: `Good morning`.'],['Where is Peter\'s desk?','Next to the window|Near the door|In the kitchen|Behind Anna','`Your desk is next to the window`.']]},
/*3*/ {t:'Mua túi',lines:[['W','Excuse me, how much is this bag?','Xin lỗi, cái túi này bao nhiêu tiền?'],['M','It\'s forty dollars.','Bốn mươi đô ạ.'],['W','Oh, that\'s expensive. Do you have a cheap one?','Ôi, đắt quá. Anh có cái nào rẻ không?'],['M','Yes. The blue bag is only fifteen dollars.','Có. Cái túi xanh chỉ mười lăm đô.'],['W','Great. I\'ll buy the blue one.','Hay quá. Tôi mua cái màu xanh.']],
 q:[['What does the woman want to buy?','A bag|A book|A phone|A hat','Câu đầu: `how much is this bag`.'],['How much is the blue bag?','$15|$40|$50|$14','40 đô là giá cái túi đầu tiên.'],['Why doesn\'t the woman buy the first bag?','It is expensive.|It is old.|It is small.|It is blue.','Chị nói `that\'s expensive`.']]},
/*5*/ {t:'Tìm hiệu sách',lines:[['M','Hi. I\'m looking for the City Bookstore. Is it near here?','Chào chị. Tôi tìm hiệu sách City. Nó ở gần đây không?'],['W','Yes. Go to the corner and turn right. It\'s across from the bank.','Có. Anh đi đến góc đường rồi rẽ phải. Nó đối diện ngân hàng.'],['M','Is it open now?','Giờ nó mở cửa không?'],['W','It opens at ten, so you have twenty minutes. There\'s a nice cafe next to it.','Nó mở lúc mười giờ, anh còn hai mươi phút. Cạnh đó có quán cà phê dễ thương.'],['M','Good idea. I\'ll have some coffee first.','Ý hay. Tôi sẽ uống cà phê trước.']],
 q:[['What is the man looking for?','A bookstore|A bank|A school|A bus stop','`I\'m looking for the City Bookstore`.'],['Where is the bookstore?','Across from the bank|Behind the school|Next to the station|On the second floor','`It\'s across from the bank`.'],['What will the man do first?','Have coffee|Buy a book|Go to the bank|Call the store','Câu cuối: `I\'ll have some coffee first`.']]},
/*7*/ {t:'Dời lịch họp',lines:[['W','Mark, the sales meeting is at two today, right?','Mark, họp kinh doanh lúc hai giờ hôm nay phải không?'],['M','Actually, it was postponed until tomorrow morning. The director is still at the airport.','Thật ra nó bị hoãn đến sáng mai. Giám đốc vẫn còn ở sân bay.'],['W','I see. Then I can finish my presentation this afternoon.','Ra vậy. Thế thì chiều nay tôi làm xong bài thuyết trình được.'],['M','Good. Could you also print the agenda for everyone?','Tốt. Chị in luôn chương trình họp cho mọi người nhé?'],['W','No problem.','Không thành vấn đề.']],
 q:[['Why was the meeting postponed?','The director is not in the office.|The room is not available.|The report has an error.|The woman is sick.','Giám đốc còn ở sân bay, tức là không có ở văn phòng.'],['What will the woman do this afternoon?','Finish a presentation|Go to the airport|Meet a client|Buy some paper','`I can finish my presentation this afternoon`.'],['What does the man ask the woman to do?','Print the agenda|Call the director|Reserve a room|Send an email','`Could you also print the agenda`.']]},
/*9*/ {t:'Phỏng vấn xin việc',lines:[['M','Thank you for coming, Ms. Lane. I see you worked in a warehouse before.','Cảm ơn cô đã đến, cô Lane. Tôi thấy trước đây cô làm ở nhà kho.'],['W','Yes, for three years. I was responsible for checking orders.','Vâng, ba năm. Tôi phụ trách kiểm tra đơn hàng.'],['M','That\'s good experience. This position requires some work on weekends. Is that a problem?','Kinh nghiệm tốt đó. Vị trí này cần làm vài ngày cuối tuần. Có vấn đề gì không?'],['W','Not at all. When would I start?','Không sao ạ. Khi nào tôi bắt đầu?'],['M','On the first of May. We will contact you by Friday.','Ngày một tháng Năm. Chúng tôi sẽ liên hệ cô trước thứ Sáu.']],
 q:[['What is the purpose of the conversation?','A job interview|A product order|A staff party|A travel plan','Hỏi kinh nghiệm và vị trí công việc là phỏng vấn.'],['What did the woman do before?','She checked orders.|She drove a truck.|She managed a store.|She trained staff.','`I was responsible for checking orders`.'],['What does the man say about the position?','It includes weekend work.|It pays well.|It is in another city.|It starts today.','`Requires some work on weekends`.']]},
/*11*/ {t:'Sửa máy tính',lines:[['W','Hello, I bought this laptop here last year, and now the battery only lasts one hour.','Chào anh, tôi mua laptop này ở đây năm ngoái, giờ pin chỉ dùng được một tiếng.'],['M','I\'m sorry to hear that. Do you still have the warranty card?','Rất tiếc. Chị còn thẻ bảo hành không?'],['W','Yes, here it is. It doesn\'t expire until December.','Còn, đây ạ. Đến tháng Mười Hai mới hết hạn.'],['M','Then we can replace the battery for free. It will take two days.','Vậy chúng tôi thay pin miễn phí. Mất hai ngày.'],['W','That\'s fine. Please call me when it\'s ready.','Được ạ. Xong thì gọi cho tôi nhé.']],
 q:[['What is the problem?','A battery does not last long.|A screen is broken.|A bill is wrong.|A card has expired.','`The battery only lasts one hour`.'],['Why is the service free?','The laptop is under warranty.|The woman is a member.|There is a sale.|The store made a mistake.','Bảo hành đến tháng Mười Hai mới hết hạn.'],['What does the woman ask the man to do?','Call her|Send an email|Return her money|Deliver the laptop','`Please call me when it\'s ready`.']]}
);
P4.push(
/*2*/ {t:'Giới thiệu căn nhà',lines:[['W','Welcome to my home! Please come in.','Chào mừng đến nhà tôi! Mời vào.'],['W','This is the living room, and the kitchen is on the left.','Đây là phòng khách, còn nhà bếp ở bên trái.'],['W','There are three bedrooms upstairs. My brother\'s room is the small one.','Trên lầu có ba phòng ngủ. Phòng của anh tôi là phòng nhỏ.'],['W','Now, let\'s have some tea in the garden.','Giờ mình ra vườn uống trà nhé.']],
 q:[['Where is the kitchen?','On the left|Upstairs|In the garden|Next to the bedroom','`The kitchen is on the left`.'],['How many bedrooms are there?','Three|Two|Four|One','`Three bedrooms upstairs`.'],['What will they do next?','Have tea|Cook dinner|Clean the house|Go upstairs','Câu cuối: `let\'s have some tea`.']]},
/*4*/ {t:'Món đặc biệt hôm nay',lines:[['M','Good evening, and welcome to Blue Sea Restaurant.','Chào buổi tối, chào mừng đến nhà hàng Blue Sea.'],['M','Tonight\'s special is fresh fish with vegetables. It is twelve dollars.','Món đặc biệt tối nay là cá tươi với rau. Giá mười hai đô.'],['M','There is also free soup with every meal.','Mỗi phần ăn còn kèm súp miễn phí.'],['M','The kitchen is busy now, so please wait about twenty minutes. Thank you.','Bếp đang bận nên xin quý khách chờ khoảng hai mươi phút. Cảm ơn.']],
 q:[['Where are the listeners?','At a restaurant|At a hotel|At a fish market|At a store','Câu đầu có `Restaurant`.'],['What is free?','Soup|Fish|Coffee|Vegetables','`Free soup with every meal`.'],['How long should the listeners wait?','About 20 minutes|About 12 minutes|About 1 hour|About 30 minutes','12 là giá món cá, không phải thời gian.']]},
/*6*/ {t:'Lời nhắn từ đồng nghiệp',lines:[['W','Hi Tom, this is Sarah from the office.','Chào Tom, tôi là Sarah ở văn phòng.'],['W','You left your folder on my desk yesterday.','Hôm qua anh để quên bìa hồ sơ trên bàn tôi.'],['W','I will be in a meeting this morning, but I will be free after eleven.','Sáng nay tôi họp, nhưng sau mười một giờ tôi rảnh.'],['W','Please come to my office to get it. Bye.','Anh ghé văn phòng tôi lấy nhé. Tạm biệt.']],
 q:[['Why is the speaker calling?','Tom left something.|Tom is late.|A meeting was canceled.|A computer is broken.','`You left your folder on my desk`.'],['When will the speaker be free?','After 11:00|Before 9:00|At 10:00|Tomorrow','`Free after eleven`.'],['What should Tom do?','Go to Sarah\'s office|Send an email|Call the client|Buy a folder','`Please come to my office to get it`.']]},
/*8*/ {t:'Thông báo trên tàu',lines:[['M','Good morning, passengers. Welcome aboard the express train to Osaka.','Chào buổi sáng quý khách. Chào mừng lên tàu tốc hành đi Osaka.'],['M','We will arrive at eleven fifteen, ten minutes earlier than usual.','Chúng ta sẽ đến lúc mười một giờ mười lăm, sớm hơn mọi khi mười phút.'],['M','Please put large luggage at the end of the car.','Vui lòng để hành lý lớn ở cuối toa.'],['M','Drinks and snacks are sold in car number five.','Đồ uống và đồ ăn nhẹ được bán ở toa số năm.']],
 q:[['Who is the speaker talking to?','Train passengers|Hotel guests|Bus drivers|Store customers','`Passengers`, `express train`.'],['What does the speaker say about the arrival?','It will be early.|It will be late.|It was canceled.|It is at noon.','`Ten minutes earlier than usual`.'],['What can listeners do in car number five?','Buy drinks|Leave luggage|Change tickets|Sleep','`Drinks and snacks are sold in car number five`.']]},
/*10*/ {t:'Quảng cáo ứng dụng ngân hàng',lines:[['W','Are you tired of waiting in line at the bank? Try the new Easy Bank app.','Bạn mệt vì xếp hàng ở ngân hàng? Hãy thử ứng dụng Easy Bank mới.'],['W','You can check your account and make payments at any time, even at night.','Bạn xem tài khoản và thanh toán bất cứ lúc nào, kể cả ban đêm.'],['W','Open an account before June 30 and receive a twenty-dollar gift.','Mở tài khoản trước ngày 30 tháng 6 để nhận quà hai mươi đô.'],['W','To learn more, visit our website or any Easy Bank office.','Để biết thêm, hãy vào trang web hoặc ghé văn phòng Easy Bank.']],
 q:[['What is being advertised?','A bank app|A new office|A gift shop|A phone','`Try the new Easy Bank app`.'],['What will people get if they open an account before June 30?','A $20 gift|A free phone|A lower tax|A loan','`Receive a twenty-dollar gift`.'],['How can listeners get more information?','By visiting a website|By calling a number|By sending a letter|By watching a video','`Visit our website or any Easy Bank office`.']]},
/*12*/ {t:'Khai mạc sự kiện sức khỏe',lines:[['M','Good morning, everyone. Thank you for attending our annual Health Day.','Chào buổi sáng mọi người. Cảm ơn đã đến Ngày Sức khỏe thường niên.'],['M','The number of participants has grown to five hundred this year.','Số người tham gia năm nay đã tăng lên năm trăm.'],['M','Doctor Lee\'s speech has been moved from Room A to the main hall because so many people registered.','Bài nói của bác sĩ Lee chuyển từ phòng A sang sảnh chính vì quá nhiều người đăng ký.'],['M','After lunch, nurses will offer free health checks near the entrance.','Sau bữa trưa, các y tá sẽ khám sức khỏe miễn phí gần lối vào.']],
 q:[['What type of event is it?','A health event|A music show|A job fair|A company party','`Health Day`.'],['Why was the speech moved?','Many people signed up.|A room is being cleaned.|The doctor is late.|The hall is closed.','`Because so many people registered`.'],['What will happen after lunch?','There will be free health checks.|A doctor will give a speech.|Prizes will be given.|The event will end.','`Nurses will offer free health checks`.']]}
);
P5.push(
/*1*/ ['My name ___ Hoa.','is|are|am|be','`My name` là số ít.','Tên tôi là Hoa.'],['We ___ from Vietnam.','are|is|am|be','`We` đi với `are`.','Chúng tôi đến từ Việt Nam.'],['There are seven ___ in a week.','days|day|today|day\'s','Sau `seven` cần danh từ số nhiều.','Một tuần có bảy ngày.'],['The two ___ are in the meeting room.','women|woman|woman\'s|womans','`Woman` có số nhiều là `women`.','Hai người phụ nữ ở trong phòng họp.'],['Today ___ Monday.','is|are|am|were','`Today` là số ít.','Hôm nay là thứ Hai.'],['The bus is ___ today. We are still waiting.','late|early|sorry|welcome','Câu từ vựng: vẫn đang chờ nên xe đến trễ.','Hôm nay xe buýt trễ. Chúng tôi vẫn đang chờ.'],
/*2*/ ['Mr. Nam is ___ engineer.','an|a|some|any','`Engineer` bắt đầu bằng âm nguyên âm.','Ông Nam là kỹ sư.'],['This is ___ room. My bed is near the door.','my|I|me|mine','Trước danh từ `room` dùng `my`.','Đây là phòng tôi. Giường tôi gần cửa.'],['___ keys are on the table.','These|This|That|It','`Keys` số nhiều nên dùng `these`.','Những chìa khóa này ở trên bàn.'],['Ms. Lan loves ___ job.','her|she|hers|herself','Trước danh từ `job` dùng `her`.','Cô Lan yêu công việc của mình.'],['Please close the ___. It is cold outside.','window|table|chair|clock','Câu từ vựng: trời lạnh thì đóng cửa sổ.','Làm ơn đóng cửa sổ. Bên ngoài lạnh.'],['They live in ___ old house.','an|a|two|these','`Old` bắt đầu bằng âm nguyên âm.','Họ sống trong một ngôi nhà cũ.'],
/*3*/ ['Ms. Hoa ___ coffee every morning.','drinks|drink|drinking|to drink','Thói quen, chủ ngữ số ít nên thêm -s.','Cô Hoa uống cà phê mỗi sáng.'],['We ___ work on Sundays.','don\'t|doesn\'t|isn\'t|aren\'t','`We` với động từ thường dùng `don\'t`.','Chúng tôi không làm việc Chủ nhật.'],['___ your brother work here?','Does|Do|Is|Are','`Your brother` số ít, động từ thường `work` nên dùng `Does`.','Anh trai bạn có làm ở đây không?'],['The bag is ___. It costs only five dollars.','cheap|expensive|late|first','Câu từ vựng: chỉ năm đô nên là rẻ.','Cái túi rẻ. Nó chỉ có giá năm đô.'],['He usually ___ to work by bus.','goes|go|going|gone','`Usually` chỉ thói quen, `he` thêm -es.','Anh ấy thường đi làm bằng xe buýt.'],['You can ___ by card or in cash.','pay|pays|paying|paid','Sau `can` là động từ nguyên mẫu.','Bạn có thể trả bằng thẻ hoặc tiền mặt.'],
/*4*/ ['There ___ ten people in the restaurant.','are|is|has|have','`Ten people` là số nhiều.','Có mười người trong nhà hàng.'],['The waiter ___ the table right now.','is cleaning|cleans|clean|cleaned','`Right now` báo hiệu việc đang diễn ra.','Phục vụ đang lau bàn ngay lúc này.'],['We don\'t have ___ milk.','any|many|a|these','Câu phủ định, danh từ không đếm được dùng `any`.','Chúng tôi không còn sữa.'],['Your room is ___. You can go in now.','ready|busy|difficult|sorry','Câu từ vựng: vào được rồi nghĩa là đã sẵn sàng.','Phòng của bạn đã sẵn sàng. Bạn có thể vào.'],['I have a ___ for two people at seven.','reservation|restaurant|breakfast|waiter','Câu từ vựng: `have a reservation` là đã đặt chỗ.','Tôi đã đặt chỗ cho hai người lúc bảy giờ.'],['They ___ dinner with a client at the moment.','are having|has|is having|had','`At the moment` dùng hiện tại tiếp diễn, `they` đi với `are`.','Lúc này họ đang ăn tối với khách hàng.'],
/*5*/ ['The meeting is ___ Monday morning.','on|in|at|of','Có thứ trong tuần thì dùng `on`.','Cuộc họp vào sáng thứ Hai.'],['Our office is ___ the second floor.','on|at|to|from','Tầng nhà dùng `on`.','Văn phòng chúng tôi ở tầng hai.'],['___ does the train leave? At ten.','When|Where|Who|Why','Câu trả lời là giờ nên hỏi `when`.','Khi nào tàu chạy? Lúc mười giờ.'],['Turn left at the ___, and you will see the bank.','corner|driver|menu|lunch','Câu từ vựng về chỉ đường.','Rẽ trái ở góc đường, bạn sẽ thấy ngân hàng.'],['The ___ welcomes guests at the front desk every day.','receptionist|engineer|driver|accountant','Câu từ vựng: lễ tân đón khách.','Lễ tân đón khách ở quầy mỗi ngày.'],['The pharmacy is ___ the bank and the post office.','between|under|into|during','`Between A and B` là giữa A và B.','Nhà thuốc nằm giữa ngân hàng và bưu điện.'],
/*6*/ ['She ___ the email an hour ago.','sent|sends|will send|sending','`An hour ago` là quá khứ.','Cô ấy đã gửi email một giờ trước.'],['I ___ call you back tomorrow.','will|did|was|have','`Tomorrow` là tương lai.','Ngày mai tôi sẽ gọi lại cho bạn.'],['The printer is out of ___.','paper|desk|message|office','Câu từ vựng: `out of paper` là hết giấy.','Máy in hết giấy.'],['We didn\'t ___ the package yesterday.','receive|received|receives|receiving','Sau `didn\'t` là động từ nguyên mẫu.','Hôm qua chúng tôi không nhận được gói hàng.'],['They are going ___ a new computer.','to buy|buy|bought|buys','Cấu trúc `be going to` + V.','Họ định mua một máy tính mới.'],['Please ___ the list for mistakes.','check|call|start|help','Câu từ vựng: kiểm tra danh sách xem có lỗi không.','Vui lòng kiểm tra lỗi trong danh sách.'],
/*7*/ ['All staff must ___ the meeting.','attend|attends|attending|attendance','Sau `must` là động từ nguyên mẫu.','Toàn bộ nhân viên phải dự họp.'],['The store offers a ___ discount to members.','special|specially|specialize|specialization','Trước danh từ `discount` cần tính từ.','Cửa hàng có giảm giá đặc biệt cho hội viên.'],['Please keep your ___ if you want to return the item.','receipt|deadline|agenda|conference','Câu từ vựng: trả hàng cần biên lai.','Hãy giữ biên lai nếu bạn muốn trả hàng.'],['The manager explained the new schedule ___.','clearly|clear|clearing|clearness','Bổ nghĩa cho động từ `explained` cần trạng từ.','Quản lý giải thích lịch mới rất rõ ràng.'],['The ___ for the report is Friday.','deadline|brand|size|cash','Câu từ vựng: hạn chót.','Hạn chót của báo cáo là thứ Sáu.'],['Customers ___ return items within 30 days.','can|are|has|is','Trước động từ nguyên mẫu `return` cần `can`.','Khách có thể trả hàng trong vòng 30 ngày.'],
/*8*/ ['This flight is ___ than the next one.','cheaper|cheap|cheapest|cheaply','Có `than` nên dùng so sánh hơn.','Chuyến bay này rẻ hơn chuyến sau.'],['We have ___ at this hotel three times.','stayed|stay|staying|stays','Sau `have` là V3.','Chúng tôi đã ở khách sạn này ba lần.'],['Ms. Ito has worked here ___ ten years.','for|since|at|until','`Ten years` là khoảng thời gian nên dùng `for`.','Cô Ito đã làm ở đây mười năm.'],['It is the ___ comfortable room in the hotel.','most|more|much|very','`The most` + tính từ dài.','Đây là phòng thoải mái nhất khách sạn.'],['Please have your ___ ready at the gate.','passport|elevator|towel|lobby','Câu từ vựng về sân bay.','Vui lòng chuẩn bị sẵn hộ chiếu ở cổng.'],['The train has already ___.','departed|depart|departing|departure','Sau `has already` là V3.','Tàu đã khởi hành rồi.'],
/*9*/ ['The package ___ yesterday.','was delivered|delivered|delivers|is delivering','Gói hàng "được giao", bị động quá khứ.','Gói hàng đã được giao hôm qua.'],['New employees are ___ by the manager.','trained|training|train|trains','Bị động `are` + V3, có `by`.','Nhân viên mới được quản lý đào tạo.'],['She has five years of ___ in sales.','experience|interview|quantity|address','Câu từ vựng: năm năm kinh nghiệm.','Cô ấy có năm năm kinh nghiệm bán hàng.'],['The blue shirt is out of ___.','stock|salary|skill|position','Câu từ vựng: `out of stock` là hết hàng.','Áo màu xanh đã hết hàng.'],['Your order will be ___ tomorrow.','shipped|ship|shipping|ships','`Will be` + V3.','Đơn hàng của bạn sẽ được gửi đi ngày mai.'],['To apply for the job, please send us your ___.','resume|warehouse|package|item','Câu từ vựng: xin việc cần sơ yếu lý lịch.','Để ứng tuyển, vui lòng gửi sơ yếu lý lịch.'],
/*10*/ ['The company plans ___ a new product.','to launch|launching|launch|launched','`Plan` đi với to + V.','Công ty dự định ra mắt sản phẩm mới.'],['___ costs increased, the company made a profit.','Although|Because of|Despite|During','Phía sau là một câu, nghĩa trái ngược.','Mặc dù chi phí tăng, công ty vẫn có lãi.'],['We are interested in ___ our service.','improving|improve|improved|to improve','Sau giới từ `in` là V-ing.','Chúng tôi quan tâm đến việc cải thiện dịch vụ.'],['The survey was short, ___ many customers completed it.','so|because|although|or','Khảo sát ngắn nên nhiều khách làm.','Khảo sát ngắn nên nhiều khách đã hoàn thành.'],['The office will be closed ___ the holiday.','during|while|although|so','Phía sau là danh từ `the holiday`.','Văn phòng sẽ đóng cửa trong kỳ nghỉ.'],['Our sales ___ by ten percent last year.','increased|increase|increasing|will increase','`Last year` là quá khứ.','Năm ngoái doanh số của chúng tôi tăng mười phần trăm.'],
/*11*/ ['The technician ___ fixed the printer was very kind.','who|which|whose|where','Chỉ người, làm chủ ngữ của `fixed`.','Kỹ thuật viên sửa máy in rất tốt bụng.'],['If the machine ___, please call us.','breaks|will break|breaking|broken','Vế `if` loại 1 dùng hiện tại đơn.','Nếu máy hỏng, vui lòng gọi cho chúng tôi.'],['The contract will ___ at the end of June.','expire|expires|expired|expiring','Sau `will` là nguyên mẫu.','Hợp đồng sẽ hết hạn vào cuối tháng Sáu.'],['This is the software ___ we installed last week.','that|who|where|whose','Chỉ vật, làm tân ngữ của `installed`.','Đây là phần mềm chúng tôi cài tuần trước.'],['You can\'t open the file ___ you have the password.','unless|if|because|so','"Trừ khi có mật khẩu" là `unless`.','Bạn không mở được tệp nếu không có mật khẩu.'],['The phone comes with a two-year ___.','warranty|signature|client|agreement','Câu từ vựng: bảo hành hai năm.','Điện thoại được bảo hành hai năm.'],
/*12*/ ['The list of participants ___ on the desk.','is|are|were|be','Chủ ngữ thật là `list`, số ít.','Danh sách người tham gia ở trên bàn.'],['Everyone ___ invited to the event.','was|were|are|have','`Everyone` đi với động từ số ít.','Mọi người đều được mời đến sự kiện.'],['One of the nurses ___ sick today.','is|are|were|be','`One of` đi với động từ số ít.','Một trong các y tá bị ốm hôm nay.'],['The number of guests ___ growing every year.','is|are|were|have','`The number of` đi với động từ số ít.','Số lượng khách tăng mỗi năm.'],['You can ___ for the event online.','register|registration|registers|registering','Sau `can` là nguyên mẫu.','Bạn có thể đăng ký sự kiện trên mạng.'],['Take this ___ twice a day after meals.','medicine|hospital|patient|insurance','Câu từ vựng: uống thuốc.','Uống thuốc này hai lần mỗi ngày sau bữa ăn.']
);
P6.push(
/*7*/ {kind:'Email',t:'Lịch họp mới',text:`To: Sales team
Subject: Monday meeting

Hello everyone,

Our Monday meeting will now start at 10 a.m., not 9 a.m. Please [[1]] your schedule. We will [[2]] the new products and the summer sale. [[3]] It should take about one hour.

Please read the report [[4]] before the meeting.

Thank you,
Grace`,vi:'Cuộc họp thứ Hai sẽ bắt đầu lúc 10 giờ, không phải 9 giờ. Vui lòng cập nhật lịch. Chúng ta sẽ thảo luận sản phẩm mới và đợt giảm giá hè. Cuộc họp sẽ ở phòng 3. Nó kéo dài khoảng một giờ. Hãy đọc kỹ báo cáo trước khi họp.',
 q:[['update|updates|updating|updated','Sau `please` là động từ nguyên mẫu.'],['discuss|discount|deliver|depart','Câu từ vựng: thảo luận về sản phẩm.'],['The meeting will be in Room 3.|I bought a new shirt.|The store is closed today.|She is a good driver.','Câu sau dùng `It` chỉ cuộc họp.'],['carefully|careful|care|cares','Bổ nghĩa cho động từ `read` cần trạng từ.']]},
/*8*/ {kind:'Email khách sạn',t:'Xác nhận đặt phòng',text:`Dear Mr. Brown,

Thank you for choosing the Garden Hotel. We have [[1]] a room for you from May 3 to May 6. It is [[2]] than our standard rooms and has a view of the lake.

You can check in at any time [[3]] 2 p.m. [[4]] Just tell us your flight number, and our driver will meet you.

We look forward to your visit.`,vi:'Cảm ơn ông đã chọn khách sạn Garden. Chúng tôi đã giữ phòng cho ông từ 3 đến 6 tháng 5. Phòng này rộng hơn phòng tiêu chuẩn và nhìn ra hồ. Ông có thể nhận phòng sau 2 giờ chiều. Chúng tôi cũng có xe đón sân bay miễn phí. Chỉ cần cho biết số chuyến bay, tài xế sẽ đón ông.',
 q:[['reserved|reserve|reserving|reserves','Sau `have` là V3.'],['larger|large|largest|largely','Có `than` nên dùng so sánh hơn.'],['after|between|among|during','Nhận phòng sau 2 giờ chiều.'],['We also offer a free airport pickup.|The pool is being repaired.|Breakfast was delicious.|Your bill is too high.','Câu sau nói về số chuyến bay và tài xế đón.']]},
/*9*/ {kind:'Thông báo đơn hàng',t:'Hàng bị hư',text:`Dear Ms. Lopez,

We are sorry that two of your cups [[1]] when they arrived. A new set will be [[2]] to you tomorrow. [[3]]

You do not need to return the broken items. If you have any questions, please contact our customer [[4]] team.

Sincerely,
Home Style`,vi:'Chúng tôi rất tiếc vì hai cái tách của chị bị hư khi đến nơi. Một bộ mới sẽ được gửi cho chị ngày mai. Chị sẽ không phải trả thêm phí. Chị không cần gửi trả hàng vỡ. Nếu có câu hỏi, vui lòng liên hệ nhóm chăm sóc khách hàng.',
 q:[['were damaged|damaged|are damaging|damage','Tách "bị hư", quá khứ bị động.'],['sent|send|sending|sends','`Will be` + V3.'],['There is no extra charge for this.|We are hiring new staff.|The warehouse is very large.|Please send your resume.','Hợp với ý bồi thường hàng mới.'],['service|salary|skill|size','`Customer service` là chăm sóc khách hàng.']]},
/*10*/ {kind:'Thư gửi khách hàng',t:'Khảo sát khách hàng',text:`Dear customer,

Thank you for [[1]] at Fresh Market. We want to improve our service, [[2]] we are asking customers to complete a short survey. It takes only five minutes.

[[3]] You can use it [[4]] in our stores or online.

Best wishes,
Fresh Market`,vi:'Cảm ơn quý khách đã mua sắm tại Fresh Market. Chúng tôi muốn cải thiện dịch vụ nên mời khách làm một khảo sát ngắn. Chỉ mất năm phút. Mỗi người hoàn thành sẽ nhận một phiếu giảm giá 10%. Có thể dùng tại cửa hàng hoặc trên mạng.',
 q:[['shopping|shop|shopped|to shop','Sau giới từ `for` là V-ing.'],['so|although|because|or','Muốn cải thiện nên nhờ khách khảo sát.'],['Everyone who answers will get a 10% coupon.|The market was built in 1990.|Our manager is on a trip.|Vegetables are good for you.','Câu sau dùng `it` chỉ phiếu giảm giá.'],['either|both|neither|each','Đi cặp `either ... or`.']]},
/*11*/ {kind:'Hướng dẫn sử dụng',t:'Máy pha cà phê',text:`COFFEE MACHINE – PLEASE READ

This machine is for all staff. If the red light [[1]] on, please add water. Do not open the machine while it is working.

[[2]] The cups [[3]] are in the blue box are for guests only.

If there is a problem, do not try to [[4]] the machine yourself. Call our technician at extension 24.`,vi:'Máy này dành cho mọi nhân viên. Nếu đèn đỏ sáng, hãy thêm nước. Không mở máy khi đang chạy. Vui lòng dùng tách của bạn. Tách trong hộp xanh chỉ dành cho khách. Nếu có sự cố, đừng tự sửa máy. Hãy gọi kỹ thuật viên số nội bộ 24.',
 q:[['is|will be|were|being','Vế `if` loại 1 dùng hiện tại đơn.'],['Please use your own cup.|The meeting starts at two.|Our office has moved.|He signed the contract.','Câu sau nói tiếp về tách cho khách.'],['that|who|where|whose','Chỉ vật, làm chủ ngữ của `are`.'],['repair|expire|agree|include','Câu từ vựng: đừng tự sửa máy.']]},
/*12*/ {kind:'Thông báo',t:'Buổi hiến máu',text:`COMMUNITY BLOOD DRIVE

The City Hospital [[1]] a blood drive this Saturday from 8 a.m. to 3 p.m. Everyone over 18 [[2]] welcome.

Please eat a good meal and drink water before you come. [[3]] Each participant will [[4]] a free T-shirt.

To register, visit our website before Friday.`,vi:'Bệnh viện thành phố tổ chức hiến máu thứ Bảy này từ 8 giờ sáng đến 3 giờ chiều. Mọi người trên 18 tuổi đều được chào đón. Hãy ăn no và uống nước trước khi đến. Cả quá trình mất khoảng 45 phút. Mỗi người tham gia nhận một áo thun. Đăng ký trên trang web trước thứ Sáu.',
 q:[['is holding|are holding|hold|held','`The City Hospital` số ít, kế hoạch đã định dùng hiện tại tiếp diễn.'],['is|are|were|be','`Everyone` đi với động từ số ít.'],['The whole visit takes about 45 minutes.|The hospital was closed last year.|He is a famous doctor.|Your insurance has expired.','Thông tin hữu ích cho người đến hiến máu.'],['receive|receives|received|receiving','Sau `will` là nguyên mẫu.']]}
);
P7.push(
/*1*/ {kind:'Danh thiếp',t:'Thẻ tên hội nghị',text:`WELCOME!

Name: Maria Santos
From: Brazil
Job: English teacher
Room: 12

Please wear this card every day.`,vi:'Chào mừng! Tên: Maria Santos. Đến từ: Brazil. Nghề: giáo viên tiếng Anh. Phòng: 12. Vui lòng đeo thẻ mỗi ngày.',q:[['What is Maria\'s job?','She is a teacher.|She is a doctor.|She is a driver.|She is a student.','Dòng `Job: English teacher`.'],['Where is Maria from?','Brazil|Vietnam|England|Room 12','Dòng `From: Brazil`.']]},
/*2*/ {kind:'Tin nhắn',t:'Lời nhắn cho gia đình',text:`Hi Mom,

I am at the office now. The house key is under the lamp in the living room. Dad's glasses are on the kitchen table.

See you this evening.
Minh`,vi:'Chào mẹ, con đang ở văn phòng. Chìa khóa nhà ở dưới cái đèn trong phòng khách. Kính của bố trên bàn bếp. Hẹn mẹ tối nay. Minh',q:[['Where is the key?','Under a lamp|On the kitchen table|At the office|In a bag','`The house key is under the lamp`.'],['Who is the message for?','Minh\'s mother|Minh\'s father|Minh\'s sister|Minh\'s teacher','Lời chào `Hi Mom`.']]},
/*3*/ {kind:'Bảng giá',t:'Quán cà phê',text:`SUNNY CAFE

Coffee ............ $2
Tea ................. $2
Orange juice ... $3
Sandwich ....... $5

Buy two sandwiches and get one free tea.
Open every day, 7 a.m. to 6 p.m.`,vi:'Quán Sunny. Cà phê 2 đô, trà 2 đô, nước cam 3 đô, bánh mì kẹp 5 đô. Mua hai bánh kẹp tặng một trà. Mở cửa mỗi ngày từ 7 giờ sáng đến 6 giờ tối.',q:[['How much is a sandwich?','$5|$2|$3|$6','Dòng `Sandwich ... $5`.'],['How can customers get free tea?','By buying two sandwiches|By buying two coffees|By coming at 7 a.m.|By paying in cash','`Buy two sandwiches and get one free tea`.']]},
/*4*/ {kind:'Tin nhắn',t:'Hẹn ăn trưa',text:`Ken (11:30 a.m.)
Hi Mia. Are you busy? I'm going to the new restaurant on Hill Street.

Mia (11:32 a.m.)
I'm finishing an email now. Is the food good?

Ken (11:33 a.m.)
Yes, and it isn't expensive. There are only a few tables, so let's go early.

Mia (11:34 a.m.)
OK. I'll be ready in ten minutes.`,vi:'Ken: Mia ơi, bận không? Mình sắp đến nhà hàng mới trên phố Hill. Mia: Mình đang viết xong email. Đồ ăn ngon không? Ken: Ngon, mà không đắt. Chỉ có vài bàn nên mình đi sớm nhé. Mia: Được. Mười phút nữa mình xong.',q:[['What is Mia doing now?','Writing an email|Eating lunch|Cooking|Driving','`I\'m finishing an email now`.'],['Why does Ken want to go early?','There are not many tables.|The food is expensive.|The street is busy.|He has a meeting.','`There are only a few tables`.']]},
/*5*/ {kind:'Thông báo',t:'Đóng đường',text:`NOTICE TO DRIVERS

King Street will be closed on Sunday, March 9, from 6 a.m. to noon for a bicycle race.

Please use Park Road. You can park for free behind the train station.

Buses 4 and 7 will stop on Park Road, across from the school.`,vi:'Thông báo tài xế. Phố King sẽ đóng Chủ nhật 9 tháng 3 từ 6 giờ sáng đến trưa vì có đua xe đạp. Vui lòng đi đường Park. Đỗ xe miễn phí phía sau nhà ga. Xe buýt số 4 và 7 dừng ở đường Park, đối diện trường học.',q:[['Why will King Street be closed?','There is a race.|It is being repaired.|There is a holiday.|A bridge is broken.','`For a bicycle race`.'],['Where can drivers park for free?','Behind the station|On King Street|Across from the school|Next to the bank','`Park for free behind the train station`.']]},
/*6*/ {kind:'Email',t:'Đặt văn phòng phẩm',text:`From: Julia Kim
To: Office Plus
Subject: My order

Hello,

I ordered ten boxes of paper and five blue folders on Monday. The paper arrived this morning, but I didn't receive the folders. Will they come this week? We need them for a meeting on Friday.

Thank you,
Julia Kim`,vi:'Tôi đã đặt mười thùng giấy và năm bìa hồ sơ xanh hôm thứ Hai. Giấy đã đến sáng nay nhưng tôi chưa nhận được bìa. Tuần này chúng có đến không? Chúng tôi cần cho cuộc họp thứ Sáu.',q:[['What is the problem?','Some items did not arrive.|The paper is the wrong color.|The price was too high.|The meeting was canceled.','`I didn\'t receive the folders`.'],['When does Julia need the folders?','By Friday|On Monday|This morning|Next month','Cần cho cuộc họp thứ Sáu.']]},
/*7*/ {kind:'Chính sách',t:'Quy định đổi trả',text:`STYLE HOUSE – RETURN POLICY

• You may return clothes within 14 days.
• You must show your receipt.
• Sale items cannot be returned, but you can exchange them for another size.
• Refunds are made to the card you used.

Questions? Please ask any salesperson.`,vi:'Chính sách đổi trả của Style House. Có thể trả quần áo trong 14 ngày. Phải có biên lai. Hàng giảm giá không được trả nhưng có thể đổi cỡ khác. Tiền hoàn vào thẻ đã dùng. Có câu hỏi thì hỏi nhân viên bán hàng.',q:[['What do customers need when they return clothes?','A receipt|A photo|A member card|A new box','`You must show your receipt`.'],['What can customers do with sale items?','Change the size|Get a refund|Return them after 14 days|Get a second discount','`You can exchange them for another size`.'],['Who should customers ask if they have questions?','A salesperson|The manager\'s office|The website|The bank','`Please ask any salesperson`.']]},
/*8*/ {kind:'Đánh giá khách sạn',t:'Nhận xét của khách',text:`LAKE VIEW HOTEL
Review by Paul Green

I have stayed at many hotels, and this is one of the best. My room was clean and bigger than I expected. The staff was friendly, and check-in took only five minutes.

The only problem was the elevator. It was slow, so I often used the stairs. The hotel is also a little far from the airport, about one hour by taxi.

I will definitely come back.`,vi:'Tôi đã ở nhiều khách sạn và đây là một trong những nơi tốt nhất. Phòng sạch và lớn hơn tôi nghĩ. Nhân viên thân thiện, nhận phòng chỉ mất năm phút. Vấn đề duy nhất là thang máy chậm nên tôi hay đi cầu thang bộ. Khách sạn cũng hơi xa sân bay, khoảng một giờ taxi. Tôi chắc chắn sẽ quay lại.',q:[['What did Mr. Green like about his room?','It was large.|It was cheap.|It was near the elevator.|It had a kitchen.','`Bigger than I expected`.'],['What was the problem?','The elevator was slow.|The staff was rude.|The room was noisy.|Check-in took an hour.','`The only problem was the elevator`. Trong bài, `the staff was` dùng số ít theo tiếng Anh Mỹ, tiếng Anh Anh hay viết `the staff were`.'],['What does Mr. Green say he will do?','Stay there again|Ask for a refund|Call the manager|Move to another hotel','`I will definitely come back`.']]},
/*9*/ {kind:'Tin tuyển dụng',t:'Nhân viên kho',text:`WAREHOUSE WORKER – FAST SHIP

Fast Ship is looking for two warehouse workers.

Duties: check incoming packages, prepare orders for delivery
Requirements: at least one year of experience; must be able to work on Saturdays
Benefits: free training, lunch provided, salary paid every two weeks

Applications must be received by August 20. Interviews will be held the following week.`,vi:'Fast Ship tìm hai nhân viên kho. Công việc: kiểm tra hàng đến, chuẩn bị đơn để giao. Yêu cầu: ít nhất một năm kinh nghiệm, làm được thứ Bảy. Quyền lợi: đào tạo miễn phí, có bữa trưa, trả lương hai tuần một lần. Nhận đơn đến ngày 20 tháng 8. Phỏng vấn vào tuần sau đó.',q:[['What is required for the job?','One year of experience|A driver\'s license|A college degree|Computer skills','`At least one year of experience`.'],['How often are workers paid?','Every two weeks|Every week|Every month|Every day','`Salary paid every two weeks`.'],['When will the interviews take place?','After August 20|On August 20|Before August 20|On Saturdays','`The following week` là tuần sau ngày 20 tháng 8.']]},
/*10*/ {kind:'Bài báo ngắn',t:'Chiến dịch thành công',text:`SMALL SHOP, BIG IDEA

Green Tea House had a problem last year. Although its tea was popular, few young people visited the shop. The owner, Tim Vo, decided to advertise on social media instead of in newspapers.

He also gave free samples to students every Friday. In only six months, sales increased by forty percent.

"The campaign did not cost much," Mr. Vo said. "We just listened to our customers." He now plans to open a second shop near the university.`,vi:'Tiệm Green Tea House năm ngoái gặp vấn đề. Dù trà được ưa chuộng, ít người trẻ ghé tiệm. Chủ tiệm Tim Vo quyết định quảng cáo trên mạng xã hội thay vì trên báo. Anh còn tặng mẫu thử cho sinh viên mỗi thứ Sáu. Chỉ sáu tháng, doanh số tăng 40%. "Chiến dịch không tốn nhiều. Chúng tôi chỉ lắng nghe khách hàng." Anh dự định mở tiệm thứ hai gần trường đại học.',q:[['What was the shop\'s problem?','Few young customers came.|The tea was not good.|Costs were too high.|The shop was too small.','`Few young people visited the shop`.'],['What did Mr. Vo do every Friday?','He gave away samples.|He closed early.|He wrote for a newspaper.|He taught students.','`He also gave free samples to students every Friday`.'],['What does Mr. Vo plan to do?','Open another shop|Raise prices|Hire a manager|Stop advertising','`Plans to open a second shop`.']]},
/*11*/ {kind:'Email',t:'Gia hạn hợp đồng',text:`From: Nora West, Clean Office Services
To: Alan Price
Subject: Your contract

Dear Mr. Price,

Your cleaning contract with us will expire on September 30. If you renew it before September 15, you will receive one month of free service.

I have attached a new agreement. The price is the same as last year, but it now includes window cleaning, which was not part of the old contract. Please sign the last page and return it to me.

Best regards,
Nora West`,vi:'Hợp đồng vệ sinh của ông sẽ hết hạn ngày 30 tháng 9. Nếu gia hạn trước 15 tháng 9, ông được một tháng miễn phí. Tôi đã đính kèm thỏa thuận mới. Giá như năm ngoái nhưng nay gồm cả lau cửa sổ, điều hợp đồng cũ không có. Vui lòng ký trang cuối và gửi lại.',q:[['What will Mr. Price get if he renews early?','A free month|A lower price|A new office|A gift card','`One month of free service`.'],['What is new in the agreement?','Window cleaning|A higher price|Weekend work|A longer contract','`It now includes window cleaning`.'],['What is Mr. Price asked to do?','Sign a page|Call Ms. West|Pay a bill|Clean the windows','`Please sign the last page and return it`.']]},
/*12*/ {kind:'Thông báo sự kiện',t:'Ngày chạy vì sức khỏe',text:`RUN FOR HEALTH – SUNDAY, OCTOBER 12

Join hundreds of runners in Central Park! There are two races: 5 km (starts at 7 a.m.) and 10 km (starts at 6:30 a.m.).

Registration costs $15 and includes a T-shirt and lunch. The fee is $10 for hospital employees. All of the money will be used to buy equipment for the children's hospital.

A doctor and two nurses will be at the park during the event. Please bring your own water bottle.`,vi:'Chạy vì sức khỏe, Chủ nhật 12 tháng 10. Tham gia cùng hàng trăm người ở Công viên Trung tâm. Hai cự ly: 5 km lúc 7 giờ và 10 km lúc 6 giờ 30. Phí 15 đô gồm áo thun và bữa trưa. Nhân viên bệnh viện 10 đô. Toàn bộ tiền mua thiết bị cho bệnh viện nhi. Có một bác sĩ và hai y tá. Hãy mang bình nước.',q:[['When does the 10 km race start?','At 6:30 a.m.|At 7:00 a.m.|At 5:00 a.m.|At 10:00 a.m.','7:00 là giờ của cự ly 5 km.'],['How will the money be used?','To buy hospital equipment|To repair the park|To pay the runners|To give awards','`To buy equipment for the children\'s hospital`.'],['What should runners bring?','A water bottle|A T-shirt|Lunch|An ID card','`Please bring your own water bottle`. Áo và bữa trưa đã có sẵn.']]}
);
