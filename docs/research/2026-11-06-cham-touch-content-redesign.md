# Chạm Bản — thiết kế lại toàn bộ nội dung feature Chạm / chương Chăm

**Bản thảo để chủ dự án duyệt · 06/11/2026.** Đây là nội dung và quy tắc hiển thị, **chưa thay mã đang chạy**. Phạm vi gồm bốn lát cắt trang phục, phù điêu Apsara Trà Kiệu, nghề gốm Bàu Trúc và tháp C1 ở Mỹ Sơn. Không bao gồm Laboratory hoặc góp chuyện.

## 1. Chẩn đoán từ UI và dữ liệu hiện tại

Trong `ChamExperience.tsx`, lần chạm đầu mở thẻ cạnh điểm và sidebar chứa `story`, `meaning`, `discovery`, `eraNote`, `boundary`, ảnh, nguồn. `DetailExperience.tsx` tiếp tục lặp `story`, `discovery`, `meaning`, `eraNote`, ảnh, nguồn. Ở ba lát cắt còn lại, `JourneyExperience.tsx` lặp `observe`, `reveal`, `meaning`, `reason`, `boundary` giữa sidebar và màn sâu. Điều này giải thích cảm giác đọc nhiều mà hiểu thêm ít.

`ChapterNarrative.tsx` mở một truyện theo thứ tự, trong khi các điểm có thể chạm tự do. Chạm điểm còn tự nhảy tới cảnh truyện liên quan. Hai cách dẫn đang cạnh tranh: người xem tưởng phải theo truyện, dù UI hứa cho họ tự khám phá. Các nhãn “vai trò/ý nghĩa”, “vì sao chi tiết ở đây”, “điều chưa thể kết luận” xuất hiện ở mọi điểm kể cả khi chỉ có một ý nhỏ, khiến nội dung bị kéo dài theo ô giao diện.

Mục tiêu mới: mỗi điểm chạm đem lại **một phát hiện không thể thay bằng chú thích ảnh**. Mỗi lớp mở thêm đúng một thứ: **thấy → hiểu → kiểm chứng/đào sâu**. Không cố định số điểm. Những phần thiếu tư liệu trở thành nhãn giới hạn ngắn, không bị nhân thành nhiều chuyện giống nhau.

## 2. Trạng thái hiển thị chung

| Lúc nào | Trên mô hình/ảnh | Sidebar bên phải | Mục đích |
| --- | --- | --- | --- |
| Vào một lát cắt | Toàn vật thể, nhãn “3D minh họa/diễn giải”, các điểm có chứng cứ; có thể xoay | 1 câu hỏi trung tâm, 2–3 câu hướng mắt nhìn, danh sách điểm để chọn tự do, ảnh gốc và chú thích xuất xứ gọn | Cho người xem biết đang nhìn vật gì và tự chọn nơi bắt đầu |
| Chạm điểm **lần 1** | Camera tiến gần; thẻ cạnh điểm gồm **tên + một câu gợi nhìn**; không chép toàn bộ sidebar | Ảnh/crop đúng chi tiết, **một phát hiện 35–60 từ**, nguồn trực tiếp, nút “Xem vì sao” hoặc “Xem cách làm” | Trả công cho cú chạm đầu bằng một thông tin cụ thể |
| Chạm lại **cùng điểm** hoặc bấm nút | Màn đọc sâu riêng, mô hình vẫn có góc nhìn chi tiết | 80–130 từ bổ sung lớp chưa có ở lần 1: quan hệ giữa các chi tiết, kỹ thuật, hồ sơ hoặc so sánh; ảnh/phim đúng phạm vi; một nhãn giới hạn và nguồn; câu hỏi mở nếu có | Cho lý do thật để đọc tiếp, không lặp tóm tắt |
| Quay lại | Giữ đúng góc và điểm đang chọn | Vẫn giữ bảng nhanh của điểm đó; có thể sang bất kỳ điểm nào | Không mất ngữ cảnh |
| Đổi điểm | Camera sang điểm mới | Bảng nhanh mới thay bảng cũ | Mỗi điểm độc lập, không bắt đọc theo thứ tự |
| Xem kết lát cắt | Toàn vật thể; các điểm đã xem có thể mở lại | 2–3 điều cụ thể đã biết, một chỗ cần nguồn thêm, link ảnh/hồ sơ, một câu hỏi suy ngẫm tùy chọn | Giúp nhớ chứ không tóm lại mọi đoạn |

**Truyện dẫn hiện tại:** chuyển thành lối “Đi theo tuyến gợi ý” tùy chọn. Không tự đổi cảnh truyện khi chạm điểm. Nếu giữ tình huống hư cấu như “bạn viết tấm nhãn”, đặt nhãn **Tình huống hư cấu do Chạm Bản viết**; không để lời nhân vật thay chứng cứ. Điều này là đề xuất thay đổi hành vi UI, chưa triển khai.

**Audio:** đọc cùng bản chữ đã duyệt, không thêm dữ kiện hoặc lời nhân chứng mới. **Nguồn:** đặt ngay sau phát hiện ở sidebar; màn sâu có liên kết đầy đủ. **Ô suy nghĩ:** chỉ ở kết lát cắt hoặc điểm có câu hỏi thật sự mở; không đặt một ô ở mọi nút theo công thức. **Tiến độ:** đếm điểm đọc sâu, nhưng không khóa kết hoặc điểm khác. **Fallback WebGL/ảnh:** dùng cùng bản chữ, danh sách điểm và link nguồn; không có nội dung chỉ hiểu được khi xoay 3D.

## 3. Trang phục Chăm — ảnh hiện vật trưng bày

### Khi vào lát cắt

- **Tiêu đề sidebar:** “Một bộ đồ có mấy phần?”
- **Lời mở sidebar:** “Ảnh chụp tại Bảo tàng Phụ nữ Việt Nam năm 2014 cho thấy một bộ trang phục trên ma-nơ-canh: áo xanh, khăn cam và hai đường vải đỏ. Mô hình giúp bạn xoay và tiến gần; ảnh thật là chỗ kiểm tra điều mắt thấy. Chọn một chi tiết bất kỳ.” [G1]
- **Dòng dưới mô hình:** “3D diễn giải từ ảnh mặt trước; cấu tạo mặt sau chưa được kiểm chứng.”
- **Danh sách điểm:** “Hai dải đỏ” · “Thân áo xanh” · “Lớp vải dưới gấu”. Khăn cam là chú giải ảnh ngắn; mặt sau có thẻ giới hạn khi xoay, chưa là điểm đọc sâu.

### Điểm TP-01 — Hai dải đỏ (neo ở dải chéo qua ngực)

