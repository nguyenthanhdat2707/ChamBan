# Chạm Bản — knowledge base dự án

> **Lưu ý 07/11/2026:** Tài liệu dưới đây ghi trạng thái cũ. Để tiếp nhận toàn dự án theo mã hiện tại, đọc [handoff 07/11/2026](docs/handoffs/2026-11-07-project-handoff.md) trước. Mã và nguồn gốc vẫn là căn cứ cuối.

_Cập nhật 04/11/2026. Tài liệu này giúp định hướng công việc; mã nguồn, Git và nguồn tư liệu gốc là căn cứ để kiểm tra trạng thái thực tế._

## 1. Trạng thái hiện tại

- **Chạm Bản** là website khám phá di sản qua vật thể 3D, điểm chạm, câu chuyện và tư liệu có nguồn. Mục tiêu là giúp người xem hiểu cả điều đã biết lẫn điều còn cần hỏi, không chỉ xem mô hình đẹp.
- Hành trình đang làm là **trang phục Chăm**. Theo phản hồi mới nhất, bố cục laptop có **sân 3D bên trái và bảng đọc nhanh bên phải**; cột điều hướng trái đã bỏ. Chạm điểm lần đầu để xoay/phóng gần và xem thông tin nhanh; chạm lại cùng điểm để mở **màn hình riêng** đọc sâu.
- [Spec hành trình Chăm](docs/superpowers/specs/2026-11-04-cham-experience-design.md) ghi nhận luồng hai lần chạm, thanh xưa–nay đổi trực tiếp **toàn bộ mô hình 3D**, số điểm linh hoạt, ảnh/nguồn và ô suy nghĩ. Màn kết và tư liệu đủ mạnh cho từng chi tiết vẫn là quyết định biên tập còn mở.
- [Spec bổ sung nghe, xem cách làm và góp chuyện](docs/superpowers/specs/2026-11-05-cham-ban-preserve-and-contribute-design.md) là phạm vi sản phẩm đã chốt ngày 05/11/2026: audio tại điểm chạm, video/hoạt họa có căn cứ khi có tư liệu, và chuyện cá nhân gắn điểm được gửi để duyệt trước khi công khai. Chưa triển khai mã; tư liệu media, nơi nhận bài và người duyệt còn cần xác nhận khi triển khai.
- Ưu tiên laptop. Mobile cần không hỏng luồng chính nhưng chưa là mục tiêu đầu tư thiết kế ngang desktop.
- Stack đã chọn: **TypeScript + Preact + Three.js + Vite**. Không phụ thuộc dịch vụ nhúng mô hình 3D trả phí.
- Bản thử mới dùng ảnh Katê 2020 có phép CC BY-SA 4.0 bên cạnh ảnh bảo tàng CC0. Đây là **hai đối tượng khác nhau**, không phải cặp ảnh trước/sau của cùng hiện vật. Mỗi điểm có ghi chú riêng về thay đổi có nguồn, sự tiếp nối hoặc điều chưa biết. Lần chạm thứ hai mở chương riêng với ảnh đối chiếu; chạm nền mô hình đưa camera về toàn cảnh. Cảnh kết đặt một câu hỏi suy ngẫm chung, có nhắc tên nghệ nhân Mỹ Nghiệp theo bài báo đã dẫn.
- [Handoff Explore & kết nối cộng đồng](docs/handoffs/2026-11-04-explore-community-handoff.md) lưu hướng kể chuyện xuyên suốt, câu hỏi suy ngẫm và ý tưởng **Hỏi thêm** tùy chọn. Tài liệu này mô tả prototype HTML bốn chủ đề; các mục “cần thực hiện” là đề xuất cho bước sau, chưa thay phạm vi spec Chăm. Chat AI/cộng đồng, cách đánh dấu hoàn thành một điểm và lưu/chia sẻ cảm nhận ngoài trình duyệt chưa được chốt.

## 2. Trải nghiệm đã có trong prototype

