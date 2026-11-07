# CHẠM BẢN — LABORATORY TRANG PHỤC / DỆT: GAMEPLAY & KỊCH BẢN V1

- **Ngày:** 07/11/2026
- **Trạng thái:** Bản đề xuất để duyệt và làm prototype; KHÔNG phải nội dung văn hóa đã được cộng đồng xác nhận.
- **Phạm vi duy nhất:** `Laboratory` → nhánh dệt liên quan đến trang phục Chăm, dự kiến route `#cham/laboratory/weaving` (phải kiểm tra routing thực tế).
- **Ngoài phạm vi:** hành trình xoay/chạm vào mô hình trang phục 3D trong `ChamExperience`/`DetailExperience`, Lab gốm, hệ thống đóng góp cộng đồng.
- **Điểm tựa thực tế:** Nghề dệt thổ cẩm Chăm tại làng Mỹ Nghiệp. Không suy ra vải/hoa văn của mô hình trang phục đang dùng được làm tại làng này.

> **SỬA SAI PHẠM VI:** Tài liệu `2026-11-06-cham-garment-experience-v2.md` trước đó viết cho **hành trình hiện vật**, KHÔNG được dùng làm đặc tả triển khai Laboratory. File hiện tại thay thế nó **chỉ trong phạm vi Lab dệt**.

## 1. Tư duy sản phẩm và trải nghiệm

**Không làm:** một ảnh mô hình với 5 hotspot; quiz kiến thức; game nhuộm/đổi màu hoa văn tự nhận là truyền thống Chăm; giả lập một khung dệt Chăm chính xác khi chưa có bản vẽ và người làm nghề xác nhận.

**Làm:** một micro-game về *cách các sợi liên kết thành vải*, đặt cạnh các bằng chứng về **người thật đang dệt**. Người dùng thử một vài quyết định thao tác, thấy hệ quả trên mô phỏng; từ đó nhận ra khoảng cách giữa sơ đồ trên màn hình và kỹ năng thật.

**Vai trò:** Trò chơi là *bài thử nguyên lý*; hình ảnh, lời kể và thao tác của thợ dệt thật mới là *bằng chứng về nghề Chăm*. Không gọi người chơi là nghệ nhân, không tuyên bố chơi xong là biết dệt.

**Mục tiêu hiểu:** Sợi dọc và sợi ngang đan xen để tạo mặt vải; thao tác đưa thoi và giữ nhịp chỉ là một phần của nghề dệt thực tế.

**Mục tiêu nhớ:** Một lần đưa sợi ngang không tạo ra cả tấm vải; nhiều thao tác liên tiếp mới tạo được một dải vải.

**Mục tiêu suy ngẫm:** Khi nhìn một tấm thổ cẩm, hình ảnh hoàn thành che khuất bao nhiêu công việc và kinh nghiệm của người làm?

**Nguyên tắc UX:** Bắt đầu bằng chuyển động/nguyên nhân, không mở bằng văn bản dài. Mỗi hành động tạo phản hồi trực quan. Không chấm điểm, không thưởng/phạt để ép xem nội dung; cho thử lại, bỏ qua, xem tư liệu và đọc bản chữ.

## 2. Cấu trúc trò chơi đề xuất

Tên tạm: **“Theo nhịp sợi dệt”**.

Nhịp tổng thể: `Gặp người dệt thật → Thử nguyên lý sợi → Tạo một dải vải đơn giản → So với nghề thật → Kết nối trở lại trang phục`.

Các thao tác game gồm 3 bước ngắn. Không làm giả định rằng trình tự này là quy trình dệt thổ cẩm Chăm đầy đủ. Người xem có thể quay lại phần bất kỳ.

### Màn mở — Từ tấm vải đến bàn tay

**Tư liệu cần có:** Ảnh/video nghệ nhân Mỹ Nghiệp bên khung dệt, có tên người chụp, nguồn và quyền sử dụng. Khi chưa có asset được phép, dùng *khối đặt chỗ kèm liên kết tới nguồn*; không trích xuất/rehost ảnh báo chí để làm asset.

**Lời dẫn đề xuất:**

> Một tấm vải có thể nhìn thấy trong vài giây. Nhưng để làm ra nó, người dệt phải thực hiện nhiều thao tác lặp lại. Bạn có muốn thử một nguyên lý nhỏ trước khi nhìn lại công việc của họ?

**Hành động:** `Thử bàn dệt` hoặc `Xem tư liệu nghề dệt`.