- **Thẻ cạnh điểm, lần 1:** “Hai đường đỏ, hai cách đặt trên người.”
- **Sidebar, lần 1:** **“Đây không chỉ là hoa văn trên áo.”** Trong ảnh, một dải đỏ đi chéo từ vai qua ngực; một dải khác nằm ngang eo. [G1] Bài viết về trang phục dự Katê gọi hai loại dải này là *talei kabak* và *talei ka-in*. [G2] Tên gọi giúp phân biệt cách đặt chúng; chưa xác nhận tên hồ sơ của chính hai dải đang trưng bày.
- **Ảnh sidebar:** crop đúng cả ngực và eo của ảnh bảo tàng; nhãn “cắt từ một ảnh chụp năm 2014”.
- **Nút sang màn sâu:** “Ai làm ra hoa văn trên dải?”
- **Màn sâu, không lặp sidebar:** “Hoa văn trên dải khiến mắt dừng lại, nhưng một bức ảnh thành phẩm không cho thấy việc dệt. Trong bài viết về Mỹ Nghiệp, nghệ nhân Kiều Thị Mỹ Thuận nói dệt hoa văn cổ là công đoạn khó, cần luyện lâu dài. [G3] Lời ấy giúp ta nhìn kỹ năng phía sau **nghề dệt hiện nay**, không cho phép gán dải vải trong bảo tàng cho làng Mỹ Nghiệp. Chưa có hồ sơ nêu người dệt, kỹ thuật hoặc ý nghĩa riêng của các hình trên hai dải này. Muốn kể phần ấy, phải hỏi người làm/người mặc hoặc tìm hồ sơ hiện vật.”
- **Nhãn nguồn/giới hạn ở màn sâu:** “VTV: tên loại dải trong trang phục dự Katê. Báo Văn Hóa: lời người dệt Mỹ Nghiệp. Hai nguồn không xác nhận xuất xứ của dải trong ảnh.” [G2, G3]
- **Câu hỏi tùy chọn:** “Bạn muốn hỏi người dệt điều gì để hiểu một đường hoa văn được chọn và làm ra?”

### Điểm TP-02 — Thân áo xanh

- **Thẻ cạnh điểm:** “Chiếc áo xanh này không phải ‘bản xưa’ của ảnh áo đỏ.”
- **Sidebar, lần 1:** **“Hai ảnh không kể một lần thay áo.”** Ảnh bảo tàng chụp bộ đồ trưng bày năm 2014; ảnh Katê năm 2020 chụp người trong trang phục biểu diễn. [G1, G4] Chúng là hai đối tượng ở hai ngữ cảnh. Thanh kéo đổi **cách thể hiện trên mô hình**, không tái hiện một quá trình biến đổi của chiếc áo xanh.
- **Ảnh sidebar:** hiện ảnh bảo tàng; ảnh Katê chỉ hiện khi người xem chọn “Đối chiếu ảnh”, với credit và bối cảnh ngay dưới.
- **Nút sang màn sâu:** “Vậy nguồn nói điều gì đã thay đổi?”
- **Màn sâu:** “Bài VTV và Tạp chí Văn hóa Nghệ thuật mô tả áo dài phụ nữ dự Katê hiện có màu sắc đa dạng hơn cách mô tả trắng/đen trước kia. [G5] Đó là nhận định về **thực hành trang phục trong lễ hội**, không phải lịch sử chiếc áo xanh trên ma-nơ-canh. Đặt hai ảnh cạnh nhau vẫn có ích nếu ta giữ đúng phạm vi: chúng cho thấy những lựa chọn màu trong hai bối cảnh được ghi lại. Chúng chưa cho biết ai chọn màu áo xanh, bộ đồ được làm năm nào hay người nào từng mặc nó.”
- **Nhãn thanh kéo luôn hiện:** “Trái: gợi từ ảnh hiện vật 2014 · Phải: minh họa màu gợi từ ảnh Katê 2020 · Không phải trước/sau của cùng bộ đồ.”
- **Câu hỏi tùy chọn:** “Nếu được hỏi người mặc, bạn muốn biết điều gì về cách họ chọn màu trang phục?”

### Điểm TP-03 — Lớp vải dưới gấu

- **Thẻ cạnh điểm:** “Nhìn dưới gấu áo: bộ đồ chưa kết thúc ở đây.”
- **Sidebar, lần 1:** **“Có thêm một lớp vải.”** Ảnh cho thấy một lớp vải có hoa văn lộ ra dưới áo xanh. [G1] Nguồn về trang phục dự Katê mô tả váy mặc cùng áo dài. [G2] Vì vậy gọi cả bộ đồ là “chiếc áo” sẽ làm mất một thành phần của cách mặc.
- **Ảnh sidebar:** crop gấu áo và lớp vải; link mở ảnh nguyên khung.
- **Nút sang màn sâu:** “Ảnh còn thiếu góc nhìn nào?”
- **Màn sâu:** “Từ ảnh chính diện, ta thấy ranh giới giữa hai lớp vải nhưng không thấy cách lớp dưới được quấn, buộc hoặc chuyển động khi người mặc bước đi. [G1] Bài viết về trang phục dự Katê cho biết áo dài thường đi cùng váy; nó không mô tả cấu tạo của chính lớp vải trong ảnh bảo tàng. [G2] Một ảnh mặt sau hoặc mô tả hiện vật có thể trả lời nhiều hơn. Mô hình 3D hiện chỉ nối tiếp phần khuất bằng hình dung của nhóm, nên không dùng nó làm câu trả lời.”
- **Nhãn giới hạn:** “Nhìn được lớp vải; chưa xác định cấu tạo và tên gọi theo hồ sơ của hiện vật.”

### Mặt sau và kết lát cắt

- **Khi xoay ra sau:** thẻ nhỏ “Bạn đang xem phần 3D diễn giải. Ảnh hiện vật hiện có chỉ ghi mặt trước; đường may và đường đi của dải phía sau chưa được xác minh.” Không gắn ba hotspot giả định lên mặt sau. [G1]
- **Kết sidebar:** “Bạn có thể chỉ ra hai dải vải và lớp vải dưới gấu; nguồn về Katê cho biết tên loại dải và cách phối áo–váy. Ảnh 2020 cho một bối cảnh trang phục khác, còn lời người dệt Mỹ Nghiệp cho thấy kỹ năng đang được thực hành. Chúng ta vẫn chưa có hồ sơ về người làm, người mặc hoặc mặt sau của chính bộ đồ trưng bày.”
- **Ô suy nghĩ:** “Nếu viết chú giải cho ảnh này, bạn sẽ ghi điều gì chắc chắn và để lại câu hỏi nào?”

## 4. Phù điêu Apsara Trà Kiệu — một tác phẩm, hai mặt

### Khi vào lát cắt

