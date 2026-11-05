# Chạm Bản — đặc tả hành trình trang phục Chăm

**Trạng thái:** bản nháp để chủ dự án đọc và góp ý · 04/11/2026  
**Phạm vi:** hành trình Chăm trên website, ưu tiên laptop  
**Mốc tham chiếu:** prototype Vite hiện tại tại `http://127.0.0.1:5173/`

> **Phạm vi bổ sung đã được chủ dự án chốt ngày 05/11/2026:** [spec nghe, xem cách làm và góp chuyện](2026-11-05-cham-ban-preserve-and-contribute-design.md) thêm audio tại điểm chạm, media quá trình khi có tư liệu và chuyện cá nhân gửi để duyệt. Phần “gửi cảm nhận công khai và kiểm duyệt” ở mục 8 bên dưới chỉ mô tả phạm vi của bản spec cũ, không loại trừ bản nâng cấp này.

## 1. Mục đích

Người xem không chỉ nhận ra các bộ phận của một bộ trang phục, mà hiểu **vai trò của chúng trong cách mặc và trong đời sống văn hóa**, biết phần nào được tư liệu hỗ trợ và phần nào vẫn cần hỏi người làm, người mặc hoặc bảo tàng. Trải nghiệm dẫn người xem từ quan sát hình dáng đến một câu hỏi có căn cứ, thay vì biến mô hình 3D thành lời khẳng định lịch sử.

Dấu hiệu thành công: người xem có thể xoay trang phục, tìm cả mặt trước lẫn mặt sau, đọc được một câu chuyện ngắn ở mỗi điểm, mở ảnh thật và nguồn tương ứng, rồi nói lại được ít nhất một điều đã biết và một điều chưa biết về hiện vật.

## 2. Điều đã chốt và điều đề xuất

### Đã chốt từ phản hồi của chủ dự án

- Dùng **TypeScript + Preact + Three.js + Vite**; mô hình tự dựng, không dựa vào dịch vụ 3D trả phí.
- Bỏ cột điều hướng trái. Bố cục laptop gồm sân 3D rộng và bảng đọc nhanh bên phải; phần đọc sâu là một màn hình riêng.
- Ưu tiên **laptop**. Mobile cần dùng được nhưng chưa đầu tư tương đương desktop.
- Nhấn điểm phải có **chuyển động xoay và tiến gần đúng chi tiết**. Có thể quay lại góc nhìn toàn cảnh.
- **Số điểm không cố định.** Prototype hiện có 5 điểm mặt trước và 3 điểm mặt sau; đó là trạng thái hiện tại, không phải chỉ tiêu nội dung. Chỉ công bố điểm có điều đáng kể và đủ căn cứ; mặt sau vẫn có thể khám phá, với mức độ xác thực được ghi rõ.
- Điểm chạm phải kể **vì sao chi tiết đáng chú ý, nguồn nói gì về vai trò/ý nghĩa và sự tiếp nối**, không chỉ dán nhãn hay tự suy ra nguyên nhân tồn tại của chính hiện vật. Ảnh thật và nguồn được đặt cùng nội dung để đối chiếu.
- **Chạm lần đầu**: thẻ ngắn xuất hiện gần điểm, camera tập trung và bảng phải hiện chuyện/ảnh nhanh. **Chạm lại cùng điểm**: chuyển sang màn hình riêng có mô hình tập trung, câu chuyện nhiều lớp, ảnh, nguồn, giới hạn chứng cứ và ô suy nghĩ.
- **Xưa–nay là thanh kéo toàn cục trên 3D**, tương tự đường chia ở mẫu gốm: màu và phom toàn bộ trang phục đổi theo đường chia. Phía tham chiếu dựa trên ảnh chụp 2014; phía “nay” là cách điệu minh họa. Không nói đây là hai thời điểm của chính chiếc áo bảo tàng. Nội dung xưa–nay tại mỗi điểm chỉ nêu điều nguồn hỗ trợ.
- Màn nối điểm vẫn hiển thị **toàn bộ mô hình 3D**; vòng tròn/chấm sáng chuyển động và các đường nối bám trực tiếp vào điểm trên mô hình, không thêm nút tâm. Ảnh thật và câu hỏi suy ngẫm đi cùng phần đọc.

### Đề xuất trong bản spec này, cần bạn duyệt

