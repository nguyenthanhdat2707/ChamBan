# Lab gốm Chăm — kịch bản phim tương tác, bản để duyệt

**Ngày:** 06/11/2026  
**Phạm vi:** chế độ *Theo tay người làm gốm* của Chạm Bản; bốn đoạn đã chọn, tổng 93 giây.  
**Trạng thái:** kịch bản biên tập, chưa phải lời thuyết minh đã được cộng đồng rà soát hoặc bản phim đã có quyền cắt.

**Phạm vi sản phẩm hiện tại:** chỉ đầu tư hai mạch **gốm** và **trang phục Chăm**. Bàn dệt là một cách tìm hiểu chất liệu/thực hành liên quan đến trang phục, không phải chủ đề di sản thứ ba. Kịch bản bên dưới chỉ thiết kế Lab gốm; mạch trang phục giữ hành trình riêng. Chưa mở rộng sang hai chủ đề còn lại của bản thử.

## Ngữ cảnh feature cho người/AI tiếp tục công việc

### Vì sao làm feature này

Chủ dự án muốn Laboratory trở thành một trải nghiệm có nhịp như trò chơi, nhưng **người thật và tư liệu thật phải là trung tâm**. Bản thử mô phỏng làm gốm bằng 3D/tương tác tay trước đây bị đánh giá là nông và kém hấp dẫn. Hướng được chủ dự án đồng ý là **phim tư liệu tương tác**: chọn những khoảnh khắc có giá trị trong một phim dài, cho người xem dừng để quan sát, chọn câu hỏi, xem giải thích và tự khám phá tiếp. Chủ dự án đã nói rõ không muốn đưa nguyên phim 9 phút vào Lab. Bốn đoạn hiện được chọn có tổng thời lượng 93 giây; xem [bản chọn cảnh](2026-11-06-pottery-film-cutlist.md).

Trong cuộc trao đổi mới nhất, chủ dự án đánh giá cơ chế hiện tại đã đúng hướng nhưng muốn **kịch bản giàu trải nghiệm hơn**: người xem được tua trong đoạn đang xem, không tua vượt qua các công đoạn chưa mở; khi phim dừng phải chọn được điều muốn tìm hiểu, nhận lời giải thích và hiểu ý nghĩa *nếu có chứng cứ*. Cảm giác mong muốn là đang theo một quá trình bằng hình người thật, chứ không làm bài kiểm tra kiến thức. Tài liệu này là đề xuất biên tập cho yêu cầu đó, **chưa phải đặc tả triển khai đã duyệt từng câu chữ hay mốc dừng**.

### Phạm vi sản phẩm và mối liên hệ giữa các phần

- **Gốm:** Lab phim tương tác theo trình tự công đoạn từ chuẩn bị đất đến nung. Đây là phần tài liệu này giải quyết. Bốn đoạn là montage của một thực hành; chưa xác nhận cùng người/cùng hiện vật xuyên suốt phim.
- **Trang phục:** hành trình khám phá hiện vật/mô hình 3D bằng các điểm chạm độc lập; người xem có thể mở bất kỳ điểm nào trước. [Bản thảo biên tập trang phục](2026-11-06-cham-garment-editorial-draft.md) là đề xuất riêng, chưa đưa vào ứng dụng. Thanh đối chiếu 3D là minh họa diễn giải, không phải lịch sử đã chứng minh của một bộ áo.
- **Dệt:** một nhánh trải nghiệm liên quan đến chất liệu và hoa văn của trang phục, hiện có sơ đồ đưa con thoi qua các hàng sợi. Không mặc định sơ đồ là bản sao khung dệt Chăm hoặc hoa văn của hiện vật bảo tàng.
- **Đóng góp của người dùng:** chủ dự án xác định đây là một feature **riêng**, không gộp vào Lab. Tài liệu này không thiết kế pipeline tiếp nhận/kiểm duyệt đóng góp.
- Các chủ đề khác từng xuất hiện trong prototype hoặc tài liệu dự án hiện **không thuộc phạm vi ưu tiên** của feature này. Nếu tài liệu cũ nói phạm vi rộng hơn, dùng yêu cầu mới nhất của chủ dự án ở trên.

