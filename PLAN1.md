# PLAN1 — Hành trình “đời sống” của trang phục Chăm (bản kế hoạch trước khi code)

_Ngày 07/11/2026. Trạng thái: **đề xuất để chủ dự án duyệt**, chưa viết mã. Nền tảng: [PLAN.md](PLAN.md)._

## 0. Yêu cầu đã chốt

| Mục | Chốt |
| --- | --- |
| Stack | Giữ nguyên **TypeScript + Preact + Three.js + Vite** |
| Đầu ra | **Bản web tĩnh** (`npm run build` → `dist/`). Không backend, không gọi AI lúc người xem đang dùng |
| Ý tưởng (từ Đạt) | Trang phục ra đời từ thời nào, trải qua thăng trầm ra sao, được giữ gìn đến hôm nay như thế nào. Kể thành **chặng đường nhìn từ góc người xem**, đi qua từng giai đoạn |
| Người dẫn | Có **gương mặt** và **giọng AI** giới thiệu, làm hướng dẫn viên cho hành trình ra đời → phát triển → bảo tồn |
| Hình thức | Một **bản đồ hành trình** theo ẩn dụ **sinh ra → lớn lên → học hỏi → phát triển** |

## 1. Phân tích ý tưởng: giữ được gì, phải điều chỉnh gì

Ý tưởng mạnh ở chỗ nó cho người xem **một mạch thời gian và một người dẫn**. Bản hiện tại chỉ là các điểm chạm rời rạc trên một chiếc áo, chưa có hai thứ này. Tuy nhiên có ba rủi ro cần xử lý ngay từ thiết kế. Nếu không, sản phẩm sẽ vi phạm chính nguyên tắc nội dung của dự án (`AGENTS.md`).

### 1.1. “Ra đời năm/thế kỷ nào” — chưa có nguồn cho một năm sinh

- Trong repo **không có nguồn nào** xác định năm hay thế kỷ trang phục Chăm “ra đời”. Trang phục là một thực hành biến đổi liên tục, không phải phát minh có ngày sinh.
- Tên tệp ảnh bảo tàng có chữ “1994”, nhưng con số này **chưa được xác nhận** là năm làm áo.
- Dấu vết sớm nhất đã có nguồn trong repo là **phù điêu Apsara Trà Kiệu**. Hồ sơ Cục Di sản ghi niên đại **thế kỷ X** và có mô tả y phục, trong khi tên tệp ảnh trên Commons ghi “7th–8th”. Đây là hình tượng điêu khắc thiên nữ và nhạc công, **không chứng minh** người Chăm thời đó mặc như vậy hằng ngày.

**Đề xuất:** đổi câu hỏi “trang phục ra đời năm nào?” thành **“Dấu vết sớm nhất chúng ta tìm được là gì, và nó nói được bao nhiêu?”**. Mỗi chặng của bản đồ là một **lớp chứng cứ**, có mốc thời gian **chỉ khi nguồn ghi**. Mốc không có nguồn ghi “chưa rõ” hoặc dùng khoảng rộng có dẫn nguồn. Cách kể này trung thực hơn và cũng hấp dẫn hơn, vì người xem có cảm giác đang đi lần theo dấu vết.

### 1.2. “Ghép mặt họ + AI lồng tiếng” — không dùng mặt người thật

Nếu “mặt họ” là mặt nghệ nhân, người Chăm có thật hoặc người trong ảnh, thì ghép mặt rồi cho AI nói thay chính là **tạo lời nói giả cho người thật**. Đây là deepfake, vi phạm trực tiếp nguyên tắc “không thay lời nghệ nhân/cộng đồng bằng nhân vật/trích dẫn tự tạo”, và cần sự đồng ý về chân dung.

**Đề xuất (cần bạn chốt, mục 7):**
- Người dẫn là **nhân vật minh họa hư cấu**, vẽ tay hoặc vector, ví dụ một “người giữ sổ hành trình”. Nhân vật được gắn nhãn rõ **“Người dẫn minh họa · giọng đọc tạo bằng máy”**.
- Người dẫn **không xưng là người Chăm** và không kể ký ức riêng. Nhân vật chỉ dẫn đường và đọc lại điều nguồn ghi.
- Tiếng nói thật của nghệ nhân chỉ xuất hiện qua **tư liệu gốc có ghi công**: video đã nhúng như phim Việt Nam News hay UNESCO, hoặc trích bài báo có dẫn nguồn.
- Nếu sau này có nghệ nhân **đồng ý bằng văn bản** cho dùng chân dung và giọng thật (tự thu, không dùng AI), ta thay vào mà không cần đổi kiến trúc.

