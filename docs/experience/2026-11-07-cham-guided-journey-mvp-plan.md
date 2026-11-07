# Kế hoạch MVP — Hành trình khám phá chương Chăm

**Ngày:** 07/11/2026  
**Trạng thái:** Đề xuất để chủ dự án xem và chỉnh, chưa phải lệnh triển khai  
**Mục tiêu:** Người mới có cảm giác đang đi qua một câu chuyện có các mốc rõ ràng, trong khi vẫn tự do chọn chi tiết mình tò mò.

## 1. Ý tưởng trong một câu

Chương Chăm là một **hành trình có người dẫn đường**: mỗi lát cắt gợi một câu hỏi, người xem chạm vào vật thể để tìm chứng cứ, rồi nối điều đã biết với điều còn chưa biết trước khi sang lát cắt tiếp theo.

“Như game” ở đây là cảm giác **mở ra từng lớp khám phá**, không phải thắng thua. Người xem không cần làm đúng một thứ tự để được đọc nội dung.

## 2. Ví dụ: một người xem sẽ đi như thế nào?

| Bước | Người xem thấy và làm | Cảm giác/điều nhận được |
| --- | --- | --- |
| 1. Vào chương | Trang đầu giới thiệu bốn lát cắt: trang phục, điêu khắc, gốm, Mỹ Sơn. Nút chính là **Bắt đầu hành trình**; bốn thẻ vẫn mở được trực tiếp. | Biết câu chuyện có điểm bắt đầu và có thể tự chọn đường đi. |
| 2. Vào lát cắt trang phục | Thấy mô hình lớn, câu hỏi dẫn và nhãn **Mốc 1/4 · Trang phục** ở vị trí gọn. | Biết mình đang ở đâu trong toàn chương. |
| 3. Tìm một dấu vết | Chạm một điểm; camera tiến gần, thẻ ngắn và ảnh/tư liệu hiện ra. Chạm lại để đọc sâu. | Có một phát hiện cụ thể, kèm nguồn và giới hạn chứng cứ. |
| 4. Đi tiếp | Cuối màn đọc sâu có câu gợi điểm liên quan và nút **Theo dấu tiếp theo**. Người xem cũng có thể quay lại mô hình hoặc chọn điểm khác. | Có hướng đi rõ mà không bị ép. |
| 5. Nối các điểm | Khi muốn, người xem mở cảnh kết của lát cắt để thấy các ý đã gặp nối với nhau. Những điểm chưa đọc vẫn mở được từ đây. | Hiểu ý chính mà không bị giao bài tập hoàn thành 100%. |
| 6. Sang lát cắt khác | Nút **Sang lát cắt tiếp theo** dẫn đến điêu khắc, rồi gốm, Mỹ Sơn. Thanh điều hướng luôn cho phép nhảy tới bất kỳ lát cắt nào. | Cảm thấy chương đang tiến triển. |
| 7. Đến lời kết chương | Màn kết nhắc lại bốn cách tiếp cận di sản và đặt một câu hỏi suy ngẫm tùy chọn. | Kết thúc bằng câu hỏi có căn cứ, không phải điểm số. |

Ví dụ chữ hiển thị ở đầu màn: **“Mốc 1/4 · Trang phục — Một bộ đồ có thể kể điều gì, và còn thiếu tiếng nói của ai?”** Dưới đó chỉ cần một dòng nhỏ: **“Bạn có thể đi theo gợi ý hoặc chọn bất kỳ lát cắt nào.”**

## 3. “Mốc thời gian” nên hiểu thế nào trong MVP?

Có hai loại mốc, cần tách rõ:

1. **Mốc hành trình** — vị trí người xem trong câu chuyện: 1/4 Trang phục → 2/4 Điêu khắc → 3/4 Gốm → 4/4 Mỹ Sơn → Lời kết. Đây là thứ MVP nên dùng.
2. **Mốc lịch sử** — năm hoặc thời kỳ của hiện vật, sự kiện hay thực hành. Chỉ đặt khi nguồn xác nhận đúng đối tượng và bối cảnh. Mốc này nằm **trong nội dung từng lát cắt**, không ghép bốn lát cắt thành một dòng lịch sử giả.

Đặc biệt, thanh đối chiếu trang phục không được biến thành lời kể “chiếc áo bảo tàng đã thay đổi từ năm X sang năm Y”. Ảnh bảo tàng, ảnh Katê và tư liệu nghề dệt nói về các đối tượng/bối cảnh khác nhau. Giao diện vẫn phải ghi rõ phần 3D là minh họa diễn giải.

## 4. Bảng phạm vi MVP

| Hạng mục | Làm trong MVP | Để sau |
| --- | --- | --- |
| Dẫn đường | Mốc 1/4 đến 4/4, tên lát cắt, một câu hỏi dẫn, nút đi tiếp. | Bản đồ nhiệm vụ nhiều nhánh. |
| Tự do khám phá | Chọn bất kỳ lát cắt/điểm nào; quay lại đúng bối cảnh đang xem. | Khóa màn hoặc yêu cầu hoàn thành để mở nội dung. |
| Tiến độ | Đánh dấu **đã ghé lát cắt** và **đã mở đọc sâu điểm chạm**; chữ nói đúng hành động, không gọi là “đã hiểu”. | Điểm kinh nghiệm, cấp độ, bảng xếp hạng, huy hiệu. |
| Cảnh kết | Giữ cảnh nối điểm của từng lát cắt và lời kết toàn chương; cho mở dù chưa xem hết. | Nhiều đoạn kết dựa vào điểm số. |
| Tư liệu | Giữ ảnh, nguồn, giới hạn và nhãn mô hình diễn giải tại nơi người xem khám phá. | Tạo sự kiện lịch sử, lời nhân chứng hoặc tư liệu bằng AI. |
| Lưu trạng thái | Lưu nhẹ các dấu “đã xem” trong trình duyệt để quay lại không mất đường đi; cho xem lại mọi nội dung. | Tài khoản, đồng bộ nhiều thiết bị. |
| Laboratory | Giữ là nhánh thực hành tùy chọn, có lối vào/ra rõ, không tính là điều kiện hoàn thành chương. | Biến Laboratory thành nhiệm vụ bắt buộc. |

