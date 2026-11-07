# Handoff toàn dự án Chạm Bản

**Chụp trạng thái:** 07/11/2026, trước khi đưa lượt thay đổi này lên GitHub. **Nhánh làm việc:** `main`. Tài liệu này mô tả mã đang có; các bản thảo trong `docs/` có thể là đề xuất chưa triển khai. Khi có mâu thuẫn, kiểm tra mã, giao diện đang chạy và nguồn gốc trước.

## 1. Dự án đang làm gì

Chạm Bản là bản thử giúp người xem trẻ tự khám phá một số thực hành và hiện vật liên quan đến văn hóa Chăm. Một chi tiết trên mô hình mở ra câu hỏi, phát hiện ngắn, rồi tư liệu đọc sâu. Tư liệu và giới hạn của điều biết được đặt cạnh hình 3D. Mục tiêu nội dung là **hiểu một điều cụ thể, nhớ một chi tiết, và có câu hỏi để suy ngẫm**; không trình bày mô hình như chứng cứ lịch sử.

Ứng dụng hiện có **một chương Chăm với bốn lát cắt**. Đây là phạm vi prototype, không có nghĩa bốn chủ đề đã được biên tập hoặc kiểm chứng ở cùng mức. Gốm Bàu Trúc vừa được viết lại theo hành trình Chạm riêng; ba lát cắt khác vẫn dựa chủ yếu trên flow và dữ liệu cũ. Laboratory và Góp chuyện là hai chức năng khác, không nhập vào nội dung của điểm chạm.

## 2. Trạng thái thực tế theo route

| Route | Người xem thấy gì | Trạng thái cần hiểu đúng |
| --- | --- | --- |
| `#` | Trang đầu và thẻ bốn lát cắt | Dẫn vào bản thử, chưa phải website đã phát hành. |
| `#cham/garment` | Mô hình trang phục, điểm trước/sau, hai lần chạm, màn đọc sâu, thanh đối chiếu 3D, lời dẫn và ô suy nghĩ | 3D và phía “nay” là diễn giải; ảnh bảo tàng 2014 và ảnh Katê 2020 là **hai đối tượng khác nhau**. Nội dung/UX vẫn cần rà theo đề xuất biên tập mới. |
| `#cham/apsara` | Phù điêu 3D diễn giải, các điểm chạm và tuyến kể | Ảnh hai mặt của cùng hiện vật được dùng làm tư liệu thị giác; độ nổi 3D không phải bản quét. Chưa chuyển sang cấu trúc nội dung mới như gốm. |
| `#cham/pottery` | Lu 3D minh họa với **4 điểm chạm**: Dáng lu, Dải sóng, Bề mặt mộc, Vệt màu. Lần đầu hiện thẻ và phát hiện nhanh; lần hai mở hồ sơ sâu. Có **3 chương mở tự do**: Từ đất đến lửa, Gốm trong đời sống, Nghề tiếp tục bằng gì? Có liên kết giữa nhánh và màn kết suy ngẫm. | Đây là phần Chạm mới nhất. Không gán nguồn đất, ý nghĩa hoa văn, vệt lửa hay công dụng của một chiếc lu thật cho mô hình. Đọc nhanh và sâu đã được biên tập ngắn từ bản thảo V3; không phải bản sao nguyên văn. |
| `#cham/myson` | Mô hình tháp C1, điểm chạm và tuyến kể | Hình khối là diễn giải, cần phân biệt phần hiện còn với dữ kiện từ hồ sơ UNESCO. Chưa chuyển sang cấu trúc nội dung mới như gốm. |
| `#cham/end` | Kết chương, lối mở lại bốn lát cắt và ô suy nghĩ | Không khóa theo việc hoàn thành điểm chạm. |
| `#cham/laboratory/pottery` | Bốn trích đoạn phim UNESCO về chuẩn bị đất, tạo dáng, tạo dấu, nung; câu hỏi khi đoạn kết thúc và lối đọc dự phòng | Nhúng YouTube IFrame API. Mốc theo bản phim YouTube đã rà; trình phát/giới hạn đoạn cần kiểm thêm trên trình duyệt thực. Storyboard dừng **giữa** cử chỉ và tua trong chặng chưa được triển khai đầy đủ. |
| `#cham/laboratory/weaving` | Một cảnh phim Việt Nam News đã gắn mốc, phần thử nguyên lý dệt, phần đọc mở rộng | Chỉ một media slot có trạng thái `ready`; ba chủ đề còn là nội dung đọc chờ media. Sơ đồ không tái dựng khung dệt Chăm hoặc kỹ thuật của dải vải trong ảnh bảo tàng. |

Hash `#cham/laboratory` mặc định mở gốm. Route `#cham` đi vào trang phục. App không có backend hoặc tài khoản.

## 3. Quyết định sản phẩm và nội dung cần giữ

