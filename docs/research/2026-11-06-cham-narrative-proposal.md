# Narrative proposal — chương Chăm / feature Chạm

**Để chủ dự án duyệt · 06/11/2026.** Đây là review và đề xuất kiến trúc kể chuyện cho [bản thảo nội dung bốn lát cắt](2026-11-06-cham-touch-content-redesign.md). **Không sửa mã, không thay dữ kiện hoặc phạm vi của claim ledger hiện có.** Bản này chưa là lời xuất bản cuối.

## 1. Kết luận review

### Điều bản thảo đã làm tốt

- Tách ảnh thật, mô hình diễn giải và nguồn mô tả; không lấy 3D làm chứng cứ cho mặt sau trang phục, chiếc lu mẫu hoặc phần mái đã mất.
- Các nút đề xuất ngắn hơn và có khả năng mở độc lập. Những thông tin không gắn với vị trí trên vật thể đã chuyển sang chú giải, hồ sơ hoặc tuyến quá trình.
- Ranh giới quan trọng đã rõ: ảnh áo 2014 và ảnh Katê 2020 khác đối tượng; nghề dệt Mỹ Nghiệp không chứng minh xuất xứ dải trong bảo tàng; hình Apsara trên đá không phục dựng âm thanh/bài múa; hồ sơ C1 không phải ảnh hiện trạng.

### Vấn đề còn khiến người xem khó muốn đi tiếp

| Mức | Biểu hiện trong bản thảo | Hệ quả kể chuyện | Hướng sửa |
| --- | --- | --- | --- |
| Cao | Lời mở nhiều nơi nói trước đáp án: Apsara “mỗi mặt có một Apsara và nhạc công”; C1 liệt kê mái, cửa, vai trò; trang phục nhắc hai ảnh khác đối tượng trước khi người xem tự đối chiếu | Cú chạm đầu chỉ xác nhận điều đã được kể | Lời mở chỉ đặt **một việc có thể nhìn/làm**, giữ phát hiện cho điểm chạm. Nhãn giới hạn vẫn hiện, không dùng nó như câu mở truyện |
| Cao | Các màn sâu thường kết bằng danh sách điều chưa biết hoặc “cần thêm hồ sơ” | Bốn lát cắt cùng một nhịp kết, cảm giác thiếu phần thưởng | Kết mỗi điểm bằng **một cách nhìn mới có thể thử ngay**; khoảng thiếu nguồn là nhãn cụ thể, ngắn |
| Cao | Mỗi điểm có câu hỏi riêng nhưng ít quan hệ với điểm khác ngoài nút “theo dấu” | Phi tuyến trở thành các thẻ rời, không tạo tiến triển | Nối điểm bằng **đổi góc nhìn/quy mô**: một lớp → cả bộ; một nhân vật → cặp → hai mặt; thành phẩm → thao tác; ảnh → hồ sơ. Các nối là tùy chọn |
| Vừa | Một số lời “vì sao đáng xem kỹ”, “hồ sơ còn nói gì” mô tả thao tác đọc thay vì phần thưởng cụ thể | Nút màn sâu chưa cho thấy người xem sẽ nhận gì | CTA gọi đúng phát hiện: “Xem hai mặt khác nhau thế nào”, “Theo đường sóng về chiếc lược”, “Đặt ảnh cạnh mô tả mái” |
| Vừa | Ô suy nghĩ phần lớn hỏi người xem muốn hỏi gì hoặc muốn thêm nguồn nào | Câu trả lời dễ chung chung và khó nhớ | Câu hỏi bám **lựa chọn diễn giải** vừa gặp: một ảnh có thể thay toàn khối không; nên cho thấy phần mái mất ra sao; thành phẩm giấu bước chân thế nào |
| Vừa | Gốm là mẫu 3D minh họa, nhưng điểm “đường sóng” có thể bị đọc như dấu của một chiếc lu có thật | Sức hút của câu chuyện dựa vào chứng cứ sai vật | Giữ nhãn mẫu minh họa sát đường sóng; điều đáng khám phá là *kỹ thuật có nguồn* và phim người làm, không “lịch sử của chiếc lu 3D” |

Đây là review về **kiến trúc kể chuyện**, không kết luận các claim đã được tham vấn cộng đồng. `P1` trong bản thảo vẫn provisional; chênh lệch thời lượng nung giữa bản tóm tắt UNESCO và IIAS vẫn để ngoài lời UI.