- Prototype Vite hiện có **8 điểm (5 trước, 3 sau)**; đây không phải số điểm bắt buộc của sản phẩm. Chọn điểm trên mô hình khiến mô hình xoay và camera tiến gần; chạm lại điểm đó mở màn hình đọc sâu. Có nút Mặt trước/Mặt sau.
- Prototype HTML độc lập cũ có **4 chủ đề, mỗi chủ đề 5 điểm**, vẽ mô hình bằng Canvas 2D. Đây là bản thử ý tưởng, không phải cấu trúc hoặc tiến độ của ứng dụng Vite. Time Layers ở chủ đề trang phục chỉ đặt hai khối tư liệu cạnh nhau, không chứng minh chiếc áo bảo tàng đã biến đổi.
- Mỗi điểm có câu chuyện, vai trò/ý nghĩa, sự tiếp nối, điều chưa biết và liên kết nguồn. Năm điểm trước dùng các vùng cắt từ **cùng một ảnh hiện vật**; các điểm sau ghi rõ chưa có ảnh mặt sau của cùng hiện vật.
- Màn kết của chặng hiện tại giữ **toàn bộ mô hình 3D** ở bên trái; năm điểm mặt trước được nối trực tiếp trên mô hình bằng đường và chấm sáng chuyển động. Ảnh thật nằm ở phần đọc bên phải để người xem đối chiếu. Đây là cách prototype làm hiện tại, không tự coi là quyết định cuối cho bản chính thức.
- Lần chạm đầu mở thẻ ngắn cạnh chi tiết và nội dung/ảnh nhanh bên phải. Màn đọc sâu có vai trò, sự tiếp nối, điều chưa biết, ảnh và nguồn; ô suy nghĩ lưu trong trình duyệt, cho sửa/xóa.
- Thanh kéo toàn cục dùng đường chia như prototype gốm: bên trái là **mô hình diễn giải dựa trên ảnh chụp 2014**, bên phải dùng màu áo đỏ gợi từ **ảnh trang phục biểu diễn Katê năm 2020** trên cùng lưới 3D. Đây là hai ngữ cảnh tư liệu, **không phải hai thời điểm đã được chứng minh của cùng hiện vật**. Trong nội dung sâu, hai điểm có thay đổi được nguồn mô tả ở cấp thực hành liên quan: **thân áo dài** (màu sắc trong lễ Katê) và **dải thắt chéo** (hoa văn nghề dệt Mỹ Nghiệp). Các điểm khác có ghi chú tiếp nối hoặc chưa biết; không ép thành thay đổi lịch sử.
- Mô hình là **diễn giải 3D**, không phải bản quét hay phục dựng có kiểm chứng. Dáng, hoa văn và đặc biệt mặt sau cần thêm tư liệu và rà soát.

## 3. Quy tắc nội dung và nguồn