### Trạng thái repository đã kiểm tra ngày 06/11/2026

| Vị trí | Vai trò hiện có | Điều chưa có so với kịch bản này |
| --- | --- | --- |
| `src/App.tsx`, `src/routing.ts` | Route `#cham/laboratory/pottery` và `#cham/laboratory/weaving`; nối Lab với hành trình hiện vật | Không phải nơi chứa nội dung văn hóa hay logic điểm dừng phim |
| `src/Laboratory.tsx` | Chọn mạch gốm/dệt; bàn dệt đang là sơ đồ thao tác đơn giản | Chưa liên kết kịch bản phim với mạch trang phục theo một quyết định biên tập mới |
| `src/PotteryGame.tsx` | Prototype Lab gốm dùng phim UNESCO qua YouTube IFrame API; bốn đoạn có mốc đầu/cuối, câu hỏi và nút đọc dự phòng | Chưa dừng **bên trong** từng đoạn theo storyboard, chưa có nhánh quan sát giàu hình, chưa giới hạn tua trong chặng hoặc cho mở lại các chặng đã xem. Nội dung hiện là câu hỏi/ngữ kiện bản đầu, không phải câu chữ kịch bản ở tài liệu này |
| `src/Narration.tsx` | Có cấu trúc nhiều track ngôn ngữ, bản chữ, audio URL và metadata người kiểm tra/quyền dùng | Chưa có bản dịch/bản thu tiếng Chăm được người nói kiểm tra; hiện dùng tiếng Việt/giọng đọc máy khi không có file âm thanh |
| `src/content.ts`, `src/ChamExperience.tsx`, `src/DetailExperience.tsx` | Nội dung và UI hành trình trang phục hiện có | Bản thảo biên tập trang phục mới vẫn là tài liệu để duyệt, chưa thay thế dữ liệu đang chạy |

Các file trên đang nằm trong một working tree có **thay đổi chưa commit** từ các lượt làm trước. Đọc diff và trạng thái thực tế trước khi chỉnh; không xóa hoặc ghi đè phần việc đang có. Stack hiện tại là TypeScript, Preact, Three.js và Vite. `CHAM_BAN_KNOWLEDGE_BASE.md` là bản đồ tham khảo, có thể cũ; mã và nguồn tư liệu hiện tại có ưu tiên khi chúng mâu thuẫn.

### Tư liệu, quyền và giới hạn kỹ thuật hiện tại