- **Tiêu đề sidebar:** “Bạn thấy một người múa hay một cảnh có nhiều người?”
- **Lời mở:** “Trên mỗi mặt khối sa thạch, hồ sơ Cục Di sản văn hóa ghi một Apsara và một nhạc công. [A1] Hãy nhìn một mặt trước, rồi đi vòng sang mặt kia. Ảnh chụp là chứng cứ về hình chạm; độ nổi của mô hình 3D là diễn giải.”
- **Dòng dưới mô hình:** “Phù điêu Apsara Trà Kiệu · Bảo tàng Điêu khắc Chăm Đà Nẵng · mô hình không phải bản quét.” [A1]
- **Danh sách điểm:** “Dáng Apsara” · “Người bên cạnh” · “Mặt còn lại”. Tóc, trang sức và nền cánh sen ở dạng chú giải ảnh có thể mở từ màn sâu; chưa là bài riêng vì nội dung hiện tại chủ yếu liệt kê hình.

### Điểm PD-01 — Dáng Apsara

- **Thẻ cạnh điểm:** “Đường cong nào khiến bạn đọc ra một động tác?”
- **Sidebar, lần 1:** **“Đá giữ một tư thế.”** Trong ảnh, một tay Apsara đưa lên gần đầu, thân nghiêng và chân gập. [A2] Hồ sơ Cục Di sản văn hóa xác định các Apsara trên phù điêu ở tư thế múa. [A1] Ta nhìn được một dáng được chạm nổi, chưa nhìn được những động tác trước và sau nó.
- **Ảnh sidebar:** crop bao trọn thân người, không chỉ khuôn mặt; có nút “Xem ảnh toàn mặt”.
- **Nút sang màn sâu:** “Vì sao chi tiết dáng người đáng xem kỹ?”
- **Màn sâu:** “Các chi tiết y phục, búi tóc, khuôn mặt và dáng điệu là những căn cứ mà hồ sơ di sản dùng để nhận diện phong cách nghệ thuật Trà Kiệu của tác phẩm. [A1] Ở ảnh thật, bạn có thể lần theo đường tay, thân và chân để thấy cách người thợ tổ chức một tư thế trên mặt đá. Đây là cách đọc **tạo hình điêu khắc**. Nó không cho phép dựng một bài múa hoàn chỉnh hoặc khẳng định người biểu diễn hôm nay đang lặp đúng động tác từng được chạm trên đá.”
- **Chú giải mở thêm trong ảnh:** “Búi tóc và đồ trang sức: chi tiết tạo hình được hồ sơ nhắc tới; nguồn này chưa giải nghĩa riêng từng món.”
- **Câu hỏi tùy chọn:** “Một tư thế còn lại trên đá có thể giúp người múa hôm nay tìm hiểu điều gì, và còn thiếu điều gì?”

### Điểm PD-02 — Người bên cạnh

- **Thẻ cạnh điểm:** “Đừng dừng mắt ở người múa: còn ai ở cạnh?”
- **Sidebar, lần 1:** **“Một mặt phù điêu có hai nhân vật.”** Bên Apsara là một nhân vật ngồi. [A2] Hồ sơ di sản gọi đó là nhạc công và cho biết mỗi mặt có một cặp Apsara–nhạc công. [A1] Nhìn cả hai, cảnh trên đá chuyển từ một dáng múa đơn lẻ thành quan hệ giữa hình múa và hình nhạc.
- **Ảnh sidebar:** ảnh toàn mặt, khoanh mềm vị trí hai nhân vật; giữ bản không đánh dấu để tự quan sát.
- **Nút sang màn sâu:** “Hồ sơ còn nói gì về bố cục?”
- **Màn sâu:** “Hồ sơ di sản mô tả cặp nhân vật trên **mỗi mặt** của tác phẩm và lớp cánh sen cách điệu phía sau họ. [A1] Người xem có thể đối chiếu cách hai hình người được đặt cạnh nhau và cách các đường nền bao quanh họ. Đó là thông tin về bố cục nhìn được. Âm thanh, nhịp nhạc và mối quan hệ biểu diễn cụ thể giữa hai nhân vật không nằm trong ảnh hoặc mô tả nguồn đang có; không nên thêm tiếng nhạc tưởng tượng như một phục dựng.”
- **Chú giải mở thêm trong ảnh:** “Cánh sen cách điệu là phần nền được hồ sơ mô tả; chưa gán một ý nghĩa nghi lễ riêng cho từng đường nét.”
- **Nhãn giới hạn:** “Hồ sơ xác nhận nhân vật nhạc công, không ghi bản nhạc của cảnh này.”

### Điểm PD-03 — Mặt còn lại

- **Thẻ cạnh điểm:** “Đi vòng khối đá: cặp nhân vật xuất hiện lần nữa.”
- **Sidebar, lần 1:** **“Một ảnh chính diện mới kể nửa khối.”** Ảnh mặt đối diện cho thấy thêm một Apsara và một nhạc công. [A3] Hồ sơ di sản xác nhận bố cục cặp nhân vật ở mỗi mặt. [A1] Lúc này thao tác xoay có tác dụng thật: nó thay đổi thứ bạn biết về **cùng một tác phẩm**.
- **Ảnh sidebar:** dùng ảnh đúng mặt đối diện, ghi rõ “mặt còn lại”; tránh dùng lại ảnh mặt đầu.
- **Nút sang màn sâu:** “Hai mặt giống và khác nhau ra sao?”
- **Màn sâu:** “Hãy đặt hai ảnh cạnh nhau: mỗi mặt có một Apsara và một nhạc công, nhưng vị trí và dáng các hình không phải bản sao y hệt. [A2, A3] Hồ sơ gọi bố cục, y phục, tóc và dáng điệu của các Apsara là căn cứ nghiên cứu phong cách tác phẩm. [A1] Ảnh cho phép so sánh những gì chạm trên hai mặt; mô hình 3D chỉ gợi khối và độ nổi, chưa có số đo để tái tạo chính xác. Đọc tác phẩm này đòi hỏi đổi chỗ đứng, không chỉ phóng to một mặt.”
- **Nhãn giới hạn:** “Ảnh thật ghi hai mặt; độ sâu và tỷ lệ 3D chưa được đo từ hiện vật.”

### Kết lát cắt

- **Kết sidebar:** “Trên hai mặt đá, hồ sơ ghi hai cặp Apsara–nhạc công. Dáng người, trang sức và nền cánh sen giúp đọc cách tác phẩm được chạm; ảnh mặt đối diện cho thấy một bức chụp đơn lẻ bỏ sót điều gì. Âm nhạc và chuỗi động tác không thể lấy trực tiếp từ hình chạm.” [A1–A3]
- **Ô suy nghĩ:** “Nếu giới thiệu tác phẩm bằng một ảnh duy nhất, bạn sẽ chọn mặt nào và nói rõ điều gì ảnh ấy chưa cho thấy?”

## 5. Gốm Bàu Trúc — một mẫu lu minh họa và một nghề đang làm

### Khi vào lát cắt

