# Chạm Bản — nghe, xem cách làm và góp chuyện

**Trạng thái:** chủ dự án đã chốt hướng sản phẩm và phạm vi bản đầu · 05/11/2026; các đầu vào nội dung và vận hành ở mục 9 còn cần xác nhận khi triển khai  
**Phạm vi:** nâng cấp trải nghiệm tại điểm chạm của hành trình Chăm; cấu trúc có thể dùng lại cho hành trình sau  
**Tài liệu nền:** [spec hành trình Chăm](2026-11-04-cham-experience-design.md)

## 1. Ý định

Chạm Bản giúp người xem hiểu một chi tiết văn hóa qua hình ảnh, lời kể và quá trình tạo ra hoặc sử dụng nó khi có tư liệu. Sau khi khám phá, người xem có thể đóng góp một ký ức cá nhân liên quan đến điểm chạm. Giá trị cần nhìn thấy ngay trên website là **tri thức được kể rõ hơn và ký ức được lưu lại có bối cảnh**, không phải lời hứa rằng chỉ một website có thể bảo tồn toàn bộ một truyền thống.

Ví dụ ở hành trình Chăm: người xem chọn một dải vải, nghe lời dẫn về điều đã biết, xem tư liệu hoặc hoạt họa có căn cứ về một kỹ thuật liên quan nếu có, rồi có thể gửi câu chuyện của gia đình mình về việc làm, mặc hoặc giữ một dải vải tương tự. Câu chuyện cá nhân không trở thành bằng chứng về chính hiện vật bảo tàng.

## 2. Mục tiêu, giới hạn và dấu hiệu thành công

### Mục tiêu

- Mỗi điểm chạm có thể phát **audio giải thích**; lời đọc khớp nội dung trên màn hình, có bản chữ để đọc.
- Điểm có đủ tư liệu được bổ sung **video tư liệu hoặc hoạt họa ngắn** về cách tạo ra, thực hiện hoặc sử dụng chi tiết/thực hành liên quan. Không bắt buộc mọi điểm có video.
- Người xem có thể gửi lời kể cá nhân gắn với một điểm chạm, bằng chữ và tùy chọn ảnh hoặc âm thanh, kèm người kể, bối cảnh và lựa chọn hiển thị danh tính.
- Bài gửi đi vào trạng thái chờ duyệt; chỉ bài đã duyệt và được người gửi đồng ý mới xuất hiện công khai với nhãn “Câu chuyện cá nhân”.
- Luồng khám phá 3D hiện có vẫn dùng được khi người xem không phát media hoặc không đóng góp.

### Dấu hiệu thành công có thể kiểm tra

- Người xem có thể kể lại ít nhất một bước hoặc một cách thực hành **được tư liệu hỗ trợ**, đồng thời nhận biết phần nào là minh họa.
- Người gửi nhận được xác nhận bài đã được gửi, biết bài đang chờ duyệt và biết cách yêu cầu sửa hoặc rút lại.
- Một bài đã duyệt hiện ở đúng điểm chạm, có bối cảnh, sự đồng ý và phân biệt rõ với phần nội dung biên tập của Chạm Bản.

### Ngoài phạm vi lần này

- Dựng lại chính xác quy trình làm ra bộ trang phục bảo tàng khi chưa có hồ sơ hoặc lời người làm.
- Buộc mọi điểm phải có video, hay dùng hoạt họa như bằng chứng lịch sử.
- Tài khoản, mạng xã hội, nhắn tin giữa người xem, bình luận mở, thả tim và chấm điểm câu chuyện.
- Tự đăng bài ngay sau khi gửi; biến ký ức một người thành phát biểu đại diện cho cộng đồng.
- Các mục tiêu về sinh kế, thương mại hoặc tổ chức lớp học ngoài đời.

## 3. Các cách tổ chức đã cân nhắc

| Cách | Giá trị | Đánh đổi |
| --- | --- | --- |
| **Gắn câu chuyện vào điểm chạm** | Người xem vừa học vừa thấy lời kể liên quan; phạm vi biên tập rõ | Chuyện không khớp điểm nào cần chờ tới hành trình hoặc điểm phù hợp |
| Nơi kể chuyện độc lập | Đón nhận nhiều ký ức chưa có trong mô hình | Cần cách phân loại, tìm kiếm và rà bối cảnh rộng hơn; dễ tách khỏi trải nghiệm 3D |
| Chỉ lưu riêng trong trình duyệt | Dễ làm và người xem kiểm soát nội dung riêng | Người khác không thể đóng góp cho kho câu chuyện của Chạm Bản |

