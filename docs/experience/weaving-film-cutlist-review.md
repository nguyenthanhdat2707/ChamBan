# Laboratory Weaving V2 — rà soát phim và cutlist

**Ngày kiểm:** 07/11/2026. **Trạng thái:** phần rà soát VTV/TTXVN bên dưới là kết quả trước khi khảo sát thêm phim Việt Nam News. Phụ lục P1 ở cuối tài liệu ghi quyết định tích hợp mới. Không tải, cắt hoặc lưu lại phim/khung hình.

## Cách đọc bằng chứng

- **Đã quan sát:** khung hình và số thời gian hiện trên player khi mở ba trang nguồn bằng trình duyệt. Mốc dưới đây là *điểm kiểm tra khung hình*, không mặc nhiên là đầu/cuối một đoạn cắt. Ở vài lần tua, player cần tải lại trước khi khung hình đổi; chỉ ghi cảnh sau khi khung đã hiển thị.
- **Chưa xác minh:** ranh giới shot, diễn biến liên tục giữa hai mốc, một chu kỳ thao tác trọn vẹn, nội dung âm thanh/lời nói, và quyền tích hợp. Không lấy thời lượng mục tiêu 12–25 giây trong storyboard làm timecode.
- `start`, `pause`, `end` chỉ được khóa sau khi xem liên tục đoạn phim, dừng **sau** cử chỉ/ý nói hoàn chỉnh và kiểm tra bằng chính bản phim được cấp quyền. Trong bảng, `—` nghĩa là chưa xác minh, không phải mốc 0.

## Ba nguồn đã kiểm

