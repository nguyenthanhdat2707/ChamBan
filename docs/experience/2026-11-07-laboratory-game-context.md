# Chạm Bản — Laboratory: context và kịch bản tương tác để thảo luận

**Ngày rà:** 07/11/2026. **Trạng thái:** đề xuất biên tập, chưa duyệt để triển khai. **Phạm vi của session:** chỉ Laboratory, trước mắt hai mạch gốm và trang phục Chăm. Flow `#cham/garment` hiện có là feature khác và không sửa theo tài liệu này. Đóng góp của người dùng cũng là feature riêng.

## 1. Mong muốn của chủ dự án

- Lab cần có nhịp và sự tò mò như một trò chơi, lấy **phim/người thật** làm trung tâm; bản tương tác gốm 3D trước đây bị đánh giá là nông và chán.
- Không phát nguyên phim 9 phút. Chọn các đoạn ngắn có động tác đáng quan sát; dừng đúng lúc để người xem suy nghĩ, chọn điều muốn tìm hiểu, xem lại động tác và mở phần giải thích có nguồn.
- Có thể tua **trong chặng đang mở**, không vượt qua chặng gốm chưa mở; có thể quay lại chặng đã xem. Không điểm số, không phạt chọn khác, không biến thành quiz kiểm tra trí nhớ.
- Gốm và trang phục là hai mạch đầu tiên. Dệt là nhánh liên quan đến trang phục, không tách thành chủ đề di sản thứ ba.
- Chưa có tệp phim gốc hoặc quyền cắt, tự lưu trữ. Chưa có bản dịch/bản thu tiếng Chăm đã được người nói kiểm tra; chỉ chuẩn bị cấu trúc nếu về sau cần.

## 2. Hiện trạng mã (xác nhận từ repository)

| Phần | Đang có | Thiếu so với trải nghiệm mong muốn |
| --- | --- | --- |
| `src/Laboratory.tsx` | Hai tab gốm/dệt, bàn dệt sơ đồ thao tác, nội dung và nguồn | Chưa có mạch trang phục như một trải nghiệm Lab độc lập; tab dệt hiện là điểm vào thứ hai |
| `src/PotteryGame.tsx` | Phim UNESCO nhúng qua YouTube IFrame API, bốn clip với mốc đầu/cuối, câu hỏi sau khi clip kết thúc, đường đọc khi player lỗi | Chưa dừng giữa cử chỉ; hai lựa chọn đôi khi như đúng/sai; chưa có thanh tua giới hạn chặng và khả năng mở lại các chặng đã qua |
| `src/ChamExperience.tsx` và `src/GarmentScene.tsx` | Flow trang phục/3D hiện vật nằm ở route riêng | Không được thay route này để làm Lab; có thể tham chiếu dữ liệu/khả năng viewer sau khi quyết định phạm vi Lab |
| `src/Narration.tsx` | Có cấu trúc ngôn ngữ và bản chữ | Chưa có audio tiếng Chăm đã xác minh |

Working tree có nhiều thay đổi chưa commit từ các lượt trước. Bản triển khai V2 đặt nhầm lên `#cham/garment` đã được rollback hoàn toàn; route cũ hoạt động và `npm run build` đạt sau rollback. Tài liệu này không sửa code.

## 3. Quyết định thiết kế đề xuất

**Một cơ chế chung: “Nhìn một lần — chọn một dấu vết — xem lại — mở hồ sơ”.** Lựa chọn đổi *góc quan sát* và lớp thông tin, không đổi diễn biến thật của phim hay gán vai nghệ nhân cho người dùng.

```text
Sảnh Lab: Gốm / Trang phục
  ├─ Gốm: bốn chặng theo trước–sau của quy trình
  │   clip ngắn → dừng trên khung thật → chọn điều muốn nhìn → phát lại 3–5 giây
  │   → thẻ “thấy trong phim / nguồn nói / chưa rõ” → xem tiếp → chặng sau
  └─ Trang phục: chọn tự do một dấu vết trên ảnh/mô hình
      → quan sát trước → chọn điều muốn biết → thẻ chứng cứ
      → tùy chọn nhánh “từ sợi đến vải” với phim người dệt VTV
      → trở lại bộ y phục
```

