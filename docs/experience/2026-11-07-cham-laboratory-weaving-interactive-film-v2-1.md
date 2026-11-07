# Laboratory dệt Chăm — điều chỉnh storyboard V2.1

**Trạng thái:** đề xuất thiết kế để chủ dự án duyệt. **Phạm vi:** chỉ `#cham/laboratory/weaving`. Bản này điều chỉnh nhịp trải nghiệm của [storyboard V2](2026-11-07-cham-laboratory-weaving-interactive-film-v2.md); các giới hạn về nguồn và văn hóa của V2 vẫn áp dụng. Không thay Lab gốm hoặc hành trình trang phục 3D.

## Vấn đề cần giải quyết

Người xem phim nghề dệt có thể thấy tay người làm và mặt vải nhưng khó tự kết nối những gì vừa nhìn với nguyên lý sợi dọc, sợi ngang và một chu trình dệt cơ bản. P0 hiện có một đoạn phim đã chọn, mini-game ba thao tác và ba chủ đề đọc. Sáu chặng điều hướng, nhiều nút cạnh player và ba chặng chưa có phim làm mục đích chính bị loãng. Player YouTube cũng có thể không khởi tạo trong một số trình duyệt, nên đường đọc phải luôn hoàn thành được trải nghiệm.

**Kết quả mong muốn của người xem:** (1) nhận ra hai hệ sợi và thứ tự mở đường → đưa sợi ngang → đặt hàng; (2) tự thực hiện một lượt và nhìn thấy hàng sợi xuất hiện; (3) quay lại phim để nhận thấy kỹ năng và bối cảnh của người dệt vượt xa sơ đồ. Đây là mục tiêu khám phá một phần nguyên lý, không phải học thành thạo kỹ thuật dệt Chăm.

## Hướng đã cân nhắc

| Hướng | Giá trị | Giới hạn |
| --- | --- | --- |
| **Một thí nghiệm ngắn có phim thật làm trục chính** | Mỗi thao tác phục vụ một phát hiện; tận dụng đoạn phim và mini-game đang chạy. | Chỉ một đoạn phim đủ điều kiện, nên phần câu chuyện người dệt phải ngắn và dẫn về nguồn gốc. |
| Bốn cảnh phim/chủ đề ngang hàng | Có chỗ cho hoa văn và truyền nghề sau này. | Ba cảnh hiện chưa có clip và timecode hợp lệ; người xem gặp nhiều đường đọc trước khi hiểu nguyên lý. |

**Đề xuất:** dùng hướng thí nghiệm ngắn cho luồng chính. Giữ ba chủ đề đọc như mục “Tìm hiểu thêm” ở màn kết, không trình bày chúng như ba chặng phim bắt buộc. Lựa chọn này suy ra từ yêu cầu ưu tiên thao tác, tự phát hiện và nhịp người thật → tò mò → khám phá → thử nghiệm → trở lại người thật; cần chủ dự án duyệt trước khi sửa giao diện.

## Storyboard luồng chính