- Phim đang tham chiếu là [*Art of pottery-making of Chăm people* trên kênh UNESCO](https://www.youtube.com/watch?v=KMkqMxA6sHg), cùng [trang video UNESCO](https://ich.unesco.org/en/video/62330). Mốc trong tài liệu này theo bản YouTube dài 9:47 đã xem, không tự áp sang bản phim khác.
- Chủ dự án **chưa có tệp phim gốc hoặc quyền cắt, xuất và tự lưu trữ**. Prototype chỉ thử phát theo mốc thời gian qua player gốc; chưa có bốn tệp cắt. Không tự tải/biên tập lại phim rồi coi việc ghi nguồn là đủ quyền sử dụng.
- Trong trình duyệt tích hợp của Codex ở localhost, player YouTube chưa khởi tạo/phát được; UI đã có lối mở phim gốc từ mốc bắt đầu và đường đọc khi phim lỗi. Lối mở YouTube **không tự dừng ở mốc cuối**. Luồng đọc dự phòng đã được đi thử qua bốn bước; luồng xem phim và tự dừng **chưa được xác nhận** ở môi trường đó.
- Tài liệu YouTube IFrame API hỗ trợ `startSeconds`/`endSeconds`, nhưng nói `endSeconds` có thể mất hiệu lực sau `seekTo`. Vì vậy ràng buộc tua chỉ là **ý định UX** cho tới khi kiểm thử với player chạy thật và xử lý biên đoạn. Không thể áp giới hạn của Lab lên trang YouTube mở ngoài. [Tài liệu API](https://developers.google.com/youtube/iframe_api_reference)
- Phim/ảnh có người thật và các khẳng định về nghề cần giữ nguồn, credit và phạm vi. Chưa có lời người làm giải thích **ý nghĩa riêng** của hàng dấu tại đoạn 3; không suy ra chuyện tưởng nhớ hay nghi lễ. Chưa có bản thu tiếng Chăm được kiểm tra và quyền dùng trên website.

### Quyết định biên tập cần giữ khi triển khai sau này

1. **Hai cách khám phá khác nhau:** phim gốm theo trình tự quy trình; điểm chạm trang phục độc lập, không khóa theo thứ tự. Dệt là nhánh của trang phục.
2. Câu hỏi trong phim ưu tiên quan sát và lựa chọn góc tìm hiểu. Lựa chọn không sửa lịch sử, không gán người xem vai nghệ nhân và không thay sự thật trên phim; cả hai nhánh đều có giá trị học.
3. Lời giải thích phải tách “thấy trong phim”, “nguồn nói” và “chưa rõ”. Đặc biệt không gán ký ức/ý nghĩa riêng cho hoa văn hay lời nói cho người trong phim khi chưa có tư liệu.
4. Cho đọc nội dung khi phim lỗi, dùng bàn phím và bản chữ; không ghi “đã xem phim” cho người chỉ đi qua lối dự phòng. Giữ khả năng xem lại đoạn/chọn nhánh khác.
5. Trước khi triển khai kịch bản: rà lại liên tục bốn cảnh để khóa điểm dừng, thử player ở trình duyệt laptop, và duyệt nội dung với người am hiểu hoặc người trong cộng đồng. Quyền phim cần làm rõ trước mọi bản cắt tự lưu trữ.

## Điều người xem mang theo

- **Hiểu:** Người làm tạo dáng gốm Chăm trong tư liệu bằng chuyển động nào, và gốm được nung ở đâu?
- **Nhớ:** Bàn tay/cơ thể đi quanh khối đất; những chiếc gốm được xếp với nhiên liệu ngoài trời.
- **Suy ngẫm:** Một cảnh quay cho ta thấy thao tác; cần thêm tiếng nói của người làm để hiểu điều gì về kinh nghiệm và ý nghĩa của họ?

Đây là **hành trình qua một quy trình**, không khẳng định bốn cảnh theo cùng một người hoặc cùng một chiếc lu. Các thẻ kiến thức có thể mở riêng; chế độ xem phim có trình tự vì chính quy trình có trước–sau. Không gọi thao tác trên màn hình là học làm gốm thật.

## Luật trải nghiệm

1. Người xem chỉ tua trong đoạn phim đang mở, có thể dừng, tua lại và xem lại các đoạn đã mở. Trong Lab, đoạn tiếp theo chỉ mở sau khi đã đến điểm dừng và chọn một hướng tìm hiểu. Không đếm điểm, không phạt lựa chọn khác.
2. Phim dừng trên **khung hình thật của cảnh**. Câu hỏi xuất phát từ thứ đang thấy. Chọn một hướng làm hiện lớp quan sát tương ứng; phim chạy tiếp hoặc cho xem lại đúng cử chỉ; phần giải thích và nguồn mở sau đó.
3. Luôn có nút **“Xem lại động tác”**, **“Đọc điều đã biết”**, và **“Tôi chưa xem được phim”**. Đường đọc dự phòng không ghi rằng người xem đã thấy cảnh.
4. Thanh tiến độ có hai tầng: bốn chặng của quá trình và thời gian *trong chặng hiện tại*. Chỉ chặng hiện tại/đã mở nhận lệnh tua. Một liên kết ra phim gốc của YouTube vẫn đưa người xem ra ngoài Lab và không chịu giới hạn này.
5. Giải thích phân biệt **thấy trong phim**, **nguồn xác nhận**, **chưa rõ**. Không đặt lời nói, ký ức hoặc ý nghĩa biểu tượng vào miệng người trong phim.

## Kịch bản màn mở

> **Từ đất đến lửa**  
> Bốn lát phim ghi lại những công đoạn của nghề gốm Chăm. Ở mỗi điểm dừng, hãy chọn điều bạn muốn nhìn kỹ. Chúng ta sẽ xem điều cảnh quay cho thấy, rồi đối chiếu với tư liệu.  
> **Bắt đầu với đất**

Dòng nhỏ dưới phim: “Đây là các cảnh được chọn từ phim tư liệu, không phải một bài dạy làm gốm. Phim và quyền hình ảnh thuộc bên sản xuất được ghi ở nguồn.”

## Cảnh 1 — Chuẩn bị đất · 2:44–3:01 (17 giây)

- **Trước điểm dừng:** để khung hình và âm thanh gốc dẫn người xem vào thao tác trộn/nhồi. Không phủ lời thuyết minh lên người thật.
- **Dừng đề xuất:** gần khung 2:50, khi thao tác ở sân nhìn rõ; cần xem lại liên tục để chọn đúng ranh giới cử chỉ.
- **Câu hỏi trên khung dừng:** “Trước khi có dáng lu, bạn muốn nhìn kỹ điều gì?”
- **Chọn “Tay và chân đang làm gì?”** → xem lại 3–5 giây quanh cử chỉ. Lời mở: “Cảnh cho thấy người làm nhồi vật liệu trước khi tạo dáng.” [F1]
- **Chọn “Đất gồm những gì?”** → thẻ ngắn: “Hồ sơ UNESCO nêu đất sét, cát và nước là các nguyên liệu địa phương của thực hành này.” [C1] “Cảnh ngắn không cho biết tỉ lệ trộn hoặc cách thử độ dẻo của mẻ đất trước mắt.” [G1]
- **Sau khi chọn:** cho xem phần còn lại của đoạn, rồi mở nút **“Sang cách tạo dáng”**.
- **Nối:** “Đất đã được chuẩn bị. Bây giờ hãy nhìn xem thứ gì chuyển động khi hình dáng hiện ra.”

## Cảnh 2 — Tạo dáng · 3:10–3:45 (35 giây)

- **Trước điểm dừng:** cho người xem thấy tư thế, bước chân và đôi tay; tránh chồng chữ lên sản phẩm.
- **Dừng đề xuất:** gần cảnh tay làm ở miệng lu khoảng 3:35; rà liên tục để đảm bảo sau điểm dừng còn một cử chỉ có thể đối chiếu.
- **Câu hỏi:** “Bạn thấy chiếc lu xoay trên bàn, hay người làm di chuyển quanh nó?”
- **Chọn một giả thuyết** → chiếu tiếp vài giây với dấu nhấn nhẹ ở *bước chân* và *vị trí khối đất*. Phản hồi chung, không chấm điểm: “Hãy nhìn lại vị trí chiếc lu so với người làm.”
- **Mở thông tin:** “Theo hồ sơ UNESCO, người làm đi quanh sản phẩm để tạo dáng, thay cho dùng bàn xoay.” [C2] “Bản phim cho ta thấy chuyển động; nó không truyền được cảm giác tay giữ độ dày thành gốm.” [G2]
- **Nối:** “Khi dáng đã có, một chuỗi dấu xuất hiện trên mặt đất còn mềm.”

## Cảnh 3 — Tạo dấu · 3:48–4:00 (12 giây)

- **Trước điểm dừng:** phát cảnh cận tay ấn các dấu lặp lại; không gọi nó là dải sóng trong mô hình 3D của Chạm Bản.
- **Dừng đề xuất:** sau một lần ấn rõ, gần 3:49; cần xem lại liên tục trước khi khóa mốc.
- **Câu hỏi:** “Bạn muốn theo dấu vết nào?”
- **Chọn “Dấu được tạo ra thế nào?”** → xem lại cử chỉ ấn; thẻ: “Cảnh cho thấy một vật được chạm từng lần lên thân gốm, để lại hàng dấu lặp lại.” [F3] “Nghiên cứu về Bàu Trúc mô tả nhiều cách tạo hoa văn bằng dụng cụ/vật tự nhiên; nguồn này là bối cảnh của nghề, chưa xác định chính dụng cụ trong khung hình.” [C3, G3]
- **Chọn “Hàng dấu này có ý nghĩa gì?”** → thẻ: “Đoạn được chọn chưa có lời giải thích đã kiểm chứng của người làm về ý nghĩa riêng của hàng dấu. Vì thế ta chưa thể nói nó tưởng nhớ ai hoặc gắn với nghi lễ nào.” [G4] Mở nút **“Cần hỏi người làm điều gì?”** dẫn tới một câu hỏi gợi ý, không giả làm lời đáp: “Người tạo dấu gọi mẫu này là gì và chọn nó trong trường hợp nào?”
- **Sau khi chọn:** cho xem hết đoạn; cả hai nhánh đều dẫn sang cảnh nung. Giữ đường quay lại để xem nhánh còn lại.

## Cảnh 4 — Nung ngoài trời · 4:30–4:59 (29 giây)

- **Trước điểm dừng:** cho xem cách xếp sản phẩm và nhiên liệu; âm thanh cảnh gốc giữ vai trò chính.
- **Dừng đề xuất:** gần 4:43 khi cách xếp nhìn rõ; rà liên tục để xác nhận điểm nối sang cảnh lửa khoảng 4:57.
- **Câu hỏi:** “Trong cảnh này, nơi nung và nhiên liệu hiện ra thế nào?”
- **Chọn “Nhìn cách xếp”** → chỉ vào các lớp gốm/nhiên liệu có thể thấy trong khung; không nói thứ tự xếp hoặc nhiệt độ của *mẻ này* khi hình không đủ chứng minh. [F4, G5]
- **Chọn “Theo ngọn lửa”** → chiếu tiếp tới cảnh lửa, rồi mở thẻ: “Hồ sơ UNESCO mô tả gốm Chăm trong thực hành này được nung ngoài trời bằng củi và rơm.” [C4]
- **Kết:** “Bạn vừa thấy một số thao tác bằng mắt. Phần khó nhất chưa nằm trọn trong 93 giây: cảm giác vật liệu, quyết định của người làm và kinh nghiệm truyền qua thực hành.” [C5, G6]
- **Câu hỏi mở tùy chọn:** “Sau bốn cảnh, bạn muốn hỏi trực tiếp người làm gốm điều gì?” Câu trả lời giữ riêng trong trình duyệt như các ô suy nghĩ hiện có.

## Bản đồ bằng chứng / claim ledger

| ID | Loại, phạm vi | Nội dung được dùng | Nguồn trực tiếp / tình trạng |
| --- | --- | --- | --- |
| F1 | `verified` qua quan sát phim, đoạn 2:44–3:01 | Có thao tác trộn/nhồi trước cảnh tạo dáng | [Phim UNESCO, bản YouTube](https://www.youtube.com/watch?v=KMkqMxA6sHg), mốc trong [bản chọn cảnh](2026-11-06-pottery-film-cutlist.md); cần duyệt liền mạch lần cuối |
| F3 | `verified` qua quan sát phim, đoạn 3:48–4:00 | Có thao tác ấn và hàng dấu lặp lại | [Phim UNESCO](https://www.youtube.com/watch?v=KMkqMxA6sHg&t=228s); không xác định tên dụng cụ hay tên mẫu |
| F4 | `verified` qua quan sát phim, đoạn 4:30–4:59 | Có cảnh xếp gốm/nhiên liệu ngoài trời và cảnh lửa | [Phim UNESCO](https://www.youtube.com/watch?v=KMkqMxA6sHg&t=270s); không suy thời gian/nhiệt độ mẻ này |
| C1 | `verified` ở cấp thực hành gốm Chăm trong hồ sơ | Đất sét, cát, nước là nguyên liệu địa phương | [Quyết định 17.COM 7.A.3 của UNESCO](https://ich.unesco.org/en/decisions/17.COM/7.A.3) |
| C2 | `verified` ở cấp thực hành được ghi trong hồ sơ | Người làm đi quanh sản phẩm, không dùng bàn xoay | [UNESCO](https://ich.unesco.org/en/decisions/17.COM/7.A.3); [bài của Trương Văn Món (Sakaya) và William Noseworthy](https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia) mô tả kỹ thuật Bàu Trúc |
| C3 | `verified` ở cấp nghề tại Bàu Trúc, **không** định danh hàng dấu trong phim | Có nhiều vật/dụng cụ dùng tạo hoa văn trên gốm | [Sakaya và Noseworthy, IIAS 2019](https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia) |
| C4 | `verified` ở cấp thực hành được ghi trong hồ sơ | Nung ngoài trời với củi và rơm | [UNESCO](https://ich.unesco.org/en/decisions/17.COM/7.A.3) |
| C5 | `verified` ở cấp truyền nghề trong hồ sơ | Kỹ năng được truyền trong gia đình qua thực hành | [UNESCO](https://ich.unesco.org/en/decisions/17.COM/7.A.3) |
| G1–G6 | `unverified` / giới hạn của cảnh | Tỉ lệ đất của mẻ này, cảm giác tay, tên dụng cụ/hàng dấu, ý nghĩa riêng, thông số mẻ nung, quyết định của cá nhân trong phim | Không gán câu trả lời; cần tư liệu gốc hoặc hỏi người làm/đơn vị sản xuất |

## Quyết định và khoảng trống trước khi đưa lên website

- **Mốc tạm:** bốn điểm dừng *bên trong* clip (2:50, 3:35, 3:49, 4:43) là đề xuất dựng, chưa kiểm bằng bản cắt liền mạch. Không khóa dựng hoặc công bố lời giải phụ thuộc đúng một khung hình cho tới khi rà lại.
- **Quyền:** hiện chưa có tệp gốc hoặc quyền cắt/lưu bản phái sinh. Bản thử chỉ nên dùng trình nhúng và liên kết nguồn; xin quyền trước khi xuất bốn tệp phim. Quyền trích dẫn nội dung không đồng nghĩa quyền tái sử dụng hình/tiếng.
- **Cơ chế tua:** YouTube IFrame API hỗ trợ bắt đầu/kết thúc một lượt phát, nhưng tài liệu nêu `endSeconds` mất hiệu lực sau `seekTo`. Vì thế luật “tua trong đoạn, không qua chặng” phải được thử riêng với trình phát thật và có cách giám sát/đưa về biên; hiện chưa thể coi đã bảo đảm. [Tài liệu API](https://developers.google.com/youtube/iframe_api_reference)
- **Âm thanh:** giữ tiếng người thật trong phim. Nếu thêm lời dẫn tiếng Chăm, cần bản dịch, bản thu và người nói kiểm tra; hiện chưa có những tư liệu đó. Bản chữ tiếng Việt phải luôn đọc được.
- **Rà soát văn hóa:** mời người làm gốm hoặc người am hiểu cộng đồng rà câu hỏi, tên gọi và mức độ diễn giải trước phát hành. Không dùng lời thoại giả làm tiếng người trong phim.