- Khám phá điểm chạm **phi tuyến**. Người xem mở bất kỳ điểm nào; liên kết tiếp theo chỉ là gợi ý. Trên gốm, chạm lần đầu cho một phát hiện có nguồn; chạm lại mở hồ sơ thêm kiến thức, không chỉ lặp thẻ ngắn.
- Trên laptop, sân 3D và bảng đọc nhanh đứng cạnh nhau. Màn sâu riêng mở được từ điểm; quay lại giữ ngữ cảnh. Số điểm phụ thuộc nội dung có căn cứ, không đặt chỉ tiêu cố định.
- Mọi mô hình là **diễn giải**. Tách quan sát từ ảnh/phim, lời nguồn xác nhận, suy luận của nhóm, và điều chưa biết. Đặc biệt không suy ra ý nghĩa dải sóng, danh tính người làm, lịch sử chiếc lu hay nghi thức từ hình 3D.
- Không gán lời nói, ký ức hay tri thức riêng cho nghệ nhân/cộng đồng nếu chưa có tư liệu hoặc sự cho phép. Phân biệt nghề Chăm được UNESCO ghi nhận với thông tin riêng về Bàu Trúc, Mỹ Nghiệp hoặc một hiện vật.
- Laboratory cho người xem quan sát thao tác người thật và thử một nguyên lý giản lược; game không phải bài học nghề chính xác. Video nguồn được nhúng, không có tệp cắt tự lưu trữ.
- Góp chuyện hiện chỉ cho soạn và xem lại tại điểm trang phục; **chưa gửi, chưa lưu, chưa công khai**. Ô suy nghĩ là chức năng khác: lưu trong `localStorage` của trình duyệt và cho sửa/xóa.

## 4. Bản đồ mã để tiếp tục

| Phần | Tệp chính | Ghi chú |
| --- | --- | --- |
| Route và khung chương | `src/App.tsx`, `src/routing.ts`, `src/JourneyHome.tsx`, `src/chapterContent.ts` | URL hash; bốn lát cắt và trang kết. |
| Trang phục | `src/ChamExperience.tsx`, `src/GarmentScene.tsx`, `src/DetailExperience.tsx`, `src/content.ts`, `src/chamStory.ts` | Flow hai lần chạm, so sánh 3D, ảnh và nguồn. |
| Apsara/Mỹ Sơn | `src/JourneyExperience.tsx`, `src/ArtifactScene.tsx`, `src/artifactModels.ts`, `src/journeyContent.ts` | Generic journey và dữ liệu chi tiết. `JourneyExperience` chuyển riêng gốm sang `PotteryJourney`. |
| Chạm gốm | `src/PotteryJourney.tsx`, `src/potteryV3Content.ts`, `src/potteryV3.css` | Bốn hotspot, ba chương, màn kết. Vị trí ghim lấy từ các `beats` gốm trong `journeyContent.ts`; nguồn/giới hạn nằm ở `potteryV3Content.ts`. |
| Lab gốm | `src/Laboratory.tsx`, `src/PotteryGame.tsx`, `src/pottery-lab-flow.css` | Bốn đoạn có mốc bắt đầu/kết thúc và đường đọc khi phim lỗi. |
| Lab dệt | `src/WeavingGame.tsx`, `src/WeavingFilmSlot.tsx`, `src/WeavingMiniGame.tsx`, `src/weavingFilmContent.ts`, `src/weaving-game.css` | Một clip đã gắn mốc trong dữ liệu; ba media slot `pending`. Khả năng phát thực tế còn cần kiểm. |
| Audio, suy nghĩ, góp chuyện | `src/Narration.tsx`, `src/Reflection.tsx`, `src/Contribution.tsx` | Hiện chỉ có bản chữ/giọng đọc máy tiếng Việt; chưa có bản thu tiếng Chăm đã rà. Góp chuyện không có nơi nhận. |
| Cấu hình và tài sản | `package.json`, `public/images/`, `src/style.css`, `src/journey.css` | TypeScript + Preact + Three.js + Vite; ảnh nằm trong repo, nguồn/giấy phép mô tả trong dữ liệu và tài liệu. |

`cham-ban-3d-vat-the.html` là prototype HTML độc lập cũ, **không phải điểm vào của app Vite**. `CHAM_BAN_KNOWLEDGE_BASE.md` cập nhật ngày 04/11, có nhiều trạng thái đã cũ; dùng như lịch sử dự án.

## 5. Nguồn, media và ranh giới xuất bản