| Nhịp | Người xem thấy và làm | Điều họ tự phát hiện | Phản hồi của hệ thống |
| --- | --- | --- | --- |
| **1 · Người thật** | Một nút “Bắt đầu quan sát” mở đoạn Việt Nam News đã kiểm ở 0:11. Player giữ controls gốc và nguồn. | Tay người làm việc cạnh nhóm sợi căng; chưa ép người xem nhận diện dụng cụ hay một chu trình hoàn chỉnh. | Phim dừng ở 0:17, sau khi hình đã cắt sang bề mặt vải. |
| **2 · Tò mò** | Prompt ngắn: “Từ tay người dệt đến mặt vải, bạn muốn nhìn lại điều gì?” Chọn “Tay và nhóm sợi” hoặc “Bề mặt vải”; có nút xem lại. | Cử chỉ và kết quả được phim đặt cạnh nhau, nhưng đoạn dựng chưa chứng minh chính cử chỉ đó tạo ra riêng phần vải đang thấy. | Một gợi ý quan sát ngắn xuất hiện cạnh player, không che phim; không chấm đúng/sai. Có “Thử nguyên lý” và “Xem phim tiếp” mà không bắt chọn. |
| **3 · Khám phá** | Trước khi thao tác, sơ đồ cho thấy các đường sợi dọc và vị trí sợi ngang; chạm/chọn từng hệ sợi để làm nổi hướng tương ứng. | Hai hệ sợi khác hướng và cần liên kết để có mặt vải. | Tên “sợi dọc / sợi ngang” chỉ xuất hiện sau lần chạm đầu; ghi rõ đây là sơ đồ nguyên lý phổ thông. |
| **4 · Thử nghiệm** | Lần lượt “Mở đường sợi” → “Đưa sợi ngang” → “Đặt hàng sợi”. Mỗi bước làm thay đổi sơ đồ; ở mỗi thời điểm chỉ một thao tác chính nổi bật. | Mở đường tạo lối đi; sợi ngang đi qua; đặt hàng làm bề mặt tăng thêm. Ba bước phụ thuộc nhau. | Chỉ sau bước ba mới xuất hiện một hàng. Có chơi lại, thử thêm hàng hoặc bỏ qua; không điểm số, không kéo thả, không báo “sai”. |
| **5 · Trở lại người thật** | Trở về đoạn phim 0:17–0:32 rồi xem một câu đối chiếu ngắn. | Sơ đồ giúp thấy mối quan hệ giữa các bước; phim cho thấy con người, vật liệu và sự phối hợp mà ba nút không diễn tả được. | Nguồn phim, điều đã quan sát, điều nguồn xác nhận và điều chưa rõ đặt trong phần mở rộng. Có lối xem lại và mục “Tìm hiểu thêm” về hoa văn/người làm. |

## Hành vi khi không phát được phim

Không giả lập khung hình hay báo rằng người xem đã xem phim. Dùng cùng luồng khám phá với bản chữ biên tập: “Trong phim nguồn có cảnh tay thao tác bên các sợi căng rồi cắt sang bề mặt vải; bạn có thể mở phim gốc ở đây.” Sau đó người xem vẫn chạm hai hướng sợi, hoàn tất một lượt trên sơ đồ và đọc giới hạn so sánh. Nút “Mở phim gốc” có mốc bắt đầu tại trang YouTube nếu nguồn hỗ trợ. Trạng thái cuối ghi “đã thử sơ đồ, chưa phát phim trong Lab”.

## Giữ từ P0/P1 hiện có

- Giữ nguồn YouTube Việt Nam News và các mốc **0:11 / 0:17 / 0:32** đã quan sát, player chính thức, giới hạn tua trong khả năng API, replay/skip/fallback và điều khiển không che player.
- Giữ mini-game ba thao tác, phản hồi tạo hàng, chơi lại, xem mẫu, giảm chuyển động và dùng bàn phím. Chỉ đổi thứ bậc nút, cách dẫn vào và cách phản hồi để người xem hiểu quan hệ giữa thao tác.
- Giữ thông tin có nguồn và ranh giới “quan sát / nguồn xác nhận / chưa rõ”. Không gọi vật trong tay người dệt là thoi nếu cảnh không đủ rõ; không gán tên hoặc ý nghĩa hoa văn.
- Giữ quyền truy cập tự do: xem tiếp phim, bỏ qua mô phỏng hoặc mở chủ đề đọc mà không phải vượt câu hỏi.

## Tiêu chí nghiệm thu

1. Người dùng mới đến được đoạn phim bằng một hành động rõ, rồi hiểu bước tiếp theo tại mỗi trạng thái mà không phải đọc toàn bộ bảng chữ.
2. Chạm từng hướng sợi cho phản hồi khác nhau; hoàn tất ba bước mới thêm một hàng; replay không cộng hàng lặp hoặc để state cũ.
3. Sau mô phỏng, trở lại phim và có câu đối chiếu cụ thể, không khẳng định sơ đồ là kỹ thuật dệt Chăm.
4. Trong môi trường không phát được iframe, người dùng vẫn hoàn tất luồng bằng bản chữ, liên kết nguồn và mini-game; giao diện phân biệt rõ “đã xem phim” với “chưa phát phim”.
5. Desktop và mobile không che player; keyboard, skip, replay, reduced motion, typecheck và build được kiểm tra.

**Chưa xác minh:** một chu trình đưa thoi trọn vẹn trong đoạn phim, danh tính/ngôn từ của người trong đoạn chọn, khả năng player YouTube hoạt động trên mạng dùng tại DevDay. Không thêm các khẳng định này trong bản triển khai.