- **Tiêu đề sidebar:** “Ai chuyển động khi chiếc lu thành hình?”
- **Lời mở:** “Chiếc lu 3D trước mặt là mẫu minh họa, không phải bản quét một sản phẩm có hồ sơ. Ảnh tư liệu hiện có chụp nhiều sản phẩm gốm Bàu Trúc khác nhau, không chụp đúng chiếc lu trên mô hình. [P0] Chạm vào dáng và đường sóng, hoặc mở ‘Xem quá trình’ để gặp thao tác của người làm.”
- **Dòng dưới mô hình:** “Mẫu lu 3D minh họa · đừng dùng vết màu/hoa văn dựng làm chứng cứ về một hiện vật thật.”
- **Danh sách điểm:** “Dáng lu” · “Đường sóng”. Đất nguyên liệu và lửa chuyển vào tuyến **Xem quá trình**; chúng không có vị trí chứng cứ riêng trên thân lu 3D.

### Điểm GO-01 — Dáng lu

- **Thẻ cạnh điểm:** “Lu đứng yên; người làm phải đi quanh nó.”
- **Sidebar, lần 1:** **“Không cần bàn xoay để tạo dáng.”** UNESCO mô tả người làm gốm Chăm đi quanh khối đất để tạo hình, thay vì dùng bàn xoay. [P1] Bạn đang xoay **mô hình thành phẩm** để xem; chuyển động làm ra nó thuộc về người thợ và quá trình trước đó.
- **Ảnh sidebar:** ảnh sản phẩm Bàu Trúc chỉ là ảnh bối cảnh, ghi “không phải chiếc lu 3D”; ưu tiên khung tĩnh từ phim UNESCO nếu quyền sử dụng và khung hình cho phép.
- **Nút sang màn sâu:** “Xem người làm di chuyển quanh đất” (mở phim/tư liệu trong màn sâu).
- **Màn sâu:** “Trong mô tả của UNESCO, việc tạo dáng dựa vào người làm đi quanh khối đất. [P1] Chi tiết này đảo cách ta thường hình dung một bàn xoay: ở đây vật không phải thứ quay đều trước mặt người thợ. Bài nghiên cứu của Trương Văn Món (Sakaya) và William Noseworthy còn mô tả một số dụng cụ đơn giản dùng để chỉnh, làm mỏng và làm láng đất trong quy trình ở Bàu Trúc. [P2] Phim UNESCO là tư liệu **về nghề**, không ghi cảnh làm đúng chiếc lu 3D. Khi xem, hãy theo bước chân và bàn tay; đừng coi mỗi thao tác trong phim là lịch sử của mô hình.”
- **Nhãn giới hạn phim:** “Phim ghi thực hành làm gốm Chăm, không ghi quá trình tạo chiếc lu minh họa.”
- **Câu hỏi tùy chọn:** “Nếu chỉ trưng bày chiếc lu đã hoàn thành, người xem sẽ bỏ lỡ kỹ năng nào của người làm?”

### Điểm GO-02 — Đường sóng

- **Thẻ cạnh điểm:** “Đường sóng được đặt lên đất vào lúc nào?”
- **Sidebar, lần 1:** **“Dấu này bắt đầu trước khi đất cứng.”** Dải sóng trên lu 3D là hoa văn nhóm dựng. Nghiên cứu về Bàu Trúc mô tả một chiếc lược gọi là *tathi* dùng để tạo đường sóng trên đất còn mềm. [P2] Mô hình giúp đặt câu hỏi về thao tác, không chứng minh ai đã làm chiếc lu này.
- **Ảnh sidebar:** crop dải sóng trên 3D, kèm nhãn “hoa văn minh họa”; không dùng ảnh nhiều bình khác như chứng cứ đúng dải này.
- **Nút sang màn sâu:** “Từ vệt sóng tới dụng cụ”
- **Màn sâu:** “Một đường sóng lặp quanh thân lu cần bề mặt còn nhận được dấu và bàn tay giữ nhịp khi đưa dụng cụ đi qua đất. Nghiên cứu về Bàu Trúc gọi chiếc lược tạo sóng là *tathi*. [P2] Điều nguồn chứng minh là **một kỹ thuật trong nghề**; đường sóng bạn thấy trên 3D chỉ được thiết kế để gợi kỹ thuật ấy. Nó chưa có người làm, niên đại hay ý nghĩa biểu tượng riêng. Phim và bài nghiên cứu nên đặt cạnh nhau: phim cho thấy thao tác được ghi hình, bài viết cung cấp tên dụng cụ. Chỉ nói phim có cảnh tathi nếu đã kiểm từng khung hình.”
- **Nhãn giới hạn:** “Tên dụng cụ có nguồn; ý nghĩa riêng của đường sóng trên mẫu 3D không tồn tại như một dữ kiện hiện vật.”

### Tuyến tùy chọn “Xem quá trình” (ngoài hotspot)

1. **Đất:** “UNESCO ghi các vật liệu địa phương gồm đất sét, cát và nước. [P1] Đây là đầu vào của nghề, không phải thứ xác định được từ màu chiếc lu 3D.”
2. **Tạo dáng:** “Người làm đi quanh khối đất để nâng và chỉnh hình. [P1] Khi xem phim, quan sát vị trí của người và vật.”
3. **Trang trí:** “Nghiên cứu về Bàu Trúc ghi một số dụng cụ dùng để chỉnh bề mặt và chiếc lược *tathi* tạo đường sóng. [P2] Không mặc định mọi sản phẩm đều có cùng hoa văn.”
4. **Nung:** “Nguồn UNESCO và nghiên cứu về Bàu Trúc đều mô tả việc nung ngoài trời với nhiên liệu như củi, rơm. [P1, P2] Màu nâu đỏ trên mô hình không ghi lại nhiệt hoặc vết lửa của một bình cụ thể.”

**Lối vào tuyến:** nút “Xem quá trình làm gốm” ở sidebar lúc chưa chọn điểm và trong màn sâu của P1/P2. Từng bước có link nguồn và nhãn “quy trình ở cấp nghề”. Phim không tự phát; chỉ viết hướng dẫn xem cảnh cụ thể sau khi kiểm khung hình.

### Kết lát cắt

- **Kết sidebar:** “Một chiếc lu hoàn thành không tự cho thấy người đã đi quanh đất hay đưa dụng cụ tạo dấu. UNESCO mô tả chuyển động tạo dáng và cách nung; nghiên cứu về Bàu Trúc ghi tên dụng cụ tạo sóng. Mẫu 3D giúp lần ngược các thao tác ấy, còn phim đưa người làm thật trở lại trước mắt người xem.” [P1, P2]
- **Ô suy nghĩ:** “Trong bốn bước vừa xem, bạn muốn hỏi người làm kỹ hơn ở bước nào?”

## 6. Mỹ Sơn C1 — một công trình có địa chỉ