### Trạm 1 — Vì sao cần hai hướng sợi?

**Mở:** Hai nhóm sợi trên sơ đồ: một nhóm căng theo chiều dọc, một sợi di chuyển ngang. Không ghi “khung dệt Chăm” lên sơ đồ.

**Tương tác:** Người dùng bấm/chạm `Đưa sợi ngang` hoặc dùng bàn phím `Enter/Space` để chạy một lượt đi qua nhóm sợi dọc. Có điều khiển tua lại và chạy chậm.

**Phản hồi:** Sợi ngang đi qua, một hàng mới xuất hiện. Cấu trúc đan xen được làm rõ bằng chuyển động/độ sâu đơn giản, không có điểm số.

**Lời mở sau thao tác:**

> Trong nguyên lý dệt thoi cơ bản, các sợi dọc và sợi ngang liên kết với nhau để tạo vải. Đây là sơ đồ giản lược, không phải bản sao một khung dệt Chăm.

**Quyết định:** `Thử thêm một hàng` / `Sang giữ nhịp` / `Xem người thật dệt`.

### Trạm 2 — Một hàng chưa thành tấm vải

**Mở:** Một hàng đã xuất hiện trên sơ đồ, nhưng phần vải hoàn thành còn rất ngắn.

**Tương tác:** Chu kỳ thao tác giản lược, 2 bước: (a) mở đường cho sợi ngang trong sơ đồ; (b) đưa sợi ngang qua. Sau mỗi lượt cho thấy thêm một hàng. Nếu người dùng kích hoạt khi chưa sẵn sàng, hiện gợi ý và cho thử lại ngay; **không chấm sai đúng về văn hóa**.

**Phản hồi:** Các hàng hiện lên liên tục, hình thành dải vải ngắn. Có điều khiển `Tự động xem ba lượt` dành cho người muốn quan sát thay vì thực hiện bằng tay.

**Câu gợi tò mò:**

> Mới vài hàng đã cần nhiều lần thao tác. Vậy điều gì còn khó hơn trong công việc thật?

**Đối chiếu nguồn:** Ảnh/video được cấp phép cho thấy nghệ nhân vận hành khung dệt và con thoi; thẻ nhỏ nêu rằng Báo Khánh Hòa ghi nhận các công đoạn chuẩn bị nguyên liệu, lên khuôn, tạo hoa văn và hoàn thiện sản phẩm tại Mỹ Nghiệp [S1], không gán thời gian hay số lần đưa thoi cho một sản phẩm cụ thể.

### Trạm 3 — Từ hàng sợi đến dải vải

**Mở:** Người dùng nhìn thấy 1 dải vải **không hoa văn truyền thống** được tạo từ các hàng trong trò chơi.

**Tương tác:** Chọn một trong hai hướng `Xem từng hàng` / `Nhìn toàn bộ`. Nếu cần màu để phân biệt cấu trúc, dùng màu phi biểu tượng và ghi “sơ đồ giáo dục”. Không cho người dùng tự tạo rồi đặt nhãn “hoa văn Chăm”.

**Khoảnh khắc phát hiện:** Khi thu nhỏ, nhiều hàng mới hợp thành một bề mặt liên tục. Khi phóng gần, vẫn nhìn được sợi dọc/sợi ngang.

**Thẻ so sánh:**

- **Mô phỏng cho thấy:** nguyên lý hình thành mặt vải trong một cấu trúc dệt cơ bản.
- **Nguồn xác nhận về Mỹ Nghiệp:** người dệt sử dụng khung dệt, con thoi; tạo các sản phẩm và hoa văn với kỹ thuật thủ công [S1][S2].
- **Sơ đồ chưa cho thấy:** kỹ thuật tạo một họa tiết Chăm cụ thể, độ căng tay, lựa chọn công cụ, kinh nghiệm của người dệt, cách chỉnh lỗi trong thực tế.

**Nút:** `Nhìn nghề dệt thật`.

### Màn kết — Những gì trò chơi chưa thể truyền

**Tư liệu trung tâm:** Asset người làm nghề/khung dệt thật nếu được cấp phép; nếu không, link gốc và văn bản.

**Lời kết đề xuất:**

> Bạn đã thử một nguyên lý dệt bằng vài thao tác đơn giản. Còn một tấm thổ cẩm thật cần người làm, công cụ, kỹ thuật và kinh nghiệm mà trò chơi này chưa thể tái hiện. Hãy nhìn lại những đôi tay đang dệt ở Mỹ Nghiệp.

