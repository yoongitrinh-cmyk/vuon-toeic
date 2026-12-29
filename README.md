# Vườn TOEIC

Trang tự học TOEIC bằng tiếng Việt, đi từ con số 0 và hướng tới 600–800.

- Lộ trình 160 ngày: 60 ngày nền tảng, rồi 100 ngày tăng tốc
- 1.512 từ vựng trong 126 chủ đề, chia ba tầng: cơ bản, công sở, trung và cao
- 43 bài ngữ pháp, 10 bài phát âm
- Ba đề đầy đủ 200 câu, 45 phút nghe và 75 phút đọc, băng nghe tự chạy một lần
- Luyện từng Part từ 1 đến 7, giải thích sau mỗi câu, nói rõ vì sao lựa chọn của bạn chưa đúng
- Giọng đọc Mỹ, Anh, Úc, Canada, có thể bật thêm tiếng ồn nền
- Luyện nói bằng micro và luyện viết, chấm điểm trên 100%, từ 80% là đạt
- 12 đề thi hằng tuần đủ nghe, nói, đọc, viết
- Khu vườn có 20 bé thú, mỗi ngày học nở thêm hoa

## Cách dùng

Mở https://yoongitrinh-cmyk.github.io/vuon-toeic/ bằng Chrome hoặc Edge. Phần luyện nói cần micro.

Tiến độ học được lưu trong trình duyệt đang dùng, nên xóa dữ liệu trình duyệt là mất. Vào mục **Sao lưu vườn** để tải tệp JSON về cất, hoặc lấy mã để mang sang trang khác, máy khác.

## Ghi chú khi sửa

- HTML, CSS và JavaScript thuần, không cần cài đặt hay build.
- Từ vựng nằm trong `js/vocab.js`, `js/vocab2.js`, `js/vocab3.js`. Ngữ pháp trong `js/grammar.js`, `js/grammar2.js`. Câu luyện trong `js/practice.js`, `js/exams.js`. Ba đề đầy đủ trong `js/full1.js` đến `js/full3.js`. Lý do từng đáp án sai trong `js/why.js`.
- Giọng đọc thu sẵn nằm trong `am/`, mục lục là `js/audio.js` do máy tạo ra. Sửa một câu tiếng Anh thì phải tạo lại giọng cho câu đó, nếu không trang dùng tạm giọng của trình duyệt.
- Từ điển chính tả `js/words.js` do máy tạo ra, đừng sửa tay.
- Từ và câu hỏi được nhớ theo vị trí. Chỉ thêm ở cuối danh sách, đừng chèn giữa, xóa hay đổi thứ tự, để không làm lệch tiến độ đã lưu.
- Trong câu hỏi, đáp án đúng luôn viết đầu tiên, trang tự xáo trộn.

## Nguồn

- Ảnh Part 1: từng ảnh có tên tác giả và giấy phép ở mục **Nguồn ảnh và giọng đọc** trong trang.
- Giọng Mỹ và Anh do máy đọc: Kokoro-82M, giấy phép Apache 2.0.
- Giọng Úc, Canada do máy đọc và các câu người thật đọc ở mục **Bốn giọng**: dữ liệu VCTK của Đại học Edinburgh, giấy phép CC BY 4.0.
- Tiếng ồn nền: bộ DEMAND, giấy phép CC BY-SA 3.0.
- Bảng phiên âm `js/phon.js` rút gọn từ CMU Pronouncing Dictionary, © Carnegie Mellon University, giấy phép BSD.
- Từ điển chính tả `js/words.js` chọn từ danh sách từ SCOWL, © Kevin Atkinson. Lời ghi bản quyền nằm ở đầu tệp.

Các đề trong trang được viết riêng theo cấu trúc của ETS, không phải đề thi thật. TOEIC là nhãn hiệu của ETS. Trang này là tài liệu tự học, không liên kết với ETS.
