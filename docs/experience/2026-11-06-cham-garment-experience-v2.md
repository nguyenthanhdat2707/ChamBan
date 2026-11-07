# CHẠM BẢN — TRANG PHỤC CHĂM: KỊCH BẢN V2 & ĐẶC TẢ TRIỂN KHAI

- **Ngày soạn:** 06/11/2026
- **Trạng thái:** Kịch bản biên tập + yêu cầu triển khai thử nghiệm; **chưa được cộng đồng/đơn vị lưu giữ hiện vật rà soát**.
- **Phạm vi:** Mạch **trang phục Chăm** trong Chạm Bản, gồm liên kết tới nhánh khám phá dệt. Không mở rộng sang chủ đề khác.
- **Stack hiện được mô tả:** TypeScript, Preact, Three.js, Vite; có thể có trình nhúng Sketchfab. Codex phải kiểm tra code hiện tại, không mặc định các giả định cũ còn đúng.
- **Phương pháp chính:** PLACE (bắt đầu từ một hiện vật cụ thể). Kiểm tra tính xác thực theo nguyên tắc CULTURE trước khi công bố.
- **Đối tượng mục tiêu:** Chủ yếu sinh viên/người trẻ; đây là định hướng thiết kế, chưa phải dữ liệu thử nghiệm.

> **Nguyên tắc biên tập:** Trải nghiệm phải xuất phát từ điều người xem **thực sự nhìn thấy**, sau đó mới mở câu hỏi và nguồn giải thích. Không biến hiểu biết chung về một cộng đồng thành đặc điểm đã xác minh của **một** hiện vật.

---

## 1. Bối cảnh và ranh giới sản phẩm

Chạm Bản hiện ưu tiên **hai mạch: gốm và trang phục Chăm**.

- **Gốm:** phim tư liệu tương tác đi theo trước–sau của quá trình làm gốm.
- **Trang phục:** khám phá hiện vật/mô hình 3D qua các điểm chạm **độc lập, không khóa thứ tự**.
- **Dệt:** nhánh khám phá về chất liệu/thực hành liên quan trang phục, **không phải chủ đề di sản độc lập thứ ba**. Sơ đồ con thoi nếu có chỉ minh họa nguyên lý dệt, không mặc định là mô phỏng khung dệt Chăm.
- **Đóng góp cộng đồng:** feature riêng, **không tích hợp pipeline đóng góp vào hành trình này**.

Mô hình tham chiếu hiện có:

