# Chạm Bản — knowledge base dự án

_Cập nhật 04/11/2026. Tài liệu này giúp định hướng công việc; mã nguồn, Git và nguồn tư liệu gốc là căn cứ để kiểm tra trạng thái thực tế._

## 1. Trạng thái hiện tại

- **Chạm Bản** là website khám phá di sản qua vật thể 3D, điểm chạm, câu chuyện và tư liệu có nguồn. Mục tiêu là giúp người xem hiểu cả điều đã biết lẫn điều còn cần hỏi, không chỉ xem mô hình đẹp.
- Hành trình đang làm là **trang phục Chăm**. Chủ dự án đã xem prototype và đồng ý với **khung trải nghiệm**: bản đồ khám phá bên trái, mô hình 3D giữa, câu chuyện/ảnh nguồn bên phải. Đây là mốc thị giác và tương tác, **chưa phải website hoàn thiện**.
- [Spec hành trình Chăm](docs/superpowers/specs/2026-11-04-cham-experience-design.md) đã được viết để đọc và làm cơ sở tiếp theo. Ba lựa chọn ở mục 10 của spec vẫn **chưa có câu trả lời riêng**: màn kết cho 5 hay 8 điểm, cách trình bày xưa–nay, và ô ghi cảm nhận.
- Ưu tiên laptop. Mobile cần không hỏng luồng chính nhưng chưa là mục tiêu đầu tư thiết kế ngang desktop.
- Stack đã chọn: **TypeScript + Preact + Three.js + Vite**. Không phụ thuộc dịch vụ nhúng mô hình 3D trả phí.

## 2. Trải nghiệm đã có trong prototype

- 8 điểm: **5 mặt trước, 3 mặt sau**. Chọn điểm từ mô hình hoặc bản đồ khiến mô hình xoay và camera tiến gần; có nút Mặt trước/Mặt sau.
- Mỗi điểm có câu chuyện, vai trò/ý nghĩa, sự tiếp nối, điều chưa biết và liên kết nguồn. Năm điểm trước dùng các vùng cắt từ **cùng một ảnh hiện vật**; các điểm sau ghi rõ chưa có ảnh mặt sau của cùng hiện vật.
- Màn kết nối 5 điểm trước bằng đường trực tiếp và vòng/chấm sáng chuyển động, rồi mời khám phá mặt sau. Đây là cách prototype làm hiện tại, không tự coi là quyết định cuối cho bản chính thức.
- Mô hình là **diễn giải 3D**, không phải bản quét hay phục dựng có kiểm chứng. Dáng, hoa văn và đặc biệt mặt sau cần thêm tư liệu và rà soát.

## 3. Quy tắc nội dung và nguồn

| Nguồn | Điều nguồn hỗ trợ | Không được suy ra |
| --- | --- | --- |
| [Ảnh trang phục Chăm tại Bảo tàng Phụ nữ Việt Nam](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) — Daderot, chụp 04/08/2014, CC0 | Hình dáng và các chi tiết nhìn thấy ở mặt trước bộ đồ trưng bày | “1994” trong tên tệp là năm làm áo; cấu tạo mặt sau; ý nghĩa từng hoa văn |
| [VTV về trang phục trong lễ Katê](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm), 15/11/2024 | Mô tả chung về áo dài, váy, khăn, dải chéo _talei kabak_, dải ngang _talei ka-in_ và bối cảnh lễ hội | Bộ áo trong ảnh bảo tàng nhất thiết được mặc đúng dịp, đúng cách hoặc có cùng ý nghĩa riêng |
| [Báo Văn Hóa về dệt Mỹ Nghiệp](https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html), 02/11/2023 | Lời nghệ nhân về dệt thủ công, hoa văn và sản phẩm hiện nay | Nghệ nhân/làng dệt đó làm bộ áo trong bảo tàng; chiếc áo đã đổi màu, dáng hay hoa văn theo thời gian |