## 5. Những gì đã có và phần cần thêm

**Đã có trong mã hiện tại:** trang đầu với bốn thẻ; điều hướng bốn lát cắt và màn kết; cảnh kể theo từng lát cắt; điểm chạm hai mức xem; nút sang lát cắt tiếp theo; bộ đếm đọc sâu tại một số màn; Laboratory tùy chọn. Bản gốm hiện có luồng riêng, nên phần mốc chung phải bao được cả luồng đó.

**Cần làm để thành một hành trình xuyên suốt:**

1. Viết một câu dẫn chung ngắn cho chương và một câu hỏi dẫn rõ cho mỗi lát cắt. Rà lại để bốn câu tạo thành một mạch, không kể lặp.
2. Thống nhất cách hiển thị **mốc chương** trên trang đầu, thanh điều hướng và đầu từng lát cắt. Mốc cho biết vị trí, không giả làm niên đại.
3. Thống nhất chữ **đã ghé / đã mở đọc sâu** và cách lưu trạng thái ở cấp toàn chương. Hiện tiến độ phần lớn nằm trong từng màn, nên đổi lát cắt có thể mất dấu đang xem.
4. Kiểm tra nút **đi tiếp** ở cuối mỗi lát cắt: luôn biết nơi sẽ đến; quay lại không làm mất lựa chọn trước đó.
5. Rà lại cảnh kết toàn chương để nó thực sự nối bốn lát cắt, ghi rõ điều có nguồn và câu hỏi còn mở. Không bắt người xem xem hết mới mở được cảnh kết.
6. Kiểm tra luồng bằng chuột và bàn phím, trường hợp thiếu ảnh/WebGL, giảm chuyển động, và bố cục laptop. Mobile cần đi được luồng chính.

## 6. Thứ tự triển khai đề xuất

| Đợt | Công việc | Kết quả cần xem được |
| --- | --- | --- |
| A — Nội dung | Chốt câu hỏi dẫn, tên mốc và thông điệp kết chương; rà nguồn cho mọi câu có tính lịch sử. | Một sơ đồ mạch kể bốn lát cắt và bản chữ ngắn cho các mốc. |
| B — Điều hướng | Thêm mốc chương và nút đi tiếp nhất quán vào giao diện đang có. | Người thử biết mình ở đâu và sang đâu mà không cần giải thích miệng. |
| C — Tiến độ | Lưu dấu đã ghé/đã đọc sâu theo định danh lát cắt và điểm; hiển thị đúng trạng thái. | Rời rồi quay lại vẫn thấy đường đi; điểm chưa xem vẫn mở được. |
| D — Kiểm chứng | Thử luồng bắt đầu → điểm chạm → đọc sâu → cảnh kết lát cắt → lát cắt tiếp → kết chương, cả đi tắt. | Không mất trạng thái, không lẫn mốc hành trình với mốc lịch sử; chạy `npm run build` và kiểm tra trực quan. |

## 7. Điều kiện để coi MVP này đạt

- Người mới nhìn trang đầu hiểu có **bốn lát cắt trong một chương** và biết nút bắt đầu ở đâu.
- Tại mọi lát cắt, người xem biết mình ở **mốc nào**, có thể đi tiếp hoặc chuyển mốc trực tiếp.
- Chạm lần đầu, chạm lần hai, quay lại, mở nguồn và mở cảnh kết vẫn hoạt động như hiện tại.
- Tiến độ nói đúng hành động đã thực hiện, giữ được khi đổi lát cắt hoặc tải lại trang; không chặn đọc vì thiếu tiến độ.
- Mọi năm tháng, sự thay đổi và lời giải thích văn hóa có nguồn đúng phạm vi. Phần chưa biết và phần minh họa luôn được nhận diện.
- Laboratory và câu hỏi suy ngẫm đều tùy chọn.
- Không thêm thanh/nút lớn làm hẹp sân 3D và bảng đọc nhanh trên laptop.

## 8. Quyết định đề xuất

Làm **MVP hành trình có dẫn đường nhẹ** theo kế hoạch trên. Sau khi cho vài người dùng thử, chỉ mở rộng thành cơ chế game nếu họ thực sự muốn quay lại khám phá và hiểu nội dung hơn nhờ cơ chế ấy. Tín hiệu cần nghe là họ có kể lại được **một điều có nguồn và một điều còn chưa biết** hay không, chứ không chỉ có bấm hết các điểm hay không.

**Cần chủ dự án xác nhận trước khi triển khai:** bốn mốc hiện tại có đúng là xương sống của hành trình mong muốn không; nếu muốn tuyến theo thời kỳ lịch sử, phải thiết kế lại mạch và kiểm tra tư liệu riêng cho từng mốc.