### Khi vào lát cắt

- **Tiêu đề sidebar:** “Tháp C1 còn cho ta biết điều gì?”
- **Lời mở:** “Đây là mô hình diễn giải tháp C1 trong nhóm C của Mỹ Sơn. Ảnh chụp năm 2021 cho thấy phần gạch còn đứng; hồ sơ đề cử UNESCO ghi thêm về mái, hướng cửa và vai trò của C1. [M1, M2] Chạm vào phần trên hoặc lối vào để đối chiếu hai loại tư liệu.”
- **Dòng dưới mô hình:** “3D diễn giải khối C1 · ảnh hiện trạng và hồ sơ là hai nguồn khác nhau.”
- **Danh sách điểm:** “Phần mái còn lại” · “Cửa hướng đông”. Gạch là chú giải ảnh; không làm hotspot riêng với thông tin chung chung về kỹ thuật toàn Mỹ Sơn. Chức năng thờ nằm trong **thẻ hồ sơ** mở từ điểm cửa, vì không thấy trực tiếp ở ảnh ngoại thất.

### Điểm MS-01 — Phần mái còn lại

- **Thẻ cạnh điểm:** “Nhìn đỉnh tháp: phần nào đang vắng mặt?”
- **Sidebar, lần 1:** **“Ảnh năm 2021 không cho một mái nguyên vẹn.”** Trên ảnh C1, phần trên khối tháp không còn trọn hình. [M2] Hồ sơ đề cử UNESCO mô tả mái C1 từng cong như dáng thuyền; phần đỉnh đã bị hỏng và mái tiền sảnh sụp một phần. [M1] Mô hình không nên lắp một mái hoàn chỉnh rồi coi đó là hiện trạng.
- **Ảnh sidebar:** ảnh hiện trạng C1, crop đỉnh và tiền sảnh; đánh dấu phần nhìn thấy, không vẽ phần đã mất lên ảnh như chắc chắn.
- **Nút sang màn sâu:** “Đọc mô tả mái trong hồ sơ”
- **Màn sâu:** “Có hai cách biết ở cùng một chỗ: ảnh cho thấy phần gạch còn lại, hồ sơ đề cử UNESCO ghi hình dáng mái cong kiểu thuyền của C1 và tiền sảnh. [M1, M2] Hồ sơ cũng ghi đỉnh tháp bị hỏng và mái tiền sảnh đã sụp một phần. [M1] Vì vậy, bất kỳ hình mái hoàn chỉnh nào dựng trên 3D đều là **đề xuất diễn giải**, cần nhãn và căn cứ tạo hình riêng. Với bản hiện tại, để lộ khoảng thiếu giúp người xem thấy ranh giới giữa di tích họ có thể kiểm bằng ảnh và phần họ chỉ biết qua hồ sơ.”
- **Nhãn giới hạn:** “Mái cong được hồ sơ mô tả; mô hình hiện không phải bản phục dựng đã thẩm định.”
- **Câu hỏi tùy chọn:** “Nếu chỉ có một ảnh hiện trạng và một mô tả bằng chữ, bạn muốn mô hình cho thấy phần mái đã mất như thế nào?”

### Điểm MS-02 — Cửa hướng đông

- **Thẻ cạnh điểm:** “Cửa này đặt người xem ở hướng nào của C1?”
- **Sidebar, lần 1:** **“C1 có một hướng bước tới.”** Hồ sơ đề cử UNESCO ghi C1 là đền chính của nhóm C và cửa quay về phía đông. [M1] Dữ kiện ấy giúp định vị lối vào trong quần thể; trên mô hình cần có chỉ hướng đông để người xem tự kiểm vị trí, không chỉ đọc nhãn.
- **Ảnh sidebar:** ảnh C1 nguyên khung và sơ đồ/compass **chỉ nếu** góc chụp, hướng mô hình đã được kiểm; nếu chưa, dùng chú thích chữ “hồ sơ ghi cửa hướng đông” không vẽ mũi tên suy đoán.
- **Nút sang màn sâu:** “Bên trong hồ sơ ghi gì?”
- **Màn sâu:** “C1 là đền chính của nhóm C, cửa hướng đông. [M1] Hồ sơ đề cử UNESCO mô tả hoạt động thờ ở C1 liên quan đến hình tượng một vị vua Champa được thần hóa thành Shiva và linga; phần kiểm kê hiện trạng của hồ sơ ghi còn bệ thờ Yoni bên trong. [M1] Những dòng này nói về **vai trò và dấu tích được hồ sơ ghi**, không phải cảnh nghi lễ đang diễn ra trước mắt người xem. Ảnh ngoại thất không cho thấy nội thất; bản 3D không nên tự thêm tượng hoặc người hành lễ để minh họa như chứng cứ.”
- **Thẻ hồ sơ mở thêm:** “Hồ sơ C1: đền chính nhóm C · cửa đông · mô tả thờ Shiva/linga · ghi nhận bệ Yoni còn bên trong.” [M1]
- **Nhãn giới hạn:** “Ảnh đang dùng chụp từ ngoài; phần nội thất và nghi lễ không được chứng minh bằng ảnh này.”

### Chú giải gạch và kết lát cắt

- **Chú giải ảnh mở khi người xem phóng tường:** “UNESCO mô tả giá trị kỹ thuật xây gạch và chạm trang trí ở **quần thể Mỹ Sơn**. [M3] Mạch gạch trên mô hình C1 được giản lược; không dùng để đo kỹ thuật xây của chính tháp.”
- **Kết sidebar:** “C1 có tên, vị trí trong nhóm C và cửa hướng đông; hồ sơ mô tả mái cong kiểu thuyền và vai trò thờ tự, còn ảnh hiện trạng cho thấy phần kiến trúc còn đứng. Những thông tin này giúp nhìn C1 như một công trình cụ thể, đồng thời giữ khoảng cách giữa phần thấy được, phần hồ sơ ghi và phần mô hình diễn giải.” [M1–M3]
- **Ô suy nghĩ:** “Khi một phần công trình đã mất, thông tin nào bạn muốn thấy ngay trên ảnh và thông tin nào nên đọc từ hồ sơ?”

## 7. Trang chương và kết bốn lát cắt

### Trang chọn bốn lát cắt