### 1.3. Ẩn dụ “sinh ra → lớn lên → học hỏi → phát triển”

Ẩn dụ này dễ nhớ, nhưng có thể vô tình gợi ý trang phục “còn non” ở quá khứ và “trưởng thành” ở hiện tại. Cách hiểu đó là sai, và có thể bị xem là coi nhẹ quá khứ.

**Đề xuất:** dùng ẩn dụ này cho **hành trình của người xem**, tức quá trình bạn tìm hiểu, chứ không chấm “độ trưởng thành” cho văn hóa. Bốn chặng được định nghĩa lại như sau:

| Chặng (tên trên bản đồ) | Nghĩa trong hành trình | Câu hỏi dẫn (nháp) |
| --- | --- | --- |
| 1. **Sinh ra** — Dấu vết đầu tiên | Tìm những bằng chứng sớm nhất về y phục trong không gian văn hóa Champa | “Đá có thể kể gì về vải, và không kể được gì?” |
| 2. **Lớn lên** — Trong đời sống và nghi lễ | Trang phục gắn với lễ hội, đời sống và các dịp mặc theo nguồn | “Một bộ đồ được mặc vào dịp nào thì mới có ý nghĩa?” |
| 3. **Học hỏi** — Truyền nghề và thăng trầm | Nghề dệt được truyền lại ra sao; giai đoạn khó khăn, giao lưu và biến đổi (chỉ khi có nguồn) | “Ai giữ cách làm khi hoàn cảnh thay đổi?” |
| 4. **Phát triển** — Hôm nay | Mỹ Nghiệp, Katê; màu sắc đa dạng hơn theo VTV 2024 và Tạp chí VHNT; bảo tàng | “Giữ gìn có nghĩa là giữ nguyên không?” |
| ★ **Bạn tiếp nối** | Màn kết suy ngẫm, lưu trong trình duyệt | Câu hỏi mở, không ép kết luận |

### 1.4. Hiện trạng chứng cứ theo chặng

| Chặng | Đã có nguồn trong repo | Còn thiếu, phải nghiên cứu |
| --- | --- | --- |
| 1 | Hồ sơ Cục Di sản về phù điêu Apsara Trà Kiệu (thế kỷ X); ảnh Daderot CC0 hai mặt | Nguồn học thuật về y phục trên điêu khắc Champa; khoảng niên đại của vương quốc Champa từ nguồn đáng tin |
| 2 | VTV 15/11/2024 và Tạp chí VHNT về trang phục dự Katê (áo dài, _talei kabak_, _talei ka-in_) | Nguồn về trang phục theo dịp, theo giới, và theo cộng đồng Chăm Ahier/Awal/Bani |
| 3 | Báo Văn Hóa 2023 về dệt Mỹ Nghiệp (lời nghệ nhân, theo bài báo) | **Thiếu lớn nhất:** các biến cố lịch sử ảnh hưởng tới trang phục (thế kỷ XV–XIX, thế kỷ XX). **Không viết khi chưa có nguồn học thuật/chính thống** |
| 4 | Ảnh bảo tàng 2014 (CC0); ảnh Katê 2020 (CC BY-SA 4.0); VTV 2024; video Việt Nam News | Thông tin công nhận di sản cấp quốc gia của nghề dệt (nếu có), kèm văn bản gốc |

**Quy tắc:** chặng nào thiếu nguồn thì vẫn hiện trên bản đồ, nhưng nội dung chỉ ghi điều chưa biết và câu hỏi, **không lấp bằng diễn giải**. Chặng 3 nhiều khả năng sẽ ở trạng thái này lúc đầu.

## 2. Trải nghiệm người xem (góc nhìn thứ nhất)

