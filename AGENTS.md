# Chạm Bản — hướng dẫn cho agent làm việc trong repository

## Bắt đầu từ đâu

1. Đọc `CHAM_BAN_KNOWLEDGE_BASE.md` để biết trạng thái và bản đồ mã.
2. Đọc `docs/superpowers/specs/2026-11-04-cham-experience-design.md` khi công việc liên quan hành trình Chăm, nội dung, UI hoặc 3D.
3. Kiểm tra mã, cấu hình, Git và nguồn tư liệu liên quan trước khi quyết định. Tài liệu là định hướng; trạng thái repository hiện tại và nguồn gốc có ưu tiên cao hơn nếu có mâu thuẫn.

## Giai đoạn hiện tại

Prototype hành trình Chăm đang được điều chỉnh theo phản hồi của chủ dự án. Bố cục mới bỏ cột điều hướng trái: sân 3D và bảng đọc nhanh nằm cạnh nhau trên laptop. Chạm điểm lần đầu để camera tiến gần, hiện thẻ và ảnh; chạm lại cùng điểm mở màn hình riêng đọc sâu, nguồn và ô suy nghĩ. Thanh kéo toàn cục chia hai cách thể hiện của **toàn bộ mô hình 3D**; phía “nay” là minh họa cách điệu, không phải lịch sử đã kiểm chứng của hiện vật. Số điểm không cố định. Thời điểm màn kết và tư liệu so sánh ở từng chi tiết vẫn còn mở về mặt biên tập.

## Nguyên tắc sản phẩm và nội dung

- Ưu tiên trải nghiệm **laptop**. Giữ hai vùng chính: mô hình 3D rộng và bảng đọc nhanh; thẻ ngắn xuất hiện gần điểm được chọn. Màn đọc sâu riêng có mô hình tập trung và câu chuyện/ảnh/nguồn. Không đưa cột điều hướng trái trở lại nếu chưa có yêu cầu mới. Mobile chỉ cần giữ luồng chính dùng được ở giai đoạn này.
- Dùng **TypeScript, Preact, Three.js, Vite**. Tách dữ liệu văn hóa, điều khiển 3D/camera và thành phần UI khi phát triển khỏi prototype; không gom toàn bộ website vào một HTML hay một component lớn.
- Mô hình 3D là **minh họa diễn giải**, không phải bản quét hay phục dựng chính xác. Luôn cho người xem biết mức độ xác thực. Mặt sau hiện chưa có ảnh của cùng hiện vật để kiểm chứng.
- Không ấn định số điểm. Mỗi điểm xuất bản cần có câu chuyện, vai trò/ý nghĩa và lý do có nguồn, sự tiếp nối, điều chưa biết và liên kết nguồn. Nếu nguồn không đủ, ghi giới hạn hoặc bỏ điểm; không thay lời nghệ nhân hoặc cộng đồng Chăm bằng nhân vật/trích dẫn tự tạo.
- Phân biệt **quan sát được**, **nguồn xác nhận**, **diễn giải** và **chưa biết**. Không gán ý nghĩa riêng cho họa tiết, công dụng nghi lễ hoặc niên đại chỉ từ ảnh.
- Ảnh bảo tàng chụp năm 2014; “1994” là phần tên tệp, chưa được xác nhận là năm làm áo. Bài VTV năm 2024 và Tạp chí Văn hóa Nghệ thuật ghi nhận màu sắc áo dài Chăm hiện nay đa dạng hơn trước kia ở cấp độ thực hành trang phục dự lễ hội. Bài về Mỹ Nghiệp năm 2023 nói về nghề dệt hiện nay. Không nguồn nào trong số đó chứng minh bộ áo bảo tàng đã thay đổi.
- Thanh kéo mô hình luôn hiện để người xem đối chiếu hai **cách thể hiện**. Trong màn đọc sâu, chỉ kể thay đổi của chính chi tiết hoặc thực hành liên quan khi có nguồn tương ứng. Tách điều nguồn ghi nhận khỏi diễn giải về hiện đại hóa; câu hỏi suy ngẫm phải mở. Bản đầu lưu câu trả lời trong trình duyệt, cho sửa/xóa và không công khai.
- Giữ khả năng khám phá cả mặt trước lẫn mặt sau. Điểm khuất không nổi xuyên qua mô hình; chạm lần đầu phải xoay/phóng gần đúng chỗ; chạm lần hai vào cùng điểm mở màn hình sâu. Nút quay lại trả về hành trình.

## Khi sửa mã

- Xác định tác động lên hành trình, nguồn và trạng thái UI trước khi sửa. Bảo toàn chức năng đã hoạt động trừ khi yêu cầu thay đổi.
- Không thêm phụ thuộc/dịch vụ 3D trả phí khi stack hiện tại đáp ứng được. Kiểm tra giấy phép và xuất xứ trước khi thêm ảnh, mô hình hoặc nội dung mới.
- Biến thể màu/phom của mô hình bên “nay” chỉ là **đề xuất minh họa**. Không trình bày nó như sự thay đổi lịch sử của chính chiếc áo khi chưa có cặp tư liệu. Nếu đặt các nguồn khác đối tượng cạnh nhau, ghi rõ giới hạn so sánh.
- Đảm bảo trường hợp ảnh lỗi, WebGL không khả dụng và tùy chọn giảm chuyển động vẫn có đường đọc nội dung.
- Không để CSS hoặc thuộc tính trên `#app` bó hẹp toàn bộ ứng dụng; lỗi này từng cắt mất bảng phải. Kiểm tra bố cục ở chiều rộng laptop và khi phóng to trình duyệt.

## Kiểm chứng và báo cáo

- Sau thay đổi mã: chạy `npm run build`; chỉ thêm kiểm tra khác khi có rủi ro cụ thể cần xác minh.
- Với thay đổi giao diện/3D, build chưa đủ: kiểm tra trực quan và tương tác thật khi công cụ cho phép; nếu không kiểm tra được, ghi rõ giới hạn thay vì khẳng định đã nhìn thấy.
- Báo cáo ngắn: đã đổi gì, vì sao, kiểm tra gì, phần nào còn là diễn giải/chưa xác minh.
- Commit, push hoặc hành động trên trạng thái dùng chung chỉ theo yêu cầu/ủy quyền hiện hành của chủ dự án; không coi riêng file này là giấy phép thực hiện.
