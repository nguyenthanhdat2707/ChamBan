> **Ghi chú đối chiếu repository (04/11/2026):** Nội dung bên dưới là bản bàn giao do chủ dự án cung cấp, được giữ nguyên để lưu lịch sử ý tưởng. Các mô tả “hiện tại” ở mục 2 nói về prototype HTML độc lập `cham-ban-3d-vat-the.html`, **không phải** ứng dụng Vite đang phát triển. [Knowledge base](../../CHAM_BAN_KNOWLEDGE_BASE.md) và [spec hành trình Chăm](../superpowers/specs/2026-11-04-cham-experience-design.md) mô tả phạm vi, bằng chứng và trạng thái gần nhất của ứng dụng chính.
>
> **Đã xác nhận từ mã:** HTML cũ có bốn chủ đề, mỗi chủ đề năm điểm, mô hình vẽ bằng Canvas 2D, so sánh Time Layers và cảm nhận cuối hành trình trong `localStorage`. Ở chủ đề trang phục Chăm, thanh Time Layers đổi trọng tâm giữa hai khối tư liệu; nó không biến mô hình áo thành hai phiên bản lịch sử. Ứng dụng Vite hiện chỉ phát triển hành trình Chăm, có tám điểm trong dữ liệu, dùng Three.js; phần ghi suy nghĩ theo từng điểm đang có trong working tree.
>
> **Phạm vi quyết định:** Các nguyên tắc kể chuyện, điểm linh hoạt, nội dung chủ động và cộng đồng tùy chọn là định hướng sản phẩm phù hợp. Mục 6–7 là đề xuất công việc/tiêu chí từ handoff, **chưa tự động trở thành lệnh triển khai**. “Hỏi thêm” và chat nổi chưa có trong spec Chăm hiện hành; lựa chọn UI mẫu hay AI thực, nguồn trả lời, quy trình cộng đồng và cách đánh dấu hoàn thành điểm vẫn cần quyết định. Màn kết và chủ đề xưa–nay vẫn là hai quyết định biên tập mở của spec Chăm. Bốn hành trình trong HTML cũ không có nghĩa Apsara, Mỹ Sơn và gốm đã vào phạm vi bản đầu.

# HANDOFF — CHẠM BẢN: Explore Journey & Community Connection

**Trạng thái:** Đã thống nhất hướng thiết kế, chưa triển khai các thay đổi mới.

**Prototype hiện tại:** `cham-ban-3d-vat-the.html`

## 1. Mục tiêu

Phát triển trải nghiệm Explore của CHẠM BẢN thành một hành trình khám phá di sản có tính tương tác, kể chuyện xuyên suốt và kết thúc bằng một câu hỏi suy ngẫm.

**Nguyên tắc cốt lõi:**

- Câu chuyện là trung tâm.
- Game, 3D và các cơ chế tương tác là phương tiện truyền tải.
- Nội dung được cung cấp chủ động, không bắt người dùng phải hỏi mới có thông tin.
- Kết nối cộng đồng là lớp mở rộng tùy chọn, không làm gián đoạn hành trình.
- Không cố biến Explore thành game thuần túy hoặc website đọc tư liệu.

## 2. Hiện trạng prototype

File `cham-ban-3d-vat-the.html` đã triển khai:

- Bốn hành trình: Trang phục Chăm, Apsara, Mỹ Sơn và Dòng Nối trên gốm.
- Mô hình 3D dựng bằng Canvas, hỗ trợ xoay và chọn các điểm khám phá.
- Time Layers để so sánh hai lớp thể hiện xưa–nay.
- Nội dung kể chuyện, giải thích ý nghĩa và dẫn nguồn ở từng điểm.
- Cơ chế ghi nhận các dấu vết đã khám phá.
- Phần kết nối các dấu vết thành thông điệp tổng thể.
- Câu hỏi suy ngẫm và lưu cảm nhận bằng `localStorage`.

**Giới hạn hiện tại:**