**Lựa chọn:** `Thử lại` / `Xem nguồn về người dệt` / `Trở về Laboratory` / `Trở về trang phục` (chỉ khi route đó đã tồn tại). Không ghi rằng người dùng “đã học làm thổ cẩm Chăm”.

## 3. Không gian game và cảm giác tương tác

- **Trung tâm:** Sơ đồ bàn dệt phóng lớn; người dùng nhìn rõ sợi dọc, sợi ngang và dải vải vừa tạo.
- **Bên cạnh:** Một bảng tối giản chỉ đổi theo thao tác đang làm, KHÔNG đè lên mô phỏng hoặc tư liệu thật.
- **Nhịp:** Mở ngắn → thao tác → phản hồi bằng chuyển động → thẻ giải thích ngắn → đối chiếu nguồn.
- **Cảm giác tiến bộ:** dải vải dài dần vì người dùng hiểu cách lặp thao tác, không vì thu thập điểm/huy hiệu.
- **Giảm chuyển động:** có lựa chọn xem từng trạng thái tĩnh thay vì animation.
- **Mobile:** chạm lớn đủ dễ dùng; không phụ thuộc drag chính xác hoặc hover.
- **Âm thanh:** không giả lập tiếng khung cửi thật hay giọng nói tiếng Chăm khi chưa có asset được phép và xác minh. Có thể dùng âm UI trung tính hoặc tắt âm mặc định.

## 4. Cấu trúc dữ liệu & logic triển khai gợi ý (không ép framework)

Trước tiên phải kiểm tra `git status`, `git diff`, `AGENTS.md`, route và code thực tế. Thành phần được mô tả trước đây là `src/Laboratory.tsx` và route `#cham/laboratory/weaving`; đây chỉ là **manh mối**, không khẳng định trạng thái hiện tại.

State logic khuyến nghị:

- `phase = intro | warpWeft | buildRows | inspect | finale`
- `wovenRows: number`, `isAnimating: boolean`, `showEvidence: boolean`, `reduceMotion: boolean`
- `canAdvance`: dựa vào kết thúc mô phỏng **hoặc** nút bỏ qua; không bắt buộc trả lời quiz
- `reset` cho phép xem/chơi lại, `back` cho phép quay lại mà không mất điều khiển
- Animation không nhất thiết cần Three.js nếu CSS/SVG/Canvas rõ ràng, nhẹ hơn; ưu tiên reuse code sơ đồ dệt đang tồn tại.

Nếu cần phức tạp hơn, đề xuất riêng sau khi demo MVP. **Không thêm giả lập khung dệt Chăm thực tế, phim dựng giả, AI motif generation, nhập vai nghệ nhân, hệ thống điểm, backend, tài khoản hay đóng góp cộng đồng** trong lượt này.

## 5. Ràng buộc nội dung, quyền và kiểm chứng

1. Không dùng ảnh/video bên báo hoặc mạng xã hội làm asset trên web nếu chưa có quyền; dẫn nguồn chỉ phục vụ tham khảo, không mặc nhiên cấp phép.
2. Không dùng hình ảnh một tấm vải từ làng Mỹ Nghiệp để chứng minh **mô hình y phục 3D của Chạm Bản** được dệt từ chính làng đó.
3. Không gán tên/ý nghĩa/tín ngưỡng cho hoa văn chưa xác minh; trạm game dùng họa tiết hình học giáo dục đơn giản, được **gắn nhãn minh họa**.
4. Không mặc định mọi khung dệt Chăm có cùng cơ cấu; hai loại khung `ban` và `dalah` được nguồn ngành thủ công mô tả [S3], nhưng **không triển khai mô phỏng từng loại** nếu thiếu hình/kỹ thuật xác minh.
5. Phân biệt trong UI: `Điều mô phỏng minh họa` / `Nguồn mô tả` / `Điều chưa thể xác nhận`.
6. Các kết quả nghiên cứu game dệt ở Thái Lan là **tham khảo về thiết kế/khả năng học tập**, không phải bằng chứng UX cho người dùng Chạm Bản tại Việt Nam [R1].

## 6. Acceptance criteria — P0 / P1 / không thuộc scope

### P0 — Phải có