## 2. Hai hướng kể có thể chọn

| Hướng | Cách người xem bước vào | Được gì | Đổi lại |
| --- | --- | --- | --- |
| **A. Đổi cách nhìn** — đề xuất | Mỗi vật thể có một “điều mắt dễ bỏ qua”; chạm để phát hiện, rồi thử đổi góc nhìn/quy mô | Dùng chính thao tác chạm, xoay, phóng và đối chiếu làm động cơ; bốn chủ đề khác nhau nhưng cùng có nhịp nhận thức | Cần biên tập CTA và kết điểm để lối nối đủ rõ mà không ép thứ tự |
| B. Hồ sơ mở | Người xem đóng vai người viết chú giải, thu thập điều có thể ghi và điều phải để trống | Ranh giới chứng cứ rất dễ hiểu; hợp với trang phục và C1 | Lặp một vai người kể ở cả bốn phần; dễ biến trải nghiệm thành bài tập kiểm nguồn, giảm cảm giác khám phá vật thể |

**Khuyến nghị A.** Giữ “hồ sơ/nguồn” như lớp kiểm chứng, không là cốt truyện chính. Không cần nhân vật hư cấu để tạo cảm xúc; thao tác đổi cách nhìn và sự xuất hiện của người làm thật trong tư liệu đã đủ tạo chuyển động. Nếu giữ truyện “viết tấm nhãn” như một tuyến phụ, ghi rõ đó là **tình huống hư cấu do Chạm Bản viết**, không phải ký ức hay lời chứng của cộng đồng.

## 3. Big Idea chung của chương

> **Một vật thể không kể hết câu chuyện từ góc nhìn đầu tiên.** Chạm để thay cách nhìn: nhận ra lớp vải bị áo che, người nhạc công đứng cạnh Apsara, chuyển động của người thợ phía sau chiếc lu, và phần kiến trúc C1 mà ảnh phải đọc cùng hồ sơ.

Đây là **lời dẫn biên tập**, không phải claim lịch sử nối bốn đối tượng. Chương không nói trang phục, phù điêu, gốm và C1 thuộc cùng thời kỳ, cùng cộng đồng thực hành hoặc có quan hệ nhân quả. “Chương Chăm” là cách đặt bốn lát cắt cạnh nhau để học **cách quan sát và kiểm chứng**.

**Động cơ cho người xem dưới 25:** trong 10–15 giây đầu, người xem cần làm được một việc nhỏ có kết quả nhìn thấy: phát hiện lớp vải, tìm người bên cạnh, xoay lu để thấy đường sóng, hoặc đặt ảnh tháp cạnh câu mô tả mái. Không yêu cầu đọc đoạn mở dài trước khi chạm. Tiến độ đo điều đã mở, không dùng điểm số hoặc khóa nội dung.

## 4. Big Idea và ba mục tiêu từng lát cắt

| Chủ đề | Big Idea | Hiểu — trả lời được | Ghi nhớ — neo vào mắt/tay | Suy ngẫm — câu hỏi mở |
| --- | --- | --- | --- | --- |
| **Trang phục** | **Bộ đồ hiện ra theo lớp; ảnh giữ hình dáng nhưng không giữ cách người thật đã làm và mặc nó.** | Hai loại dải được tư liệu Katê gọi thế nào; ảnh bảo tàng có lớp nào dưới áo; hai ảnh 2014/2020 có quan hệ gì? | “Hai dải đỏ, một lớp dưới gấu”; tay đi từ vai → eo → gấu. | Khi chỉ có ảnh trưng bày, điều nào nên ghi chắc và điều nào cần hỏi người làm/người mặc? |
| **Apsara Trà Kiệu** | **Một dáng múa là một phần của cảnh trên khối đá có hai mặt.** | Hồ sơ ghi ai bên cạnh Apsara và điều gì xuất hiện ở mặt kia? | “Một mặt một cặp; đi vòng gặp thêm một cặp”; người xem tự xoay. | Một ảnh của tác phẩm nhiều mặt có thể cho người khác hiểu lệch điều gì? |
| **Gốm Bàu Trúc** | **Chiếc lu đứng yên gợi một quá trình đầy chuyển động của người làm.** | Theo nguồn, người làm tạo dáng ra sao và *tathi* dùng để tạo loại vệt nào? | “Lu đứng — người đi”; từ đường sóng trên mẫu 3D mở phim/kỹ thuật có nguồn. | Khi chỉ giữ thành phẩm, kỹ năng nào của người làm dễ biến mất khỏi câu chuyện? |
| **Mỹ Sơn C1** | **Phần còn thấy và phần hồ sơ ghi cùng làm rõ C1 là một đền tháp cụ thể có hướng, có chức năng.** | Hồ sơ ghi mái C1 ra sao, cửa hướng nào, vai trò gì trong nhóm C? | “Mái thiếu — cửa đông”; mắt đi từ đỉnh xuống ngưỡng cửa. | Nên thể hiện phần đã mất thế nào để người xem vẫn phân biệt được hiện trạng với diễn giải? |