- **Hero:** “Chạm vào một chi tiết. Xem nó dẫn tới đâu.”
- **Lời dẫn:** “Bốn điểm xuất phát khác nhau: một bộ trang phục trưng bày, một phù điêu có hai mặt, một mẫu lu gợi nghề làm gốm và một tháp cụ thể ở Mỹ Sơn. Bạn chọn phần nào trước cũng được. Mỗi lần chạm, ảnh và hồ sơ giúp kiểm tra điều mô hình đang gợi ra.”
- **Card trang phục:** “Một bộ đồ có mấy phần?” — “Từ hai dải đỏ tới lớp vải dưới gấu; xem điều ảnh nói được về cách mặc và điều còn phải hỏi.”
- **Card Apsara:** “Một người múa, một người bên cạnh” — “Đi vòng phù điêu để thấy hai cặp nhân vật trên hai mặt.”
- **Card gốm:** “Ai chuyển động khi chiếc lu thành hình?” — “Từ dáng lu và đường sóng, lần về thao tác của người làm.”
- **Card C1:** “Tháp C1 còn cho ta biết điều gì?” — “Đặt ảnh hiện trạng cạnh hồ sơ về mái, cửa và nơi thờ.”
- **Nhãn thật:** “Trang phục và Apsara dùng ảnh hiện vật/tác phẩm; gốm dùng **mẫu lu minh họa**; C1 dùng mô hình kiến trúc diễn giải. Không trình bày cả bốn như hiện vật 3D được quét.”

### Kết chương (mở tự do, không phải phần thưởng sau khi đọc đủ)

- **Tiêu đề:** “Bốn lần chạm, bốn cách biết”
- **Nội dung:** “Ở bộ trang phục, hai dải đỏ giúp phân biệt các phần của cách mặc. Ở phù điêu, đổi mặt nhìn cho thấy Apsara luôn ở cùng một nhạc công trong bố cục được ghi nhận. Ở gốm, chiếc lu đã xong dẫn ngược về bước chân và dụng cụ của người làm. Ở C1, ảnh hiện trạng và hồ sơ cùng kể về một công trình có cửa hướng đông và phần mái bị hỏng. Mỗi lần, mô hình giúp bạn tiến gần; ảnh, lời người làm và hồ sơ quyết định ta có thể nói đến đâu.” [G2, A1, P1–P2, M1]
- **Bốn link quay lại:** mỗi card hiển thị **một điều nhớ được** ở trên, không lặp câu kết chung.
- **Câu hỏi cuối:** “Trong bốn câu chuyện, bạn muốn mở thêm nguồn hoặc gặp người am hiểu về chi tiết nào?”

## 8. Claim ledger và nguồn để biên tập

Trạng thái `verified` nghĩa là **nguồn trực tiếp hỗ trợ claim đúng phạm vi ghi ở đây**, chưa phải đã được đại diện cộng đồng hoặc bảo tàng duyệt bản thảo. `observed` là điều người biên tập trực tiếp nhìn trong ảnh đã mở. `gap` là điều đang thiếu. ID trong lời sản phẩm là metadata biên tập, không hiện nguyên mã cho người xem.