Gốm có trật tự vì công đoạn có trước–sau. Trang phục không có một thứ tự “mặc đúng” đã được chứng minh cho bộ đồ tham chiếu, nên các chủ đề độc lập. Bàn dệt chỉ là sơ đồ nguyên lý, không phải bản sao khung dệt Chăm hay cách làm chính dải vải trong ảnh.

### Nhịp tương tác chuẩn của một điểm dừng

1. **Xem:** cho phim/ảnh chiếm ưu thế, hướng dẫn quan sát tối đa một câu; giữ tiếng gốc của người thật.
2. **Dừng:** đặt câu hỏi từ một chuyển động/chi tiết có thể thấy; cho chọn 2 *mối quan tâm* hoặc 2 giả thuyết có giá trị quan sát.
3. **Thử nhìn lại:** phát lại vài giây quanh cử chỉ, hoặc zoom ảnh/mô hình tới đúng vùng, không chồng hiệu ứng che động tác.
4. **Mở hồ sơ:** ba nhãn tách biệt: “Thấy trong cảnh/ảnh”, “Nguồn ghi nhận”, “Chưa xác định”. Nguồn về cấp nghề/cộng đồng không được gắn như bằng chứng về chính người hay vật trong cảnh.
5. **Đi tiếp hoặc xem lại:** người xem có thể mở nhánh còn lại, quay lại, đọc bản chữ nếu video lỗi. Không công bố “đã xem” nếu chỉ đi qua bản đọc.

## 4. Phim và kịch bản GỐM — có bản chọn cảnh, mốc dừng còn tạm

