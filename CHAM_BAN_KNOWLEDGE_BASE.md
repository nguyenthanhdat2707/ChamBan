# Chạm Bản — Knowledge base bàn giao cho Codex

_Cập nhật: 03/11/2026. Tài liệu này ghi lại quyết định sản phẩm và trạng thái prototype trong workspace. Khi có mâu thuẫn, kiểm tra mã hiện tại và trao đổi lại với chủ dự án._

## 1. Tóm tắt một phút

**Chạm Bản** là trải nghiệm khám phá hành trình của văn hóa từ quá khứ đến hiện tại qua một vật thể hoặc địa điểm. Người xem **tò mò → xoay và chạm vào 5 dấu vết → nghe câu chuyện và đối chiếu xưa–nay → thấy 5 dấu vết nối lại → suy ngẫm và viết cảm nhận**. Đây không phải một thư viện thông tin lịch sử đơn thuần.

Hướng kỹ thuật vừa được chủ dự án chọn để tiếp tục: **phát triển 3D tự viết từ bản dựng hiện có**. Thử nghiệm nhúng Sketchfab trong bản mới nhất không đạt trải nghiệm mong muốn. Không coi phần Sketchfab là giải pháp chính cho MVP. Chưa có lệnh xóa phần này khỏi mã; cần xử lý có chủ đích ở lượt triển khai tiếp theo.

## 2. Những điều đã chốt về trải nghiệm

1. Giữ **bốn hành trình** trong bản thử: trang phục Chăm, hình tượng Apsara trong nghệ thuật Chăm, Thánh địa Mỹ Sơn, và **“Dòng Nối trên gốm” là truyện giả lập**. Gốm là vật liệu thử tương tác, không gán nó cho một cộng đồng có thật.
2. Mô hình ở bên trái phải **xoay được**. Có **5 điểm quanh vật thể**; nhấn vào điểm khiến camera tiến gần, mở popup tại vật thể và nội dung ở bảng bên phải.
3. Nội dung từng điểm cần **câu chuyện dẫn dắt**, rồi đến thông tin xưa–nay, điều đã biết/chưa biết và câu hỏi mở. Không chỉ là vài nhãn ngắn hoặc bảng thông tin khô.
4. Thanh **kéo xưa–nay** phải cho thấy sự đổi khác trên **cùng một chủ thể/mô hình**, không ghép hai ảnh không liên quan. Thanh này vẫn phải có trong **màn kết**.
5. Sau điểm thứ năm cần một **kết cục có cảm xúc**: popup toàn màn hình, trái là mô hình và **5 điểm nối trực tiếp với nhau** (không có nút trung tâm); phải là nền xanh tối có những vòng tròn chuyển động, một đoạn kết kể chuyện riêng cho chủ đề, mục xem lại 5 dấu vết và ô viết cảm nhận.
6. Giao diện tiếng Việt, đẹp, responsive, animation nhẹ. Người dùng thích cảm giác của bản gốm đầu và của hiệu ứng nhấn 5 điểm; các bản thay bằng ảnh phẳng hoặc hoạt họa đơn giản đã không đáp ứng mong đợi.
7. Cảm nhận trong prototype chỉ lưu cục bộ trên thiết bị. Chức năng gửi, kiểm duyệt và đọc đóng góp cộng đồng là định hướng sản phẩm, **chưa được triển khai**.

## 3. Ranh giới nội dung văn hóa

- **Tư liệu lịch sử**, **diễn giải của nhóm làm sản phẩm** và **sáng tạo hiện đại** phải được gắn nhãn khác nhau.
- Không gọi một tiết mục Apsara ngày nay là bản phục dựng nguyên gốc nếu không có chứng cứ.
- Không mặc định cái nay tiến bộ hơn cái xưa; không tự kết luận một thay đổi là đúng, sai hay làm mất bản sắc.
- Ưu tiên tư liệu và tiếng nói được dẫn nguồn từ nghệ nhân, nhà nghiên cứu và cộng đồng Chăm. **Không tạo trích dẫn hoặc nhân vật có vẻ là người thật** nếu không có nguồn xác minh.
- Mô hình dựng thử hiện nay **không phải bản quét hiện vật**, và các lớp xưa–nay trên mô hình chủ yếu là cách minh họa ý tưởng. Không dùng chúng như chứng cứ rằng một hiện vật cụ thể đã biến đổi đúng như vậy.
- Các điểm nhìn trên mô hình Sketchfab thật **chưa được hiệu chỉnh tọa độ**. Không gắn điểm vào chi tiết thực khi chưa đối chiếu trực tiếp.