- Trang phục: ảnh bảo tàng Daderot chụp 2014 (CC0), ảnh Katê 2020 (CC BY-SA 4.0), bài VTV và tư liệu Mỹ Nghiệp. Hai ảnh không xác nhận sự thay đổi của cùng một bộ áo. Xem `src/content.ts` và knowledge base để biết từng nguồn.
- Apsara: ảnh hai mặt phù điêu do Daderot chụp, cùng hồ sơ Cục Di sản. Mô hình chỉ diễn giải độ nổi. Xem `src/journeyContent.ts`.
- Gốm: hồ sơ UNESCO về nghề làm gốm Chăm, nghiên cứu Trương Văn Món/William Noseworthy về Bàu Trúc, phim UNESCO và tin hội thảo 2026. `src/potteryV3Content.ts` chứa nguồn theo từng mục; bản thảo V3 do chủ dự án cung cấp trong cuộc trao đổi nhưng **chưa được lưu thành tệp trong repo**. Hai điểm mới dùng lại các claim về nguyên liệu/nung đã có trong V3; ghi giới hạn của texture 3D theo `src/artifactModels.ts`.
- Mỹ Sơn: hồ sơ UNESCO và ảnh C1. Không trình bày mô hình như phục dựng toàn bộ tháp. Xem `src/journeyContent.ts`.
- Lab gốm dùng video UNESCO qua YouTube; Lab dệt dùng video Việt Nam News qua YouTube. Link và quyền xem **không đồng nghĩa** quyền tải, cắt, lưu lại hoặc sử dụng khung hình như ảnh riêng. Chưa có bộ phim cắt độc lập trong repo.
- Ảnh trong `public/images/` cần giữ credit, đường dẫn nguồn và điều kiện giấy phép khi tái sử dụng. Trước phát hành công khai, kiểm lại quyền/credit của từng asset và nhờ người am hiểu hoặc người thực hành văn hóa Chăm rà cách diễn giải nếu có thể.

## 6. Điều đã kiểm và điều chưa kiểm

**Đã kiểm trong lượt gần nhất:** `npm run build` đạt sau khi thêm bốn điểm gốm. Trong trình duyệt laptop nội bộ, bốn ghim hiển thị; hai điểm mới mở thẻ nhanh, hồ sơ sâu, nguồn và liên kết; thẻ điểm thấp đã được chỉnh để không che chú thích lu. `git diff --check` đạt.

**Chưa được xác nhận toàn diện:** phát và dừng phim qua YouTube trên các trình duyệt khác; giới hạn tua theo chặng ở Lab; mọi nhánh ở zoom lớn/mobile; tất cả ảnh fallback và WebGL fallback; chất lượng nội dung văn hóa qua người trong cộng đồng. Build chứng minh mã biên dịch, không chứng minh các đường tương tác/media đều hoạt động. Bản thử chưa có test suite tự động.

## 7. Việc nên làm tiếp, theo thứ tự

1. **Rà và khóa nội dung Chạm:** đối chiếu claim với đúng nguồn, đặc biệt hai điểm Bề mặt mộc/Vệt màu mới; kiểm chi tiết ghim ở nhiều góc và cỡ màn; nếu có ảnh hiện vật gốm thật đủ hồ sơ, đặt cạnh dải sóng 3D với nhãn hai đối tượng khác nhau. Giữ nhãn thiếu chứng cứ khi chưa có ảnh.
2. **Chọn cách áp dụng bản đề xuất nội dung cho trang phục, Apsara, Mỹ Sơn:** hiện ba lát cắt còn tuyến truyện và UI cũ. Không tự coi proposal trong `docs/research/` là quyết định đã triển khai.
3. **Hoàn thiện Lab theo media thật:** kiểm clip và mốc dừng bằng player chạy được; giải quyết giới hạn tua, đường đọc dự phòng, ghi công và quyền media. Ba slot dệt còn `pending` cho tới khi có phim/mốc được xác nhận.
4. **Nếu mở Góp chuyện:** cần nơi nhận, người duyệt, quyền sửa/rút, xử lý dữ liệu liên hệ và chính sách công khai trước khi bật gửi. Form hiện không được coi là kênh nhận bài.
5. **Trước bản công khai:** rà văn hóa với người phù hợp, audit nguồn và quyền ảnh/phim, kiểm laptop/mobile, bàn phím, giảm chuyển động, ảnh lỗi/WebGL lỗi và các đường quay lại.

Các tài liệu theo chủ đề nằm trong `docs/experience/`, `docs/research/`, `docs/superpowers/specs/`. Đọc ngày và dòng **trạng thái** ở đầu tài liệu trước khi dùng: nhiều tệp là bản đề xuất để duyệt, một số mô tả mã ở thời điểm cũ.

## 8. Chạy và kiểm tra nhanh

```bash
npm ci
npm run dev -- --host 127.0.0.1
npm run build
```

Thử tay các route `#cham/garment`, `#cham/apsara`, `#cham/pottery`, `#cham/myson`, `#cham/laboratory/pottery`, `#cham/laboratory/weaving`. Với Chạm, chạm một ghim hai lần và quay lại; với Lab, thử cả đường xem phim và đọc dự phòng. Không mở `index.html` bằng `file://`.