**Giới hạn của Big Idea:** “ảnh không giữ người” là diễn giải biên tập về khả năng của ảnh, không khẳng định người từng mặc hiện vật đã được xác định. “Lu đứng — người đi” nói về kỹ thuật được nguồn mô tả ở cấp nghề, không về lịch sử của mẫu lu 3D. “Mái thiếu — cửa đông” ghép ảnh 2021 và hồ sơ đề cử, không coi hồ sơ là khảo sát 2026.

## 5. Sơ đồ khám phá phi tuyến

Người xem có thể vào **bất kỳ chủ đề, bất kỳ hotspot** nào trước. Mỗi nút phải có trọn: một chi tiết có thể nhìn, một phát hiện có nguồn, một giới hạn đúng phạm vi. Các mũi tên dưới đây là **lối gợi ý sau khi đọc**, không là điều kiện mở khóa.

| Lát cắt | Cửa vào tự do | Các lối nối tùy chọn và lý do | Tiến triển người xem có thể tự tạo |
| --- | --- | --- | --- |
| Trang phục | Hai dải / áo xanh / gấu áo | **Gấu → dải:** từ “nhiều lớp” sang “hai lớp vải có tên loại”. **Dải → áo:** từ cách đặt dải sang giới hạn của so màu hai ảnh. **Áo → gấu:** từ màu dễ thấy xuống phần thường bị bỏ qua | Từ “một chiếc áo đẹp” tới “một cách phối nhiều phần”, rồi phân biệt hiện vật với thực hành lễ hội |
| Apsara | Dáng / nhạc công / mặt kia | **Dáng → nhạc công:** kéo khung nhìn rộng ra. **Nhạc công → mặt kia:** thử xem quan hệ hai nhân vật có ở mặt kia không. **Mặt kia → dáng:** quay lại so hai tư thế | Từ một hình người tới một cảnh hai nhân vật rồi tới bố cục hai mặt |
| Gốm | Dáng / đường sóng / Xem quá trình | **Sóng → quá trình:** đi từ dấu sang dụng cụ. **Dáng → phim:** đi từ vật hoàn thành tới người chuyển động. **Quá trình → sóng:** trở lại thành phẩm với hiểu biết mới | Từ một mẫu lu đứng yên tới thao tác tạo dáng và tạo dấu; “đất” và “nung” chỉ nằm trên tuyến quá trình |
| C1 | Mái / cửa / thẻ hồ sơ | **Mái → cửa:** từ phần đã mất tới hướng còn xác định được. **Cửa → hồ sơ thờ:** bước từ ngoại thất nhìn được sang vai trò nguồn ghi. **Hồ sơ → mái:** so điều nguồn mô tả với ảnh còn lại | Từ “một khối gạch cũ” tới một công trình có mái từng được mô tả, cửa hướng đông và chức năng trong nhóm C |

Nếu người xem mở nút cuối của một lối trước, nút ấy **vẫn trả lời được tại chỗ**. Ví dụ “Mặt kia” tự giới thiệu đây là mặt thứ hai của cùng phù điêu và hiển thị hai ảnh; không viết “như bạn vừa thấy ở mặt trước”. Các CTA nên nói rõ hành động và ích lợi, chẳng hạn “Đi vòng để xem mặt kia”, “Nhìn xuống lớp dưới”, “Mở phim để thấy người đi quanh đất”, thay cho “Theo dấu tiếp theo”.

## 6. Nhịp cảm xúc và khả năng nhớ