“Góc nhìn thứ nhất” được hiểu là **người xem là người đi đường**. Văn bản dùng “bạn”, camera và bản đồ di chuyển theo bước chân người xem. Trang phục **không tự xưng “tôi”**, vì nhân cách hóa hiện vật để nó kể lịch sử của chính mình dễ biến diễn giải thành lời khẳng định.

Luồng trên laptop:

1. **Cổng vào:** người dẫn minh họa xuất hiện, giới thiệu ngắn khoảng 20–30 giây (có nút tắt tiếng và bản chữ), rồi nói: “Ta không biết chiếc áo này sinh ngày nào. Nhưng ta có thể lần theo dấu vết.”
2. **Bản đồ hành trình:** một con đường uốn qua 4 chặng và trạm cuối ★. Người xem ở vị trí chặng hiện tại. Mọi chặng **đều mở được**, đường gợi ý chỉ là hướng dẫn (giữ nguyên tắc khám phá phi tuyến).
3. **Vào một chặng:** hai vùng như hiện tại.
   - Bên trái là sân trực quan: ảnh hoặc hiện vật của chặng. Mô hình 3D chiếc áo chỉ dùng ở chặng 4, kèm nhãn minh họa. Chặng 1 có thể dùng phù điêu 3D Apsara đã có sẵn.
   - Bên phải là bảng đọc nhanh: người dẫn đọc tóm tắt, kèm 2–4 điểm chạm.
   - Chạm lần đầu để xem nhanh, chạm lần hai để mở màn đọc sâu có nguồn. Cơ chế hai lần chạm được giữ nguyên.
4. **Nhãn chứng cứ ở mỗi chặng:** **quan sát / nguồn xác nhận / diễn giải / chưa biết**, kèm mốc thời gian (hoặc “chưa rõ”).
5. **Đi tiếp:** nút “Đi tiếp đến chặng …” cùng một dòng nối ý giữa hai chặng. Người xem cũng có thể quay lại bản đồ.
6. **Trạm cuối ★:** bản đồ sáng lên các chặng đã ghé. Có một câu hỏi suy ngẫm, lưu trong `localStorage`, sửa và xóa được.

**Không làm 3D đổi phom/màu theo từng thế kỷ.** Ta không có tư liệu về hình dáng áo ở từng giai đoạn, nên làm vậy là bịa lịch sử bằng hình ảnh. Thanh kéo xưa–nay hiện có vẫn ở chặng 4, kèm nhãn giới hạn như cũ.

## 3. Kiến trúc kỹ thuật (bản tĩnh, giữ stack)

### 3.1. Route

- Thêm route mới **`#cham/garment/journey`** (tên có thể đổi). Trải nghiệm `#cham/garment` hiện tại **giữ nguyên** để đối chiếu và không làm hỏng chức năng đang chạy.
- Khi bạn duyệt xong mới quyết định có thay route mặc định của Trang phục hay không.
- Chỉ sửa nhỏ ở `src/routing.ts` và `src/App.tsx`.

### 3.2. Tệp dự kiến

| Tệp | Trách nhiệm |
| --- | --- |
| `src/timeline/garmentTimelineContent.ts` | Dữ liệu chặng: id, tên, ẩn dụ, câu hỏi dẫn, mốc thời gian, `evidenceStatus`, điểm chạm, nguồn, điều chưa biết, kịch bản lời dẫn. **Chỉ dữ liệu**, không UI |
| `src/timeline/types.ts` | Kiểu `Stage`, `StageSpot`, `TimeMarker` (`{ label, sourceId }` hoặc `{ unknown: true }`), `EvidenceLabel` |
| `src/timeline/TimelineJourney.tsx` | Điều phối: chặng hiện tại, chuyển giữa bản đồ và chặng, trạng thái đã ghé |
| `src/timeline/JourneyMap.tsx` | Bản đồ **SVG** (không dùng WebGL, nên nhẹ, đọc được bằng bàn phím, không cần fallback). Đường đi có hiệu ứng nét vẽ, tôn trọng `prefers-reduced-motion` |
| `src/timeline/StageView.tsx` | Bố cục hai vùng của một chặng; dùng lại `SpotCallout`, `DetailExperience`, `Reflection` nếu phù hợp |
| `src/timeline/GuideNarrator.tsx` | Người dẫn: avatar, nút phát/tạm dừng, bản chữ, nhãn “giọng máy”. Phát audio có sẵn, hoặc dùng `speechSynthesis` nếu chưa có tệp (mở rộng từ `Narration.tsx`) |
| `src/timeline/progress.ts` | Lưu chặng đã ghé và điểm đã đọc sâu vào `localStorage`, bọc try/catch |
| `src/timeline/timeline.css` | Style riêng, không đụng `#app` |
| `public/guide/` | Avatar người dẫn (SVG/PNG), tự vẽ hoặc tự tạo; cần ghi rõ xuất xứ |
| `public/audio/timeline/*.mp3` | Lời dẫn tạo sẵn, mỗi chặng một tệp |
| `scripts/generate-voice.*` | Script tạo audio **lúc soạn nội dung**, chạy trên máy dev, không chạy trong trình duyệt |