- Rà soát lại 8 điểm hiện có theo tiêu chuẩn nguồn và giá trị kể chuyện; có thể gộp, bỏ hoặc thêm điểm. Tiến độ và màn kết lấy từ bộ điểm đã duyệt, không viết cứng số 8 hoặc mốc 5.
- Màn kết mở sau một chặng được biên tập rõ trong hành trình. Đường sáng trên mô hình chỉ nối các điểm đang cùng một mặt nhìn; tránh vẽ đường xuyên qua áo để nối hai mặt.
- Trong màn đọc sâu, thông tin xưa–nay ở **thân áo dài** có thể kể về đa dạng màu sắc trong thực hành dự Katê; **dải thắt chéo** có thể đặt câu hỏi về hoa văn mới trong nghề dệt Mỹ Nghiệp. Đây là thực hành liên quan, không phải lịch sử của chiếc áo/dải trong bảo tàng. Đường chia 3D là thử nghiệm diễn giải, phải luôn gắn nhãn giới hạn.
- Sau phần đối chiếu của mỗi điểm đủ chứng cứ, đặt một câu hỏi mở để người xem tự viết suy nghĩ về sự tiếp nối và đổi mới. Bản đầu đề xuất lưu câu trả lời trên chính trình duyệt, theo từng điểm, có nút xóa; không đăng công khai hoặc gửi về máy chủ.
- Tiến độ đặt gọn trên sân 3D. Điểm chọn trực tiếp trên mô hình; ở bản sau có thể bổ sung cách đến điểm cho bàn phím/WebGL thiếu mà không tạo lại cột điều hướng lớn.
- Tham khảo [Oryzo AI của Lusion](https://lusion.co/projects/oryzo_ai/) ở nhịp chuyển cảnh, sự tập trung vào vật thể và cảm giác chuyển động; thiết kế riêng cho ngữ cảnh di sản, không sao chép đồ họa hoặc buộc trải nghiệm phải nặng như trang tham chiếu.

## 3. Các hướng đã cân nhắc

| Hướng | Được gì | Giới hạn |
| --- | --- | --- |
| Chỉ dùng 3D | Dễ xoay, gắn điểm và dẫn camera | Hình dựng dễ bị hiểu nhầm là hiện vật chính xác; chi tiết vải khó chứng minh |
| Chỉ dùng ảnh | Thấy hiện vật thật trực tiếp | Thiếu góc sau và khó gắn hành trình không gian; các ảnh hiện có không đồng nhất |
| **3D minh họa + ảnh/tư liệu thật** | Vừa có khám phá không gian, vừa kiểm tra được bằng chứng | Phải gắn nhãn rõ phần dựng thử và xuất xứ từng ảnh |

Hướng thứ ba là lựa chọn đang thể hiện trong prototype và được đề xuất cho bản chính thức. 3D giúp **đặt câu hỏi**; ảnh, hồ sơ và lời người trong cộng đồng giúp **kiểm chứng**.

## 4. Luồng người xem

1. **Vào hành trình:** thấy toàn bộ trang phục, chỉ dẫn kéo để xoay, nút Mặt trước/Mặt sau và các điểm trên mô hình. Nhãn “mô hình minh họa” và giới hạn của thanh xưa–nay luôn nhìn thấy.
2. **Chạm lần đầu:** vật thể xoay đến mặt chứa điểm, camera tiến gần. Thẻ ngắn xuất hiện cạnh điểm; bảng phải hiện chuyện/ảnh nhanh và lối mở phần sâu.
3. **Chạm lại cùng điểm:** chuyển sang màn hình riêng, giữ chi tiết ở gần. Người xem cuộn qua câu chuyện, vai trò, sự tiếp nối, đối chiếu có nguồn, giới hạn và ô cảm nhận. Nút quay lại hoặc Escape trở về hành trình. Ảnh được chú thích rõ là ảnh cắt từ hiện vật hay chưa có.
4. **Đổi mặt:** nút Mặt trước/Mặt sau đưa mô hình về góc toàn cảnh tương ứng. Điểm ở mặt khuất không nổi xuyên qua mô hình.
5. **Kết nối:** khi hoàn thành chặng được biên tập, hiện lời mời nối câu chuyện. Màn kết giữ mô hình 3D toàn cảnh, nối trực tiếp các điểm cùng mặt nhìn bằng đường và vòng tròn chuyển động. Phần đọc có đoạn kể tổng hợp, ảnh thật, câu hỏi suy ngẫm và lối tiếp tục khám phá. Tùy chọn giảm chuyển động giữ nội dung và đường nối tĩnh.
6. **Xưa và nay trên mô hình:** thanh kéo hiện ở toàn cảnh và màn sâu, chia hai nhóm 3D khác nhau về màu/phom, áp dụng trên toàn trang phục. Nhãn nói rõ phía “nay” là cách điệu. Ở màn sâu, phần văn bản đổi theo thanh nếu có nguồn cho chi tiết/thực hành liên quan; nơi thiếu nguồn ghi rõ chưa biết, không bịa thay đổi.
7. **Ghi suy nghĩ:** sau khi đọc, người xem có thể trả lời một câu hỏi mở theo từng điểm, chẳng hạn “Điều gì nên được giữ khi cách mặc trang phục thay đổi?”. Có thể bỏ qua, sửa và xóa câu trả lời. Không chấm đúng/sai hoặc gán suy nghĩ của người xem thành phát biểu của cộng đồng Chăm.

## 5. Nội dung của mỗi điểm

Mỗi điểm được công bố phải có các trường biên tập sau; nếu không có căn cứ cho một ý nghĩa cụ thể, ghi rõ điều đó thay vì viết cho đầy thẻ:

| Trường | Câu hỏi nó trả lời |
| --- | --- |
| Quan sát | Ta nhìn thấy gì trong ảnh hoặc mô hình? |
| Câu chuyện | Vì sao nên dừng ở chi tiết này? |
| Vai trò/ý nghĩa và lý do | Nguồn nào giải thích công dụng, bối cảnh hoặc ý nghĩa của thành phần tương ứng? Giải thích ở cấp độ nguồn thật sự hỗ trợ. |
| Xưa–nay (nếu có) | Hai mốc hoặc ngữ cảnh là gì, nguồn nào chứng minh thay đổi ở đúng chi tiết hoặc thực hành liên quan, ý nghĩa nào là lời nguồn và ý nghĩa nào là diễn giải? |
| Tiếp nối | Thành phần hoặc kỹ thuật liên quan còn hiện diện ra sao? |
| Ranh giới | Chưa thể khẳng định điều gì về **chính hiện vật**? |
| Nguồn | Ai công bố, khi nào, liên kết nào, giấy phép ảnh nào? |

Tám điểm **đang có trong prototype để rà soát**, không phải danh sách bắt buộc: khăn đội đầu; dải thắt chéo (*talei kabak*); dải ngang eo (*talei ka-in*); thân áo dài; gấu áo và váy; dải vải sau lưng; lưng áo; lớp váy phía sau. Nội dung không được gán ý nghĩa riêng cho họa tiết cụ thể nếu nguồn chỉ nói về hoa văn Chăm nói chung.

### Quy tắc chứng cứ

- [Ảnh Wikimedia Commons của Daderot](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) chụp hiện vật năm **2014**, giấy phép **CC0**. “1994” nằm trong tên tệp; không tự coi là năm làm áo.
- [Bài VTV về trang phục trong lễ Katê, 2024](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm) mô tả các thành phần và bối cảnh lễ hội. Đây là nguồn về trang phục nói chung, không phải hồ sơ riêng của hiện vật bảo tàng.
- Cũng theo bài VTV, áo dài Chăm nữ trước kia thường được mô tả bằng quy ước trắng/đen, còn hiện nay có nhiều màu sắc cách điệu. Đây là căn cứ ban đầu cho một **chủ đề so sánh xưa–nay về thực hành trang phục**; cần ghi rõ giới hạn phạm vi và kiểm chứng thêm với người trong cộng đồng trước khi phát hành.
- [Bài Tạp chí Văn hóa Nghệ thuật về trang phục trong lễ Katê](https://vanhoanghethuat.vn/doc-dao-trang-phuc-nguoi-cham-trong-le-hoi-kate-77757992.html) cũng nêu thay đổi về màu sắc và trang sức, kèm lời Cả sư chủ trì tháp Pô Klong Garai. Nguồn nói về trang phục dự lễ hội, không mô tả lịch sử riêng của khăn, từng dải thắt hoặc chiếc áo trong bảo tàng.
- [Bài Báo Văn Hóa về dệt Mỹ Nghiệp, 2023](https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html) có lời nghệ nhân về nghề, hoa văn và sản phẩm. Không suy rằng nghệ nhân ở đây đã làm bộ áo trong ảnh.
- Chưa có ảnh mặt sau của **cùng hiện vật**. Ba điểm mặt sau trong mô hình chỉ là diễn giải để đặt câu hỏi; giao diện phải ghi rõ điều đó và không hiển thị ảnh mặt trước như bằng chứng cho cấu tạo phía sau.
- Trước khi phát hành chính thức, nội dung về tên gọi, cách mặc, ý nghĩa chi tiết và hình dựng mặt sau cần được người am hiểu hoặc đại diện cộng đồng Chăm rà soát. Những chỗ chưa xác minh vẫn ghi là chưa biết.

## 6. Khung giao diện và các trạng thái

- **Sân 3D:** trang phục chiếm phần lớn chiều cao nhưng không bị cắt ở góc toàn cảnh. Điểm chạm có vùng nhấn đủ rộng, vị trí bám theo mô hình khi xoay. Có tiến độ, chỉ dẫn, thanh xưa–nay, nhãn xác thực và nút đổi mặt.
- **Bảng phải:** chuyện/ảnh/nguồn ngắn và lời mời chạm lại để đọc sâu. Nội dung dài nằm ở màn riêng.
- **Màn sâu:** sân 3D tập trung vào chi tiết bên trái, bài đọc có lớp thông tin và ảnh/nguồn bên phải, nút quay lại dễ thấy.
- **Thẻ cạnh điểm:** neo theo vị trí điểm sau khi camera dừng, có chuyển động xuất hiện gọn và liên hệ thị giác với chi tiết. Khi chọn điểm khác, thẻ cũ khép lại rồi thẻ mới mở; nhấn Esc hoặc trở về toàn cảnh sẽ đóng thẻ. Bàn phím vẫn đi tới được nội dung và nguồn; giảm chuyển động tắt hiệu ứng không thiết yếu.
- **Thanh xưa–nay:** đổi trực tiếp màu/phom mô hình bằng đường chia, có nhãn hai phía. Người xem luôn thấy dòng giải thích phạm vi; hiệu ứng không được trình bày như lịch sử chính chiếc áo.
- **Ô ghi suy nghĩ:** đặt sau phần đối chiếu tại điểm; gợi ý bằng câu hỏi mở, cho phép bỏ qua. Lưu cục bộ theo định danh điểm và có nút sửa/xóa; nói rõ với người xem dữ liệu chỉ nằm trong trình duyệt này. Nếu lưu cục bộ không khả dụng, vẫn cho phép nhập và sao chép nội dung trong phiên hiện tại.
- **Đang chuyển camera:** chuyển động có điểm bắt đầu/kết thúc rõ; không làm người xem mất điểm đã chọn. Nhấn điểm khác giữa chừng chuyển mượt sang mục tiêu mới.
- **Thiếu ảnh:** giữ nội dung và liên kết tới nguồn, hiển thị lý do không có ảnh. Không dùng ảnh khác mà không ghi nhãn.
- **Không có WebGL:** hiện ảnh hiện vật và danh sách điểm để người xem vẫn đọc được nội dung; không để vùng giữa trống hoặc lỗi toàn trang.
- **Giảm chuyển động:** ngừng vòng sáng và chuyển động lặp; chuyển điểm nhanh, không gây mất định hướng.

## 7. Kiến trúc triển khai dự kiến

Ứng dụng vẫn dùng Vite, Preact, TypeScript và Three.js. Khi chuyển từ prototype sang bản chính thức, tách theo trách nhiệm thay vì dồn logic trong `main.tsx`:

- `features/cham/content`: dữ liệu điểm, nguồn, nhãn chứng cứ, cặp xưa–nay tùy chọn và câu hỏi suy ngẫm; được kiểm tra cấu trúc khi tải.
- `features/cham/scene`: mô hình, camera, phép chiếu điểm, trạng thái WebGL.
- `features/cham/ui`: thẻ cạnh điểm, bảng đọc nhanh, màn sâu, chuyển mặt, màn kết, thanh xưa–nay và ô ghi suy nghĩ.
- `shared`: thành phần giao diện và kiểu dữ liệu dùng lại cho các hành trình sau.

Dữ liệu văn hóa không cứng trong thuật toán camera. Mỗi điểm có định danh, tọa độ 3D, mặt nhìn, góc và mức zoom mong muốn; số điểm, thứ tự, tiến độ và điều kiện mở chặng được suy ra từ dữ liệu đã duyệt, không cứng theo prototype. Camera có cơ chế quay về toàn cảnh. Thuật toán dựng lưới `garment.js` hiện còn là mã JavaScript từ prototype; cần chuyển sang TypeScript có kiểu dữ liệu rõ khi hoàn thiện.

## 8. Ngoài phạm vi bản đầu

- Phục dựng 3D chính xác hiện vật, mô phỏng chất liệu có giá trị giám định, hoặc khẳng định lịch sử thay đổi của chính chiếc áo.
- Đầu tư hình ảnh và tương tác mobile ngang mức laptop.
- Các hành trình Apsara, Mỹ Sơn, gốm; chỉ chuẩn bị cấu trúc để thêm sau.
- Tài khoản, gửi cảm nhận công khai, kiểm duyệt và cộng đồng đóng góp. Ô ghi suy nghĩ cá nhân trên trình duyệt vẫn thuộc bản đầu.
- Tự động tạo “ảnh mặt sau” hoặc giải thích biểu tượng hoa văn bằng AI như thể đó là nguồn tư liệu.

## 9. Tiêu chí nghiệm thu

1. Ở chiều rộng laptop **1024–1600 px**, sân 3D và bảng đọc nhanh cùng nhìn thấy, không tràn ngang; màn sâu có bố cục riêng. Độ phóng to trình duyệt thông thường không cắt mất nội dung chính.
2. Số điểm lấy từ bộ nội dung được duyệt, không có hạn mức bắt buộc; mọi điểm xuất bản đều có giá trị kể chuyện, nguồn hỗ trợ và nhãn giới hạn chứng cứ. Có thể đổi mặt và đến mọi điểm trên mô hình hoặc đường truy cập thay thế.
3. Chạm lần đầu vào điểm khiến mô hình xoay/tiến gần, hiện thẻ và ảnh; chạm lần hai vào cùng điểm mở màn sâu; quay lại giữ ngữ cảnh. Có thể về toàn cảnh.
4. Điểm mặt khuất không nổi xuyên qua mô hình. Khi xoay, vị trí nút bám theo chi tiết tương ứng.
5. Ảnh cắt từ hiện vật được ghi “cắt từ cùng một ảnh”; điểm mặt sau ghi rõ nếu thiếu ảnh của cùng hiện vật và không dùng ảnh trước để minh họa cấu tạo sau.
6. Mỗi điểm có câu chuyện, vai trò/ý nghĩa và lý do được gắn nguồn, sự tiếp nối và điều chưa biết; thẻ ngắn gần điểm, bài đọc đầy đủ trong màn sâu. Không có khẳng định nguồn không hỗ trợ.
7. Màn kết giữ mô hình 3D toàn cảnh, nối các điểm ngay trên cùng mặt nhìn, không có nút tâm, vẫn đọc được khi giảm chuyển động.
8. Trường hợp ảnh không tải hoặc WebGL không chạy vẫn cho người xem đọc nội dung và mở nguồn.
9. Chạy `npm run build` thành công; kiểm tra trực tiếp trên laptop với chuột và bàn phím trước khi nói tính năng hoàn tất.
10. Thanh kéo toàn cục đổi hai cách thể hiện của toàn bộ mô hình 3D trên cả hai mặt, đường chia bám đúng vị trí kéo. Nhãn chỉ rõ phía cách điệu là đề xuất. Trong màn sâu, nội dung đổi theo thanh chỉ khi có nguồn đúng phạm vi; điểm thiếu bằng chứng ghi chưa biết.
11. Sau khi đọc mỗi điểm, người xem có thể nhập, sửa, bỏ qua hoặc xóa suy nghĩ riêng. Dữ liệu không rời trình duyệt trong bản đầu; giao diện giải thích rõ điều đó và không hiện câu trả lời của người khác như lời chứng thực.

## 10. Quyết định còn mở để bạn phản hồi

1. **Màn kết:** nên mở sau chặng khám phá nào và tóm lược theo mặt nhìn hay theo chủ đề? Số điểm cụ thể sẽ theo bộ nội dung được duyệt.
2. **Xưa và nay:** ngoài màu sắc áo dài trong bối cảnh lễ Katê và hoa văn dệt Mỹ Nghiệp ở cấp nghề, còn điểm nào có cặp tư liệu đủ mạnh? Cần rà nguồn và quyền dùng ảnh trước khi thêm khẳng định cho từng chi tiết.

Ô ghi suy nghĩ cá nhân đã được chủ dự án yêu cầu; cách lưu cục bộ là đề xuất triển khai bản đầu. Khi các quyết định biên tập và tư liệu còn mở được chốt, tài liệu sẽ chuyển từ **bản nháp** sang **spec được duyệt**; lúc đó mới lập kế hoạch triển khai chi tiết.