- [4_ Y phục nữ dân tộc Chăm — Di sản văn hóa Việt Nam (@dd.design), Sketchfab](https://sketchfab.com/3d-models/4--y-phuc-nu-dan-toc-cham-a592b4614b3f47b69bd0d03c00756fd9)
- Trang Sketchfab khi kiểm tra ngày 06/11/2026 hiển thị **“No description provided”**. Vì vậy chưa xác minh được xuất xứ, cấu tạo, người mặc, thời kỳ hay tên gọi riêng của mọi chi tiết. Chỉ dùng thông tin chắc chắn từ mô hình để đặt vị trí camera; nội dung mô tả văn hóa cần đối chiếu nguồn ngoài và ghi rõ phạm vi.

**Mục tiêu trải nghiệm:** người xem xoay — nhìn gần — tự chọn góc tìm hiểu — đối chiếu điều quan sát với tư liệu — biết điều gì còn chưa xác định.

**Không phải mục tiêu:** một bài quiz đúng/sai, game mặc thử y phục, tự thiết kế họa tiết “Chăm”, hay khẳng định mô hình đại diện cho tất cả các cộng đồng Chăm.

---

## 2. Kết quả mong muốn người xem mang theo

1. **Hiểu:** hình dáng và một số thành phần của bộ y phục đang quan sát; đồng thời hiểu rằng cách gọi/cách mặc phải gắn với cộng đồng và bối cảnh cụ thể.
2. **Nhớ:** ít nhất một đặc điểm nhìn thấy trên mô hình (ví dụ một đường nét, dải vải, họa tiết nếu thật sự có); phân biệt góc trước/sau.
3. **Suy ngẫm:** nhìn thấy một họa tiết chưa đồng nghĩa biết tên hoặc ý nghĩa của nó; cần tiếng nói của người làm/người mặc/người giữ hiện vật.
4. **Tự chủ:** có thể vào bất kỳ điểm nào, xem lại, chuyển điểm và rời trải nghiệm mà không phải hoàn thành một thứ tự cố định.

Các mục tiêu này là **đề xuất sản phẩm cần kiểm thử**, không được trình bày như kết quả học tập đã chứng minh.

---

## 3. Kết cấu trải nghiệm tổng thể

```text
MỞ CẢNH — Người xem nhìn toàn bộ hiện vật 3D
    |
    +-- Tự xoay / zoom / chọn điểm hay chủ đề
    |
    +-- Điểm 1: Dáng áo ----------------------+
    +-- Điểm 2: Thành phần, dải vải ---------+
    +-- Điểm 3: Hoa văn, dấu hiệu thị giác ---+--> Về hiện vật / điểm khác
    +-- Điểm 4: Người mặc và bối cảnh -------+
    +-- Điểm 5: Từ sợi đến vải --------------+--> Nhánh dệt hiện có
    |
    +-- Kết thúc tùy chọn: Những gì thấy / Những gì chưa biết
```

- **Không có unlock.** Thứ tự trong tài liệu để dễ biên tập, không phải thứ tự tương tác.
- Hiện mặc định chỉ mô hình và vài nút điều hướng rõ ràng. Nội dung mở khi người xem yêu cầu, tránh bảng chữ quá dài khi mới vào.
- **Một điểm = một phát hiện thị giác + một lựa chọn quan sát + một thẻ giải thích có nguồn và giới hạn.**
- Đề xuất camera di chuyển vào đúng chi tiết sau click, nhưng **không ép zoom** nếu tọa độ chưa được xác nhận hoặc viewer không hỗ trợ.
- Nút bắt buộc: **Xem toàn bộ**, **Quay lại**, **Đọc tư liệu**, **Nguồn**, **Chuyển điểm**.

### Mở cảnh — “Nhìn gần một bộ y phục”

**Hình:** toàn bộ mô hình ở giữa, góc mặc định đủ để nhận ra hình dáng; mô hình không bị panel che.

**Chữ đề xuất:**

> Nhìn từ xa, bạn thấy một bộ y phục. Khi nhìn gần, bạn sẽ nhận ra điều gì?

**Hướng dẫn:** “Xoay để quan sát. Chạm vào một điểm hoặc chọn chủ đề để tìm hiểu.”

**Thao tác:** người xem xoay tự do, chọn điểm, hoặc chọn từ menu chủ đề cạnh mô hình. Nếu chưa xác định được hotspot thực trên mô hình, **menu chủ đề vẫn dùng được**.

---

## 4. Storyboard nội dung — 5 điểm khám phá

> **Quy ước:** `THẤY` = chỉ được nói khi nhìn được ở chính mô hình/ảnh cụ thể; `NGUỒN` = khẳng định từ nguồn về phạm vi cộng đồng/thực hành; `CHƯA RÕ` = tuyệt đối không điền bằng suy đoán. Câu văn in nghiêng ở dưới là **copy đề xuất**, cần kiểm tra khớp thực tế.

### G1 — Dáng áo: “Điều gì tạo nên hình dáng?”

- **Anchor đề xuất:** thân áo/cổ áo/đường may chỉ khi thực sự thấy trên mô hình.
- **Camera:** chuyển gần cổ/thân áo; có nút xoay sang mặt sau và về toàn cảnh.
- **Câu gợi mở:** “Thử nhìn kỹ: những đường nào tạo nên dáng áo này?”
- **Hai hướng:**
  - **Theo đường nét:** zoom đường cổ và thân; người xem tự quan sát đường cắt/may nếu ảnh đủ rõ.
  - **Nhìn mặt sau:** chuyển camera 180° hoặc chọn góc đã kiểm thử; không tự dựng mặt sau tưởng tượng.
- **THẤY:** chỉ mô tả đường nét nhận diện được trong mô hình thực tế.
- **NGUỒN:** Bảo tàng Dân tộc học Việt Nam mô tả phụ nữ Chăm ở các cộng đồng khác nhau có các kiểu áo ngắn hoặc dài; **không gán một mẫu cụ thể cho mô hình khi chưa có hồ sơ**.
- **CHƯA RÕ:** cấu trúc may chính xác, vùng/cộng đồng, niên đại của y phục trong mô hình.
- **Nối mềm:** “Một bộ y phục không chỉ có hình dáng. Bạn có muốn nhìn các phần đi kèm?”

### G2 — Thành phần & dải vải: “Dải này nằm ở đâu?”

- **Anchor đề xuất:** một dải vải/chi tiết thắt lưng **nếu nhìn thấy và nhận dạng được**, nếu không thì hiển thị dạng chủ đề không gắn hotspot.
- **Camera:** theo dải vải quanh thân từ trước sang sau, tránh xuyên qua mesh/không gian trống.
- **Câu gợi mở:** “Hãy nhìn vị trí của dải vải này trong tổng thể bộ trang phục.”
- **Hai hướng:**
  - **Theo vị trí:** camera gần → toàn thân → mặt sau (nếu hữu ích).
  - **Vai trò và tên gọi:** mở thẻ nội dung có trích nguồn.
- **NGUỒN (phạm vi bài viết về trang phục trong lễ hội Katê):** VTV ghi `talei kabak` là dây buộc chéo qua ngực, `talei ka-in` là dây buộc ngang eo.
- **CHƯA RÕ:** không tự gọi một dải trên mô hình là `talei kabak` hoặc `talei ka-in` nếu không đủ bằng chứng để định danh.
- **Phản hồi:** “Vị trí một chi tiết có thể quan sát được; tên gọi và cách dùng của **chi tiết này** còn cần đối chiếu hồ sơ hiện vật.”
- **Nối mềm:** “Một số chi tiết chỉ rõ ra khi nhìn gần hơn.”

### G3 — Hoa văn: “Nhìn được chưa có nghĩa là hiểu hết”

- **Anchor đề xuất:** vùng có đường nét/màu sắc lặp lại **thực sự hiện diện và đủ nét**. Nếu mô hình không đủ nét, dùng ảnh tư liệu khác **đã có quyền**, ghi nhãn “Ảnh minh họa khác, không phải chi tiết của hiện vật này”.
- **Câu gợi mở:** “Bạn có thể thấy các đường nét; nhưng làm sao biết tên và ý nghĩa của chúng?”
- **Hai hướng:**
  - **Quan sát cấu trúc:** xem cận cảnh và toàn bộ dải trang trí; không vẽ lớp hoa văn giả lên mô hình.
  - **Hỏi về ý nghĩa:** hiển thị khoảng trống tri thức và gợi ý điều cần hỏi người làm/người giữ hiện vật.
- **NGUỒN (phạm vi nghiên cứu Lâm Đồng, không tự áp cho mô hình):** Bảo tàng Lâm Đồng mô tả các nhóm họa tiết thực vật, động vật và kiểu hình học/biến thể trên thổ cẩm Chăm tại địa bàn nghiên cứu.
- **CHƯA RÕ:** mẫu cụ thể đang thấy tên là gì, làm bằng kỹ thuật nào, ý nghĩa riêng ra sao.
- **Copy gợi ý:** “Cảnh/ảnh cho thấy đường nét; không đủ chứng cứ để gọi tên hay giải thích ý nghĩa riêng của mẫu này.”
- **Câu hỏi mở:** “Nếu hỏi người làm, bạn sẽ hỏi tên mẫu hay hoàn cảnh họ chọn dùng nó?”
- **Không làm:** nhãn “biểu tượng mặt trời”, “ký ức tổ tiên”, “tín ngưỡng ...” nếu không có bằng chứng gắn đúng hiện vật.

### G4 — Người mặc & bối cảnh: “Ai mặc, trong hoàn cảnh nào?”

- **Anchor:** toàn bộ hiện vật hoặc vùng khăn đầu nếu thật sự có; ưu tiên **góc toàn cảnh** hơn một vị trí gán nghĩa chưa kiểm chứng.
- **Câu gợi mở:** “Một bộ y phục đứng trong không gian trưng bày cho bạn biết gì về người mặc?”
- **Hai hướng:**
  - **Tìm bối cảnh sử dụng:** ảnh tư liệu có credit, địa điểm, năm và giấy phép khi sẵn có; không trộn ảnh cộng đồng khác rồi chú thích như chính bộ y phục.
  - **Có phải người Chăm đều mặc giống nhau?** thẻ đối chiếu về tính đa dạng.
- **NGUỒN:** Bảo tàng Dân tộc học Việt Nam mô tả khác biệt trang phục giữa các cộng đồng Chăm Bàlamôn, Bàni và Hồi giáo.
- **CHƯA RÕ:** người từng mặc, dịp sử dụng, xuất xứ của mô hình cụ thể.
- **Copy gợi ý:** “Một bộ y phục không đại diện cho mọi cộng đồng Chăm. Muốn hiểu người mặc bộ này, cần hồ sơ riêng của nó.”
- **Không làm:** mặc định hình 3D là lễ phục Katê, không tạo chân dung/người mặc giả làm tư liệu.

### G5 — Từ sợi thành vải: “Một tấm vải được tạo nên thế nào?”

- **Anchor:** khu vực vải hoặc **menu chủ đề dệt**, không cần giả có hotspot khi khó xác định.
- **Câu gợi mở:** “Điều gì xảy ra khi sợi ngang đi qua những hàng sợi dọc?”
- **Hai hướng:**
  - **Sơ đồ thao tác:** dẫn sang bàn dệt đang có; người dùng điều khiển một lượt đưa con thoi, quan sát sự đan xen sợi; không điểm số, không phạt.
  - **Người làm và nghề dệt:** thẻ tư liệu về làng dệt Mỹ Nghiệp, có liên kết nguồn và giới hạn liên quan tới mẫu 3D.
- **NGUỒN:** Cơ sở dữ liệu du lịch quốc gia ghi nhận làng dệt thổ cẩm Chăm Mỹ Nghiệp là một địa điểm có nghề dệt truyền thống; không chứng minh vải ở mô hình do nơi đó làm.
- **Chú thích phải hiện cạnh sơ đồ:** “Minh họa nguyên lý sợi dọc/sợi ngang, không phải bản sao đã kiểm chứng của khung dệt Chăm hoặc cấu trúc hoa văn trên bộ y phục này.”
- **Không làm:** dựng thêm một loại di sản độc lập, không thay nhánh dệt hiện có bằng trò chơi mới không cần thiết.

---

## 5. Kết thúc tùy chọn — “Những gì nhìn thấy, những gì cần được kể”

Khi người xem bấm **Kết thúc khám phá** ở bất kỳ thời điểm nào, camera trở lại toàn cảnh.

**Thông điệp:**

> Một bộ y phục có thể được nhìn từ nhiều góc. Nhưng để hiểu câu chuyện của nó, chúng ta còn cần biết người làm, người mặc và bối cảnh sử dụng.

Hiển thị **hai nhóm thông tin**, phân biệt rõ:

- **Có thể quan sát/đọc từ tư liệu:** đường nét hiện hữu; nội dung đã có nguồn về một phạm vi cộng đồng/thực hành.
- **Chưa xác định về hiện vật này:** nguồn gốc, người làm, người mặc, tên gọi và ý nghĩa riêng của chi tiết nếu thiếu hồ sơ.

Nút: **Xem lại y phục** / **Đến nhánh dệt** / **Trở về Chạm Bản**. Không cần đi đủ 5 điểm.

---

## 6. UX & Motion Spec

### 6.1 Camera / tương tác

- Click hotspot hoặc item trong menu → camera chuyển tới góc đã xác minh. **Không dùng animation liên tục không thể ngắt.**
- Giữ thao tác xoay/zoom của người dùng, không tự giành điều khiển sau khi họ bắt đầu thao tác.
- Có **Xem toàn bộ** hoạt động từ mọi điểm, trở lại góc ban đầu.
- Ưu tiên thời gian camera ~0.6–1.2s như **giả thuyết UX để thử**, không phải số liệu tâm lý đã chứng minh. Với `prefers-reduced-motion`, nhảy trực tiếp (không animation).
- Panel nội dung hiển thị cạnh mô hình trên desktop; mobile chuyển thành drawer/bottom sheet gọn, phải có đường đóng rõ và vẫn điều khiển 3D được khi panel đóng.
- Không gắn một hotspot vào vị trí 3D tùy tiện. Tất cả tọa độ/camera preset phải được kiểm tra bằng viewer thật.
- Nếu dùng **Sketchfab embed**, tận dụng `getCameraLookAt`, `setCameraLookAt`, `recenterCamera`, `gotoAnnotation`/`getAnnotationList` **nếu khả dụng**; không tự khẳng định có annotation sẵn hoặc có quyền tải model. Nếu mô hình được load bằng Three.js cục bộ, dùng API tương ứng của code thực tế.

### 6.2 Nhịp kể và hiển thị thông tin

- Hãy để hình xuất hiện **trước** thẻ giải thích; người xem cần chọn thì mới xem thêm.
- Nội dung cơ bản của mỗi thẻ nên khoảng **1–3 câu ngắn**; thông tin nguồn/giới hạn ở lớp mở rộng, không ép đọc.
- Mỗi thẻ thể hiện trạng thái qua nhãn dễ hiểu: **Quan sát từ hiện vật** / **Theo nguồn tư liệu** / **Chưa đủ thông tin**.
- Lựa chọn là **góc nhìn** hoặc **mối quan tâm**, không phải đáp án đúng/sai.
- Không dùng nhạc/giọng đọc giả tiếng Chăm. Không thay audio thật bằng TTS giả làm lời nghệ nhân.
- Điểm chưa đủ dữ liệu: vẫn cho xem nội dung có nguồn ở dạng **bối cảnh tham khảo**, không mô tả như đang thấy trên vật thể.

### 6.3 Accessibility & lỗi

- Tất cả tương tác có thể dùng bàn phím; focus dễ nhìn; nhãn nút rõ.
- Có `prefers-reduced-motion` và thao tác tắt hiệu ứng camera nếu người dùng chọn.
- 3D lỗi: vẫn có **danh sách chủ đề + bản chữ + nguồn**, tránh trang trắng.
- Ảnh thiếu/không có quyền: dùng khối thông tin có nguồn văn bản, không sinh ảnh thay thế như ảnh tư liệu thật.
- Đường dệt phải có lối điều khiển bằng nút/bàn phím; không chỉ kéo thả.

---

## 7. Evidence ledger — những gì được phép khẳng định

| ID | Nhận định và **phạm vi đúng** | Nguồn | Trạng thái triển khai |
|---|---|---|---|
| M1 | Trang Sketchfab mẫu “4_ Y phục nữ dân tộc Chăm” không có phần mô tả hiện vật chi tiết khi kiểm tra 06/11/2026 | https://sketchfab.com/3d-models/4--y-phuc-nu-dan-toc-cham-a592b4614b3f47b69bd0d03c00756fd9 | Verified thông tin trang; hồ sơ hiện vật **pending** |
| C1 | Trang phục Chăm có khác biệt giữa các cộng đồng Bàlamôn, Bàni và Hồi giáo; không suy rộng từ một mẫu | https://www.vme.org.vn/vi/c/category-195/nguoi-cham-p1.html | Verified **cấp cộng đồng**, không định danh mẫu 3D |
| C2 | Bài về trang phục lễ hội Katê gọi `talei kabak` là dây chéo ngực và `talei ka-in` là dây ngang eo | https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm | Verified **theo bối cảnh bài viết**, áp vào dải vải cụ thể: pending |
| C3 | Bảo tàng Lâm Đồng mô tả nhóm hoa văn thực vật, động vật và các mẫu khác ở thổ cẩm Chăm tỉnh Lâm Đồng | https://baotanglamdong.com.vn/research/patterns-on-brocade-of-cham-people-in-lam-dong-province | Verified **tại địa bàn nghiên cứu**, không áp tên/ý nghĩa sang mẫu 3D |
| C4 | Có làng dệt thổ cẩm Chăm Mỹ Nghiệp | https://csdl.vietnamtourism.gov.vn/dest/?item=890 | Verified **địa điểm/nghề**, không xác nhận nguồn gốc y phục 3D |
| T1 | Sketchfab Viewer API có `setCameraLookAt`, `recenterCamera`, nhóm annotation | https://sketchfab.com/developers/viewer/functions | Verified năng lực API; viewer thực tế/giấy phép/annotation: phải test |
| T2 | Thông tin nâng cao nên chỉ hiển thị khi người dùng yêu cầu, để giảm độ phức tạp của UI | https://www.nngroup.com/articles/progressive-disclosure/ | Hướng dẫn thiết kế, **không phải dữ liệu đã test trên Chạm Bản** |
| G1 | Cấu tạo, tên gọi, năm, cộng đồng, người mặc của **mô hình** cụ thể | Không có hồ sơ đủ chi tiết trong nguồn hiện có | **Unverified — tuyệt đối không tự suy ra** |
| G2 | Nhận dạng chính xác dải vải và họa tiết của **mô hình** | Cần xem trực tiếp và xác nhận bởi nguồn/đối tác | **Unverified — hotspot chỉ khi thấy, gọi tên khi đủ nguồn** |
| G3 | Quyền sử dụng ảnh, phim, âm thanh hay tải bản 3D về để sửa | Cần kiểm tra giấy phép từng tài sản và điều khoản Sketchfab | **Chưa được cấp mặc định** |

**Ghi chú nguồn:** Văn bản mô tả trang phục ở trên chỉ là bối cảnh để biên tập. Không gắn trạng thái `verified` cho một chi tiết cụ thể của mô hình vì nguồn nói về toàn bộ nhóm Chăm hoặc địa bàn khác.

---

## 8. Chỉ dẫn triển khai dành cho Codex

### 8.1 Kiểm tra hiện trạng trước khi sửa

1. `git status --short`, `git diff --stat`, xem diff các file định sửa. **Không xóa/ghi đè thay đổi chưa commit.**
2. Đọc `AGENTS.md`, `CHAM_BAN_KNOWLEDGE_BASE.md`, các spec mới hơn và code thật; khi mâu thuẫn, ưu tiên yêu cầu mới nhất nhưng **báo cáo xung đột**.
3. Kiểm tra route trang phục thực, các file liên quan (ví dụ `src/ChamExperience.tsx`, `src/DetailExperience.tsx`, `src/content.ts`, `src/Laboratory.tsx`, `src/routing.ts`) **nếu còn tồn tại**.
4. Xác định viewer đang dùng: Three.js tự render hay Sketchfab iframe/API; ghi rõ khả năng điều khiển camera/hotspot đã test.
5. Xác định các điểm trên y phục có thể nhìn và các điểm **không thể chứng minh**; trước khi gắn annotation hãy chụp/ghi lại camera preset từ viewer thật.

### 8.2 Cách triển khai ưu tiên

**P0 — Hành trình chính (ưu tiên làm trước):**

- Mở cảnh + mô hình + menu 5 chủ đề, không khóa thứ tự.
- G1, G2, G3 được ưu tiên về tương tác camera và quan sát thực; chỉ gắn hotspot những chi tiết có thật.
- Nội dung được đặt trong data cấu trúc, **không hardcode văn hóa vào logic 3D**.
- Mỗi điểm có `title`, `prompt`, `choices`, `observation`, `sourceClaim`, `uncertainty`, `sourceUrls`, `status`, `cameraPreset?`, `anchor?`.
- Panel mở cạnh model; nút quay về toàn cảnh; tự do mở điểm khác.

**P1 — Bối cảnh và nhánh hiện có:**

- G4 hiển thị thông tin về tính đa dạng cộng đồng và khoảng trống hồ sơ, **không cần hotspot giả**.
- G5 điều hướng tới sơ đồ dệt hiện có hoặc nội dung nguyên lý; không viết lại toàn bộ bàn dệt nếu không cần.
- Kết thúc tùy chọn; khối nguồn/credit và đọc nội dung thay cho 3D khi lỗi.

**P2 — Chỉ nếu đủ tư liệu/quyền:**

- Thêm ảnh đối chiếu, quay camera chính xác tới từng chi tiết, ảnh người mặc, giọng đọc thật.
- Nếu thiếu nguồn hoặc quyền, giữ trạng thái `pending`, hiển thị nội dung trung thực; **không dùng ảnh AI giả làm tư liệu**.

### 8.3 Kiến trúc & dữ liệu gợi ý (không ép tên file)

- Module dữ liệu kịch bản và evidence ledger riêng, ví dụ `src/content/chamGarmentExperience.ts`.
- Component hiển thị 3D chỉ xử lý viewer/camera, không quyết định claim văn hóa.
- UI panel đọc data theo `id`, trạng thái nguồn và lựa chọn người xem.
- Dùng type tường minh cho `evidenceStatus`: `observed`, `context_verified`, `unverified`; **đừng gộp `context_verified` với `observed`**.
- Lưu trạng thái khám phá chỉ ở local state hoặc localStorage nếu phù hợp cấu trúc app; không bắt buộc backend và không gửi dữ liệu riêng tư lên server.
- Giữ compatibility với route hiện tại, lịch sử điều hướng, điều khiển bàn phím.
- Không thêm thư viện nặng chỉ để làm một animation có thể thực hiện bằng viewer/camera hiện có.

### 8.4 Những việc KHÔNG được tự làm

- Không tự gọi tên một chi tiết 3D theo VTV nếu chưa xác minh đúng chi tiết.
- Không tự sinh lịch sử, nghi lễ, lời kể, họa tiết, phát âm tiếng Chăm hoặc voice nghệ nhân.
- Không tải lại/sửa/tự host mô hình, ảnh hoặc phim khi chưa có giấy phép rõ; tiếp tục embed nếu hợp lệ.
- Không dựng mô hình 3D minh họa riêng rồi gắn nhãn “hiện vật thật”.
- Không thay logic gốm, mở rộng chủ đề khác, hoặc gộp feature đóng góp.
- Không xóa code chưa commit, không force-push, không đổi tác giả commit, không tự commit/push trừ khi được yêu cầu.

---

## 9. Acceptance criteria / kiểm thử nghiệm thu

### Trải nghiệm

- [ ] Người xem mở route trang phục, thấy mô hình hoặc fallback bản chữ nếu viewer lỗi.
- [ ] Có ít nhất 5 chủ đề G1–G5, **được chọn theo bất kỳ thứ tự nào**.
- [ ] Bấm một chủ đề → panel đúng nội dung và camera vào preset **nếu preset thật sự hợp lệ**; không nhảy vô vị trí ngẫu nhiên.
- [ ] Bấm **Xem toàn bộ** từ bất kỳ chủ đề nào → quay được về góc tổng thể.
- [ ] Bấm chủ đề khác khi panel đang mở → nội dung và trạng thái cập nhật đúng, không cần đóng thủ công.
- [ ] Mở G3 thấy rõ điều đã quan sát, thông tin từ nguồn và điều chưa biết; không xuất hiện ý nghĩa hoa văn chưa kiểm chứng.
- [ ] Mở G4 không gán bộ y phục cho tất cả người Chăm và không gán nhãn lễ phục Katê khi thiếu hồ sơ.
- [ ] Mở G5 vào được nhánh dệt và quay về trang phục; sơ đồ ghi rõ là **minh họa nguyên lý**.
- [ ] Bấm **Kết thúc** ở bất kỳ điểm nào → mở màn tổng hợp không khóa.

### Kỹ thuật

- [ ] Build/typecheck/lint (nếu có script) chạy; ghi lệnh và kết quả thực tế.
- [ ] Test ở trình duyệt thật: camera, click hotspot, nút back, desktop/mobile; **không suy ra hoạt động nếu chỉ compile qua**.
- [ ] Keyboard và reduced-motion hoạt động.
- [ ] 3D lỗi/nguồn assets không tải → fallback vẫn đọc được.
- [ ] Không vi phạm embed restrictions, không che logo/attribution Sketchfab trái điều khoản.
- [ ] Không thay đổi/ghi đè các tính năng ngoài phạm vi và diff có sẵn.

### Đầu ra Codex phải báo cáo

1. Các file đã sửa và quyết định chính.
2. Điểm nào dùng hotspot + camera **đã test**, điểm nào chỉ là chủ đề/menu.
3. Danh sách các claim/tên gọi vẫn **pending**.
4. Kết quả build/test và các lỗi chưa giải quyết.
5. Ảnh chụp hoặc bằng chứng kiểm thử UI nếu môi trường hỗ trợ.

---

## 10. Phép thử trải nghiệm sau khi code

Thử với khoảng 5–8 người thuộc đối tượng mục tiêu (mẫu nhỏ nhằm phát hiện vấn đề UX, **không đủ để suy rộng**). Không hướng dẫn họ phải bấm điểm nào trước.

Quan sát:

- Họ có phát hiện cách **xoay, bấm điểm, trở về toàn cảnh** mà không cần giải thích không?
- Họ có mở lại một chi tiết hoặc chọn nhánh khác vì tò mò không?
- Họ có hiểu sự khác biệt giữa **điều nhìn thấy trên mẫu 3D** và **nghiên cứu về một nhóm Chăm/địa bàn khác** không?
- Họ có nhận thấy và hiểu nhãn **chưa xác minh**, thay vì đọc nó như sự thật không?
- Điểm nào gây chậm, panel nào quá dài, camera nào làm mất định hướng?

Chỉ sau khi quan sát mới cân nhắc thay đổi số lượng điểm, nhịp zoom, độ dài thẻ, hoặc tương tác dệt.

---

## 11. Danh sách cần xác minh trước phát hành rộng

- [ ] Hồ sơ gốc của mẫu “4_ Y phục nữ dân tộc Chăm”: người tạo mô hình, hiện vật thực ở đâu, nhóm cộng đồng, thời kỳ và cách sử dụng.
- [ ] Vị trí chính xác từng bộ phận, tên gọi và kỹ thuật trên chính mẫu đó.
- [ ] Quyền nhúng, sao chép, trích ảnh, tải về/tự host hoặc biên tập mô hình; credit bắt buộc.
- [ ] Ảnh người mặc và bối cảnh cụ thể được phép dùng.
- [ ] Người có tri thức liên quan tới cộng đồng/hiện vật rà soát cách diễn giải.
- [ ] Nếu có nội dung ngôn ngữ Chăm: người nói, biến thể, bản dịch, quyền dùng và kiểm tra phát âm.

**Quyết định phát hành:** Có thể thử nội bộ với các thẻ bối cảnh và chú thích trung thực; **không công bố lời khẳng định đặc thù về hiện vật** khi thiếu hồ sơ/duyệt.

---

## 12. Tài liệu đọc thêm

- Bảo tàng Dân tộc học Việt Nam — [Người Chăm](https://www.vme.org.vn/vi/c/category-195/nguoi-cham-p1.html)
- VTV, 15/11/2024 — [Trang phục truyền thống trong lễ hội Katê của người Chăm](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm)
- Bảo tàng Lâm Đồng, 20/07/2026 — [Hoa văn trên thổ cẩm của người Chăm tỉnh Lâm Đồng](https://baotanglamdong.com.vn/research/patterns-on-brocade-of-cham-people-in-lam-dong-province)
- Cơ sở dữ liệu ngành du lịch Việt Nam — [Làng dệt thổ cẩm Chăm Mỹ Nghiệp](https://csdl.vietnamtourism.gov.vn/dest/?item=890)
- Sketchfab — [Mẫu 3D đang tham chiếu](https://sketchfab.com/3d-models/4--y-phuc-nu-dan-toc-cham-a592b4614b3f47b69bd0d03c00756fd9), [Viewer API functions](https://sketchfab.com/developers/viewer/functions), [Terms of Use](https://sketchfab.com/terms)
- Nielsen Norman Group — [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) (nguyên lý UX tổng quát, không phải nghiên cứu trên Chạm Bản)

**Ghi chú cuối:** File này là spec để **Codex triển khai prototype có chứng cứ**, không phải giấy chứng nhận tính xác thực văn hóa. Khi thiếu hình, tọa độ hoặc hồ sơ hiện vật, ưu tiên một trải nghiệm trung thực, hoạt động được và có fallback thay vì bịa cho đủ năm hotspot.