Ba lớp được giữ tách nhau: dữ liệu văn hóa, lớp 3D/camera và lớp UI, đúng như `AGENTS.md` yêu cầu.

### 3.3. Người dẫn: “mặt” và “giọng” trong bản tĩnh

**Gương mặt.** Đề xuất một nhân vật 2D minh họa, có 3–4 trạng thái (nghỉ, nói, chỉ tay, suy nghĩ) cùng hoạt ảnh miệng đơn giản. Miệng mở/đóng theo âm lượng audio đọc qua Web Audio `AnalyserNode`, không cần thư viện mới. Khi bật giảm chuyển động thì chỉ hiện ảnh tĩnh.
- Không làm talking-head bằng AI tạo video: tốn phí, nặng, và dễ trông như người thật.

**Giọng nói** — ba lựa chọn, đều tương thích bản tĩnh:

| Phương án | Chi phí | Chất lượng tiếng Việt | Ghi chú |
| --- | --- | --- | --- |
| A. `speechSynthesis` của trình duyệt (đang dùng) | 0 | Tùy máy, có máy không có giọng Việt | Không cần tệp; giọng khác nhau giữa các máy |
| B. **Piper TTS** (mã nguồn mở, chạy offline bằng Python; máy bạn đã có Python 3.12) tạo sẵn mp3 | 0 | Khá, giọng đồng nhất | **Khuyến nghị.** Cần kiểm giấy phép của mô hình giọng tiếng Việt trước khi dùng |
| C. Dịch vụ TTS thương mại (Google, Azure, ElevenLabs…) tạo sẵn mp3 | Có phí/tài khoản | Tốt nhất | Trái tinh thần “không thêm dịch vụ trả phí khi stack đáp ứng được”; chỉ dùng nếu bạn đồng ý |

Áp dụng cho mọi phương án:
- Luôn có **bản chữ** đi kèm.
- Ghi nhãn **“Giọng đọc tạo bằng máy, đọc kịch bản do nhóm biên tập”**.
- Không thu giọng nhái người thật.
- Nếu tệp audio lỗi thì quay về A; nếu A cũng không có thì người xem đọc bản chữ.

### 3.4. Hiệu năng và dự phòng

- **Tách bundle:** cảnh 3D tải bằng `import()` động, chỉ khi vào chặng có 3D. Bản đồ và chữ hiện trước. Việc này cũng xử lý cảnh báo bundle 732 kB.
- Ảnh lỗi → hiện chú thích và nguồn. Không có WebGL → hiện ảnh tĩnh, bản đồ SVG vẫn chạy.
- Audio chỉ phát khi người xem bấm, không tự phát. Trình duyệt cũng chặn tự phát, và cách này tôn trọng người xem.
- Bàn phím: Tab qua các chặng trên bản đồ, Enter để vào chặng, Esc để về bản đồ.

## 4. Các đợt triển khai

