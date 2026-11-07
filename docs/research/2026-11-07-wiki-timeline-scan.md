# Quét Wikipedia cho bản đồ hành trình — 07/11/2026

**Trạng thái:** dữ liệu thô để chủ dự án duyệt. **Chưa nối vào UI.** Phục vụ [PLAN1.md](../../PLAN1.md).
**Dữ liệu:** `src/timeline/` — `types.ts` (schema), `sources.ts` (18 nguồn), `data/*.ts` (48 sự kiện), `index.ts`.

## 1. Xác nhận phạm vi: 4 lát cắt, một nền văn hóa

Project có **một chương Chăm** với **4 lát cắt** di sản (`src/chapterContent.ts`). Đây không phải 4 nền văn hóa khác nhau:

| Key | Lát cắt | Loại di sản |
| --- | --- | --- |
| `garment` | Trang phục | Thực hành sống: dệt, mặc, lễ hội |
| `apsara` | Điêu khắc · phù điêu Apsara Trà Kiệu | Hiện vật bảo tàng |
| `pottery` | Nghề gốm · Bàu Trúc | Nghề thủ công, di sản phi vật thể |
| `myson` | Mỹ Sơn · tháp C1 | Kiến trúc, di sản thế giới |

Ngoài 4 lát cắt còn có tệp `context.ts`, gồm 8 mốc lịch sử Champa chung (192, 875, 982, 1471, 1693/1697, 1832…). Các mốc này chỉ làm **nền**. Mỗi mốc có `boundary` nói rõ nó **không chứng minh** hiện vật hay trang phục nào đã thay đổi.

## 2. Cách dữ liệu được tổ chức

Mỗi `TimelineEvent` có các trường sau:

- `stage`: một trong bốn chặng `sinh-ra`, `lon-len`, `hoc-hoi`, `phat-trien`, là vị trí trên bản đồ.
- `date`: có kiểu rõ ràng (`year`, `range`, `century`, `day`, `relative`, `unknown`), kèm `dateLabel` là chữ hiển thị.
  - Chữ hiển thị được viết thận trọng đúng mức nguồn cho phép, ví dụ “Thế kỷ X (theo lời truyền miệng)” hay “1898 hoặc 1885 tùy nguồn”.
- `kind`: một trong bốn loại.
  - `documented`: nguồn nói như sự kiện.
  - `tradition`: lời truyền.
  - `style-date`: niên đại theo phong cách.
  - `context`: sự kiện nền.
- `status`: một trong ba trạng thái.
  - `needs-verification`: chỉ có Wikipedia.
  - `cross-checked`: khớp với một nguồn chính thống đã dùng trong repo.
  - `conflict`: các nguồn mâu thuẫn; giữ cả hai phía, không tự chọn một.
- `claims[]`: mỗi claim gồm nguồn, mục trong trang và trích dẫn ngắn. Trích dẫn diễn đạt lại được ghi `quoteType: 'paraphrase'`.
- `boundary`: điều **không được** suy ra từ sự kiện này.
- `StageFrame.gaps`: những điều chưa biết của từng chặng. UI sẽ hiển thị các khoảng trống này thay vì lấp chúng bằng diễn giải.

Nguồn Wikipedia có lưu `revision` (oldid hoặc ngày sửa) và `level: 'tertiary'`. Như vậy có thể kiểm lại sau và lọc bỏ khi xuất bản.

## 3. Tóm tắt theo lát cắt

| Lát cắt | Sự kiện | Đã đối chiếu | Mâu thuẫn | Khoảng trống lớn nhất |
| --- | --- | --- | --- | --- |
| Trang phục | 9 | 3 | 0 | **Không có nguồn nào về nguồn gốc hay về các thay đổi lịch sử của trang phục.** Chặng “Học hỏi” gần như trống. Mỹ Nghiệp “thế kỷ X” chỉ là lời truyền miệng |
| Apsara | 9 | 1 | 1 | Năm phù điêu Apsara được công nhận bảo vật quốc gia; năm phát hiện |
| Gốm | 8 | 2 | 0 | Bằng chứng sớm nhất của nghề; Po K’long Chan được Wikipedia kể như sự thật mà không có nhãn truyền thuyết |
| Mỹ Sơn | 14 | 1 | 4 | Niên đại xây dựng, vị thần và hiện trạng riêng của C1 |
| Nền Champa | 8 | 0 | 2 | — |

Gốm và Mỹ Sơn có mạch thời gian rõ nhất. **Trang phục yếu nhất về dữ liệu lịch sử**, mà đây lại là lát cắt PLAN1 định làm đầu tiên. Nên cân nhắc làm thử bản đồ với **Mỹ Sơn hoặc Gốm trước**. Nếu giữ Trang phục, cần có nguồn học thuật cho chặng “Học hỏi”.

## 4. Các mâu thuẫn cần biết

- **Mỹ Sơn phát hiện lại:** 1898 (en, Camille Paris) và 1885 (vi).
- **Bhadravarman I:** 380–413 (en), 381–413 (vi Mỹ Sơn), 349–361 (vi Chăm Pa).
- **Sambhuvarman:** 572–629 (en) và 577–629 (vi).
- **Simhapura / Trà Kiệu:** 605–757 (vi) và thế kỷ IV–VIII (en). Chính trang en còn ghi thêm là “chỉ thành kinh đô từ thế kỷ X”.
- **Phù điêu Apsara:** hồ sơ Cục Di sản và Wikipedia en ghi thế kỷ X, tên tệp ảnh trên Commons ghi “7th–8th”. Ưu tiên hồ sơ Cục Di sản.
- **Panduranga thành Thuận Thành Trấn:** 1692, 1693 hay 1697 tùy trang.
- **Tiêu chí UNESCO của Mỹ Sơn:** phần chữ của Wikipedia vi ghi “C (III)” hai lần. Infobox và bản en ghi (ii), (iii).

## 5. Những gì chưa quét được

Các trang sau trả lỗi 404:

- en Bàu Trúc;
- vi “Nghệ thuật làm gốm của người Chăm”;
- en “Kate festival”;
- vi “Đài thờ Trà Kiệu”;
- vi danh sách bảo vật quốc gia;
- danh sách UNESCO cần bảo vệ khẩn cấp (en).

Các mục chỉ có trong bản tóm tắt tự động, không đọc được nguyên văn, **đã bị loại** khỏi dữ liệu.

## 6. Để thành “data chuẩn”, bước tiếp theo

1. Bạn duyệt chặng gán cho từng sự kiện và chữ hiển thị (`dateLabel`, `title`, `summary`).
2. Với mỗi sự kiện `needs-verification`, tìm một nguồn cấp 1 hoặc 2 rồi nâng lên `cross-checked`. Thứ tự ưu tiên:
   - hồ sơ UNESCO (Mỹ Sơn 949, gốm 01574);
   - Cục Di sản văn hóa;
   - tài liệu Wikipedia tự trích dẫn (Trần Kỳ Phương 1995, Bảo tàng Lịch sử Quốc gia 2020, Báo Lao Động 2026…).
3. Chỉ những sự kiện `cross-checked` mới hiện mặc định trên bản đồ công khai. Sự kiện `needs-verification` hiện kèm nhãn “cần kiểm chứng” hoặc ẩn đi; bạn chọn cách nào.
4. Khi bạn đã duyệt, thêm một kiểm tra tự động khi build: mọi `sourceId` phải tồn tại và mọi sự kiện phải có ít nhất một claim.