**Phim chọn:** [*Art of pottery-making of Chăm people* trên kênh UNESCO](https://www.youtube.com/watch?v=KMkqMxA6sHg), phim gốc được [UNESCO ghi công](https://ich.unesco.org/en/video/62330) cho Vietnam National Sub-Institute of Culture and Arts Studies in Ho Chi Minh City (2018). Bản YouTube được rà trước đây dài 9:47. Bốn đoạn dưới đây dài tổng cộng **93 giây**; mốc theo bản YouTube đó, không tự áp sang bản khác. Xem [cutlist đã ghi từ lượt rà trước](../research/2026-11-06-pottery-film-cutlist.md) và [storyboard chi tiết](../research/2026-11-06-pottery-interactive-storyboard.md).

| Chặng | Đoạn phát dự kiến | Dừng dự kiến | Câu hỏi/nhánh | Phản hồi sau khi chọn | Tiếp |
| --- | --- | --- | --- | --- | --- |
| 1. Chuẩn bị đất | **2:44–3:01**, 17 giây | **~2:50**, khi trộn/nhồi nhìn rõ | “Trước khi chiếc lu có hình, bạn muốn nhìn kỹ gì?” → **Tay/chân xử lý vật liệu** hoặc **Đất gồm gì?** | Nhánh động tác phát lại 3–5 giây, ghi “cảnh cho thấy thao tác chuẩn bị vật liệu”. Nhánh nguyên liệu mở mô tả từ hồ sơ UNESCO về đất sét, cát, nước; không nói tỉ lệ của mẻ trong phim. | Xem nốt đoạn, sang tạo dáng. |
| 2. Tạo dáng | **3:10–3:45**, 35 giây | **~3:35**, khi người làm chỉnh miệng/thân lu | “Bạn thấy cái gì đổi vị trí quanh khối đất?” → **Theo bước người làm** hoặc **Theo vị trí chiếc lu** | Phát lại vài giây với gợi ý nhìn bước chân và khối đất; hồ sơ UNESCO mô tả cách người làm đi quanh sản phẩm, không dùng bàn xoay. Không gọi lựa chọn là sai/đúng. | Xem nốt, sang tạo dấu. |
| 3. Tạo dấu | **3:48–4:00**, 12 giây | **~3:49**, sau một lần ấn rõ | “Bạn muốn tìm hiểu cách dấu xuất hiện hay ý nghĩa của nó?” → **Xem cử chỉ ấn** hoặc **Hỏi ý nghĩa** | Nhánh cử chỉ cho xem lại dấu lặp. Nhánh ý nghĩa trả lời thẳng: chưa có lời giải thích đã xác minh từ người làm về **hàng dấu này**, nên không đặt tên/ý nghĩa tưởng nhớ hay nghi lễ. Có gợi ý câu hỏi để hỏi người làm. | Xem nốt, sang nung. |
| 4. Nung ngoài trời | **4:30–4:59**, 29 giây | **~4:43**, khi gốm và nhiên liệu được xếp | “Bạn muốn theo cách xếp hay theo ngọn lửa?” → **Nhìn lớp xếp** hoặc **Theo lửa** | Nhánh đầu chỉ mô tả phần nhìn được; nhánh sau phát tiếp tới lửa ~4:57. Hồ sơ UNESCO nói thực hành nung ngoài trời với củi/rơm, nhưng không suy ra nhiệt độ/thời gian của mẻ trong phim. | Kết mở: người xem muốn hỏi người làm điều gì? |

**Lưu ý biên tập:** các điểm dừng ~2:50, ~3:35, ~3:49, ~4:43 là mốc *đề xuất*, chưa được rà lại liên tục sau lần chọn cảnh. Cần xem từng đoạn không ngắt để khóa khung dừng, tránh cắt giữa động tác/câu nói. Bốn cảnh không được khẳng định theo cùng một người hay cùng một chiếc lu nếu phim không xác nhận.

## 5. Phim và kịch bản TRANG PHỤC — tách bộ áo khỏi phim dệt

### Tư liệu hiện có và điều không được khẳng định

- [Ảnh bộ y phục trưng bày ở Bảo tàng Phụ nữ Việt Nam](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) được chụp **04/08/2014**. “1994” nằm trong tên tệp, chưa được xác nhận là năm tạo ra y phục. Ảnh chỉ cho mặt trước; chưa có hồ sơ người làm/người mặc và ảnh mặt sau của chính bộ đồ.
- Mô hình Three.js của dự án là **minh họa diễn giải**, không phải bản quét. Vị trí dải vải, khăn và đường nét có thể quan sát; tên gọi/cách dùng/ý nghĩa riêng chưa được chứng minh chỉ từ mô hình.
- Chưa tìm được một phim có thể xác minh là quay **chính bộ y phục này** hoặc cho thấy đủ trình tự tạo/mặc nó để đặt một chuỗi dừng như gốm. Bài [VTV về trang phục trong lễ Katê](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm) là bài ảnh/chữ, không phải phim thao tác của bộ đồ bảo tàng. Tên `talei kabak`, `talei ka-in` trong bài chỉ là bối cảnh của trang phục trong bài; chưa định danh từng dải trên ảnh.

### Cách chơi chính đề xuất: “Lần theo bộ y phục”

Ở Lab, mở ảnh thật cạnh mô hình minh họa. Người xem tự chọn 4–5 chủ đề độc lập: **dáng áo**, **các dải vải**, **đường nét trên dải**, **người mặc/bối cảnh**, **từ sợi đến vải**. Mỗi chủ đề hỏi một điều thấy được trước, rồi cho chọn “nhìn gần / đối chiếu ảnh / hỏi người làm” tùy chủ đề. Sau đó mới mở hồ sơ chứng cứ. Chủ đề về người mặc và nghề dệt là mục trong menu, không đặt hotspot giả lên áo. Có thể kết thúc bất cứ lúc nào. Bản [đặc tả trang phục V2](2026-11-06-cham-garment-experience-v2.md) có nội dung chi tiết, nhưng câu mở đầu của nó đang nhắm vào route trang phục riêng; khi áp dụng cho **Lab** phải giữ ranh giới route theo yêu cầu mới nhất.

### Phim phụ đã xem trực tiếp: “Từ sợi đến vải”

Ứng viên: [VTV, *V - Việt Nam: Sức sống mới ở làng dệt Mỹ Nghiệp* (12/09/2023)](https://vtv.vn/video/v-viet-nam-suc-song-moi-o-lang-det-my-nghiep-639858.htm), **1:12** trên player VTV. Đã tua xem các khung khoảng 0:05, 0:10, 0:15, 0:25, 0:30, 0:35, 0:45, 0:50, 0:55 và 1:05 trong trình duyệt. Khoảng 0:15 cho thấy nhiều người bên khung dệt; 0:25–0:30 có cận tay/sợi ở khung ngồi; 0:35–0:50 có người thao tác ở khung đứng và sợi dọc; 0:55 cho thấy sản phẩm dệt. **Phim này nói về làng dệt và sản phẩm của làng, không phải chứng cứ về xuất xứ của bộ áo bảo tàng.**

| Đoạn ứng viên | Dừng gợi ý | Câu hỏi và nhánh | Điều có thể trả lời |
| --- | --- | --- | --- |
| **0:15–0:30**, người làm và cận tay ở khung | **~0:25** | “Bạn muốn theo bàn tay hay theo các sợi đang căng?” | Phát lại cử chỉ; chỉ mô tả điều nhìn thấy. Không tuyên bố đây là kỹ thuật của dải trên bộ áo. |
| **0:34–0:50**, thao tác với sợi ở khung đứng | **~0:44–0:45** | “Khi người làm đưa sợi qua, điều gì giúp hoa văn hiện ra?” → **Nhìn chuyển động** / **Đọc lời giải của phim** | Nhánh đầu soi động tác; nhánh sau trình bày phần phim giải thích về kéo sợi dọc với nhãn *lời trong phóng sự*, không tự gọi tên mẫu dệt hay tuyên bố người trong phim làm ra bộ áo tham chiếu. |
| **0:51–0:59**, thành phẩm | **~0:55** | “Thấy mặt vải rồi, còn điều gì chưa biết về một bộ y phục?” → **Về bộ áo** / **Tìm hiểu người làm** | Trở lại ảnh/mô hình; hoặc mở nguồn về Mỹ Nghiệp. Không gán sản phẩm trong phim cho hiện vật bảo tàng. |

**Trạng thái mốc:** đây là các khoảng *ứng viên*, mới xem theo khung rời, chưa rà âm thanh/cảnh liên tục để khóa điểm đầu–cuối và câu hỏi. Player của VTV trên trang nguồn phát được trong trình duyệt kiểm tra, nhưng chưa xác nhận có API nhúng công khai cho phép dừng/tua theo mốc trong website khác. Trang VTV ghi cấm sao chép nếu chưa có chấp thuận bằng văn bản. Vì thế chưa thể coi phim VTV là tài sản sẵn sàng để cắt, tự host hoặc điều khiển như phim UNESCO. Nếu không có quyền/cách nhúng phù hợp, chỉ dùng liên kết tới phim gốc và để nhánh chính trang phục hoạt động bằng ảnh/3D.

## 6. Flow UI và quy tắc “game” đề xuất

- **Sảnh Lab:** hai lối rõ ràng “Theo tay người làm gốm” và “Lần theo bộ y phục”. Bàn dệt nằm sau chủ đề “Từ sợi đến vải”. Không hiển thị dệt như một di sản thứ ba.
- **Gốm:** bốn chặng theo thứ tự; tại mỗi chặng có thanh thời gian riêng. Tua về trước và tua trong đoạn hiện tại, không tua vào chặng chưa mở. Chạm điểm dừng trước khi sang chặng kế; có thể đọc bản chữ khi player lỗi. Sau khi chọn một hướng và xem lời giải thích, nút đi tiếp hiện ra; người xem có thể đổi hướng/xem lại. Luồng dự phòng không gắn trạng thái “đã xem phim”.
- **Trang phục:** không có khóa thứ tự. Mỗi chủ đề tự mở được, camera chỉ tới chi tiết có thật/đã kiểm tra; chủ đề không có chỗ neo dùng menu. Thẻ xuất hiện sau quan sát, kết thúc tùy chọn. Phim dệt, nếu được phép dùng, là **một nhánh** và luôn có đường về bộ áo.
- **Phản hồi:** không dùng điểm, đồng hồ đếm ngược, đáp án phạt. Một lựa chọn mở một cách nhìn; nếu người xem đoán khác bằng chứng, phản hồi mời xem lại khung/cử chỉ và nêu chứng cứ cụ thể. Lớp “chưa rõ” là một kết quả có giá trị, không để AI tự lấp chỗ trống.
- **Kết:** một bảng ngắn “mình đã nhìn thấy / nguồn cho biết / cần hỏi thêm người làm, người mặc hoặc đơn vị giữ hiện vật”. Cho xem lại mọi cảnh/chi tiết.

## 7. Bằng chứng, quyền và điểm chặn

| Nhận định | Phạm vi | Trạng thái |
| --- | --- | --- |
| Bốn đoạn gốm và mốc trong cutlist | Bản YouTube UNESCO dài 9:47 đã rà ở lượt trước | Đã có bản chọn cảnh; điểm dừng **chưa khóa bằng xem liền mạch** |
| UNESCO mô tả vật liệu, đi quanh khối đất, nung ngoài trời | Cấp thực hành được ghi trong hồ sơ [UNESCO](https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574) | Có nguồn; không suy thông số của mẻ trong phim |
| Phim VTV 1:12 có cảnh người dệt, khung và sản phẩm | Phim Mỹ Nghiệp 2023, các khung đã xem trực tiếp | Đã quan sát các khung nêu trên; mốc cắt/dừng còn tạm |
| Tên và ý nghĩa riêng của hàng dấu gốm, hoa văn trên bộ áo | Từng vật/khung hình cụ thể | **Chưa xác minh**, không gán |
| Tệp gốc/quyền cắt, nhúng, tự lưu phim UNESCO hoặc VTV | Quyền tài sản media | **Chưa có xác nhận**; không xuất bản bản cắt phái sinh |
| Audio tiếng Chăm | Bản dịch, giọng, biến thể, quyền dùng | **Chưa có**, không thay bằng TTS giả tiếng Chăm |

Về kỹ thuật, [YouTube IFrame API](https://developers.google.com/youtube/iframe_api_reference) hỗ trợ `startSeconds`/`endSeconds` khi nạp video, nhưng ghi rõ `endSeconds` có thể hết hiệu lực sau `seekTo`. Vì vậy ràng buộc “tua trong chặng” cần cơ chế canh biên và **kiểm thử player chạy thật**; hiện prototype YouTube trên localhost của trình duyệt tích hợp chưa phát ổn định. Mở phim gốc ở trang ngoài sẽ không chịu ràng buộc của Lab.

## 8. Hai lựa chọn cần chủ dự án quyết định

1. **Đề xuất:** Lab gốm là phim tương tác; Lab trang phục là khám phá ảnh/3D theo dấu vết, với phim VTV về dệt làm nhánh phụ khi quyền và player cho phép. Có thể xây trải nghiệm chính trung thực ngay, không cần bịa một phim về bộ áo.
2. **Chờ phim trang phục phù hợp:** cả hai mạch đều phim tương tác. Chỉ thiết kế phần trang phục ở mức khung cho tới khi có video thực sự cho thấy bộ y phục/người mặc/người làm với quyền dùng và khả năng đặt mốc. Điều này cho tính thống nhất về hình thức, nhưng sẽ làm chậm mạch trang phục.

**Câu hỏi trọng tâm:** chủ dự án muốn mạch trang phục trong Lab dùng ảnh/3D làm trải nghiệm chính và phim dệt là nhánh phụ, hay muốn đợi một phim người thật về trang phục để hai mạch đều vận hành bằng video?