| Thời điểm | Điều người xem làm | Điều họ nhận được | Quy tắc biên tập |
| --- | --- | --- | --- |
| 0–15 giây | Chọn một chi tiết nổi bật bằng mắt | Một thay đổi nhận thức nhỏ ở sidebar, không phải đoạn giải thích dài | Lời mở không tiết lộ phát hiện của mọi điểm; mỗi thẻ chỉ gợi một thao tác nhìn |
| 15–45 giây | Chạm lần hai nếu tò mò | Bằng chứng mới: ảnh mặt kia, lời nghệ nhân, phim người làm hoặc đoạn hồ sơ đúng chỗ | Màn sâu **không lặp** kết luận nhanh và không lấy “chưa biết” làm phần thưởng duy nhất |
| Sau một điểm | Tự chọn nối hoặc quay lại | Một việc có thể thử ngay trên vật thể | Nút nối nêu lý do cụ thể; có đường ra tự do |
| Kết lát cắt | Nhìn lại toàn vật thể | Một câu nhớ được bằng hình và thao tác; một ranh giới nguồn quan trọng | Không tóm tắt tất cả điểm hoặc hỏi nhiều câu liên tiếp |
| Kết chương | Chọn một trong bốn hình neo | Nhớ lại “hai dải”, “hai mặt”, “người đi”, “cửa đông” | Không biến bốn vật thể thành một diễn tiến lịch sử duy nhất |

**Cảm xúc nên đến từ phát hiện có thể kiểm:** tự nhận ra nhạc công sau khi chỉ nhìn vũ nữ, thấy ảnh trước/sau của **cùng phù điêu** thật sự khác góc, gặp người làm gốm trên phim sau khi nhìn mẫu lu, hoặc thấy một câu hồ sơ làm rõ phần mái không còn nguyên. Tránh các lời ca ngợi chung hoặc tạo nhân vật Chăm hư cấu để “làm ấm” nội dung.

## 7. Điều chỉnh cụ thể cho mười nút hiện đề xuất

| Điểm | Giữ dữ kiện/giới hạn | Sửa động cơ khám phá và phần thưởng |
| --- | --- | --- |
| TP-01 Hai dải | G1–G3; tên loại dải ở cấp bài Katê, lời nghệ nhân ở cấp làng nghề | Mở bằng **“Tại sao hai đường đỏ đi khác hướng?”**; trả lời tên/cách đặt ở sidebar. Màn sâu chuyển sang độ khó của dệt hoa văn, không lặp tên. Gợi nhìn xuống gấu hoặc mở ảnh nguyên khung |
| TP-02 Áo xanh | G1, G4, G5; hai ảnh khác đối tượng | Để người xem **chủ động chọn** ảnh Katê rồi nhận ra phép so có giới hạn. Nhãn giới hạn hiện từ đầu; phần thưởng màn sâu là điều nguồn thật sự nói về màu ở cấp thực hành lễ hội |
| TP-03 Gấu áo | G1–G2; cấu tạo lớp dưới chưa rõ | Chỉ cần một phát hiện ngắn “còn một lớp vải”. Màn sâu chỉ giữ nếu có ảnh/crop đủ rõ và một góc nhìn mới; nếu chỉ lặp “thiếu mặt sau”, hạ thành chú giải ảnh thay vì hotspot |
| PD-01 Dáng | A1–A2; không dựng bài múa | Mời người xem lần theo tay–thân–chân; màn sâu cho biết vì sao dáng/y phục/tóc là chi tiết nghiên cứu phong cách của tác phẩm, không kể múa đương đại như cùng truyền thống |
| PD-02 Nhạc công | A1–A2; không có âm thanh thực | Sidebar cho **phát hiện “cảnh có hai nhân vật”** sau khi mắt tìm được nhân vật cạnh vũ nữ. Màn sâu mở nền/cánh sen như một lớp bố cục, không mô phỏng nhạc |
| PD-03 Mặt kia | A1, A3; độ sâu 3D chưa đo | Đây là phần thưởng mạnh nhất của thao tác xoay: ảnh đúng mặt còn lại đặt cạnh mặt đầu; người xem tự so vị trí/dáng trước khi đọc kết luận |
| GO-01 Dáng lu | P1 provisional; mẫu 3D không là vật thật | Mở bằng nghịch lý thao tác “bạn xoay lu để xem; người làm đi quanh đất để nặn”. Phim người làm là phần thưởng màn sâu, **không** nói phim ghi đúng mẫu lu |
| GO-02 Đường sóng | P2; hoa văn trên 3D là dựng | Mở bằng câu hỏi về **thời điểm đất nhận dấu**. Màn sâu đi từ vệt đến tên dụng cụ *tathi* và giới hạn đối với chiếc lu mẫu; không gán biểu tượng cho sóng |
| MS-01 Mái | M1–M2; hồ sơ cũ khác ảnh 2021 | Cho người xem tìm phần đỉnh còn/thiếu trên ảnh; màn sâu đặt cạnh đúng câu hồ sơ về mái cong và hiện trạng đã ghi. Không dựng mái hoàn chỉnh như hiện trạng |
| MS-02 Cửa | M1–M2; hướng ảnh chưa kiểm | Sidebar trả lời cửa hướng đông theo hồ sơ. Màn sâu mở thẻ hồ sơ chức năng thờ và dấu tích Yoni; không gắn hình nghi lễ tự dựng vào ảnh ngoại thất |