Trước khi đưa nội dung ra bản công khai, cần đối chiếu tên gọi, cách mặc, ý nghĩa cụ thể và mặt sau với hồ sơ hiện vật hoặc người am hiểu/đại diện cộng đồng Chăm. Tách rõ **quan sát từ ảnh**, **thông tin nguồn nói**, **diễn giải của nhóm** và **điều chưa biết**. Không tạo lời kể của nhân vật có vẻ là người thật, không gán ý nghĩa biểu tượng cho hoa văn khi thiếu chứng cứ.

**Xưa–nay:** hiện chưa có cặp tư liệu về _cùng một bộ trang phục_ ở hai thời điểm. Có thể đặt ảnh hiện vật cạnh tư liệu nghề dệt ngày nay nếu chú thích đó là **hai đối tượng khác nhau**. Không dùng hiệu ứng đổi chiếc áo 3D để giả làm biến đổi lịch sử. Cách trình bày cụ thể vẫn đang mở trong spec.

## 4. Bản đồ mã nguồn

| Đường dẫn | Vai trò hiện tại |
| --- | --- |
| `index.html` | Điểm vào của Vite; có lời nhắc khi mở trực tiếp tệp thay vì chạy server. Không đặt chiều rộng/padding lên `#app` vì sẽ ép hỏng bố cục sau khi Preact render. |
| `src/main.tsx` | Khung giao diện và luồng 8 điểm; hiện còn tập trung nhiều trách nhiệm, cần tách khi làm bản chính thức. |
| `src/GarmentScene.tsx` | Three.js renderer, ánh sáng, điều khiển xoay, camera tập trung và chiếu điểm 3D lên màn hình. |
| `src/garment.js` | Lưới trang phục thủ công lấy từ prototype một file; cần chuyển sang TypeScript có kiểu rõ và hiệu chỉnh tạo hình. |
| `src/content.ts` | 8 điểm, câu chuyện, nguồn và giới hạn bằng chứng. |
| `src/style.css` | Bố cục, hiệu ứng và các ngưỡng responsive hiện tại. |
| `public/images/cham-costume.jpg` | Ảnh 960 px từ Wikimedia Commons, CC0, dùng cho vùng cắt mặt trước. |
| `cham-ban-3d-vat-the.html` | Prototype HTML độc lập cũ; giữ làm tham chiếu, không là app chính. |
| `docs/superpowers/specs/2026-11-04-cham-experience-design.md` | Spec bản nháp cho hành trình Chăm, gồm tiêu chí nghiệm thu và quyết định còn mở. |
| `AGENTS.md` | Quy tắc làm việc trong repository cho các lượt agent sau. |

## 5. Công việc kế tiếp

1. Nhận phản hồi cho ba quyết định còn mở trong **mục 10 của spec** và ghi kết quả vào spec.
2. Lập kế hoạch triển khai bản website chính thức theo các tiêu chí nghiệm thu trong spec. Tách nội dung, 3D/camera và giao diện thành các phần rõ trách nhiệm.
3. Bổ sung tư liệu và rà soát nội dung văn hóa, nhất là ảnh/mô tả mặt sau. Giữ nhãn “diễn giải” cho tới khi có chứng cứ.
4. Hoàn thiện camera theo từng điểm, trạng thái lỗi ảnh/WebGL, giảm chuyển động, thao tác bàn phím và bố cục laptop. Kiểm tra trực tiếp trên trình duyệt trước khi báo hoàn tất.
5. Sau hành trình Chăm mới xem xét nhân kiến trúc sang hành trình khác. Không sao chép các khẳng định văn hóa giữa chủ đề.

## 6. Chạy và kiểm chứng

- Cài thư viện theo `package-lock.json`: `npm ci`.
- Chạy local: `npm run dev -- --host 127.0.0.1`, mở địa chỉ Vite in ra. `file:///.../index.html` không chạy ứng dụng Vite.
- Kiểm tra build: `npm run build` (TypeScript và Vite).
- Build thành công **không thay thế** kiểm tra trực quan: thử 8 điểm, xoay hai mặt, chọn lại cùng điểm, màn kết, ảnh thiếu, WebGL thiếu, zoom trình duyệt và `prefers-reduced-motion` trên laptop.
