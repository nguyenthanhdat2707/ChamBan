# Chạm Bản — knowledge base dự án

Cập nhật: 04/11/2026. Đây là bản đồ định hướng; mã nguồn và nguồn tư liệu gốc có ưu tiên cao hơn khi có mâu thuẫn.

## Mục tiêu

Chạm Bản cho người xem khám phá di sản bằng thao tác xoay một vật thể, chạm vào các dấu vết, xem ảnh và tư liệu, rồi nối các dấu vết thành một câu chuyện. Bản thử hiện tập trung vào **trang phục Chăm** và màn hình **laptop**.

## Quyết định đã chốt

- Stack: **TypeScript + Preact + Three.js + Vite**. Dùng 3D tự dựng, không phụ thuộc nền tảng mô hình 3D trả phí.
- Mô hình là **minh họa diễn giải**, không phải bản quét hay bản phục dựng chính xác hiện vật.
- Tám điểm khám phá: **năm ở mặt trước, ba ở mặt sau**. Bấm điểm đưa góc nhìn tới chi tiết và phóng gần; có nút đổi mặt trước/sau.
- Ảnh thật hiện trong bảng tư liệu cho năm điểm mặt trước. Năm vùng cắt dùng **cùng một ảnh hiện vật**, không phải năm ảnh từ năm nguồn. Ba điểm mặt sau dùng mô hình minh họa và ghi rõ chưa có ảnh mặt sau cùng hiện vật.
- Màn kết nối **năm điểm mặt trước** trên mô hình, không có điểm trung tâm; ba điểm mặt sau tiếp tục hành trình bằng bản đồ khám phá. Vòng tròn và chấm sáng chuyển động nhẹ. Tôn trọng tùy chọn giảm chuyển động.
- Bố cục desktop dùng một khung trải nghiệm ba vùng: bản đồ khám phá, mô hình, câu chuyện và tư liệu. Mobile hiện chỉ cần dùng được, chưa là trọng tâm thiết kế.
- Không suy từ ảnh một bộ trang phục và bài viết về làng dệt thành sự thay đổi trực tiếp của chính bộ trang phục.

## Nguồn tư liệu

1. [Ảnh trang phục Chăm ở Bảo tàng Phụ nữ Việt Nam](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG): tác giả Daderot, chụp 04/08/2014, giấy phép CC0. Tên tệp chứa “1994”; chưa có hồ sơ hiện vật chứng minh đó là năm tạo tác.
2. [VTV về trang phục truyền thống trong lễ Katê](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm), 15/11/2024: mô tả áo dài, váy, khăn, talei kabak và talei ka-in cùng vai trò trong lễ hội. Đây là tư liệu về trang phục nói chung, không phải hồ sơ bộ áo bảo tàng.
3. [Bài Báo Văn Hóa về làng dệt Mỹ Nghiệp](https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html), 02/11/2023: ghi lời nghệ nhân về dệt thủ công, hoa văn và sản phẩm. Bài viết không xác nhận nguồn gốc hay lịch sử thay đổi của chiếc áo trong ảnh bảo tàng.

Mỗi khẳng định về văn hóa cần có nguồn cụ thể. Phân biệt điều quan sát được, điều nguồn nói, suy luận của nhóm và phần chưa biết. Ưu tiên tiếng nói của cộng đồng Chăm khi phát triển nội dung.

## Cấu trúc mã hiện tại

- `index.html`: điểm vào ứng dụng Vite.
- `src/main.tsx`: khung giao diện và hành trình tám điểm.
- `src/GarmentScene.tsx`: Three.js, ánh sáng, xoay mô hình, chiếu điểm từ 3D sang màn hình.
- `src/garment.js`: thuật toán dựng lưới trang phục được tách từ prototype; cần chuyển sang TypeScript có kiểu đầy đủ ở giai đoạn hoàn thiện.
- `src/content.ts`: tám điểm, câu chuyện, vai trò, nguồn tư liệu và ranh giới bằng chứng.
- `src/style.css`: bố cục và chuyển động.
- `public/images/cham-costume.jpg`: bản ảnh 960px từ Wikimedia Commons, giấy phép CC0; liên kết ảnh gốc và tác giả hiển thị trong giao diện.
- `cham-ban-3d-vat-the.html`: prototype một file cũ, giữ làm tham chiếu, không phải ứng dụng chính.

Chạy `npm install`, sau đó `npm run dev`; kiểm tra bản đóng gói bằng `npm run build`.

## Giới hạn của bản thử

- Tạo hình trang phục còn mang tính gợi hình; mặt sau và chi tiết hoa văn chưa được đối chiếu với hồ sơ nhiều góc.
- Cả năm ảnh chi tiết mặt trước là vùng cắt từ một ảnh; cần thêm ảnh có giấy phép và nguồn rõ nếu muốn thấy vật liệu hoặc kỹ thuật ở độ gần cao hơn. Mặt sau vẫn cần ảnh của chính hiện vật hoặc một hồ sơ bảo tàng.
- Chưa có cơ chế xưa–nay trực quan vì hiện không có cặp tư liệu của **cùng một bộ trang phục** ở hai thời điểm. Không tạo biến thể 3D tùy đoán để giả làm chứng cứ.
- Chưa có backend hoặc tính năng gửi cảm nhận.
- Bản build đã được kiểm tra; kiểm thử thị giác trực tiếp và thử thao tác trên trình duyệt của người dùng vẫn cần thực hiện trước khi coi bản này là thiết kế cuối.

## Hướng tiếp theo

Người dùng xem bản thử trên laptop và phản hồi bố cục, độ rõ của ảnh, chất lượng mô hình, nhịp chuyển động của màn kết. Sau đó mới chốt spec sản phẩm và mở rộng các hành trình khác.
