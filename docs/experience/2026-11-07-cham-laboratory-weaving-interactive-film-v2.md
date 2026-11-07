# CHẠM BẢN — LABORATORY DỆT CHĂM: KỊCH BẢN PHIM TƯ LIỆU TƯƠNG TÁC V2

**Ngày biên tập:** 07/11/2026  
**Trạng thái:** Đề xuất kịch bản / storyboard để duyệt, **chưa xác nhận clip, mốc dừng, quyền khai thác hoặc nội dung với người làm nghề**.  
**Feature duy nhất:** `Laboratory` → nhánh weaving / dệt liên quan đến trang phục Chăm.  
**Không thuộc phạm vi:** hành trình chạm điểm trên trang phục 3D (`ChamExperience` / `DetailExperience`), Laboratory gốm, hệ thống đóng góp cộng đồng.

> **Quyết định biên tập:** Người dệt và hình ảnh thực tế dẫn dắt câu chuyện. Sơ đồ game dệt chỉ giúp người xem *thử một nguyên lý cơ bản*, không tái dựng khung dệt, quy trình hay hoa văn Chăm một cách được xác nhận. Kịch bản này **thay thế định hướng gameplay độc lập** trong `2026-11-07-cham-laboratory-weaving-game-spec.md` nếu người quản lý dự án duyệt V2.

## 0. Điều phải phân biệt rõ

- **Dữ kiện:** Mỹ Nghiệp là địa điểm có nghề dệt thổ cẩm Chăm; các phóng sự cho thấy người làm, khung dệt, sản phẩm và những thách thức duy trì nghề. Nguồn ở phần cuối.
- **Giả thuyết trải nghiệm:** Dừng phim ở khoảnh khắc có chuyển động dễ quan sát, cho chọn góc xem lại và thử một thao tác giản lược sẽ giúp người xem tò mò/nhớ tốt hơn. **Chưa thử nghiệm với người dùng Chạm Bản.**
- **Đề xuất thiết kế:** Bốn cảnh phim ngắn, khoảng 70–100 giây *dự kiến sau khi có bản chọn cảnh*, một mini-game 20–45 giây (thời lượng mục tiêu biên tập, không phải kết quả đo); tổng hành trình chủ động dự kiến 3–5 phút, không giới hạn thời gian khám phá.
- **Chưa xác nhận:** Không có video nguồn đã chọn cuối cùng hoặc cutlist có timecode; tôi **chưa trực tiếp xác minh từng khung hình** của các video ứng viên. Mọi điểm dừng đặt theo **cử chỉ/cảnh thật**, tuyệt đối không phát minh timecode.
- **Quyền:** Có link nguồn không đồng nghĩa có quyền tải, cắt, tạo ảnh tĩnh, lồng tiếng, rehost hoặc sửa phim.

## 1. Cơ sở thiết kế game & tâm lý