## 4. Các file hiện có

| File | Vai trò | Trạng thái |
| --- | --- | --- |
| `cham-ban-3d-vat-the.html` | Bản đang phát triển: bốn hành trình, canvas 3D tự viết, 5 điểm, bảng kể chuyện, thanh xưa–nay, màn kết và thử nghiệm Sketchfab cho trang phục | **Điểm bắt đầu cho Codex**; cần kiểm tra trực quan trong trình duyệt |
| `cham-ban-gom-3d.html` | Bản gốm “Dòng Nối” trước đây, được người dùng thích cảm giác 3D và tương tác | **Giữ làm đối chiếu**, không xóa |
| `cham-ban-trang-phuc-cham.html` | Bản trang phục Chăm đầu, có nền kết thúc và quầng tròn | **Giữ làm tham chiếu thị giác** |
| `cham-ban-hanh-trinh-3d.html` | Bản ba hành trình trước lần chỉnh mới | Bản tham chiếu cũ, không phải file đang cập nhật |
| `cham-ban-showcase.html` | Prototype tấm vải ban đầu | **Giữ để test**, không xóa |

Hiện chưa có framework, build pipeline, test suite hoặc thư mục `docs/` trong workspace. Các prototype là file HTML/CSS/JavaScript độc lập; thay đổi file đang mở cần người dùng tải lại tab. Có hai tab trình duyệt từng được mở: bản cũ `cham-ban-hanh-trinh-3d.html` và bản mới `cham-ban-3d-vat-the.html`.

## 5. Kiến trúc của bản đang phát triển

- Canvas tự vẽ các tam giác từ các hàm tạo hình (`clothingMesh`, `apsaraMesh`, `mysonMesh`, `potteryMesh`), rồi xoay, chiếu phối cảnh, sắp theo độ sâu và tô sáng đơn giản qua `frame`, `rotate`, `project`, `drawMesh`.
- Dữ liệu chủ đề nằm trong `subjects`: nhãn, lời dẫn, 5 điểm `spots`, tọa độ `anchors`, câu kết và câu hỏi. `storyBeats` có hai đoạn kể cho mỗi điểm; `finaleStories` có đoạn kết riêng cho mỗi chủ đề.
- `focus` tiến camera và bật popup; `details` đưa câu chuyện, thẻ xưa–nay và gợi ý suy ngẫm vào bảng bên phải. `drawEnding` nối 5 điểm thành vòng; `finish` mở màn kết. `finaleSlider` đồng bộ với `timeSlider` của bản dựng.
- Với trang phục, mô hình 3D luôn giữ nguyên hình dáng và màu của bản minh họa hiện vật. Thanh bên dưới chuyển trọng tâm giữa ảnh hiện vật (tên tệp ghi 1994, ảnh chụp 2014) và bài báo năm 2023 về nghề dệt Mỹ Nghiệp; hai nguồn không chứng minh sự biến đổi của cùng chiếc áo. Các hành trình khác vẫn vẽ hai biến thể hình khối và dùng vùng cắt canvas để so sánh. Chưa có texture/ảnh hiện vật thật trên bề mặt 3D.
- Sketchfab là một chế độ riêng chỉ cho trang phục Chăm. File tải Viewer API khi người dùng bấm xem. Các điểm thật được để trống cho đến khi dùng chế độ hiệu chỉnh; dữ liệu lưu `localStorage`, có nút xuất JSON. Chưa có xác nhận rằng viewer hoạt động ổn trong trình duyệt người dùng.
- Cảm nhận được lưu ở `localStorage` theo hành trình. Không có backend hoặc kiểm duyệt.

### Giới hạn kỹ thuật đã thấy