| Đợt | Việc | Kết quả để bạn duyệt | Phụ thuộc |
| --- | --- | --- | --- |
| **0. Nghiên cứu và biên tập** | Lập bảng chứng cứ cho 4 chặng: mốc thời gian, nguồn và trích đoạn, giới hạn. Viết kịch bản lời dẫn nháp (mỗi chặng khoảng 60–120 từ) | Tệp `docs/research/2026-11-xx-garment-timeline-evidence.md`. **Bạn duyệt nội dung trước khi code UI** | Có thể cần tìm nguồn trên web; chặng 3 là rủi ro chính |
| **1. Khung dữ liệu và bản đồ** | Kiểu dữ liệu, `garmentTimelineContent.ts` với nội dung đợt 0, `JourneyMap` SVG, route mới, lưu tiến độ | Đi được bản đồ → chặng → quay lại, chưa có người dẫn | Đợt 0 (có thể dùng nội dung giữ chỗ được gắn nhãn) |
| **2. Màn chặng** | `StageView`, điểm chạm hai lần, màn đọc sâu, nhãn chứng cứ, nút đi tiếp, trạm cuối ★ | Luồng đầy đủ bằng chữ và ảnh | 1 |
| **3. Người dẫn** | Avatar, `GuideNarrator`, hoạt ảnh miệng; nhãn minh họa và giọng máy | Người dẫn xuất hiện ở cổng vào và từng chặng, dùng A (`speechSynthesis`) trước | 2; chốt hình nhân vật |
| **4. Giọng tạo sẵn** | Script Piper (hoặc phương án bạn chọn), tạo mp3, ghi vào dữ liệu | Giọng đồng nhất, có dự phòng | 3; kiểm giấy phép mô hình giọng |
| **5. 3D và tối ưu** | Gắn phù điêu Apsara ở chặng 1 và mô hình áo ở chặng 4 bằng dynamic import; giảm chuyển động; kiểm trường hợp lỗi | Bundle nhẹ hơn, các đường dự phòng chạy | 2 |
| **6. Kiểm chứng** | `npm run build`; thử trực quan trên laptop, zoom trình duyệt, bàn phím, mobile luồng chính; khi tắt WebGL, ảnh lỗi, audio lỗi | Báo cáo kèm phần chưa kiểm được | Tất cả |

**Không cần Docker** cho mọi đợt trên.

## 5. Tiêu chí coi bản này đạt

- Người mới vào hiểu đây là **một chặng đường 4 giai đoạn** và biết bắt đầu từ đâu, không cần ai giải thích.
- Mỗi mốc thời gian hiển thị đều **dẫn được về nguồn**; mốc không có nguồn ghi “chưa rõ”.
- Không có dòng nào nói chiếc áo bảo tàng đã thay đổi qua các thời kỳ.
- Người dẫn luôn có nhãn **minh họa và giọng máy**, không đại diện cho người Chăm có thật.
- Tắt tiếng, bật giảm chuyển động hoặc thiếu WebGL vẫn đọc được trọn nội dung.
- Trải nghiệm `#cham/garment` cũ và các route khác vẫn hoạt động.
- `npm run build` đạt, và đã có kiểm tra trực quan thật trên laptop.

## 6. Ngoài phạm vi bản này

- Gọi AI hoặc LLM theo thời gian thực, chatbot “Hỏi thêm”, tài khoản người dùng, backend Góp chuyện.
- Áp dụng cùng khung cho Apsara, Gốm, Mỹ Sơn. Có thể làm sau, nếu bản trang phục chạy tốt.
- Phục dựng 3D trang phục theo từng thời kỳ.

## 7. Cần bạn chốt trước khi code

1. **Gương mặt người dẫn:** đồng ý dùng **nhân vật minh họa hư cấu, có nhãn rõ** thay vì ghép mặt người thật? Nếu bạn muốn dùng mặt người thật, người đó là ai và đã có sự đồng ý chưa?
2. **Giọng:** chọn **B (Piper, miễn phí, tạo sẵn)**, A (giọng trình duyệt) hay C (dịch vụ trả phí)?
3. **Đợt 0:** cho phép tôi tìm nguồn trên web để lập bảng chứng cứ, rồi gửi bạn duyệt nội dung **trước** khi làm UI?
4. **Route:** làm route mới `#cham/garment/journey` song song với bản cũ (khuyến nghị), hay thay luôn `#cham/garment`?
5. **Tên bốn chặng** “Sinh ra / Lớn lên / Học hỏi / Phát triển” theo nghĩa hành trình của người xem (mục 1.3): giữ nguyên hay muốn đổi?