**MDA — Mechanics / Dynamics / Aesthetics** ([Hunicke, LeBlanc & Zubek, 2004](https://ocs.aaai.org/Library/Workshops/2004/ws04-04-001.php)):

| Tầng | Trong V2 | Điều không làm |
| --- | --- | --- |
| Mechanics | Phát/dừng đoạn, xem lại, chọn góc quan sát, mô phỏng mở đường sợi → đưa ngang → tạo một hàng | Không chấm điểm văn hóa, không biến người xem thành nghệ nhân |
| Dynamics | Quan sát → tò mò → xem lại → tự thao tác → thấy hệ quả → đối chiếu người thật | Không bắt người xem bấm câu trả lời để xem tiếp |
| Aesthetics | Discovery (phát hiện), Sensation (nhịp, hình), Expression (chọn điều tò mò), Narrative (câu chuyện con người) | Không chạy đua thời gian, không huy hiệu, không mê cung menu |

**Tâm lý và giới hạn bằng chứng:**

- *Information-gap curiosity* — khi người xem thấy một cử chỉ nhưng chưa hiểu sự thay đổi nó tạo ra, câu hỏi cụ thể có thể kích thích tìm lời giải. [Loewenstein, 1994](https://doi.org/10.1037/0033-2909.116.1.75).
- *Autonomy / competence / relatedness* — cho phép chọn hướng nhìn, nhìn thấy kết quả thao tác, và giữ người làm nghề ở trung tâm. [Ryan & Deci, 2000](https://pubmed.ncbi.nlm.nih.gov/11392867/).
- **Giới hạn quan trọng:** nghiên cứu video tương tác cho thấy thêm câu hỏi/tính năng điều hướng **không mặc nhiên làm tăng học tập**, đôi khi tăng tải nhận thức; do vậy chỉ chọn ít điểm dừng có ý nghĩa. [Beege & Ploetzner, 2024](https://link.springer.com/article/10.1007/s11251-024-09693-5).
- *Segmentation / signaling* — mỗi đoạn một ý, tránh bảng chữ đè khi động tác đang diễn ra. [Brame, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380/).

**Mục tiêu người xem:**

1. **Hiểu:** Trong ví dụ mô phỏng dệt thoi cơ bản, sợi dọc và sợi ngang liên kết như thế nào và việc lặp một lượt thao tác tạo ra điều gì.
2. **Nhớ:** Một thao tác nhỏ quan sát trong phim (nếu clip có) và khoảng cách giữa vài lần bấm trên màn hình với nghề dệt thực tế.
3. **Suy ngẫm:** Những kỹ năng, quyết định và hoàn cảnh của người làm nào không thể hiểu chỉ từ sơ đồ?

## 2. Nhịp tổng thể / experience loop

`Mở bằng nhịp tay thật → Phát hiện hai hướng sợi → Xem một lượt đưa thoi → Thử sơ đồ 2–3 lượt → Nhìn hoa văn và giới hạn mô phỏng → Gặp lại con người/đời sống nghề → Kết`.

**Nguyên tắc dàn dựng:** Một nhịp phim chỉ dừng sau khi hành động quan trọng đã hoàn thành, không dừng giữa cử chỉ. Hướng khám phá là chọn *điều muốn nhìn*, không phải câu đố có đáp án đúng. Mọi điểm có `Xem lại`, `Đọc điều đã biết`, `Tiếp tục`, `Không xem được video`. Chỉ khóa thứ tự **gợi ý ở thanh chương trong Lab**, không cố khống chế các chức năng của player bên ngoài hoặc native controls.

### MÀN MỞ — “Một tấm vải không bắt đầu bằng hoa văn”

**Video cần tìm:** một góc đủ rộng có người thật thao tác bên khung dệt; nếu không có clip phát được thì mở bằng khung tĩnh có quyền hoặc panel văn bản và link nguồn. Không dùng ảnh giả người Chăm.

**Thời lượng mục tiêu:** 6–10 giây hình chuyển động mở, **chưa có timecode**.

**Chữ mở, chỉ khi chưa phát âm thanh cảnh:**

> Bạn có thể nhìn thấy một tấm vải trong vài giây.  
> Nhưng ở khung dệt này, mỗi chuyển động đang làm điều gì?

**Hành động:** `Theo nhịp sợi` | `Chỉ đọc nội dung` | `Xem phim nguồn`.

Sau khi bấm, chữ rút đi, cho người xem nghe âm thanh của tư liệu nếu nguồn có. Không tự phối âm thanh khung dệt “chân thật” khi không có bản thu xác minh.

### CẢNH 1 — “Hai hướng sợi”

**Đoạn phim cần chọn:** cận/cảnh trung về các sợi được căng trên khung, có tay người làm hoặc mặt khung dệt; chọn 12–20 giây sau khi kiểm video.

**Trước điểm dừng:** Cho phim chạy đủ để nhận ra nhiều sợi song song và một thao tác khác đi ngang (chỉ dùng câu dẫn tiếp nếu cảnh thật có chi tiết đó).

**Điểm dừng:** ngay sau một cử chỉ rõ ràng; giữ nguyên frame thật trong player, điều khiển và panel cạnh player không che hình.

**Prompt:**

> Trên khung dệt này, bạn muốn nhìn kỹ điều gì?

**Nhánh A — “Những sợi đang được giữ thẳng”**
- Xem lại 3–6 giây clip có sợi song song.
- Gợi ý quan sát: “Chúng nằm theo hướng nào? Điều gì giữ chúng ở vị trí đó?”
- Chỉ dẫn **mở rộng, không khẳng định về riêng khung trong phim**: “Trong nguyên lý dệt thoi cơ bản, các sợi dọc được bố trí theo chiều dài phần vải.”

**Nhánh B — “Sợi di chuyển qua chúng”**
- Xem lại 3–6 giây cử chỉ thật nếu có.
- Gợi ý: “Thử quan sát đường đi của sợi khi nó qua nhóm sợi đang căng.”
- Thẻ khái niệm: “Sợi ngang là thành phần đan xen với sợi dọc trong một cấu trúc dệt cơ bản.”

**Giới hạn:** Những đặc điểm này thuộc sơ đồ dệt phổ thông; không đủ kết luận cấu tạo chính xác của khung dệt trong nguồn hình.

**Phim tiếp tục. Chữ nối:**

> Bạn đã thấy các sợi nằm theo những hướng khác nhau. Bây giờ hãy nhìn một lần chuyển động tạo thêm phần vải.

**Nút:** `Theo một lượt đưa thoi`.

### CẢNH 2 — “Một lần đưa thoi làm được gì?” (đỉnh điểm tương tác)

**Đoạn phim cần chọn:** người dệt thực hiện ít nhất một chu kỳ đưa sợi ngang qua khung, đủ rõ để thấy bắt đầu → chuyển động → kết quả; khoảng 15–25 giây dự kiến.

**Trước điểm dừng:** Phát nguyên động tác một lần, KHÔNG dừng lúc cử chỉ đang thực hiện.

**Điểm dừng:** khi vừa hoàn thành chu kỳ rõ ràng.

**Prompt:**

> Sau chuyển động vừa rồi, điều gì đã thay đổi trên phần vải?

**Nhánh A — “Xem lại tay và đường sợi”**
- Phát lại đúng chu kỳ 1 lần.
- Lời nhắc: “Đừng cố nhớ tất cả. Chỉ theo đường sợi ngang.”

**Nhánh B — “Xem phần vải hình thành”**
- Phát lại, người xem chú ý bề mặt gần mép vải nếu nguồn cho thấy đủ rõ.
- Lời nhắc: “Có thể nhìn thấy được thay đổi nào sau một lượt?”

Sau khi chọn bất kỳ nhánh nào: `Thử một nguyên lý trên sơ đồ` (không bắt buộc) hoặc `Tiếp tục phim`.

#### MINI-GAME DUY NHẤT — “Thử một lượt sợi”

**Chuyển sang bảng mô phỏng bên ngoài player.** Player gốc vẫn hiện thu nhỏ/giữ nguyên hoặc tạm ẩn theo UI nhưng không bị overlay. Sơ đồ lớn đủ nhìn cấu trúc; ghi **“Sơ đồ nguyên lý dệt thoi — không tái dựng khung dệt Chăm.”**

**Lượt mẫu (3–5 giây):** hệ thống minh họa một chu kỳ với 3 trạng thái (không phải mô tả đầy đủ mọi khung dệt thực tế):

1. `Mở đường cho sợi ngang` → hai lớp sợi dọc được minh họa tách ra.
2. `Đưa sợi ngang` → sợi ngang đi qua khoảng mở.
3. `Đặt hàng sợi vào vị trí` → xuất hiện một hàng mới trong dải vải.

**Lượt do người chơi điều khiển:** 3 nút điều khiển/Enter-Space theo trạng thái, có thể nhấn thử. Nếu nhấn không đúng thời điểm, không hiện “Sai!”; chỉ hiện “Đường sợi chưa sẵn sàng — thử mở đường trước”.

**Lượt mở rộng (tùy chọn):** `Tự làm thêm một hàng` hoặc `Xem tự động hai hàng`. Tránh kéo thả khó thao tác; không có giới hạn thời gian hay điểm số. Dải vải chỉ tăng khi state kết thúc một lượt hoàn chỉnh, không nhân đôi khi spam click.

**Khoảnh khắc phát hiện:** Zoom từ một hàng sang 2–3 hàng, cho thấy một bề mặt tăng dần. Một câu ngắn:

> Trên sơ đồ, vài thao tác đã tạo thêm mấy hàng sợi. Trong thực tế, người dệt còn phải điều khiển công cụ, vật liệu và nhiều quyết định mà sơ đồ chưa cho thấy.

**CTA:** `Xem lại người thật dệt` | `Sang hoa văn` | `Bỏ qua mô phỏng`.

**QUAN TRỌNG:** Đây là phép minh họa nguyên lý, không dạy cách vận hành khung dệt Chăm thực tế; không gán “một lượt này tương đương một hàng thật” cho một hệ dệt/hoa văn cụ thể.

### CẢNH 3 — “Vì sao trên vải xuất hiện hoa văn?”

**Đoạn phim cần chọn:** người dệt thao tác trên một vùng vải/hoa văn đang làm, hoặc góc nhìn đủ rõ thấy tấm thổ cẩm; chọn 12–20 giây sau khi kiểm nguồn. Nếu nguồn chỉ có sản phẩm hoàn thiện, đổi prompt thành quan sát sản phẩm, **không nói máy quay cho thấy cách tạo hoa văn**.

**Điểm dừng:** sau khi hình hoa văn/dải vải rõ, không cố dừng tại “khoảnh khắc tạo hoa văn” nếu không có hình.

**Prompt:**

> Trên tấm vải này, bạn muốn tìm hiểu điều gì?

**Nhánh A — “Xem chi tiết hoa văn”**
- Cho xem lại cảnh/ảnh gốc có quyền hoặc dẫn đến đúng nguồn (không tự crop/rehost khi chưa có phép).
- Thẻ: “Tư liệu về Mỹ Nghiệp ghi nhận nghề dệt thổ cẩm với nhiều mẫu hoa văn. Chỉ từ đoạn hình này, chưa đủ xác định tên mẫu hoặc kỹ thuật dệt cụ thể.”

**Nhánh B — “Người làm quyết định những gì?”**
- Giữ hình người dệt. Hiện hai câu:
  - “Sơ đồ vừa rồi cho thấy một số bước nguyên lý.”
  - “Nhưng để giải thích cách người dệt tạo *mẫu này*, cần thông tin từ chính người làm hoặc tư liệu kỹ thuật có kiểm chứng.”
- Nút `Câu cần hỏi người dệt` → “Khi dệt mẫu này, cô/chú phải nhớ hoặc điều chỉnh những gì?” (không tự tạo lời đáp).

**Điểm chuyển cảm xúc:** Tránh gắn một ý nghĩa biểu tượng/tôn giáo cho hoa văn chưa được xác định. Thay bằng sự tôn trọng đối với tri thức chưa biết.

**Nối:**

> Khi nhìn một tấm vải hoàn thành, chúng ta dễ bỏ qua thời gian và công việc ở phía sau.

### CẢNH 4 — “Người dệt phía sau tấm vải”

**Video cần chọn:** gương mặt/người làm + khung dệt hoặc lời trực tiếp của người làm nghề; 15–25 giây. Nếu không có video hợp lệ, dùng link VTV và văn bản tóm tắt rõ nguồn.

**Trước điểm dừng:** Giữ tiếng nói người thật nếu trong clip có; không chen câu hỏi khi người đang nói.

**Điểm dừng sau một ý trọn vẹn:**

> Có điều gì về công việc này mà vài lần thao tác trên màn hình không thể kể hết?

**Nhánh A — “Công sức và thời gian”**
- Dẫn đúng nguồn VTV 30/07/2024: phóng sự ghi nhận trường hợp bà Ngụy Thị Mỹ Trang mất khoảng ba ngày để dệt một tấm vải cỡ một mét với hoa văn đơn giản. **Đây là trường hợp được phóng sự thuật lại, không phải tốc độ chung hoặc thời gian của chiếc vải trong các clip khác.**
- Câu ngắn: “Một vài lần bấm trong Lab không đo được thời gian hay mức độ khó của nghề thật.”

**Nhánh B — “Làm sao người trẻ tiếp tục nghề?”**
- Tóm tắt nguồn VTV 30/07/2024: phóng sự phản ánh khó khăn về thu nhập và việc thu hút người kế nghề tại Mỹ Nghiệp.
- Không gán lời nói hoặc góc nhìn cho bất kỳ nghệ nhân nào không được nguồn ghi nhận.

**Tiếp tục xem hết cảnh**, không yêu cầu trả lời.

### MÀN KẾT — “Từ nhịp sợi đến câu chuyện của người làm”

**Hình:** video thật/sản phẩm thật được phép; không hiển thị kết quả mini-game như “tấm thổ cẩm Chăm đã hoàn thành”.

**Lời kết:**

> Bạn vừa theo dõi một phần công việc dệt Chăm qua tư liệu, và thử một nguyên lý nhỏ trên sơ đồ.  
> Những hàng sợi trên màn hình giúp ta hiểu cách một cấu trúc có thể hình thành. Chúng chưa thay thế được kinh nghiệm, lựa chọn và thời gian của người dệt thật.
>
> Bạn muốn tìm hiểu điều gì tiếp theo từ chính người làm nghề?

**Điều khiển:** `Xem lại một đoạn` | `Khám phá nguồn phim` | `Trở về trang phục` | `Trở về Laboratory`.

**Câu hỏi tùy chọn:** “Nếu được gặp người dệt Mỹ Nghiệp, bạn muốn hỏi điều gì?” → ô nhập lưu cục bộ, không tự đăng/công khai. Không khẳng định có nghệ nhân nhận câu hỏi.

## 3. Cutlist cần sản xuất — chưa có mốc thời gian chính xác

| ID | Cảnh cần thấy trong **video thực tế** | Thời lượng *mục tiêu* | Điểm dừng | Cần xác nhận trước khi khóa |
| --- | --- | ---: | --- | --- |
| V1 | Sợi trên khung, người chuẩn bị/thao tác | 12–20 giây | Sau thao tác thấy được hướng sợi | Có đủ hình để phân biệt sợi? Nguồn có quyền nhúng? |
| V2 | Ít nhất một chu kỳ đưa thoi/đưa sợi ngang | 15–25 giây | Sau khi cử chỉ hoàn tất | Đủ đầu/cuối và thấy kết quả? |
| V3 | Vùng hoa văn, sợi/mẫu đang làm hoặc thành phẩm | 12–20 giây | Khi hoa văn nhìn rõ | Là hình hoa văn đang tạo hay chỉ sản phẩm hoàn thành? |
| V4 | Người làm nghề, khung dệt, lời thật hoặc sản phẩm | 15–25 giây | Sau một ý nói/cử chỉ hoàn chỉnh | Có người nói thật? Có quyền âm thanh/hình ảnh? |

**Đây là shotlist có điều kiện, không phải tuyên bố đã tìm thấy bốn cảnh.** Sau khi chọn video nguồn, lập bảng `source_url | source_owner | shot_in | pause_at | shot_out | quan_sát_thực | quyền | checked_by` trước khi mã hóa timecode vào ứng dụng.

**Các nguồn video ứng viên (cần tự xem liên tục để khóa cảnh):**

1. VTV, *V - Việt Nam: Sức sống mới ở làng dệt Mỹ Nghiệp* (12/09/2023) — https://vtv.vn/video/v-viet-nam-suc-song-moi-o-lang-det-my-nghiep-639858.htm
2. TTXVN/Báo Tin tức, *Giữ gìn và phát triển nghề dệt thổ cẩm Chăm Mỹ Nghiệp* (25/06/2026) — https://video.baotintuc.vn/giu-gin-va-phat-trien-nghe-det-tho-cam-cham-my-nghiep-post1293682.html
3. VTV, *Trăn trở thiếu người kế thừa nghề dệt thổ cẩm* (30/07/2024) — https://vtv.vn/video/ban-khoan-thieu-nguoi-ke-thua-nghe-det-tho-cam-687790.htm

Không chắc các trang này cung cấp **player có API điều khiển**, cho phép nhúng hoặc cho phép cắt video. Nếu không có, phải chọn nguồn hợp lệ khác/đề nghị quyền, hoặc triển khai prototype đọc + liên kết; **không lấy video rồi tải/cắt lại**.

## 4. Ràng buộc UX / kỹ thuật

1. **YouTube IFrame API (nếu video chọn từ YouTube):** Có API pause, play, seek; `endSeconds` không còn hiệu lực khi gọi `seekTo`. Vì vậy không tuyên bố giới hạn tua tuyệt đối nếu chưa kiểm thử tại trình duyệt thực tế. Source: https://developers.google.com/youtube/iframe_api_reference
2. **Không overlay lên YouTube player:** đặt panel câu hỏi/bảng kiến thức **bên cạnh hoặc phía dưới**; không che hình, nhãn nguồn, controls. Source: https://developers.google.com/youtube/terms/required-minimum-functionality
3. **Không bắt người xem trả lời để xem phim:** `Tiếp tục không chọn` luôn hoạt động. Gợi ý mở chặng theo thứ tự, cho quay lại chặng đã xem; không sửa native controls của player.
4. **Nội dung ba tầng:** `Thấy trong phim` / `Nguồn xác nhận` / `Chưa rõ`. Nhãn `đã xem phim` chỉ set khi player phát thực tế, không dựa trên đi qua đường đọc.
5. **Fallback:** nguồn không nhúng/không phát, vẫn có bản chữ, link gốc, tương tác minh họa tùy chọn và ghi rõ **chưa xem phim**; không giả frame tĩnh lấy không phép.
6. **Truy cập:** keyboard/focus rõ, mobile touch, giảm chuyển động, phụ đề/bản chữ nếu nguồn cho phép; không thiết kế game phụ thuộc phản xạ nhanh.
7. **Game trạng thái:** 3 hành động có thứ tự rõ → 1 hàng; disable spam khi animation, reset/replay, skip, autoshow. Đồ họa dùng SVG/Canvas/CSS nếu đủ, tránh 3D nặng vô cớ.
8. **Không thêm giả giọng Chăm, tín ngưỡng, tên hoa văn, khung dệt chính xác hoặc câu nói của người thật nếu chưa có nguồn và quyền.**

## 5. Nghiệm thu trước khi đưa lên website

### P0 (bản có thể demo nội bộ)

- [ ] Chỉ sửa Laboratory weaving và component dùng riêng; **không sửa** journey/hotspot trang phục và Lab gốm.
- [ ] Có flow 4 đoạn với `video pending` nếu chưa có nguồn hợp lệ; ít nhất một thử nghiệm video qua player được kiểm chứng nếu khả thi.
- [ ] Mỗi điểm dừng có câu hỏi quan sát, hai nhánh học đều có giá trị, nút xem lại, nút tiếp tục/bỏ qua.
- [ ] Có **một mini-game** dệt cơ bản: 3 trạng thái → thêm hàng; mô phỏng không tự nhận là kỹ thuật/khung Chăm chính xác.
- [ ] Cảnh 3 không gán tên/ý nghĩa hoa văn; cảnh 4 không gán thời gian làm cho toàn bộ nghề.
- [ ] Có link nguồn và phân biệt nội dung gốc, diễn giải, chưa biết; fallback khi video hỏng.
- [ ] Keyboard/mobile cơ bản; không tự lấy/cắt/rehost video, ảnh.
- [ ] Chạy build/typecheck và click flow thực; ghi rõ phần nào chưa test.

### P1 (sau khi chốt nguồn)

- [ ] Cutlist có `in/pause/out` chính xác sau khi xem từng cảnh và lưu evidence.
- [ ] Cảnh 2: replay một chu kỳ đúng từ video đã duyệt, không giả cử chỉ ngoài video.
- [ ] Cảnh 3 và 4: người am hiểu/người làm nghề duyệt lời, ngữ cảnh, tên và mức độ diễn giải.
- [ ] Test A/B định tính tối thiểu 5–8 người: có tự bấm xem lại không? có hiểu sợi dọc/ngang từ game không? có nhầm mô phỏng là khung dệt Chăm không? có muốn xem nguồn nghề thật không? Đây không phải số liệu đại diện.

### Không làm trong lượt này

- Không làm phần `ChamExperience` và `DetailExperience`.
- Không tự xây hệ thống tài khoản, điểm/huy hiệu, đóng góp, AI-generated pattern hoặc lưu user analytics.
- Không ép bốn đoạn thành một video tự cắt khi không có quyền.
- Không commit/push khi chưa được yêu cầu.

## 6. Claim ledger

| ID | Nội dung có thể dùng | Nguồn | Giới hạn |
| --- | --- | --- | --- |
| W1 | Mỹ Nghiệp có hoạt động dệt thổ cẩm Chăm, sản phẩm và người làm nghề; có khó khăn về sinh kế/kế thừa | VTV 30/07/2024 https://vtv.vn/doi-song/tran-tro-tim-nguoi-ke-thua-nghe-det-tho-cam-2024072922240892.htm | Phóng sự địa phương và thời điểm cụ thể, không đồng nhất mọi người Chăm |
| W2 | VTV ghi trường hợp bà Ngụy Thị Mỹ Trang dệt tấm vải cỡ 1m trong ba ngày | Cùng W1 | Không khái quát thành định mức mọi tấm vải |
| W3 | Nghề dệt ở Mỹ Nghiệp được thực hành, giới thiệu, thay đổi để đáp ứng sản phẩm/du lịch | VOV 09/08/2026 https://vov.vn/du-lich/tu-van/tho-cam-cham-my-nghiep-tu-ngon-ngu-van-hoa-den-san-pham-du-lich-doc-dao-post1322141.vov | Không chứng minh đặc tính của một hiện vật 3D riêng |
| G1 | MDA Mechanics/Dynamics/Aesthetics hỗ trợ thiết kế trải nghiệm có chủ đích | Hunicke et al. 2004 https://ocs.aaai.org/Library/Workshops/2004/ws04-04-001.php | Framework thiết kế, không đo hiệu quả riêng của Lab |
| P1 | Gap in knowledge là một giải thích cho sự tò mò | Loewenstein 1994 https://doi.org/10.1037/0033-2909.116.1.75 | Không chứng minh người xem ở đây chắc chắn tò mò |
| P2 | Tự chủ, cảm giác năng lực và kết nối có liên hệ động lực nội tại | Ryan & Deci 2000 https://pubmed.ncbi.nlm.nih.gov/11392867/ | Cần kiểm thử UX thực tế |
| P3 | Câu hỏi/ngắt video có thể thêm tải nhận thức; kết quả học không mặc nhiên tăng | Beege & Ploetzner 2024 https://link.springer.com/article/10.1007/s11251-024-09693-5 | Nghiên cứu video giáo dục lĩnh vực khác |
| U1 | Chưa biết video nào có 4 cảnh đúng và timecode | Chưa xác minh | **Không được tự điền timestamp** |
| U2 | Chưa có quyền tạo clip cắt hoặc tự lưu trữ | Chưa xác minh | **Không tải và rehost video** |

## 7. Prompt ngắn cho Codex (sau khi kịch bản được duyệt)

> Đọc `docs/experience/2026-11-07-cham-laboratory-weaving-interactive-film-v2.md` và file V1 chỉ để tham chiếu. Chỉ triển khai `Laboratory` nhánh weaving. Kiểm tra `AGENTS.md`, `git status`, `git diff` và các component/route hiện có, giữ thay đổi chưa commit. Tạo flow phim tương tác theo storyboard V2 với media slot và trạng thái `pending` khi chưa có video/timecode được xác minh; triển khai mini-game sợi dọc/ngang cơ bản, panel kiến thức không che player, khả năng replay/skip/fallback. **Không tự gán timecode, không tải/cắt nội dung có bản quyền, không bịa thông tin văn hóa**, không sửa garment journey/Lab gốm. Chạy build và test luồng, báo kết quả cùng blockers. Không tự commit/push.