- [ ] Game được gắn **duy nhất** ở Laboratory nhánh dệt; không thay thế `ChamExperience` hoặc `DetailExperience`.
- [ ] Người dùng có thể xem mở đầu, thử lượt đưa sợi, tạo thêm vài hàng, xem dải vải và đến màn kết.
- [ ] Mỗi hành động cập nhật đúng hình ảnh tương ứng và có khả năng reset/replay.
- [ ] Dải vải tăng số hàng đúng với tương tác; không lặp animation gây trùng lượt ngoài ý muốn.
- [ ] Không có điểm số hoặc câu hỏi kiểm tra bắt buộc.
- [ ] Có nguồn tham chiếu cạnh lời giới thiệu về nghề dệt và disclaimer minh họa rõ ràng.
- [ ] Đường đi khi thiếu media vẫn dùng được, không có asset báo chí tự tải.
- [ ] Truy cập bằng bàn phím, focus hiển thị, điều khiển không cần kéo chính xác.
- [ ] Không sửa dữ liệu/hotspot của hành trình trang phục, không đụng Lab gốm.

### P1 — Nên có nếu code cho phép

- [ ] Chế độ xem chậm hoặc xem từng bước, nút giảm chuyển động.
- [ ] Layout desktop/mobile rõ ràng, không che khuất dải vải khi xuất hiện panel.
- [ ] Một vùng đối chiếu media thật có link nguồn/credit; ảnh/video chỉ nhúng khi quyền và cách nhúng phù hợp.
- [ ] Kiểm thử tối thiểu bằng browser click-flow (hoặc báo rõ chưa test được), build/typecheck/lint phù hợp dự án.

### Không thuộc scope

- Các điểm chạm trên bộ trang phục, camera zoom mô hình, thay đổi mô hình 3D.
- Tạo họa tiết truyền thống Chăm từ AI; suy ra ý nghĩa biểu tượng.
- Tuyên bố người dùng đã học nghề bằng cách hoàn thành mini-game.
- Tự commit, tự push, force push, xóa thay đổi chưa commit.

## 7. Claim ledger / nguồn đã kiểm tra

| ID | Claim được phép dùng | Nguồn | Giới hạn |
|---|---|---|---|
| S1 | Nghệ nhân Mỹ Nghiệp dệt thủ công, chuẩn bị nguyên liệu, lên khuôn, tạo hoa văn, hoàn thiện sản phẩm | Báo Khánh Hòa, 13/06/2026: https://baokhanhhoa.vn/xa-hoi/202606/theo-nhung-duong-chi-o-lang-detmy-nghiep-4760e73/ | Báo mô tả nghề, không phải hướng dẫn kỹ thuật chi tiết của một khung cụ thể |
| S2 | Khung dệt/con thoi gắn với sinh hoạt và sản phẩm ở Mỹ Nghiệp | VOV World: https://vovworld.vn/village-life/cham-artisans-breathe-new-life-into-my-nghiep-brocade-2461038.vov5 | Không cấp quyền cắt/lưu ảnh/video |
| S3 | Có mô tả ban/dalah khác tư thế ngồi của người dệt | Vietnam Handicraft Exporters Association: https://vietcraft.org.vn/mdl/craftbasedtour/action/detail/ref/villages/id/182 | Không đủ để mô phỏng cơ cấu chính xác |
| R1 | Một mô hình game về nghề dệt ở bảo tàng Thái Lan ghi nhận tác động học tập trong mẫu được nghiên cứu | Chai-Arayalert & Puttinaovarat, 2021, iJET: https://doi.org/10.3991/ijet.v16i08.19795 | Khác cộng đồng, khác người dùng; không ngoại suy hiệu quả |

## 8. Lệnh triển khai cho Codex

> Đọc `docs/experience/2026-11-07-cham-laboratory-weaving-game-spec.md`. **Chỉ sửa Laboratory nhánh weaving**. Trước khi sửa: đọc `AGENTS.md`, `git status`, `git diff`, route và code hiện tại, bảo toàn thay đổi đang có. Dùng kịch bản này làm mục tiêu nhưng không bịa asset, không nhận sơ đồ là khung dệt Chăm thật. Thực hiện P0 trước, rồi P1 nếu khả thi; ưu tiên reuse sơ đồ dệt cũ. Không sửa hành trình điểm chạm trang phục, Lab gốm, hoặc các màn khác. Kiểm tra build/typecheck và luồng thao tác, báo chính xác những gì test được và chưa được. Không commit/push nếu chưa được yêu cầu.