**Hướng đã chốt cho bản đầu:** gắn bài đóng góp vào điểm chạm. Một nơi kể chuyện độc lập có thể được thiết kế sau khi có bài và nhu cầu thật.

## 4. Trải nghiệm tại một điểm chạm

1. **Chọn điểm lần đầu:** giữ hành vi hiện tại: camera đến gần, thẻ ngắn và bảng đọc nhanh xuất hiện. Có nút nghe phần giới thiệu. Audio không tự phát khi chọn điểm.
2. **Chạm lại để đọc sâu:** phần đầu màn sâu có audio của điểm, thanh điều khiển phát/tạm dừng và đường đọc chữ. Media về cách làm hoặc cách dùng nằm trong một mục riêng, có nhãn “Video tư liệu” hoặc “Hoạt họa minh họa”.
3. **Khám phá quá trình:** khi có bằng chứng, trình bày một số bước ngắn theo đúng phạm vi nguồn. Mỗi bước nêu đang xem thao tác thật được ghi hình, cách diễn giải từ nguồn, hay điều chưa rõ. Người xem có thể tạm dừng, xem lại và đọc bản chữ của lời dẫn.
4. **Nghe ở các điểm khác:** khi chuyển sang điểm khác, audio cũ dừng. Mỗi điểm có lời dẫn riêng; nội dung đọc sâu có thể có đoạn nghe tiếp tùy độ dài. Trên cùng trang chỉ một audio/video phát tiếng tại một thời điểm.
5. **Đọc câu chuyện đã duyệt:** nếu điểm có bài đóng góp, người xem thấy mục “Lời kể từ người xem”, tách khỏi nguồn biên tập. Bài có tên/bút danh theo lựa chọn, bối cảnh, thời điểm được kể hoặc ghi lại nếu người gửi cung cấp, và chú thích media.
6. **Góp câu chuyện:** lời mời đặt sau phần nội dung điểm. Mở form gắn sẵn điểm hiện tại, không làm mất trạng thái 3D. Người xem có thể bỏ qua hoàn toàn.

## 5. Nội dung và quyền dùng media

- Mỗi điểm có `audioScript`, bản chữ, thời lượng dự kiến và bản ghi âm khi đã sản xuất. Nội dung kể được rà cùng tiêu chuẩn nguồn của điểm; giọng đọc không giả làm nghệ nhân hoặc người trong cộng đồng.
- Mỗi media quá trình có: tiêu đề, loại (video tư liệu/hoạt họa minh họa), phạm vi (chính hiện vật/kỹ thuật liên quan/thực hành chung), mô tả từng bước, nguồn xác nhận, người tạo, giấy phép/quyền sử dụng, lời dẫn hoặc phụ đề, và giới hạn chứng cứ.
- **Video tư liệu** cho thấy người/vật được quay trong một bối cảnh cụ thể; không suy ra đó là quá trình chế tạo hiện vật bảo tàng nếu không có căn cứ nối trực tiếp.
- **Hoạt họa** phải mang nhãn minh họa trong lúc xem. Nếu một bước chưa được nguồn hỗ trợ, bỏ bước đó hoặc ghi rõ chưa biết; không tự điền chuyển động cho đủ quy trình.
- Chỉ đưa media vào điểm khi có quyền sử dụng và nguồn phù hợp. Khi chưa có media, điểm vẫn có audio và bài đọc; giao diện không để khung video trống.
- Audio cần điều khiển bằng bàn phím, phụ đề/bản chữ cho lời nói và không tự phát. Tùy chọn giảm chuyển động chuyển hoạt họa thành các khung tĩnh có chú thích hoặc cho phép dừng chuyển động.

## 6. Đóng góp câu chuyện

### Form gửi

Người gửi nhìn thấy tên điểm chạm và lời nhắc: “Bạn có ký ức hoặc câu chuyện liên quan đến chi tiết này không?”. Form có:

- Tiêu đề ngắn và lời kể bằng chữ; nếu gửi ghi âm, vẫn cần mô tả ngắn bằng chữ để người duyệt hiểu bối cảnh.
- Người kể là ai đối với câu chuyện (bản thân, người thân, người được phỏng vấn...) và địa điểm/thời điểm khi biết. Có lựa chọn “không nhớ rõ”.
- Tên hiển thị hoặc bút danh; thông tin liên hệ riêng để nhận phản hồi và yêu cầu sửa/rút bài, không hiển thị công khai.
- Tùy chọn đính kèm ảnh hoặc ghi âm có sẵn. Chỉ nhận tệp khi hệ thống có giới hạn dung lượng, định dạng, kiểm tra lỗi và cách lưu an toàn; chi tiết hạn mức chốt trong kế hoạch kỹ thuật.
- Xác nhận người gửi có quyền chia sẻ nội dung và đồng ý để Chạm Bản xem xét, biên tập trong phạm vi đã thông báo và hiển thị công khai sau khi duyệt. Với câu chuyện/ảnh/giọng nói của người khác, người gửi phải xác nhận đã có sự đồng ý phù hợp.

Form không bắt người gửi khai mình thuộc dân tộc nào. Cách hỏi tập trung vào quan hệ của người kể với ký ức và bối cảnh câu chuyện. Người gửi xem lại toàn bộ trước khi gửi.

### Vòng đời bài gửi

`Nháp trên form → Đã gửi/chờ duyệt → Cần làm rõ hoặc Được duyệt hoặc Từ chối → Công khai (nếu được duyệt và còn sự đồng ý) → Ẩn/rút lại khi cần`.

- Sau khi gửi thành công, hiện mã tham chiếu hoặc thông tin nhận biết bài, trạng thái chờ duyệt và cách liên hệ để sửa/rút. Không báo “đã đóng góp” nếu tệp hoặc bài chưa tới nơi nhận.
- Người duyệt kiểm tra bài có liên quan đến điểm, có bối cảnh, quyền chia sẻ và không khẳng định vô căn cứ rằng ký ức cá nhân là lịch sử của hiện vật. Có thể yêu cầu làm rõ, ẩn thông tin nhạy cảm, từ chối hoặc duyệt. Sửa nội dung có ý nghĩa phải được người gửi đồng ý trước khi công khai.
- Bài công khai ghi nhãn “Câu chuyện cá nhân”, tên hiển thị theo lựa chọn và ngày đăng. Chạm Bản có thể thêm ghi chú biên tập tách biệt, không viết lại lời người kể như một trích dẫn mới.
- Người gửi có kênh yêu cầu ẩn, sửa hoặc rút bài; người quản trị có thể ẩn bài đã đăng nếu phát hiện vấn đề về quyền, bối cảnh hoặc nội dung.
- Chỉ dùng chuyện, ảnh và ghi âm đúng phạm vi người gửi đồng ý; không dùng lại cho mục đích khác bằng mặc định.

### Mối quan hệ với ô suy nghĩ hiện có

Ô suy nghĩ cá nhân trong trình duyệt là **riêng tư** và không tự biến thành bài gửi. Nút “Góp câu chuyện” mở form riêng với thông báo rõ bài sẽ được chuyển tới Chạm Bản để duyệt. Không lấy dữ liệu `localStorage` gửi đi khi người xem chưa chủ động chọn và đồng ý.

## 7. Tác động lên website hiện tại

- Giữ nguyên hai lần chạm, vị trí điểm 3D, bảng đọc nhanh, màn sâu, thanh đối chiếu và màn kết.
- Bổ sung dữ liệu audio/media theo từng `Spot`, chỉ hiện điều khiển khi có nội dung. `SpotCallout` và bảng phải có lối nghe ngắn; `DetailExperience` có mục quá trình, lời kể đã duyệt và lối góp chuyện.
- Ứng dụng hiện chỉ có frontend Preact/Vite, không có nơi nhận bài hoặc hàng chờ duyệt. Một tính năng đóng góp thật cần nơi lưu bài/tệp, cơ chế duyệt và công bố. Lựa chọn dịch vụ và cách vận hành được chốt trong kế hoạch kỹ thuật sau khi duyệt sản phẩm; không coi `localStorage` là nơi nhận đóng góp.
- Nội dung cộng đồng, audio, video và hoạt họa phải được biên tập/tải độc lập với renderer 3D để trang vẫn đọc được khi WebGL không khả dụng.