- Mỗi hành trình đang cố định năm điểm khám phá.
- Việc mở điểm đã được tính là khám phá.
- Nội dung chủ yếu được viết sẵn.
- Chưa có chức năng hỏi thêm.
- Chưa có kết nối cộng đồng thực tế.
- Mô hình 3D chỉ là mô phỏng, không phải bản quét hiện vật.

## 3. Cơ chế Explore đã thống nhất

### 3.1. Mở đầu hành trình

Mỗi di sản cần có:

- Một bối cảnh giới thiệu.
- Một câu hỏi hoặc chi tiết khơi gợi tò mò.
- Một chủ đề xuyên suốt.
- Một giá trị văn hóa hoặc nhân văn muốn truyền tải.

Không tiết lộ toàn bộ thông điệp ngay từ đầu.

### 3.2. Khám phá các dấu vết

**Không giới hạn cố định năm điểm.**

Số lượng và thứ tự điểm khám phá phụ thuộc vào nội dung từng hành trình.

Mỗi điểm có thể bao gồm:

- Một chi tiết trực quan hoặc tương tác.
- Một đoạn câu chuyện liên kết với chủ đề chính.
- Kiến thức, tư liệu và nguồn tham chiếu.
- So sánh thời gian hoặc góc nhìn khi có cơ sở.
- Một phát hiện hoặc lớp ý nghĩa mới.

Không bắt buộc mọi điểm đều có cùng loại tương tác.

Khi chạm vào một điểm, nội dung vẫn được kể và hiển thị đầy đủ như prototype hiện tại.

### 3.3. Kết nối hành trình

Khi khám phá những điểm cần thiết, người dùng bước vào phần kết.

Phần kết:

- Kết nối các dấu vết đã khám phá.
- Làm rõ mạch câu chuyện tổng thể.
- Truyền đạt giá trị văn hóa, lịch sử hoặc nhân văn.
- Tạo sự chuyển tiếp tự nhiên sang suy ngẫm.

Không chỉ liệt kê lại nội dung các điểm.

### 3.4. Câu hỏi suy ngẫm

Mỗi hành trình có một câu hỏi mở được thiết kế riêng.

Ví dụ:

> Theo bạn, sự chuyển dịch của thời đại đang tác động như thế nào đến việc gìn giữ và tiếp nối các giá trị văn hóa phi vật thể?

Người dùng có thể viết và lưu cảm nhận.

Không chấm đúng/sai hoặc bắt buộc trả lời để hoàn thành hành trình.

## 4. Tính năng bổ sung — Hỏi thêm

### Mục tiêu

Cho phép người dùng đào sâu một chi tiết đang khám phá mà không phá vỡ flow kể chuyện.

### UI/UX

- Hiển thị nút **Hỏi thêm** nhỏ, phù hợp với giao diện.
- Khi bấm, mở chat dạng popup, drawer hoặc panel nổi.
- Chat mặc định đóng.
- Không đặt khung chat lớn trong nội dung chính.
- Không thay thế các đoạn kể chuyện bằng câu hỏi.
- Đóng chat phải quay lại đúng trạng thái khám phá trước đó.

### Hai hướng phát triển

**Hỏi AI:**

- Trả lời dựa trên tư liệu được cung cấp.
- Nhận biết hiện vật và điểm khám phá hiện tại.
- Phân biệt dữ kiện, suy luận và thông tin chưa xác minh.
- Không tự tạo nội dung lịch sử hoặc ý nghĩa văn hóa.

**Hỏi cộng đồng:**

- Gửi câu hỏi cho người đóng góp hoặc người am hiểu.
- Có thể nhận câu trả lời dạng văn bản, hình ảnh hoặc âm thanh.
- Phân biệt lời kể cá nhân với thông tin đã xác minh.
- Chỉ công khai nội dung khi có quyền và sự đồng ý phù hợp.

Phần cộng đồng chưa cần có backend hoàn chỉnh trong phase hiện tại.

## 5. Kết nối con người với cộng đồng

Mục tiêu không phải xây mạng xã hội hoặc hệ thống chat tổng quát.