| Nguồn | Điều nguồn hỗ trợ | Không được suy ra |
| --- | --- | --- |
| [Ảnh trang phục Chăm tại Bảo tàng Phụ nữ Việt Nam](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) — Daderot, chụp 04/08/2014, CC0 | Hình dáng và các chi tiết nhìn thấy ở mặt trước bộ đồ trưng bày | “1994” trong tên tệp là năm làm áo; cấu tạo mặt sau; ý nghĩa từng hoa văn |
| [VTV về trang phục trong lễ Katê](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm), 15/11/2024 | Mô tả chung về áo dài, váy, khăn, dải chéo _talei kabak_, dải ngang _talei ka-in_ và bối cảnh lễ hội; nêu áo dài nữ trước kia thường trắng/đen, nay đa dạng màu sắc hơn | Bộ áo trong ảnh bảo tàng nhất thiết được mặc đúng dịp, đúng cách hoặc đã đổi màu theo thời gian |
| [Báo Văn Hóa về dệt Mỹ Nghiệp](https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html), 02/11/2023 | Lời nghệ nhân về dệt thủ công, hoa văn và sản phẩm hiện nay | Nghệ nhân/làng dệt đó làm bộ áo trong bảo tàng; chiếc áo đã đổi màu, dáng hay hoa văn theo thời gian |
| [Ảnh trang phục biểu diễn tại Katê](https://commons.wikimedia.org/wiki/File:Cham_women_with_traditional_costume,_Vietnam.jpg) — DTH-BD-NVT, chụp 16/10/2020, CC BY-SA 4.0 | Hình ảnh hai phụ nữ trong trang phục biểu diễn Katê, màu sắc và cách phối nhìn thấy | Cách mặc của mọi phụ nữ Chăm; phiên bản mới của hiện vật bảo tàng; cùng vai trò người mặc |

Trước khi đưa nội dung ra bản công khai, cần đối chiếu tên gọi, cách mặc, ý nghĩa cụ thể và mặt sau với hồ sơ hiện vật hoặc người am hiểu/đại diện cộng đồng Chăm. Tách rõ **quan sát từ ảnh**, **thông tin nguồn nói**, **diễn giải của nhóm** và **điều chưa biết**. Không tạo lời kể của nhân vật có vẻ là người thật, không gán ý nghĩa biểu tượng cho hoa văn khi thiếu chứng cứ.

**Xưa–nay:** thanh kéo 3D toàn cục là lớp **diễn giải thị giác** của sản phẩm. Nguồn VTV và [Tạp chí Văn hóa Nghệ thuật](https://vanhoanghethuat.vn/doc-dao-trang-phuc-nguoi-cham-trong-le-hoi-kate-77757992.html) cho thấy có thay đổi ở **thực hành trang phục dự lễ hội nói chung**, như màu sắc áo dài và trang sức; hiện chưa có cặp tư liệu về _cùng một bộ trang phục_ ở hai thời điểm. Vì vậy giao diện phải gắn nhãn hai phía và nói rõ màu bên “Katê 2020” chỉ gợi từ một ảnh trang phục biểu diễn, còn phom 3D chưa được kiểm chứng. Nội dung điểm chỉ nói về thay đổi khi có nguồn đúng phạm vi; điểm khác ghi sự tiếp nối hoặc chưa biết. Câu hỏi suy ngẫm chung lưu riêng trong trình duyệt, không đăng công khai.

## 4. Bản đồ mã nguồn

| Đường dẫn | Vai trò hiện tại |
| --- | --- |
| `index.html` | Điểm vào của Vite; có lời nhắc khi mở trực tiếp tệp thay vì chạy server. Không đặt chiều rộng/padding lên `#app` vì sẽ ép hỏng bố cục sau khi Preact render. |
| `src/main.tsx` | Khung giao diện và luồng 8 điểm; hiện còn tập trung nhiều trách nhiệm, cần tách khi làm bản chính thức. |
| `src/SpotCallout.tsx` | Thẻ thông tin nhanh neo cạnh điểm chạm sau khi camera tập trung. |
| `src/EraSlider.tsx` | Thanh kéo toàn cục và nhãn giới hạn của đối chiếu 3D. |
| `src/DetailExperience.tsx` | Màn đọc sâu riêng cho điểm được chạm lần hai. |
| `src/FinaleExperience.tsx` | Cảnh kết riêng nối ba mạch thay đổi, tiếp nối và khoảng trống; câu hỏi suy ngẫm chung. |
| `src/Reflection.tsx` | Câu hỏi mở theo điểm và lưu suy nghĩ cục bộ trong trình duyệt. |
| `src/GarmentScene.tsx` | Three.js renderer, hai cách thể hiện trang phục, đường chia, xoay, camera và chiếu điểm 3D lên màn hình. |
| `src/garment.js` | Lưới trang phục thủ công lấy từ prototype một file; cần chuyển sang TypeScript có kiểu rõ và hiệu chỉnh tạo hình. |
| `src/content.ts` | 8 điểm hiện có, câu chuyện, nguồn, giới hạn bằng chứng và hai cặp so sánh đã kiểm tra. |
| `src/style.css` | Bố cục, hiệu ứng và các ngưỡng responsive hiện tại. |
| `public/images/cham-costume.jpg` | Ảnh 960 px từ Wikimedia Commons, CC0, dùng cho vùng cắt mặt trước. |
| `public/images/kate-2020.jpg` | Ảnh Wikimedia Commons của DTH-BD-NVT, CC BY-SA 4.0, giảm kích thước từ bản 2020; trang có credit, liên kết nguồn và giấy phép. |
| `cham-ban-3d-vat-the.html` | Prototype HTML độc lập cũ; giữ làm tham chiếu, không là app chính. |
| `docs/superpowers/specs/2026-11-04-cham-experience-design.md` | Spec bản nháp cho hành trình Chăm, gồm tiêu chí nghiệm thu và quyết định còn mở. |
| `AGENTS.md` | Quy tắc làm việc trong repository cho các lượt agent sau. |

## 5. Công việc kế tiếp

1. Chốt hai quyết định biên tập còn mở trong **mục 10 của spec** và ghi kết quả vào spec; không biến số điểm prototype thành chỉ tiêu.
2. Lập kế hoạch triển khai bản website chính thức theo các tiêu chí nghiệm thu trong spec. Tách nội dung, 3D/camera và giao diện thành các phần rõ trách nhiệm.
3. Bổ sung tư liệu và rà soát nội dung văn hóa, nhất là ảnh/mô tả mặt sau. Giữ nhãn “diễn giải” cho tới khi có chứng cứ.
4. Hoàn thiện camera theo từng điểm, trạng thái lỗi ảnh/WebGL, giảm chuyển động, thao tác bàn phím và bố cục laptop. Kiểm tra trực tiếp trên trình duyệt trước khi báo hoàn tất.
5. Sau hành trình Chăm mới xem xét nhân kiến trúc sang hành trình khác. Không sao chép các khẳng định văn hóa giữa chủ đề.

## 6. Chạy và kiểm chứng

- Cài thư viện theo `package-lock.json`: `npm ci`.
- Chạy local: `npm run dev -- --host 127.0.0.1`, mở địa chỉ Vite in ra. `file:///.../index.html` không chạy ứng dụng Vite.
- Kiểm tra build: `npm run build` (TypeScript và Vite).
- Build thành công **không thay thế** kiểm tra trực quan: thử hai lần chạm cùng điểm, thanh kéo cả hai mặt, quay lại từ màn đọc sâu, màn kết, ảnh thiếu, WebGL thiếu, zoom trình duyệt và `prefers-reduced-motion` trên laptop.