| ID | Claim đúng phạm vi | Nguồn | Trạng thái |
| --- | --- | --- | --- |
| G1 | Ảnh ma-nơ-canh trang phục tại Bảo tàng Phụ nữ Việt Nam, chụp 04/08/2014; ảnh hiện có là mặt trước; các màu/lớp nói ở trên nhìn được trong ảnh | [Ảnh Daderot, CC0](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) | verified ngày chụp; observed chi tiết; năm “1994” trong tên tệp **không xác nhận năm làm** |
| G2 | Bài VTV mô tả áo dài, váy, khăn và hai loại dải *talei kabak* / *talei ka-in* ở cấp trang phục dự Katê | [VTV, 2024](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm) | verified ở cấp mô tả chung; tên hồ sơ của dải trong ảnh là gap |
| G3 | Nghệ nhân Kiều Thị Mỹ Thuận nói dệt hoa văn cổ khó và cần luyện lâu trong bài về Mỹ Nghiệp | [Báo Văn Hóa, 2023](https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html) | verified là lời được báo ghi; không chứng minh xuất xứ dải trong ảnh |
| G4 | Ảnh Katê ghi người mặc trang phục biểu diễn, chụp 16/10/2020, khác ảnh ma-nơ-canh bảo tàng | [Ảnh DTH-BD-NVT, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Cham_women_with_traditional_costume,_Vietnam.jpg), [ảnh G1](https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG) | verified bối cảnh/ngày; khác bộ đồ là suy luận trực tiếp từ hai ảnh |
| G5 | VTV và Tạp chí Văn hóa Nghệ thuật mô tả màu áo dài dự Katê hiện đa dạng hơn mô tả trắng/đen trước kia | [VTV](https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm), [Tạp chí Văn hóa Nghệ thuật](https://vanhoanghethuat.vn/doc-dao-trang-phuc-nguoi-cham-trong-le-hoi-kate-77757992.html) | verified ở cấp bài viết; hai bài có câu chữ rất giống, **không coi là xác minh độc lập** |
| A1 | Hồ sơ Cục Di sản văn hóa: phù điêu sa thạch, thế kỷ X, mỗi mặt có một Apsara và một nhạc công; tóc/y phục/dáng và cánh sen nằm trong mô tả tạo hình | [Cục Di sản văn hóa](https://dsvh.gov.vn/phu-dieu-apsara-tra-kieu-da-nang-22224) | verified theo hồ sơ tác phẩm |
| A2 | Ảnh mặt đầu cho thấy hai hình người và tư thế Apsara | [Ảnh Daderot mặt đầu](https://commons.wikimedia.org/wiki/File:Altar_with_Apsaras,_view_4,_Tra_Kieu,_7th-8th_century,_Quang_Nam_-_Museum_of_Cham_Sculpture_-_Danang,_Vietnam_-_DSC01501.JPG) | observed; ảnh chưa chứng minh âm thanh/chuỗi múa |
| A3 | Ảnh mặt kia cho thấy thêm cặp hình người ở mặt đối diện | [Ảnh Daderot mặt kia, CC0](https://commons.wikimedia.org/wiki/File:Altar_with_Apsaras,_view_2,_Tra_Kieu,_7th-8th_century,_Quang_Nam_-_Museum_of_Cham_Sculpture_-_Danang,_Vietnam_-_DSC01497.JPG) | observed; **tên tệp ảnh ghi 7th–8th, hồ sơ A1 ghi thế kỷ X**; dùng niên đại của hồ sơ và ghi bất đồng trong metadata |
| P0 | Ảnh trong repo chụp nhiều sản phẩm gốm Bàu Trúc, không phải chiếc lu 3D | [Ảnh Liftold trên Commons](https://commons.wikimedia.org/wiki/File:G%E1%BB%91m_B%C3%A0u_Tr%C3%BAc.JPG), mô hình repo | observed; ảnh không là chứng cứ cho chi tiết của mẫu 3D |
| P1 | Bản tóm tắt UNESCO mô tả người làm đi quanh khối đất thay bàn xoay; vật liệu địa phương gồm đất, cát, nước; nung ngoài trời với củi/rơm | [UNESCO, Art of pottery-making of Chăm people](https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574) | **provisional:** chỉ mục tìm kiếm trả bản tóm tắt, trang mở trực tiếp bị chặn xác thực; cần kiểm hồ sơ tải được trước xuất bản |
| P2 | Nghiên cứu của Trương Văn Món (Sakaya) và William Noseworthy mô tả dụng cụ ở Bàu Trúc, gồm lược *tathi* tạo đường sóng; cũng mô tả nung ngoài trời | [IIAS, The Newsletter 84, 2019](https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia) | verified ở cấp kỹ thuật nghề; không phải lịch sử mẫu lu 3D |
| M1 | Hồ sơ đề cử Mỹ Sơn: C1 là đền chính nhóm C, cửa đông, mái cong kiểu thuyền; mô tả thờ Shiva/linga; phần hiện trạng ghi đỉnh hỏng, mái tiền sảnh sụp một phần, còn bệ Yoni | [UNESCO, hồ sơ đề cử 949, mục C1](https://whc.unesco.org/uploads/nominations/949.pdf) | verified trong hồ sơ; mô tả thuộc thời điểm lập hồ sơ, không tự xem là kiểm kê hiện trạng 2026 |
| M2 | Ảnh trong repo chụp ngày 20/01/2021, cho thấy ngoại thất C1 với phần trên không còn nguyên dạng | [Ảnh Sgnpkd về C1](https://commons.wikimedia.org/wiki/File:My_Son_C1.jpg) | verified ngày chụp; observed kiến trúc; metadata ghi hướng máy ảnh gần bắc, không suy ra hướng cửa từ ảnh này |
| M3 | UNESCO mô tả xây gạch, trang trí và giá trị kiến trúc ở cấp **quần thể Mỹ Sơn** | [UNESCO, My Son Sanctuary](https://whc.unesco.org/en/list/949/) | verified ở cấp quần thể; không áp mọi chi tiết cho riêng C1 |

### Các chỗ chưa đủ để xuất bản như một khẳng định

- **Trang phục:** hồ sơ hiện vật, tên người làm/mặc, năm tạo tác, ảnh mặt sau, cách buộc và ý nghĩa riêng của hoa văn. Không để mô hình lấp các khoảng này.
- **Apsara:** trang Commons đặt niên đại trong tên tệp khác với hồ sơ Cục Di sản văn hóa. Không đưa niên đại từ tên tệp vào lời UI. Chưa có căn cứ dựng âm thanh hoặc bài múa.
- **Gốm:** chưa kiểm trực tiếp từng khung phim để nói phim có dụng cụ *tathi*. Ảnh sản phẩm trong repo không phải chiếc lu mẫu. Trang UNESCO chặn công cụ mở trực tiếp; claim P1 cần rà thêm bản hồ sơ/tóm tắt trước xuất bản. Bản tóm tắt UNESCO nêu khoảng 7–8 giờ nung, còn bài IIAS nói giai đoạn cháy khoảng 2–3 giờ; chưa rõ hai nguồn đo cùng giai đoạn hay khác, nên **không đưa con số thời gian vào UI**. UNESCO nói sản phẩm không tráng men, IIAS có nhắc lớp phủ thực vật sau nung; cần phân biệt thuật ngữ trước khi viết về bề mặt.
- **C1:** hồ sơ đề cử là tài liệu lịch sử, không là báo cáo hiện trạng hôm nay. Chưa kiểm hướng máy ảnh, chưa có bản đo 3D. Không thêm mái nguyên vẹn, nội thất hay nghi thức tự dựng.
- **Tham vấn:** bản thảo này cần người am hiểu/đại diện cộng đồng Chăm và đơn vị lưu giữ rà tên gọi, cách diễn đạt về người đang thực hành và các điểm có thể nhạy cảm. Rà của AI không thay được bước đó.

## 9. Context kỹ thuật để AI khác tiếp nhận feature

### Bản đồ sản phẩm đang chạy

Ứng dụng là **TypeScript + Preact + Three.js + Vite**, laptop là kích thước ưu tiên. Chương Chăm hiện có trang chọn bốn lát cắt. Các route hash gồm `#cham/garment`, `#cham/apsara`, `#cham/pottery`, `#cham/myson`, `#cham/end`; `#cham` đi thẳng tới trang phục. Người xem có thể vào bốn lát cắt từ trang chương hoặc thanh điều hướng. Mỗi lát cắt có mô hình 3D ở trái và vùng đọc bên phải; chạm điểm lần một xoay/tiến camera và hiện lời nhanh, chạm lại cùng điểm mở màn đọc sâu, nút quay lại trả về mô hình. Đây là hành vi cần giữ khi đổi nội dung.

| Thành phần hiện có | Vai trò thực tế hiện tại | Liên quan bản viết lại |
| --- | --- | --- |
| `src/App.tsx`, `src/routing.ts` | Chọn route, trang chương, bốn lát cắt và màn kết; thanh nav còn liên kết Laboratory | Nội dung trang chương/kết ở mục 7; **không** sửa Laboratory trong phạm vi này |
| `src/JourneyHome.tsx` | Hero và bốn card; còn một khối Laboratory | Thay lời Hero/card theo mục 7; giữ thứ tự card là trình bày, không là thứ tự bắt buộc |
| `src/chapterContent.ts`, `src/ChapterNarrative.tsx` | Sáu cảnh trang phục và các cảnh tuần tự cho Apsara/gốm/C1; mặc định nằm trong sidebar khi chưa chọn điểm | Truyện dẫn thành lối tùy chọn nếu chủ dự án duyệt; cần nhãn hư cấu cho tình huống được dựng |
| `src/ChamExperience.tsx` | Trạng thái riêng trang phục: `selected`, `view`, `focusVersion`, `visited`, `readChapters`, `finale`, `depthSpot`, `eraValue`, `storyIndex`; dựng sidebar nhanh và điều hướng | Nơi thực thi trạng thái ở mục 2 cho trang phục; hiện dữ liệu đọc sâu chỉ tính theo `curatedIndices`, gắn với 5 chương kể |
| `src/SpotCallout.tsx` | Thẻ gần điểm trang phục, hiện `question` + `story` | Dùng lời **thẻ cạnh điểm** TP-01–TP-03; không đặt bản sidebar dài vào thẻ |
| `src/DetailExperience.tsx` | Màn sâu trang phục; hiện lặp nhiều trường, đôi khi đặt ảnh Katê cạnh mọi điểm | Dùng lời **màn sâu** tương ứng; ảnh Katê chỉ đặt khi đối chiếu màu áo, kèm giới hạn |
| `src/EraSlider.tsx`, `src/GarmentScene.tsx` | Thanh kéo đổi hai bảng màu toàn bộ mô hình; xoay, camera, vị trí điểm, WebGL fallback | Giữ chức năng kéo; đổi nhãn theo TP-02. Không kể mô hình là lịch sử cùng hiện vật |
| `src/FinaleExperience.tsx` | Màn kết trang phục nối 5 điểm tuyển chọn trên mô hình; văn bản dài về tấm nhãn và nguồn | Viết lại theo phần “Kết lát cắt”; đường nối cần tính lại nếu danh sách điểm đổi |
| `src/content.ts`, `src/chamStory.ts` | 8 điểm trang phục trong dữ liệu, 5 điểm tuyến kể; `Spot` có `story`, `discovery`, `meaning`, `whyItLasts`, `boundary`, `eraNote`, `comparison`, v.v. | Đổi bộ dữ liệu theo giá trị từng điểm; tránh giữ trường chỉ để điền đủ ô. Tách metadata claim/source khỏi prose UI nếu triển khai |
| `src/JourneyExperience.tsx` | Dùng chung cho Apsara, gốm, C1; thẻ cạnh điểm viết inline; sidebar nhanh và màn sâu; state `selected`, `read`, `deep`, `ending`, `storyIndex` | Áp mục 2 và lời A/P/M; cần tách phần đọc nhanh/sâu để tránh lặp. Hiện `choose()` còn tự đổi `storyIndex` theo điểm |
| `src/journeyContent.ts` | Dữ liệu 5 điểm Apsara, 4 gốm, 4 C1; `StoryBeat` dùng `observe`, `reveal`, `meaning`, `reason`, `boundary`, `bridge` | Chuyển sang nút có `callout`, `quick`, `deep`, `media`, `claimIds` hoặc cấu trúc tương đương; không ép điểm yếu thành bài dài |
| `src/ArtifactScene.tsx`, `src/artifactModels.ts` | Mô hình ba lát cắt còn lại, camera, tọa độ/ẩn hiện pin, fallback WebGL; gốm có trạng thái bước làm | Sau khi gộp/bỏ điểm phải rà lại `anchor`, mặt nhìn, camera và khả năng truy cập điểm; bước làm gốm là tuyến tùy chọn, không là hotspot ở vị trí không liên quan |
| `src/ProcessFilm.tsx` | Hiện iframe phim tư liệu ở màn sâu, có lời “khi xem” và nút sang Laboratory | Giữ nguồn và giới hạn phim; bỏ nút Laboratory khỏi **luồng đọc nội dung** theo phạm vi session này nếu chủ dự án muốn, không sửa tính năng Lab độc lập |
| `src/Narration.tsx`, `src/Reflection.tsx` | Audio/TTS với bản chữ; ghi suy nghĩ vào `localStorage`, sửa/xóa được | Audio dùng prose đã duyệt. Ô suy nghĩ chỉ ở chỗ có câu hỏi đáng nghĩ; giữ lưu cục bộ, không gửi ra ngoài |

### Phân biệt trạng thái hiện tại và thiết kế đề xuất

- **Hiện tại:** trang phục 8 pin, Apsara 5, gốm 4, C1 4. Nhiều pin nằm trên mô hình minh họa hoặc lặp lại thông tin. **Đề xuất:** chỉ giữ điểm tạo phát hiện riêng: trang phục 3, Apsara 3, gốm 2, C1 2, cộng chú giải ảnh/thẻ hồ sơ/tuyến quá trình. Đây là biên tập theo bằng chứng hiện có, không là hạn mức cố định.
- **Hiện tại:** sidebar mở cảnh truyện theo tuyến khi chưa chọn điểm; chạm pin đồng thời đổi cảnh truyện. **Đề xuất:** sidebar mở lời giới thiệu + danh sách điểm; truyện tuyến tính chỉ là lựa chọn phụ, không tự bật theo pin.
- **Hiện tại:** `StoryBeat`/`Spot` trộn factual claim, câu chữ dẫn và nguồn trong các trường cố định. **Đề xuất:** mỗi nút có ít nhất `id`, `anchor`, `callout`, `quick`, `deep`, `source_claim_ids`, `sources`, `boundary`, media tùy chọn. `source_claim_ids` là metadata biên tập, không phải chữ UI. Khi chưa có claim hỗ trợ, viết giới hạn hoặc bỏ nút.
- **Hiện tại:** ảnh bối cảnh gốm có thể hiện cạnh mọi điểm như ảnh đúng chiếc lu; ảnh Katê có thể hiện cạnh mọi điểm trang phục. **Đề xuất:** ảnh xuất hiện ở nơi nó thực sự hỗ trợ một claim. Mỗi ảnh có nhãn quan hệ với vật thể 3D: *cùng tác phẩm*, *đối tượng khác cùng bối cảnh*, hoặc *ảnh nghề nói chung*.
- **Hiện tại:** nút “Theo dấu tiếp theo” chọn điểm chưa đọc theo mảng dữ liệu. **Đề xuất:** nút gợi một điểm liên quan có lý do trong nội dung, nhưng vẫn để “Chọn điểm khác” và “Xem kết” tự do.

### Ràng buộc khi triển khai sau này

1. Bảo toàn luồng chạm lần 1, chạm lần 2, quay lại đúng điểm, xoay cả hai mặt, thanh kéo trang phục, ảnh lỗi/WebGL thiếu và giảm chuyển động.
2. Không lấy độ dài của bản thảo làm cớ đổ hết vào một sidebar. Lời trong các mục trên là **text theo vị trí hiển thị**, không phải một bài liền mạch.
3. Số pin, tiến độ, đường nối màn kết và `curatedIndices` phải suy từ bộ nội dung đã duyệt; không để con số cũ trong UI.
4. Giữ nguồn và bản quyền media. Ảnh Daderot CC0, ảnh Katê 2020 CC BY-SA 4.0 cần credit/link giấy phép và ghi thay đổi nếu dùng bản giảm kích thước. Kiểm quyền từng media mới trước khi thêm.
5. Sau thay mã chạy `npm run build`; với UI/3D kiểm tra thật ở laptop: điểm trước/sau, phóng gần, ảnh đúng với lời, bàn phím, zoom trình duyệt và fallback. Bản tài liệu này chỉ là bản thảo, không có kiểm tra giao diện sau sửa mã.

## 10. Quyết định biên tập cần chốt

1. **Lối chính:** điểm chạm tự do như mục 2; truyện dẫn theo tuyến là lối phụ có nhãn hư cấu khi cần.
2. **Số điểm:** chấp nhận bỏ/gộp các điểm không có phát hiện riêng; không hứa giữ các con số hiện tại.
3. **Mặt sau trang phục:** xoay và đọc thẻ giới hạn, chưa xuất bản hotspot về cấu tạo phía sau khi thiếu ảnh cùng hiện vật.
4. **Gốm:** tuyến xem quá trình đứng riêng với các hotspot trên lu, vì nguyên liệu và lửa không nằm ở một tọa độ có chứng cứ trên mẫu 3D.

Các lựa chọn này làm thay đổi cả nội dung lẫn trạng thái UI; cần chủ dự án duyệt hướng trước khi biến bản thảo thành mã. Không có commit/push trong công việc này.
