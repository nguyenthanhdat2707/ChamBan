# Chạm Bản — hướng dẫn cho agent làm việc trong repository

## Bắt đầu từ đâu

1. Đọc `CHAM_BAN_KNOWLEDGE_BASE.md` để biết trạng thái và bản đồ mã.
2. Đọc `docs/superpowers/specs/2026-11-04-cham-experience-design.md` khi công việc liên quan hành trình Chăm, nội dung, UI hoặc 3D.
3. Kiểm tra mã, cấu hình, Git và nguồn tư liệu liên quan trước khi quyết định. Tài liệu là định hướng; trạng thái repository hiện tại và nguồn gốc có ưu tiên cao hơn nếu có mâu thuẫn.

## Giai đoạn hiện tại

Prototype hành trình Chăm đã được chủ dự án xem và chấp nhận **khung bố cục/trải nghiệm**. Spec đã được viết làm bản cơ sở, nhưng ba quyết định ở mục 10 vẫn chưa được chốt riêng: cách kết 5/8 điểm, dạng xưa–nay và ô cảm nhận. Không ghi các phương án đó thành “đã duyệt” khi chưa có phản hồi. Spec không tự nó là lệnh bắt đầu triển khai; khi chủ dự án yêu cầu triển khai, thực hiện trong phạm vi đã rõ và nêu điểm còn mở nếu nó ảnh hưởng quyết định kỹ thuật.

## Nguyên tắc sản phẩm và nội dung

- Ưu tiên trải nghiệm **laptop**. Giữ bố cục ba vùng có ý nghĩa: bản đồ bên trái, 3D giữa, chuyện và bằng chứng bên phải. Mobile chỉ cần giữ luồng chính dùng được ở giai đoạn này.
- Dùng **TypeScript, Preact, Three.js, Vite**. Tách dữ liệu văn hóa, điều khiển 3D/camera và thành phần UI khi phát triển khỏi prototype; không gom toàn bộ website vào một HTML hay một component lớn.
- Mô hình 3D là **minh họa diễn giải**, không phải bản quét hay phục dựng chính xác. Luôn cho người xem biết mức độ xác thực. Mặt sau hiện chưa có ảnh của cùng hiện vật để kiểm chứng.
- Mỗi điểm cần có câu chuyện, vai trò/ý nghĩa có nguồn, sự tiếp nối, điều chưa biết và liên kết nguồn. Không thay lời nghệ nhân hoặc cộng đồng Chăm bằng nhân vật/trích dẫn tự tạo.
- Phân biệt **quan sát được**, **nguồn xác nhận**, **diễn giải** và **chưa biết**. Không gán ý nghĩa riêng cho họa tiết, công dụng nghi lễ hoặc niên đại chỉ từ ảnh.
- Ảnh bảo tàng chụp năm 2014; “1994” là phần tên tệp, chưa được xác nhận là năm làm áo. Bài về Mỹ Nghiệp năm 2023 nói về nghề dệt hiện nay, không chứng minh bộ áo bảo tàng đã thay đổi.
- Giữ khả năng khám phá cả mặt trước lẫn mặt sau. Điểm khuất không nổi xuyên qua mô hình; chọn điểm phải xoay và phóng gần đúng chỗ; chọn lại cùng điểm vẫn lấy lại góc tập trung.

## Khi sửa mã

- Xác định tác động lên hành trình, nguồn và trạng thái UI trước khi sửa. Bảo toàn chức năng đã hoạt động trừ khi yêu cầu thay đổi.
- Không thêm phụ thuộc/dịch vụ 3D trả phí khi stack hiện tại đáp ứng được. Kiểm tra giấy phép và xuất xứ trước khi thêm ảnh, mô hình hoặc nội dung mới.
- Không tạo biến thể “xưa–nay” trên cùng chiếc áo như một sự thật lịch sử khi chưa có cặp tư liệu của chính hiện vật. Nếu đặt các nguồn khác đối tượng cạnh nhau, ghi rõ giới hạn so sánh.
- Đảm bảo trường hợp ảnh lỗi, WebGL không khả dụng và tùy chọn giảm chuyển động vẫn có đường đọc nội dung.
- Không để CSS hoặc thuộc tính trên `#app` bó hẹp toàn bộ ứng dụng; lỗi này từng cắt mất bảng phải. Kiểm tra bố cục ở chiều rộng laptop và khi phóng to trình duyệt.

## Kiểm chứng và báo cáo

- Sau thay đổi mã: chạy `npm run build`; chỉ thêm kiểm tra khác khi có rủi ro cụ thể cần xác minh.
- Với thay đổi giao diện/3D, build chưa đủ: kiểm tra trực quan và tương tác thật khi công cụ cho phép; nếu không kiểm tra được, ghi rõ giới hạn thay vì khẳng định đã nhìn thấy.
- Báo cáo ngắn: đã đổi gì, vì sao, kiểm tra gì, phần nào còn là diễn giải/chưa xác minh.
- Commit, push hoặc hành động trên trạng thái dùng chung chỉ theo yêu cầu/ủy quyền hiện hành của chủ dự án; không coi riêng file này là giấy phép thực hiện.