| Mã | Chủ sở hữu / trang phim | Kiểm tra phát và khung hình | Kiểm tra điều khiển trên **trang nguồn** |
| --- | --- | --- | --- |
| A | VTV, [*V - Việt Nam: Sức sống mới ở làng dệt Mỹ Nghiệp*](https://vtv.vn/video/v-viet-nam-suc-song-moi-o-lang-det-my-nghiep-639858.htm), 12/09/2023 | Player ban đầu báo lỗi phát media, sau đó nạp và phát được bản dài **1:12**. Đã dừng/tua để nhìn khung ở 0:05, 0:33, 0:42, 0:49. | Play/pause và seek bằng thanh tiến độ hoạt động sau khi nạp. Độ ổn định khởi phát chưa đạt. Chưa thử nhúng sang domain Laboratory hoặc điều khiển từ ứng dụng. |
| B | TTXVN / Báo Tin tức và Dân tộc, [*Giữ gìn và phát triển nghề dệt thổ cẩm Chăm Mỹ Nghiệp*](https://video.baotintuc.vn/giu-gin-va-phat-trien-nghe-det-tho-cam-cham-my-nghiep-post1293682.html), 25/06/2026 | Player phát bản dài **3:56**. Đã nhìn khung ở 0:06, 0:17, 0:25, 0:33, 0:59, 1:23, 2:04, 2:17, 2:30, 2:59. | Play/pause và seek bằng thanh tiến độ hoạt động; seek có lúc phải đợi tải. Chưa thử nhúng hay điều khiển qua origin khác. |
| C | VTV, [*Trăn trở thiếu người kế thừa nghề dệt thổ cẩm*](https://vtv.vn/video/ban-khoan-thieu-nguoi-ke-thua-nghe-det-tho-cam-687790.htm), 30/07/2024 | Player phát bản dài **2:37**. Đã nhìn khung ở khoảng 0:19, 0:26, 1:24, 1:31. | Play/pause và seek bằng thanh tiến độ hoạt động. Chưa thử nhúng hay điều khiển qua origin khác. |

## Cutlist cho bốn media slot

| Slot | Phim đề cử và mốc **đã quan sát trực tiếp** | `start` | `pause` | `end` | Khung hình và lý do chọn | Điều còn thiếu |
| --- | --- | --- | --- | --- | --- | --- |
| V1 · Hai hướng sợi | **A, 0:33**: người ngồi ở khung; nhiều sợi song song trong tiền cảnh, tay giữ một dụng cụ. **B, 2:30**: khung rộng với nhiều sợi kéo dài và các vật treo. | — | — | — | A cho tay người thật cạnh các nhóm sợi, phù hợp nhịp “quan sát trước khi giải thích”. B có góc rộng bổ trợ cấu trúc khung. | Phải xem đủ một đoạn liên tục để chỉ đúng sợi dọc, sợi ngang và cử chỉ đi ngang. Không gán chức năng chính xác cho dụng cụ chỉ qua ảnh dừng. |
| V2 · Một lượt đưa thoi | **B, 0:06 và 0:17**: người dệt ở khung, góc gần rồi góc rộng. **A, 0:49**: cận tay điều khiển nhóm dây/sợi. | — | — | — | B giữ người làm nghề ở trung tâm; A giúp nhìn tay nhưng chỉ là một ảnh dừng. Đây là **ứng viên tìm cảnh**, chưa phải đoạn đã đạt yêu cầu. | Chưa thấy liên tục bắt đầu → đưa sợi ngang qua → kết quả gần mép vải. Chưa thể khẳng định vật đang cầm là thoi hoặc khóa điểm dừng sau chu kỳ. Đây là blocker chính của nhịp phim → mini-game → phim. |
| V3 · Hoa văn / mặt vải | **B, 2:17**: người cầm vùng vải đỏ có các hình trắng, thấy các sợi gần mép. **A, 0:05**: thổ cẩm nhiều màu dưới chữ mở đầu; **A, 0:42**: bộ phận/dây treo của khung dưới lời dẫn về hoa văn. | — | — | — | B ưu tiên vì có tay người và bề mặt vải cùng khung hình. Ảnh A 0:05 là montage mở đầu, chỉ thích hợp quan sát thành phẩm. | Chưa xác định phim B có ghi lại *lúc tạo* hoa văn. Nếu dùng cảnh thành phẩm, câu hỏi phải là “Bạn thấy gì trên mặt vải?”, không giải thích cách làm mẫu cụ thể. Chưa có tên hoặc ý nghĩa mẫu. |
| V4 · Người dệt phía sau tấm vải | **C, 1:31**: người được phỏng vấn có bảng tên trên phim “Bà THỊ PHƯỜNG”, tại làng Mỹ Nghiệp; **C, 0:26 và 1:24**: người dệt bên khung, góc rộng. **B, 0:25 và 2:59**: người phụ nữ trả lời phỏng vấn, nhưng chưa xác minh danh tính/lời nói. | — | — | — | C kết nối lại người thật sau mini-game và có nhận diện nhân vật do chính phim hiển thị. | Chưa nghe/chép trọn ý nói ở 1:31 nên chưa biết nơi dừng. Không gán lời bà Ngụy Thị Mỹ Trang của bài VTV cho bà Thị Phường trong khung hình. Cần xác minh tên, giọng, bối cảnh và sự đồng ý sử dụng lại hình/âm thanh theo giấy phép. |

**Lưu ý:** Các mốc trong cột thứ hai là sample frame đã xem, không phải đề xuất `start/pause/end` trá hình. Chưa có cut nào được xác nhận là đoạn 12–25 giây liền mạch như mục tiêu storyboard.

## Kiểm tra nội dung và nguồn độc lập

| Cảnh / lời giải thích dự kiến | Mức bằng chứng hiện có | Cách trình bày an toàn |
| --- | --- | --- |
| V1: sợi dọc và sợi ngang đan xen trong dệt cơ bản | [The Met, *The Essential Art of African Textiles*](https://resources.metmuseum.org/resources/metpublications/pdf/The_Essential_Art_of_African_Textiles_Design_Without_End.pdf) mô tả nguyên lý hai hệ sợi. [Báo Khánh Hòa](https://baokhanhhoa.vn/xa-hoi/202606/theo-nhung-duong-chi-o-lang-detmy-nghiep-4760e73/) độc lập ghi nhận người dệt Mỹ Nghiệp, khung và nhịp đưa thoi. Hai nguồn **không chứng minh cấu tạo riêng của khung trong phim A/B**. | Tách “điều nhìn thấy trên phim” khỏi “sơ đồ nguyên lý dệt phổ thông”; không gọi một sợi cụ thể trong khung hình nếu chưa đối chiếu liên tục. |
| V2: đưa sợi ngang rồi đặt hàng sợi | Nguồn The Met hỗ trợ nguyên lý phổ thông; Báo Khánh Hòa ghi nhận thao tác nghề tại Mỹ Nghiệp. Các frame rời chưa xác nhận chu kỳ trong B/A. | Mini-game tiếp tục mang nhãn minh họa nguyên lý. Không nói người trong phim vừa làm đúng ba bước của mini-game hoặc một lượt bằng một hàng thật. |
| V3: hoa văn xuất hiện và có nhiều mẫu | Báo Khánh Hòa mô tả công đoạn tạo hoa văn, màu và các dải họa tiết tại Mỹ Nghiệp. B 2:17 cho thấy bề mặt vải, không đủ đặt tên/giải nghĩa mẫu. | Chỉ nói “có thể quan sát hoa văn trên mặt vải”; mọi tên gọi, ý nghĩa, kỹ thuật cụ thể giữ **chưa xác minh** đến khi có lời người làm/nguồn chuyên biệt. |
| V4: thời gian, thu nhập và kế nghề | [Bài VTV ngày 30/07/2024](https://vtv.vn/doi-song/tran-tro-tim-nguoi-ke-thua-nghe-det-tho-cam-2024072922240892.htm) ghi trường hợp bà **Ngụy Thị Mỹ Trang** dệt tấm vải cỡ một mét, hoa văn đơn giản trong khoảng ba ngày và nói về thu nhập; [Báo Khánh Hòa](https://baokhanhhoa.vn/xa-hoi/202606/theo-nhung-duong-chi-o-lang-detmy-nghiep-4760e73/) độc lập ghi lời bà **Thị Phường** mong thế hệ sau tiếp tục nghề. | Gắn từng phát biểu với đúng người/nguồn. Mốc ba ngày là trường hợp bài VTV thuật lại, không phải định mức, và chưa chắc thuộc người/đoạn hình chọn cho V4. |

## Quyền sử dụng và khả năng tích hợp

| Nguồn | Quyền thấy công khai | Kết luận cho Laboratory |
| --- | --- | --- |
| VTV A, C | Chân trang VTV ghi **cấm sao chép dưới mọi hình thức nếu không có chấp thuận bằng văn bản**. Có nút sao chép liên kết/chia sẻ, không thấy nút hay giấy phép cấp quyền cắt/rehost/nhúng làm player điều khiển trong Lab. | Link tới trang nguồn được; **chưa có phép** tái đăng video, cắt clip, dùng ảnh dừng, âm thanh hoặc nạp media URL vào `<video>` riêng. Cần văn bản chấp thuận và đường phát/nhúng chính thức cho đúng hình thức dùng. |
| TTXVN / Báo Tin tức B | Chân trang ghi bản quyền thuộc Báo Tin tức và Dân tộc - TTXVN, **cấm sao chép nếu không có chấp thuận bằng văn bản**. Có nút chia sẻ liên kết/email, không thấy cơ chế cấp mã nhúng hoặc giấy phép tái sử dụng. | Tương tự: link nguồn được; chưa đủ quyền cắt, rehost, nhúng có điều khiển play/pause/seek hay tái sử dụng tiếng nói. Cần hỏi đơn vị giữ quyền. |

**Kỹ thuật:** Việc pause/seek hoạt động trên player của chính trang xuất bản **không** chứng minh iframe cho phép nhúng ở domain khác, cũng không chứng minh Lab được gọi API điều khiển hoặc đặt `currentTime`. Chưa có mã nhúng/API được công bố và chưa thử tích hợp hợp lệ. Nếu được cấp iframe nhưng không cấp API seek/pause, cần phương án phát trên trang nguồn và dùng điểm dừng bằng lời dẫn bên ngoài; không hứa nhịp phim tương tác tự động. Không dùng địa chỉ tệp media quan sát được trong trình duyệt như một giấy phép sử dụng.

## Đánh giá nhịp và quyết định biên tập

1. **Mở bằng người thật:** A 0:33 hoặc B 0:06–0:17 là ứng viên tốt về hình; cần xem liên tục để tìm đoạn không bị lời dẫn/cắt dựng làm mất nhịp.
2. **Quan sát hai hướng sợi:** A 0:33 và B 2:30 có sợi trong khung, nhưng chưa đủ để chỉ rõ mọi đường sợi. Giữ câu hỏi khám phá mở.
3. **Thử nguyên lý sau thao tác thật:** V2 hiện **chưa có shot được xác minh** cho chu kỳ đưa thoi trọn vẹn. Không nối thẳng sang mini-game như thể phim vừa chứng minh ba bước. Đây là cảnh cần khảo sát lại đầu tiên.
4. **Trở lại người thật:** C 1:31 có nhận diện bà Thị Phường trên hình, phù hợp nhất về cảm xúc và tính người. Cần nghe trọn ý trước khi đặt `pause`; chỉ kể câu chuyện của bà theo nguồn xác thực, tránh ghép lời người khác.

**Đề xuất phim cuối cùng, có điều kiện:** dùng **A** cho V1, **B** cho V2/V3, **C** cho V4 *nếu* xác minh được shot liên tục, nội dung âm thanh và quyền dùng tương ứng. B 2:17 là ứng viên V3 mạnh hơn A 0:05 vì giữ được tay người và mặt vải; C phù hợp V4 hơn phỏng vấn chưa định danh ở B. **Chưa chọn được phim cuối cùng để xuất bản.** Nếu B không có chu kỳ đưa thoi rõ hoặc nhà xuất bản không cấp quyền điều khiển, tiếp tục dùng bản chữ/đường dẫn nguồn đang có và tìm tư liệu khác do người giữ quyền cung cấp.

## Việc cần làm để chuyển `pending` → `ready`

1. Xem liên tục quanh từng mốc ứng viên, ghi `source_url | owner | start | pause | end | khung đầu/cuối | hành động hoàn tất | người kiểm` bằng đồng hồ player. Ưu tiên kiểm riêng V2; không suy mốc từ các sample frame trên.
2. Nghe và đối chiếu lời nói trong V4; xác nhận nhân vật, câu trọn ý và nội dung có thể trích/tóm tắt. Hỏi người làm nghề hoặc chuyên gia về kỹ thuật/hoa văn cụ thể nếu muốn giải thích sâu hơn.
3. Xin chấp thuận bằng văn bản cho đúng đoạn, cách hiển thị, âm thanh, domain, thời hạn, việc dừng/tua và dùng khung hình tĩnh; lấy phương thức nhúng/phát chính thức và thử cross-origin play/pause/seek trên môi trường kiểm thử.
4. Chỉ sau ba bước trên mới điền `source`, `start`, `pause`, `end` cho từng slot. Trước đó giữ mọi slot `pending` và bản chữ dự phòng.

## Phụ lục P1 — phim Việt Nam News và quyết định demo, 07/11/2026

Phim [*Weaving a culture | Văn hoá dệt của người Chăm làng Mỹ Nghiệp*](https://www.youtube.com/watch?v=_spJfWjjlR8) nằm trên kênh YouTube Việt Nam News và được [bài cùng tên của Việt Nam News](https://vietnamnews.vn/video/1638265/weaving-a-culture.html) nhúng lại. Đã xem đoạn đầu liên tục trên player nguồn; player báo thời lượng khoảng **2:43**. Các mốc dưới đây là thời gian thực thấy trên phim, làm tròn về giây nguyên cho API nhúng. Đây là chọn **một** cảnh cho demo, không thay thế nguồn VTV/TTXVN ở ba slot còn lại.

| Slot | Nguồn / phát hiện hình | `start` | `pause` | `end` | Lý do và giới hạn |
| --- | --- | ---: | ---: | ---: | --- |
| V2, nay đặt tên “Từ tay người dệt đến mặt vải” | Việt Nam News/YouTube: khoảng 0:11–0:15 có tay người thao tác cạnh các sợi căng; 0:16.97 phim cắt sang vùng sợi dày và bề mặt vải; khoảng 0:20–0:32 trở lại cảnh có người và khung dệt. | 0:11 | 0:17 | 0:32 | Dừng **sau cú cắt** để người xem nhìn lại chuyển động rồi thử sơ đồ, sau đó quay lại hình người thật. Phim **không** thể hiện rõ một chu kỳ đưa thoi trọn vẹn; điểm dừng không được mô tả là hoàn thành một lượt kỹ thuật. |

**Quyền và kỹ thuật:** Lab dùng [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference) với video từ trang chính thức, giữ controls và liên kết đến nguồn; không trích file media, tải, cắt hay lưu bản sao. Cơ chế nhúng phụ thuộc video vẫn cho phép nhúng và môi trường demo truy cập YouTube. Không suy ra từ quyền nhúng rằng Lab được tái xuất bản âm thanh, khung hình tĩnh, bản dịch hay bản cắt độc lập. VTV/TTXVN tiếp tục chỉ liên kết, không nhúng.

**Kiểm thử phát:** Chromium hệ thống đã tải IFrame API và hiển thị player. Nhấn thật vào nút phát cho thấy trạng thái phát rồi dừng ở điểm quan sát; chọn hướng nhìn, hoàn tất một hàng trong sơ đồ, quay lại player, xem tiếp và thấy trạng thái kết thúc phần phim. Trình duyệt tích hợp của Codex ở cùng máy không báo `onReady` trong 12 giây; giao diện chuyển sang bản chữ và liên kết phim gốc. Cần thử lại mạng và trình duyệt thực tế tại Codex DevDay. Tua bằng thanh YouTube và phát lại sau khi thử mini-game chưa được xác nhận đầy đủ bằng kiểm thử trực quan; không coi các đường này đã qua nghiệm thu chỉ vì mã có giới hạn seek.

**Biên tập:** [Báo Khánh Hòa](https://baokhanhhoa.vn/xa-hoi/202606/theo-nhung-duong-chi-o-lang-detmy-nghiep-4760e73/) là nguồn độc lập về người dệt, khung dệt và nhịp đưa thoi ở Mỹ Nghiệp. Nguồn đó không xác định chính xác dụng cụ hay tên sợi trong từng khung của phim Việt Nam News. Lựa chọn trong Lab chỉ yêu cầu quan sát tay và bề mặt vải; mini-game mang nhãn sơ đồ nguyên lý dệt cơ bản, không là tái tạo kỹ thuật Chăm.
