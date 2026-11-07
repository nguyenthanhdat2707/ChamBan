# Chạm Bản

Bản thử website khám phá văn hóa Chăm qua mô hình 3D diễn giải, điểm chạm, ảnh và tư liệu có nguồn. Chương hiện có bốn lát cắt: trang phục, phù điêu Apsara Trà Kiệu, gốm Bàu Trúc và tháp C1 ở Mỹ Sơn. Laboratory là nhánh trải nghiệm riêng về làm gốm và dệt; Góp chuyện hiện chỉ là bản soạn thử, chưa nhận bài.

**Đọc trước khi tiếp tục dự án:** [Handoff toàn dự án, 07/11/2026](docs/handoffs/2026-11-07-project-handoff.md). Tài liệu này ghi trạng thái đang chạy, giới hạn bằng chứng, bản đồ mã và việc cần làm tiếp. `CHAM_BAN_KNOWLEDGE_BASE.md` là tư liệu cũ hơn.

## Chạy tại máy

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

Mở địa chỉ Vite hiển thị ở terminal. Kiểm tra TypeScript và bản dựng bằng `npm run build`.

Stack: TypeScript, Preact, Three.js, Vite. Route dùng URL hash, ví dụ `#cham/pottery` và `#cham/laboratory/weaving`.

Mô hình 3D là **minh họa**, không phải bản quét hiện vật. Ảnh, phim và các khẳng định văn hóa phải được đọc theo nguồn và phạm vi ghi trong từng phần. Không suy ra lịch sử hoặc ý nghĩa riêng của một hiện vật từ mô hình.