- Các vật thể hiện là **dựng khối tượng trưng**. Phối cảnh và xoay là 3D tính toán thật, nhưng hình dáng, chất liệu, nếp vải và chi tiết điêu khắc chưa đủ thuyết phục về mặt hiện vật.
- Tọa độ điểm của bản dựng được đặt thủ công. `focus` hiện dùng một góc yaw chung thay vì tính góc camera tối ưu cho từng điểm; hiệu ứng “tiến vào đúng chi tiết” cần cải thiện.
- Canvas dùng cách vẽ tam giác và sắp thứ tự theo độ sâu đơn giản; các mặt giao nhau hoặc hình khối phức tạp có thể hiển thị sai.
- Màn kết dùng bản dựng canvas, kể cả nếu người dùng vừa ở chế độ Sketchfab. Nhãn hiện tại đã nói đây là bản dựng thử.
- Ảnh tư liệu trong một số thẻ nguồn tải qua mạng. Kiểm tra lại đường dẫn, giấy phép và mức phù hợp của từng ảnh trước khi phát hành.
- Không thể xác nhận giao diện `file://` bằng công cụ xem trình duyệt trong lượt trước do chính sách URL của công cụ. Các lần kiểm tra đã chạy là kiểm tra cú pháp JavaScript, cấu trúc HTML và khởi động mã trong môi trường mô phỏng; **chưa thay cho kiểm thử thị giác trực tiếp**.

## 6. Nguồn và mức tin cậy