**Điểm cần thử với người đọc:** TP-03 có thể không đủ giá trị cho một màn sâu. Cho 3–5 người xem ảnh gấu áo và đọc hai lớp nội dung; nếu họ không nêu được điều mới sau lớp sâu, gộp nó thành chú giải của TP-01. Việc này thay số điểm theo giá trị thông tin, không theo hạn mức.

## 8. Ranh giới sự thật và điều kiện duyệt

Giữ nguyên claim ledger G1–G5, A1–A3, P0–P2, M1–M3 của bản thảo gốc. Các claim đó vẫn giữ **đúng đối tượng và thời điểm**; proposal này chỉ thay góc kể và lối nối. Trước khi đưa lời ra sản phẩm:

- **BLOCKED — P1:** bản tóm tắt UNESCO về gốm mới được tiếp cận qua chỉ mục tìm kiếm; cần đọc bản hồ sơ/tóm tắt trực tiếp trước khi xuất bản các câu dựa vào P1. Không dùng số giờ nung khi UNESCO và IIAS chưa được phân biệt cùng giai đoạn.
- **BLOCKED — trang phục mặt sau:** chưa có ảnh/hồ sơ mặt sau cùng hiện vật. Mặt sau 3D chỉ có nhãn diễn giải.
- **BLOCKED — niên đại trong tên ảnh Apsara:** trang Commons ghi 7th–8th trong tên tệp, hồ sơ Cục Di sản văn hóa ghi thế kỷ X. Chỉ dùng hồ sơ làm căn cứ cho niên đại trong nội dung, không suy từ tên tệp.
- **BLOCKED — C1 chỉ hướng trên ảnh:** hồ sơ ghi cửa đông, nhưng góc ảnh đang dùng không chứng minh mũi tên hướng trên ảnh. Cần đối chiếu sơ đồ trước khi thêm chỉ hướng đồ họa.
- **Cultural review:** cần người am hiểu/đại diện cộng đồng và đơn vị lưu giữ rà tên gọi, phạm vi diễn giải và cách đặt lời về người đang thực hành. Không dùng một nhân vật hoặc câu nói hư cấu như lời chứng.

Ảnh, phim và mô hình tiếp tục mang nhãn quan hệ với chủ thể: **cùng tác phẩm**, **đối tượng khác**, **tư liệu về nghề**, hoặc **3D minh họa**. Việc xem/đọc nguồn không tự cấp quyền tái sử dụng media.

## 9. Quyết định xin duyệt

1. Chọn hướng **A. Đổi cách nhìn** làm trục kể chung của bốn lát cắt; truyện tuyến tính hiện tại là lối phụ có nhãn hư cấu khi dùng tình huống dựng.
2. Mỗi điểm độc lập, có một phần thưởng cụ thể sau chạm lần một và một lớp chứng cứ/quan hệ mới ở màn sâu. Lối nối giữa điểm là gợi ý, không khóa thứ tự.
3. Chấp nhận hạ điểm TP-03 thành chú giải nếu thử người đọc cho thấy màn sâu không thêm điều đáng kể.

Sau khi duyệt hướng, bước tiếp theo mới là viết lại lời hiển thị theo proposal và kiểm nguồn/độc giả. **Không có thay đổi mã trong proposal này.**