CHẠM BẢN hướng đến việc tạo cơ hội để người dùng tiếp cận những người đang thực hành, gìn giữ và truyền lại di sản.

Các hướng mở rộng có thể gồm:

- Tìm hiểu người giữ nghề hoặc người đóng góp tư liệu.
- Khám phá những lời kể từ nhiều góc nhìn.
- Hỏi thêm người am hiểu khi cần.
- Kết nối với các hoạt động văn hóa thực tế nếu có.

**Không ép người dùng phải giao tiếp với cộng đồng để hoàn thành Explore.**

## 6. Phạm vi của lần triển khai tiếp theo

### Cần thực hiện

1. Refactor cấu trúc dữ liệu hành trình để hỗ trợ số lượng điểm khám phá linh hoạt.
2. Giữ nguyên cơ chế chọn điểm, kể chuyện, Time Layers và đối chiếu nguồn.
3. Điều chỉnh tiến độ và phần kết theo số điểm của từng hành trình.
4. Giữ câu hỏi suy ngẫm riêng cho từng hành trình.
5. Thiết kế nút Hỏi thêm và giao diện chat nổi không chiếm không gian chính.
6. Đảm bảo khi mở/đóng chat, trạng thái 3D và hành trình không bị mất.
7. Duy trì phân biệt nội dung thực, mô phỏng và hư cấu.

### Chưa triển khai

- Backend chat cộng đồng thực tế.
- Hệ thống tài khoản, người theo dõi hoặc mạng xã hội.
- Pipeline AI tạo game, thơ, nhạc từ nội dung đóng góp.
- Hệ thống Contribute hoàn chỉnh.
- Các hoạt động học nghề hoặc kết nối sự kiện ngoài đời.
- Mở rộng thêm nhiều di sản chỉ để tăng số lượng.

## 7. Acceptance Criteria

- [ ] Một hành trình có thể có số điểm bất kỳ theo cấu hình, không hardcode năm điểm.
- [ ] Người dùng có thể xoay và khám phá vật thể như phiên bản hiện tại.
- [ ] Mỗi điểm vẫn kể câu chuyện và cung cấp nội dung đầy đủ.
- [ ] Time Layers tiếp tục hoạt động với những hành trình có dữ liệu phù hợp.
- [ ] Phần kết kết nối các dấu vết và truyền tải thông điệp tổng thể.
- [ ] Mỗi hành trình hiển thị câu hỏi suy ngẫm tương ứng.
- [ ] Nút Hỏi thêm mở/đóng được mà không phá vỡ trải nghiệm.
- [ ] Không cần dùng chat để hoàn thành hành trình.
- [ ] Nội dung có nguồn, giới hạn bằng chứng và chú thích mô phỏng vẫn được giữ.
- [ ] Giao diện desktop/mobile không bị vỡ hoặc chồng lấn thành phần quan trọng.

## 8. Những quyết định chưa chốt

- Chat trong phase hiện tại chỉ là UI hay kết nối AI thực tế.
- Cách xác định hoàn thành một điểm khám phá ngoài hành động mở điểm.
- Những hành trình không có Time Layers sẽ sử dụng cơ chế thay thế nào.
- Hình thức lưu và chia sẻ cảm nhận ngoài `localStorage`.
- Ai chịu trách nhiệm phản hồi và xác minh câu hỏi gửi đến cộng đồng.

Không tự triển khai các phần này khi chưa có quyết định.

## 9. Nguyên tắc bàn giao

**Không thiết kế lại toàn bộ prototype nếu không cần thiết.**

Ưu tiên giữ lại các hành trình, nội dung, tương tác và phong cách thị giác hiện có.

Những thay đổi cần bổ sung tính linh hoạt và chiều sâu mà không biến giao diện thành tập hợp nhiều tính năng chen chúc.

**Đích đến:** Người dùng được cuốn hút bởi hành trình, hiểu di sản qua tương tác và câu chuyện, suy ngẫm về giá trị văn hóa, đồng thời có thể chủ động kết nối với những người đang gìn giữ di sản ấy.