| Mục | Hiện có | Việc còn làm |
| --- | --- | --- |
| Trang phục Chăm | [Ảnh hiện vật trên Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) và [bài Báo Văn Hóa ngày 02/11/2023 về nghề dệt Mỹ Nghiệp](https://baovanhoa.vn/van-hoa-du-lich-dan-toc-thieu-so/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html) | Không suy từ hai nguồn khác đối tượng ra thay đổi màu, dáng hoặc hoa văn của cùng chiếc áo; mô hình và mặt sau vẫn là minh họa cần đối chiếu |
| Apsara | Bản mới có ảnh tham chiếu phù điêu Trà Kiệu qua Wikimedia Commons và nội dung phân biệt điêu khắc cổ với diễn giải sân khấu | Bổ sung nguồn cho từng diễn giải; không suy từ một tư thế tạc đá ra cả vũ đạo lịch sử |
| Mỹ Sơn | Bản mới có ảnh Wikimedia; lời kể đang nhắc UNESCO | Bổ sung trích dẫn trực tiếp tới hồ sơ UNESCO và hồ sơ bảo tồn khi dùng cho bản công khai |
| Gốm “Dòng Nối” | **Toàn bộ hiện vật, họa tiết và nhân vật là giả lập** | Giữ nhãn giả lập nổi bật; không chuyển thành mô tả một làng nghề/dân tộc có thật |
| Sketchfab | [Mô hình “4_ Y phục nữ dân tộc Chăm”](https://sketchfab.com/3d-models/4--y-phuc-nu-dan-toc-cham-a592b4614b3f47b69bd0d03c00756fd9), tài khoản Di sản văn hóa Việt Nam (@dd.design); [Viewer API](https://sketchfab.com/developers/viewer) | Đây là nguồn thử tích hợp, **không phải bằng chứng về quyền tái sử dụng ngoài trình xem hoặc độ chính xác của nội dung** |

**Nguyên tắc:** câu nào chưa có nguồn thì ghi rõ “cần xác minh”, “diễn giải” hoặc “giả lập”. Dữ liệu trong mã hiện tại là prototype biên tập, chưa phải knowledge base lịch sử đã thẩm định.

## 7. Hướng triển khai tiếp theo cho Codex

### Mục tiêu của lượt kỹ thuật kế tiếp

Làm **một vật thể 3D tự viết đủ thuyết phục** và dùng được trọn hành trình 5 dấu vết. Giữ trải nghiệm xưa–nay, popup điểm và màn kết. Không đặt kỳ vọng “bản quét hiện vật” khi chưa có tài sản 3D và quyền dùng rõ ràng.

### Thứ tự đề xuất

1. Chốt một vật thể thử kỹ thuật. **Gốm giả lập** dễ kiểm tra chất lượng hình khối, chất liệu và chuyển động. **Trang phục Chăm** gần mục tiêu sản phẩm hơn nhưng cần tham chiếu văn hóa và tạo hình chặt hơn. Đây là quyết định còn mở.
2. Nâng phần tạo hình: tỷ lệ, silhouette, mặt trong/ngoài, ánh sáng, chất liệu và họa tiết trên **cùng vật thể**. Đánh giá bằng ảnh chụp ở nhiều góc và trên mobile.
3. Tính camera riêng cho từng anchor, bảo đảm nhấn một điểm thật sự đưa chi tiết đó vào khung hình. Giữ popup và bảng kể chuyện đồng bộ.
4. Giữ thanh xưa–nay trong cảnh chính và màn kết; nêu rõ phần nào là minh họa, phần nào có tư liệu hỗ trợ.
5. Làm màn kết 5 điểm nối trực tiếp, nền vòng tròn chuyển động, đoạn kết riêng, mục nhớ lại 5 điểm và phản hồi cục bộ.
6. Quyết định rõ số phận chế độ Sketchfab: gỡ khỏi giao diện chính hoặc đưa thành trang tham chiếu riêng. Tránh để hai chế độ gây hiểu rằng mô hình thật có lớp xưa–nay mà nó không có.
7. Sau khi trải nghiệm ổn mới nhân cơ chế sang Apsara, Mỹ Sơn và trang phục; không sao chép các khẳng định văn hóa giữa chủ đề.

### Điều kiện chấp nhận nên dùng

- Người xem xoay vật thể mượt bằng chuột và cảm ứng; không mất điểm khi đổi góc.
- Cả 5 điểm có góc nhìn riêng, animation tiến gần, popup và nội dung câu chuyện bên phải.
- Kéo xưa–nay ở cảnh chính **và màn kết**, vẫn nhìn cùng một chủ thể với các chi tiết có quan hệ rõ ràng.
- Sau đủ 5 điểm, màn kết nối **đúng 5 điểm, không có nút trung tâm**; có đoạn kể, xem lại dấu vết và ô viết cảm nhận.
- Mô hình và ảnh được gắn nhãn đúng mức độ xác thực; bản gốm được đánh dấu giả lập.
- Chạy ổn ở màn hình desktop và mobile; có hỗ trợ giảm chuyển động.
- Các file tham chiếu cũ vẫn còn nguyên. Trước khi tuyên bố hoàn thành, kiểm tra trực quan file mới và chức năng tương tác thực tế.

## 8. Các quyết định còn mở

1. Vật thể nào là **MVP văn hóa đầu tiên**: trang phục Chăm, Apsara hay Mỹ Sơn? Gốm chỉ nên là bài thử kỹ thuật nếu mục tiêu là một cộng đồng cụ thể.
2. Mức độ hiện thực mong muốn: tạo hình có chủ đích nhưng rõ là minh họa, hay mô hình gần hiện vật thật? Phương án thứ hai cần tư liệu nhiều góc hoặc tài sản 3D được cấp quyền.
3. 5 điểm nào trên hiện vật/di tích được nguồn xác thực hỗ trợ? Nội dung hiện tại là cấu trúc kể chuyện, chưa phải danh mục chi tiết đã được cộng đồng thẩm định.
4. Cơ chế cộng đồng: ai kiểm duyệt cảm nhận và nội dung của người đóng góp? Chưa cần backend cho bản thử cục bộ.

## 9. Prompt ngắn để bắt đầu lượt Codex mới

> Đọc `CHAM_BAN_KNOWLEDGE_BASE.md`, `AGENTS.md` và các file HTML liên quan. Dùng `cham-ban-3d-vat-the.html` làm nền, giữ nguyên các bản thử cũ. Ưu tiên 3D tự viết; kiểm tra trực quan và cải thiện một vật thể trước, tập trung vào tạo hình, camera riêng cho 5 điểm, thanh xưa–nay và màn kết. Giữ ranh giới tư liệu/diễn giải/giả lập; không tự gán chi tiết lịch sử. Báo cáo rõ điều đã kiểm chứng và điều còn là bản dựng thử.
