// Vì sao từng lựa chọn sai lại sai. Mỗi dòng ứng với một câu, theo đúng thứ tự các lựa chọn sai trong practice.js và exams.js.
const WHY5 = `
\`go\` đi với I, you, we, they, không đi với \`Ms. Lopez\`|\`going\` thiếu \`is\` ở trước|\`gone\` là V3, thiếu \`has\` ở trước
sau \`please\` không thêm -s|\`closing\` không dùng để yêu cầu|\`closed\` là quá khứ, không dùng để yêu cầu
\`on\` đi với ngày|\`in\` đi với tháng, năm, buổi|\`to\` chỉ hướng đi hoặc điểm kết thúc
\`he\` chỉ làm chủ ngữ|\`him\` chỉ làm tân ngữ|\`himself\` là "chính anh ấy", không đứng trước danh từ
\`employee\` là số ít, mà có tới năm người|\`employ\` là động từ "thuê"|\`employing\` là dạng -ing, không phải danh từ chỉ người
\`large\` là dạng gốc, không đi với \`than\`|\`largest\` cần \`the\` và không đi với \`than\`|\`largely\` là trạng từ, nghĩa là "phần lớn"
\`receive\` là hiện tại|\`receiving\` thiếu động từ to be|\`will receive\` là tương lai, trái với \`last Tuesday\`
\`freely\` là trạng từ, không đứng trước danh từ|\`freedom\` là danh từ "sự tự do"|\`frees\` là động từ "thả ra"
sau \`must\` không thêm -s|sau \`must\` không dùng -ing|sau \`must\` không dùng quá khứ
\`because\` cần cả câu theo sau, mà \`the heavy snow\` chỉ là cụm danh từ|\`although\` cần cả câu, nghĩa là "mặc dù"|\`so\` nêu kết quả, cũng cần cả câu
\`good\` là tính từ, không bổ nghĩa cho \`speaks\`|\`better\` là so sánh hơn, không đi với \`very\`|\`best\` là so sánh nhất, không đi với \`very\`
\`between\` cần hai mốc, như \`between Monday and Friday\`|\`during\` không đi với tên thứ|\`along\` là "dọc theo", chỉ nơi chốn
\`checked\` là chủ động, báo cáo không tự kiểm tra|\`checks\` là chủ động và hiện tại|\`is checking\` là chủ động và đang diễn ra
\`question\` là số ít, sau \`more\` cần số nhiều|\`questioning\` là "việc tra hỏi", không hợp nghĩa|\`questioned\` là động từ quá khứ
\`for\` đi với khoảng thời gian, như \`for five years\`|\`during\` là "trong suốt", đi với một giai đoạn, không chỉ mốc bắt đầu|\`by\` là hạn chót
thiếu \`to\` sau \`everyone\`|\`ask\` không đi với -ing|\`arrived\` là quá khứ, không đứng sau \`ask someone\`
\`either\` đi với \`or\`|\`neither\` đi với \`nor\`|\`each\` không đi với \`and\`
\`construct\` là động từ "xây"|\`constructive\` là tính từ "mang tính xây dựng"|\`constructed\` là động từ quá khứ
\`which\` dùng cho vật|\`whose\` cần danh từ ngay sau|\`where\` chỉ nơi chốn
\`until\` là "cho đến khi", dùng cho việc kéo dài, còn gửi đơn chỉ làm một lần|\`in\` không đi với ngày cụ thể|\`at\` đi với giờ
\`help\` là động từ hoặc danh từ|\`helpfully\` là trạng từ, không đứng sau \`was\` để tả người|\`helped\` là động từ, không đi với \`very\`
\`to\` ở đây là giới từ nên không dùng nguyên mẫu|\`saw\` là quá khứ|\`seen\` là V3
\`are\` số nhiều, mà chủ ngữ thật là \`one\`|\`were\` là quá khứ số nhiều, trái với \`today\`|\`be\` chưa chia
\`convenient\` là tính từ, không bổ nghĩa cho \`located\`|\`convenience\` là danh từ|\`conveniences\` là danh từ số nhiều
\`discounts\` là "giảm giá"|\`positions\` là "vị trí công việc"|\`flights\` là "chuyến bay"
\`salary\` là "tiền lương"|\`deadline\` là "hạn chót"|\`gate\` là "cổng"
\`delivered\` là "được giao"|\`reserved\` là "được đặt trước"|\`installed\` là "được lắp đặt"
\`purchased\` là "được mua"|\`employed\` là "được thuê làm"|\`attached\` là "được đính kèm"
\`because\` là "bởi vì", ngược nghĩa|\`despite\` đi với danh từ, không đi với cả câu|\`so\` nêu kết quả, không mở đầu lý do
\`registration\` là danh từ|\`registered\` là quá khứ|\`registering\` là dạng -ing
\`sending\` thiếu \`is\` ở trước|\`send\` thiếu -s và không phải quá khứ|\`sends to\` thừa \`to\` trước \`an email\`
\`at\` chỉ một điểm|\`to\` chỉ hướng đi|\`of\` là "của"
\`popularly\` là trạng từ|\`popularity\` là danh từ|\`more popular\` thừa \`more\` vì đã có \`the most\`
\`plan\` không đi thẳng với -ing|\`opened\` là quá khứ|thiếu \`to\` trước \`open\`
\`serves\` là chủ động, bữa trưa không tự phục vụ|\`serving\` thiếu động từ to be|\`are serving\` là chủ động và số nhiều
\`receipts\` là "biên lai"|\`menus\` là "thực đơn"|\`floors\` là "tầng, sàn"
\`clear\` là tính từ|\`clearer\` là so sánh hơn của tính từ|\`clearness\` là danh từ
\`or\` đi với \`either\`|\`and\` đi với \`both\`|\`but\` đi với \`not only\` hoặc \`not\`
\`are\` đi với số nhiều|\`am\` chỉ đi với \`I\`|\`be\` chưa chia
\`is\` đi với số ít|\`am\` chỉ đi với \`I\`|\`be\` chưa chia
\`day\` là số ít|\`today\` là "hôm nay"|\`day's\` là "của ngày"
\`woman\` là số ít, mà có hai người|\`woman's\` là "của người phụ nữ"|\`womans\` không có trong tiếng Anh
\`are\` đi với số nhiều|\`am\` chỉ đi với \`I\`|\`were\` là quá khứ
\`early\` là "sớm", trái với việc vẫn đang chờ|\`sorry\` là "xin lỗi", tả người|\`welcome\` là "được chào đón"
\`a\` đứng trước âm phụ âm|\`some\` đi với số nhiều hoặc danh từ không đếm được|\`any\` thường dùng trong câu hỏi, câu phủ định
\`I\` chỉ làm chủ ngữ|\`me\` chỉ làm tân ngữ|\`mine\` đứng một mình, không đứng trước danh từ
\`this\` đi với số ít|\`that\` đi với số ít|\`it\` không đứng trước danh từ
\`she\` chỉ làm chủ ngữ|\`hers\` đứng một mình, không đứng trước danh từ|\`herself\` là "chính cô ấy"
\`table\` là cái bàn, không đóng được|\`chair\` là cái ghế|\`clock\` là đồng hồ
\`a\` đứng trước âm phụ âm, mà \`old\` mở đầu bằng âm nguyên âm|\`two\` cần \`houses\` số nhiều|\`these\` cần \`houses\` số nhiều
\`drink\` thiếu -s|\`drinking\` thiếu \`is\`|\`to drink\` không làm động từ chính
\`doesn't\` đi với he, she, it|\`isn't\` không đứng trước động từ nguyên mẫu|\`aren't\` không đứng trước động từ nguyên mẫu
\`do\` đi với I, you, we, they|\`is\` không đi với động từ nguyên mẫu \`work\`|\`are\` không đi với động từ nguyên mẫu \`work\`
\`expensive\` là "đắt", ngược nghĩa|\`late\` là "trễ"|\`first\` là "đầu tiên"
\`go\` thiếu -es|\`going\` thiếu \`is\`|\`gone\` thiếu \`has\`
sau \`can\` không thêm -s|sau \`can\` không dùng -ing|sau \`can\` không dùng quá khứ
\`is\` đi với số ít|\`there\` không đi với \`has\` để nói "có"|\`there\` không đi với \`have\` để nói "có"
\`cleans\` là thói quen, không hợp \`right now\`|\`clean\` thiếu -s và không phải tiếp diễn|\`cleaned\` là quá khứ
\`many\` đi với danh từ đếm được số nhiều|\`a\` không đi với danh từ không đếm được|\`these\` đi với số nhiều
\`busy\` là "bận"|\`difficult\` là "khó"|\`sorry\` là "xin lỗi"
\`restaurant\` là "nhà hàng"|\`breakfast\` là "bữa sáng", không phải việc đặt chỗ|\`waiter\` là "người phục vụ"
\`has\` đi với số ít|\`is having\` đi với số ít, mà chủ ngữ là \`they\`|\`had\` là quá khứ
\`in\` đi với buổi khi không có thứ, như \`in the morning\`|\`at\` đi với giờ|\`of\` là "của"
\`at\` không dùng cho tầng nhà|\`to\` chỉ hướng đi|\`from\` là "từ"
\`where\` hỏi nơi chốn|\`who\` hỏi người|\`why\` hỏi lý do
\`driver\` là "tài xế"|\`menu\` là "thực đơn"|\`lunch\` là "bữa trưa"
\`engineer\` là "kỹ sư"|\`driver\` là "tài xế"|\`accountant\` là "kế toán"
\`under\` là "dưới"|\`into\` là "vào trong"|\`during\` là "trong suốt", chỉ thời gian
\`sends\` là hiện tại|\`will send\` là tương lai|\`sending\` thiếu động từ to be
\`did\` là quá khứ|\`was\` không đứng trước động từ nguyên mẫu|\`have\` cần V3 theo sau
\`desk\` là "bàn làm việc"|\`message\` là "tin nhắn"|\`office\` là "văn phòng"
\`received\` thừa, vì \`didn't\` đã mang nghĩa quá khứ|sau \`didn't\` không thêm -s|sau \`didn't\` không dùng -ing
thiếu \`to\` sau \`going\`|\`bought\` là quá khứ|\`buys\` thiếu \`to\` và thừa -s
\`call\` là "gọi điện"|\`start\` là "bắt đầu"|\`help\` là "giúp"
sau \`must\` không thêm -s|sau \`must\` không dùng -ing|\`attendance\` là danh từ
\`specially\` là trạng từ, không đứng trước danh từ|\`specialize\` là động từ|\`specialization\` là danh từ "sự chuyên môn hóa"
\`deadline\` là "hạn chót"|\`agenda\` là "chương trình họp"|\`conference\` là "hội nghị"
\`clear\` là tính từ|\`clearing\` là dạng -ing của động từ|\`clearness\` là danh từ
\`brand\` là "thương hiệu"|\`size\` là "kích cỡ"|\`cash\` là "tiền mặt"
\`are\` không đứng trước động từ nguyên mẫu|\`has\` cần V3 và đi với số ít|\`is\` không đứng trước động từ nguyên mẫu
\`cheap\` là dạng gốc, không đi với \`than\`|\`cheapest\` cần \`the\`, không đi với \`than\`|\`cheaply\` là trạng từ
\`stay\` là nguyên mẫu, sau \`have\` cần V3|\`staying\` cần \`been\` ở trước|\`stays\` là hiện tại đơn
\`since\` cần mốc bắt đầu, như \`since 2015\`|\`at\` đi với giờ|\`until\` là "cho đến khi"
\`more\` là so sánh hơn, không đi với \`the\` khi nói "nhất"|\`much\` không đứng trước tính từ dài ở đây|\`very\` không có nghĩa "nhất"
\`elevator\` là "thang máy"|\`towel\` là "khăn tắm"|\`lobby\` là "sảnh"
\`depart\` là nguyên mẫu, sau \`has\` cần V3|\`departing\` cần \`been\` ở trước|\`departure\` là danh từ
\`delivered\` là chủ động, gói hàng không tự đi giao|\`delivers\` là chủ động và hiện tại|\`is delivering\` là chủ động và đang diễn ra
\`training\` là chủ động "đang đào tạo", trái với \`by the manager\`|\`train\` là nguyên mẫu, không đứng sau \`are\`|\`trains\` không đứng sau \`are\`
\`interview\` là "buổi phỏng vấn"|\`quantity\` là "số lượng"|\`address\` là "địa chỉ"
\`salary\` là "tiền lương"|\`skill\` là "kỹ năng"|\`position\` là "vị trí"
\`ship\` là nguyên mẫu, sau \`will be\` cần V3 cho bị động|\`shipping\` là chủ động, đơn hàng không tự đi gửi|\`ships\` không đứng sau \`be\`
\`warehouse\` là "nhà kho"|\`package\` là "gói hàng"|\`item\` là "món hàng"
\`plan\` không đi thẳng với -ing|thiếu \`to\`|\`launched\` là quá khứ
\`because of\` đi với cụm danh từ và nêu lý do|\`despite\` đi với danh từ, không đi với cả câu|\`during\` đi với danh từ chỉ thời gian
sau \`in\` không dùng nguyên mẫu|\`improved\` là quá khứ|sau \`in\` không dùng \`to\` + động từ
\`because\` nêu lý do, ở đây vế sau là kết quả|\`although\` là "mặc dù"|\`or\` là "hoặc"
\`while\` cần cả câu theo sau|\`although\` cần cả câu, nghĩa là "mặc dù"|\`so\` cần cả câu, nêu kết quả
\`increase\` là hiện tại|\`increasing\` thiếu động từ to be|\`will increase\` là tương lai, trái với \`last year\`
\`which\` dùng cho vật|\`whose\` cần danh từ ngay sau|\`where\` chỉ nơi chốn
\`will\` không đứng trong vế \`if\` loại 1|\`breaking\` thiếu động từ to be|\`broken\` thiếu \`is\`
sau \`will\` không thêm -s|sau \`will\` không dùng quá khứ|sau \`will\` không dùng -ing
\`who\` dùng cho người|\`where\` chỉ nơi chốn, câu này thiếu tân ngữ của \`installed\`|\`whose\` cần danh từ ngay sau
\`if\` là "nếu", ngược nghĩa: có mật khẩu mà không mở được|\`because\` là "bởi vì", không hợp lý|\`so\` là "vì vậy", không hợp lý
\`signature\` là "chữ ký"|\`client\` là "khách hàng"|\`agreement\` là "thỏa thuận", điện thoại không bán kèm thứ này
\`are\` số nhiều, bị lừa bởi \`participants\`|\`were\` số nhiều|\`be\` chưa chia
\`were\` đi với số nhiều|\`are\` đi với số nhiều|\`have\` đi với số nhiều và không hợp \`invited\` ở nghĩa bị động
\`are\` số nhiều, mà chủ ngữ thật là \`one\`|\`were\` là quá khứ số nhiều, trái với \`today\`|\`be\` chưa chia
\`are\` số nhiều, bị lừa bởi \`guests\`|\`were\` là quá khứ số nhiều|\`have\` không đi với \`growing\` khi thiếu \`been\`
\`registration\` là danh từ|sau \`can\` không thêm -s|sau \`can\` không dùng -ing
\`hospital\` là "bệnh viện"|\`patient\` là "bệnh nhân"|\`insurance\` là "bảo hiểm"
`.trim().split('\n').map(l => l.split('|'));
const WHY2 = `
"Lúc mười giờ" trả lời cho \`When\`|"Vâng, tôi đã gặp anh ấy". \`Where\` không trả lời \`Yes\`, và \`met\` nhái âm \`meeting\`
"Nó gần ngân hàng" trả lời cho \`Where\`|"Ông Lee làm" trả lời cho \`Who\`
"Trong văn phòng" trả lời cho \`Where\`|"Vâng, nó mới". \`Who\` không trả lời \`Yes\`
"Bây giờ đang mở cửa", chỉ có \`open\` nghe giống \`pen\`|"Mười đô" trả lời cho \`How much\`
"Nó rất nặng" là nói cân nặng|"Cho tôi hai cái túi" là số lượng muốn mua, không phải giá
"Tôi đã photo một bản", \`copy\` nghe giống \`coffee\`|"Anh ấy thích nó", không biết anh ấy là ai
"Ở cửa trước" trả lời cho \`Where\`|"Làm ơn đóng lại", chỉ lặp từ \`close\`
"Hộp thư ở bên ngoài", chỉ lặp chữ \`box\`|"Nó đã rất hữu ích", nhái từ \`help\` và nói về quá khứ
"Lúc tám rưỡi" trả lời cho \`What time\`|"Tôi làm ở ngân hàng" trả lời cho \`Where\`
"Đó là văn phòng lớn", chỉ lặp từ \`office\`|"Hai tiếng trước" trả lời cho \`When\`
"Đến sân bay" trả lời cho \`Where\`|"Một gói hàng lớn", chỉ lặp từ \`package\`
"Vâng, đúng vậy". \`Which\` không trả lời \`Yes\`|"Tôi sắp tới rồi" trả lời cho \`When\`
"Ở trang ba" trả lời cho \`Where\`|"Một phóng viên giỏi", \`reporter\` nhái âm \`report\`
"Vâng, tôi muốn". Câu chọn A hoặc B không trả lời \`Yes\`|"Nó ở trong bếp" trả lời cho \`Where\`
"Ở cổng số năm" trả lời cho \`Where\`|"Đó là màu nhạt", \`light\` nhái âm \`flight\`
"Trong phòng hội nghị" trả lời cho \`Where\`|"Thứ Sáu tới" trả lời cho \`When\`
"Vì nó bị hỏng", bị lừa bởi chữ \`why\`, và \`broken\` nhái \`break\`|"Tôi đã mang về nhà", chỉ lặp nghĩa khác của \`take\`
"Thứ Hai tôi đi làm", \`work\` ở đây là đi làm, còn trong câu là hoạt động|"Cho tôi năm mươi bản", chỉ liên quan đến máy in
"Vâng, bạn nên". \`Where\` không trả lời \`Yes\`|"Năm hay sáu tập hồ sơ" trả lời cho \`How many\`
"Đợt giảm giá kết thúc hôm nay", \`sale\` nhái âm \`sales\`|"Họ thắng trận đấu", chỉ liên quan đến chữ \`team\`
"Trong hai tiếng" trả lời cho \`How long\`|"Công viên rất đẹp", \`park\` ở đây là công viên
"Với quản lý" trả lời cho \`Who\`|"Nó có cảnh đẹp", \`view\` nhái âm \`interview\`
"Một cái đầm xanh", \`dress\` nhái âm \`address\`|"Cô ấy sống một mình", không liên quan đến lời nhờ
"Chúng rất êm" là nhận xét về ghế|"Theo thứ tự bảng chữ cái", \`order\` ở đây là thứ tự
"Bằng tàu" trả lời cho \`How\`|"Họ đến sớm" trả lời cho \`When\`
"Vâng, nên vậy". Câu chọn A hoặc B không trả lời \`Yes\`|"Rất vui được gặp bạn", \`meet\` ở đây là lời chào
"Hôm nay là thứ Hai" trả lời cho câu hỏi về ngày|"Cô ấy là bạn tôi", hỏi tên bạn chứ không hỏi cô ấy
"Tôi là giáo viên" trả lời câu hỏi nghề nghiệp|"Hôm nay là thứ Sáu", chỉ lặp từ \`today\`
"Tôi hai mươi tuổi" trả lời cho \`How old\`|"Trong hai tuần" trả lời cho \`How long\`
"Vâng, hai ngày" trả lời cho \`How long\`|"Lúc mười giờ" trả lời cho \`What time\`
"Lúc ba giờ" trả lời cho \`What time\`|"Cô ấy ở trong bếp" trả lời cho \`Where\`
"Đó là cửa sổ", \`window\` nhái âm \`woman\`|"Trong phòng khách" trả lời cho \`Where\`
"Chúng còn mới" là nhận xét, không chỉ chỗ|"Hai ly nước", \`glasses\` ở đây là ly
"Vâng, đó là ngôi nhà lớn", nói về nhà chứ không về ba mẹ|"Nhà tôi gần đây", chỉ lặp từ \`home\`
"Anh ấy là học sinh", \`student\` nhái âm \`study\`|"Đó là sách tiếng Anh", chỉ lặp từ \`English\`
"Mười người" trả lời cho \`How many\`|"Nó đang mở", \`open\` nhái âm \`pen\`
"Bằng xe buýt" trả lời cho \`How\`|"Tôi ở trên này", chỉ lặp từ \`up\`
"Anh ấy đi bộ nhanh", \`walks\` nhái âm \`work\`|"Nó chạy tốt", \`works\` ở đây là hoạt động
"Đơn hàng bị trễ", \`order\` ở đây là đơn hàng|"Hôm qua tôi đã đọc nó", \`read\` quá khứ nhái âm \`ready\`
"Tôi khỏe, cảm ơn" trả lời cho \`How are you\`|"Anh ấy làm tốt", hỏi bạn chứ không hỏi anh ấy
"Rẽ trái ở đây", \`left\` ở đây là bên trái|"Đó là quán cà phê", chỉ lặp từ \`coffee\`
"Lúc mười hai rưỡi" trả lời cho \`When\`|"Với sếp tôi" trả lời cho \`Who\`
"Việc đó tốn tiền", không chỉ đường|"Tàu này mới", chỉ liên quan đến nhà ga
"Cửa đang mở", \`door\` nhái âm \`floor\`|"Vâng, chính thức rồi", \`official\` nhái âm \`office\`
"Lúc chín giờ" trả lời cho \`When\`|"Hẹn gặp lại", \`later\` nhái âm \`late\`
"Anh ấy khỏe" trả lời cho \`How is he\`|"Anh ấy đang làm việc đó", hỏi nghề chứ không hỏi đang làm gì
"Đó là phong tục", \`custom\` nhái âm \`customer\`|"Tôi sẽ mặc áo khoác", không liên quan
"Tôi sẵn sàng rồi", hỏi báo cáo chứ không hỏi bạn|"Trên bàn bạn" trả lời cho \`Where\`
"Đó là trang cuối", \`last\` ở đây là cuối cùng|"Hai mươi bản" trả lời cho \`How many\`
"Nó đã rất hữu ích", \`helpful\` nhái \`help\` và nói về quá khứ|"Một vé xem phim", \`movie\` nhái âm \`move\`
"Tôi cần tiền lẻ", \`change\` ở đây là tiền lẻ|"Có ba mươi", \`thirty\` nhái âm \`Thursday\`
"Nó chưa bật", \`on\` ở đây là đang bật|"Tôi sẽ thử gọi", \`try\` ở đây là cố gắng
"Trong hai tiếng" trả lời cho \`How long\`|"Đó là món quà đẹp", \`present\` nhái âm \`presentation\`
"Tôi thích chèo thuyền buồm", \`sailing\` nhái âm \`sale\`|"Nó dành cho bạn", không liên quan
"Tôi không phải người Nhật", \`Japanese\` nhái \`Japan\`|"Một vé máy bay", chỉ liên quan đến chuyến đi
"Chuyến bay rất dễ chịu" trả lời cho \`How was\`|"Từ cổng số chín" trả lời cho \`Where\`
"Tôi ăn nhanh", \`fast\` nhái âm \`breakfast\`|"Giải thưởng là xe hơi", \`prize\` nhái âm \`price\`
"Vâng, nó đóng cửa rồi". \`Which\` không trả lời \`Yes\`|"Bằng taxi" trả lời cho \`How\`
"Đến quầy lễ tân" trả lời cho \`Where\`|"Nó rất nặng" là nói cân nặng
"Cho vị trí bán hàng" trả lời cho \`What for\`|"Cạnh văn phòng tôi" trả lời cho \`Where\`
"Theo thứ tự bảng chữ cái", \`order\` ở đây là thứ tự|"Ở nhà kho" trả lời cho \`Where\`
"Đó là tầng cao hơn", \`higher\` nhái âm \`hired\`|"Cô ấy đã giúp tôi", \`assisted\` nhái \`assistant\`
"Nó gần đây", \`close\` ở đây là gần|"Vâng, trời có gió", \`windy\` nhái âm \`window\`
"Tôi sẽ nghe lời khuyên của bạn", \`advice\` nhái âm \`advertise\`|"Nó được sản xuất hồi tháng Năm", \`produced\` nhái \`product\`
"Giờ nó đang được bán", \`on sale\` nhái \`sales\`|"Tôi đã tìm nó", \`looked for\` nhái \`looks\`
"Làm ơn xem danh sách", \`check\` ở đây là kiểm tra|"Vâng, tôi trả rồi". Câu chọn A hoặc B không trả lời \`Yes\`
"Tấm bảng ở đằng kia", \`sign\` ở đây là bảng hiệu|"Liên lạc tôi qua email", \`contact\` nhái âm \`contract\`
"Nó không đáng", \`worth it\` nhái \`warranty\`|"Ở tiệm sửa chữa" trả lời cho \`Where\`
"Anh ấy là người lạ", \`stranger\` nhái \`strange\`|"Nó làm bằng thép", \`made\` nhái \`making\`
"Tàu bị trễ", \`train\` nhái âm \`rains\`|"Thứ Bảy trước tôi làm rồi", câu hỏi nói về sắp tới
"Vâng, mỗi ngày", \`every day\` nhái \`everyone\`|"Đó là thiệp mời", chỉ lặp từ \`invitation\`
"Cô ấy đoạt giải", chỉ lặp từ \`award\`|"Vào tối thứ Sáu" trả lời cho \`When\`
"Từ nhà thuốc" trả lời cho \`Where\`|"Nó có vị khó chịu", không nói số lần
"Nó ở trong cửa hàng", \`shop\` nhái âm \`workshop\`|"Máy tính tiền bị hỏng", \`register\` ở đây là máy tính tiền
`.trim().split('\n').map(l => l.split('|'));
const WHY1 = `
Con mèo đang đóng cửa sổ.|Con mèo đang uống từ cái tách.|Con mèo đang mang máy tính.
Con gấu đang rửa tách.|Con gấu đang ngồi ở bàn.|Con gấu đang mua bánh mì.
Con thỏ đang cắt hoa.|Con thỏ đang bơi dưới nước.|Con thỏ đang trồng cây.
Con ếch đang sửa xe đạp.|Con ếch đang chờ xe buýt.|Con ếch đang đỗ xe hơi.
Chim cánh cụt đang trả tiền.|Chim cánh cụt đang xếp trái cây lên kệ.|Chim cánh cụt đang bước vào xe hơi.
Họ đang đứng cạnh bàn.|Họ đang dọn bàn ăn.|Họ đang nhìn ra cửa sổ.
Vài người đang đọc sách.|Cái kệ đang được sơn.|Sách đang được bỏ vào thùng.
Họ đang lên xe buýt.|Họ đang băng qua đường.|Họ đang xếp dù lại.
Con mèo đang viết thư.|Con mèo đang mua sách.|Con mèo đang đứng cạnh cửa.
Con thỏ đang chụp ảnh.|Con thỏ đang mở thùng.|Con thỏ đang uống nước.
Con ếch đang rửa chén.|Con ếch đang ăn ở bàn.|Con ếch đang nhìn ra cửa sổ.
Có con mèo dưới gầm bàn.|Có hai máy tính trên bàn.|Có cái đèn trên bàn.
Con gấu đang mở thùng.|Con gấu đang ngồi trên thùng.|Con gấu đang trả tiền cái thùng.
Gà con đang trèo hàng rào.|Gà con đang trồng hoa.|Gà con đang đóng cửa.
Có quần áo trong xe đẩy.|Xe đẩy trống không.|Xe đẩy ở trước một ngôi nhà.
Có ba con chim trên cây.|Cây nằm trên kệ.|Con thỏ đang bưng cái chậu.
Họ đang ngồi trên ghế dài.|Họ đang chạy dưới mưa.|Họ đang bước xuống xe hơi.
Có thực đơn trên tường.|Ghế ở trên bàn.|Tách ở dưới sàn.
Chim cánh cụt đang tắt đèn.|Chim cánh cụt đang vẽ tranh.|Chim cánh cụt đang dời bàn.
Có con chó trên ghế sofa.|Vài quyển sách ở dưới sàn.|Con mèo đang ngủ trên giường.
Con gấu đang lau kệ.|Con gấu đang gọi cà phê.|Con gấu đang đội mũ vào.
Vài cái thùng đang được mở.|Con gấu đang chất hàng lên xe tải.|Các kệ đầy sách.
Xe đạp được dựng cạnh cây.|Con ếch đang đi bộ trên đường.|Vài người đang ngồi dưới cây.
Rau đang được rửa.|Cái nồi ở trong bồn rửa.|Con ếch đang mở tủ lạnh.
Sách đang được dời đi.|Các kệ trống không.|Có bức tranh treo phía trên kệ.
Cửa sổ đang được lau.|Máy tính đang được sửa.|Bàn phủ đầy giấy tờ.
Con thỏ đang bỏ điện thoại vào túi.|Con thỏ đang tìm điện thoại.|Con thỏ đang viết lên bảng.
Bức tranh đang được vẽ.|Bàn đang được dọn sạch.|Họ đang rời phòng.
Hàng rào bị đổ.|Hàng rào đang được dựng.|Sơn đang được bán.
Họ đang xếp dù lại.|Họ đang lên xe buýt.|Họ đang mua vé.
Màn hình đã bị tắt.|Chim cánh cụt đang phát giấy.|Chim cánh cụt đang rời phòng.
Khách đang trả tiền ở quầy.|Các kệ đang được sơn.|Hàng đang được bỏ vào túi.
`.trim().split('\n').map(l => l.split('|'));
const optsOf = o => Array.isArray(o) ? o : o.split('|');
WHY1.forEach((v, i) => { P1[i].vis = [P1[i].vi, ...v]; });
// Bài ngữ pháp cần xem lại cho từng câu Part 5 (dấu - là câu từ vựng)
const GR5 = 'present - prep poss noun compare past wordform modal conj wordform prep passive noun perfect toving conj wordform relative prep wordform toving agree wordform - - - - conj modal past prep compare toving passive - wordform conj be be noun noun be - article poss poss poss - article present dodoes dodoes - present modal there cont there - - cont prep prep wh - - prep past future - past future - modal wordform - wordform - modal compare perfect perfect compare - perfect passive passive - - passive - toving conj toving conj conj past relative cond future relative cond - agree agree agree agree modal -'.split(' ');
const GRF = {
1: 'passive2 - wordform2 conj wordform wordform2 poss perfect conj relative wordform - prep wordform conj partic compare conj wordform2 perfect cond subjunctive passive2 quant wordform2 agree pronoun2 - wordform2 tense2'.split(' '),
2: 'wordform passive2 prep conj poss wordform compare relative2 - - wordform perfect edadj passive2 conj - - subjunctive conj quant wordform2 toving relative - tense2 wordform - wordform2 - passive2'.split(' '),
3: 'wordform2 perfect wordform compare relative - past toving2 cond2 perfect compare conj toving wordform2 - subjunctive - wordform2 conj wordform prep wordform2 conj - wordform linkadv conj wordform2 agree edadj'.split(' ')};