## 8. Tiêu chí nghiệm thu

1. Lời dẫn mở đầu thử tự phát khi vào hành trình; tại mỗi điểm, audio tự đọc sau thao tác chạm và có bản chữ đầy đủ, nút nghe lại/tắt và điều khiển bàn phím. Nếu trình duyệt chặn âm thanh trước tương tác đầu tiên, giao diện có nút bật rõ ràng. Audio dừng khi đổi điểm hoặc đóng màn.
2. Chạm lần đầu vẫn mở thông tin về tên gọi, vai trò, ý nghĩa có nguồn và điều chưa biết của chi tiết; câu chuyện và câu hỏi dẫn đường là lớp bao quanh, không thay nội dung thông tin. Chạm lần hai mở phần đọc sâu, ảnh và nguồn. Với dải thắt chéo, phân biệt vai trò được tư liệu mô tả với giả thuyết về lý do ra đời; nếu chưa có nguồn cho nguồn gốc lịch sử thì ghi chưa biết.
3. Điểm có media quá trình hiển thị rõ loại media, phạm vi của tư liệu, nguồn và giới hạn; điểm không có media vẫn hoàn chỉnh, không hiện lời hứa về quy trình chưa có căn cứ.
4. Video có phụ đề hoặc bản chữ; hoạt họa có bản thay thế khi giảm chuyển động. Lỗi tải audio/video không chặn việc đọc, xem nguồn hay chuyển điểm.
5. Người xem có thể mở form góp chuyện từ một điểm và gửi lời kể có bối cảnh. Khi gửi lỗi hoặc tệp không hợp lệ, form giữ nội dung đã nhập và giải thích cách sửa.
6. Bài gửi thật đến nơi nhận để duyệt; người gửi thấy xác nhận và trạng thái. Bài chưa duyệt không hiển thị công khai.
7. Bài đã duyệt được gắn đúng điểm, ghi là ký ức cá nhân, có tên hiển thị và bối cảnh theo sự đồng ý; thông tin liên hệ riêng không lộ.
8. Có đường cho người gửi yêu cầu sửa/rút và cho người duyệt ẩn bài; yêu cầu rút có hiệu lực đối với nội dung công khai.
9. Luồng 3D, ảnh/nguồn, thanh đối chiếu, ô suy nghĩ riêng tư, lối đọc khi WebGL lỗi và bố cục laptop vẫn hoạt động.

## 9. Đầu vào cần xác nhận khi triển khai

**Đã chốt:** bản đầu chỉ nhận chuyện gắn với điểm chạm.

1. Chọn **điểm mẫu** để sản xuất media quá trình. Cần rà tư liệu và quyền dùng trước khi chốt nội dung các bước; chưa mặc định dải vải trong ảnh bảo tàng do một làng nghề cụ thể làm.
2. Xác định ai sẽ **duyệt nội dung** và kênh người gửi dùng để sửa/rút bài. Đây là yêu cầu vận hành tối thiểu cho việc công khai chuyện thật.
3. Chọn cách nhận/lưu bài và tệp trong kế hoạch kỹ thuật. Nếu chưa có nơi nhận và duyệt, phần đóng góp chỉ có thể làm bản demo có nhãn rõ, không đạt tiêu chí “đóng góp thật”.
4. Xác định người viết, người duyệt và nguồn tạo **lời dẫn, bản ghi âm, bản chữ cho mọi điểm được xuất bản**. Audio ở từng điểm là tiêu chí phát hành của bản nâng cấp, nên khối lượng sản xuất nội dung cần được tính trước khi chọn mốc triển khai.

Codex triển khai có thể bắt đầu thiết kế giao diện, mô hình dữ liệu và phần media độc lập với các đầu vào còn thiếu. Trước khi công khai media quá trình hoặc mở nhận/đăng bài thật, phải xác nhận đầu vào tương ứng. Spec này bổ sung phạm vi mới cho spec hành trình Chăm; điều khoản “gửi cảm nhận công khai và kiểm duyệt ngoài phạm vi bản đầu” trong spec cũ được thay thế bởi phạm vi bản nâng cấp này.
