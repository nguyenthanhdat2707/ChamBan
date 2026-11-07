# PLAN — Tổng quan Chạm Bản để review

_Quét repository ngày 07/11/2026, nhánh `main` (commit `a28c09c`, cây làm việc sạch). Căn cứ: mã trong `src/`, `package.json`, handoff 07/11 và các tài liệu trong `docs/`. Khi tài liệu mâu thuẫn với mã, mã được ưu tiên._

---

## 1. Sản phẩm đang build là gì

**Chạm Bản** là một website khám phá văn hóa Chăm qua **mô hình 3D minh họa**, các **điểm chạm** trên mô hình, ảnh và tư liệu có nguồn.

- **Người dùng mục tiêu:** sinh viên, người đi làm trẻ (phần lớn dưới 25 tuổi), không cần biết trước về lịch sử.
- **Mục tiêu nội dung:** sau mỗi phần, người xem *hiểu* một điều cụ thể, *nhớ* một chi tiết và *có một câu hỏi để suy ngẫm*. Trải nghiệm không có thắng thua.
- **Nguyên tắc cốt lõi:**
  - Mô hình 3D chỉ là diễn giải, không phải bản quét hay phục dựng.
  - Luôn tách bốn loại thông tin: điều quan sát được, điều nguồn xác nhận, điều do nhóm diễn giải và điều chưa biết.
  - Không tự tạo lời nghệ nhân hay lời cộng đồng.
- **Trải nghiệm chính, ưu tiên laptop:**
  - Sân 3D và bảng đọc nhanh nằm cạnh nhau.
  - Chạm một điểm lần đầu: camera tiến gần và hiện thẻ ngắn.
  - Chạm lại cùng điểm: mở màn đọc sâu, có câu chuyện, ảnh, nguồn và ô suy nghĩ (lưu trong trình duyệt, sửa/xóa được).

## 2. MVP hiện tại trong mã

Ứng dụng có **một chương Chăm gồm bốn lát cắt**, một trang kết và nhánh **Laboratory**. Route dùng URL hash (`src/routing.ts`).

| Route | Đang có | Mức hoàn thiện |
| --- | --- | --- |
| `#` | Trang đầu, bốn thẻ lát cắt, lối vào Laboratory | Chạy được |
| `#cham/garment` | Mô hình áo Chăm 3D; 8 điểm (5 mặt trước, 3 mặt sau); hai lần chạm; màn đọc sâu; thanh kéo xưa–nay đổi toàn bộ mô hình; lời dẫn; ô suy nghĩ; bản nháp “Góp chuyện” | Đầy đủ luồng nhưng còn nội dung/UX cũ. Phía “nay” là minh họa. Ảnh bảo tàng 2014 và ảnh Katê 2020 là **hai đối tượng khác nhau** |
| `#cham/apsara` | Phù điêu Apsara Trà Kiệu 3D, điểm chạm, tuyến kể | Luồng chung cũ, chưa viết lại |
| `#cham/pottery` | Lu gốm Bàu Trúc: 4 điểm, 3 chương mở tự do, màn kết | **Phần mới nhất**, đã biên tập theo bản V3 |
| `#cham/myson` | Tháp C1 Mỹ Sơn, điểm chạm, tuyến kể | Luồng chung cũ, chưa viết lại |
| `#cham/end` | Lời kết chương, mở lại bốn lát cắt, câu hỏi suy ngẫm | Chạy được, không khóa theo tiến độ |
| `#cham/laboratory/pottery` | 4 đoạn phim UNESCO nhúng từ YouTube, câu hỏi sau mỗi đoạn, phần đọc dự phòng khi phim lỗi | Chưa kiểm hết việc phát phim và giới hạn tua theo đoạn |
| `#cham/laboratory/weaving` | 1 clip Việt Nam News đã gắn mốc, mini-game thử nguyên lý dệt, phần đọc mở rộng | 3 trong 4 chỗ đặt phim đang ở trạng thái `pending` |

**Những gì app chưa có:**

- Backend, tài khoản và cơ sở dữ liệu.
- Nơi nhận bài cho “Góp chuyện”: form chỉ để soạn thử, chưa gửi đi đâu.
- Test tự động.
- Audio thật: lời đọc hiện dùng `speechSynthesis` của trình duyệt.
- Tiến độ “đã ghé / đã đọc sâu” ở cấp toàn chương.

**Bản kế hoạch MVP kế tiếp** đang ở dạng đề xuất, chưa triển khai: `docs/experience/2026-11-07-cham-guided-journey-mvp-plan.md`.

- Ý chính là **hành trình có dẫn đường nhẹ**: mốc 1/4 → 4/4, mỗi lát cắt một câu hỏi dẫn, nút “đi tiếp”.
- Tiến độ được lưu trong trình duyệt và không chặn việc đọc.
- Laboratory vẫn tùy chọn.
- Chủ dự án cần xác nhận bốn mốc này có đúng là xương sống của hành trình không.

**Quy mô mã:**

- Khoảng 45 tệp trong `src/`, chừng 4.500 dòng.
- 7 ảnh trong `public/images/`: Wikimedia, CC0 hoặc CC BY-SA, nguồn ghi trong dữ liệu.
- Hơn 20 tài liệu thiết kế và nghiên cứu trong `docs/`.
- `cham-ban-3d-vat-the.html` là prototype cũ viết bằng Canvas 2D, không phải điểm vào của app.

### Bản đồ mã chính

| Phần | Tệp |
| --- | --- |
| Khung, route | `src/main.tsx`, `src/App.tsx`, `src/routing.ts`, `src/JourneyHome.tsx`, `src/chapterContent.ts` |
| Trang phục | `src/ChamExperience.tsx`, `src/GarmentScene.tsx`, `src/garment.js`, `src/DetailExperience.tsx`, `src/EraSlider.tsx`, `src/SpotCallout.tsx`, `src/FinaleExperience.tsx`, `src/content.ts` |
| Apsara, Mỹ Sơn (luồng chung) | `src/JourneyExperience.tsx`, `src/ArtifactScene.tsx`, `src/artifactModels.ts`, `src/journeyContent.ts` |
| Gốm | `src/PotteryJourney.tsx`, `src/potteryV3Content.ts`, `src/potteryV3.css` |
| Laboratory | `src/Laboratory.tsx`, `src/PotteryGame.tsx`, `src/WeavingGame.tsx`, `src/WeavingFilmSlot.tsx`, `src/WeavingMiniGame.tsx`, `src/WeavingStudyScene.tsx`, `src/labContent.ts`, `src/weavingFilmContent.ts` |
| Dùng chung | `src/Narration.tsx`, `src/Reflection.tsx`, `src/Contribution.tsx`, `src/style.css`, `src/journey.css` |

## 3. Stack của dự án

| Lớp | Công nghệ | Phiên bản (lockfile/cài thực tế) |
| --- | --- | --- |
| Ngôn ngữ | TypeScript (strict), JSX dạng `preact` | 5.9.x |
| UI | Preact và hooks | 10.27.x |
| 3D | Three.js với `WebGLRenderer`; mô hình dựng bằng code, không có tệp glTF | 0.181.x |
| Build/dev | Vite | 7.3.7 |
| Media | YouTube IFrame API (nhúng, không tự lưu trữ phim), Web Speech API | — |
| Lưu trữ | `localStorage` cho ô suy nghĩ | — |
| Trình quản lý gói | npm với `package-lock.json` | — |

App là **web tĩnh**: build ra `dist/` gồm HTML, CSS và JS, có thể host trên mọi static hosting. Repo không có Dockerfile, CI hay cấu hình deploy. Remote là `github.com/nguyenthanhdat2707/ChamBan`.

## 4. Công cụ hiện có trên máy (đã chạy lệnh kiểm tra)

| Công cụ | Trạng thái |
| --- | --- |
| Node.js | ✅ v24.14.1 |
| npm / npx | ✅ 11.11.0 |
| pnpm | ✅ 9.15.9 (dự án không dùng) |
| Git | ✅ 2.53.0 |
| Python / pip | ✅ 3.12.7 / pip 24.2 |
| Go | ✅ 1.26.5 |
| Docker CLI / Compose | ✅ 29.5.2 / v5.1.4. **Docker Desktop chưa chạy** (không kết nối được engine) |
| WSL 2 | ✅ có (distro mặc định `docker-desktop`) |
| VS Code | ✅ 1.144.0 |
| winget | ✅ 1.29 |
| Yarn, Bun, Deno, Java, .NET, Rust, PHP, GitHub CLI (`gh`), Blender, Chocolatey, Scoop | ❌ chưa cài |

**Kết quả kiểm tra build:**

- `npm ci` lần đầu lỗi mạng `ECONNRESET`; chạy lại thì cài xong 25 gói.
- `npm run build` **đạt** (tsc và vite, khoảng 3 giây).
- Có cảnh báo: bundle JS khoảng **732 kB** (gzip khoảng 203 kB), vượt ngưỡng 500 kB. Nguyên nhân chủ yếu là Three.js; có thể tách code sau.
- Hai thư mục `node_modules/` và `dist/` vừa được tạo, đều nằm trong `.gitignore`.
- Chưa kiểm tra trực quan trên trình duyệt trong lượt này.

**Về Docker:** **chưa cần bật**. App chỉ cần Node và Vite để dev và build. Docker chỉ hữu ích khi:

- dựng backend cho “Góp chuyện”, gồm API và cơ sở dữ liệu kèm hàng chờ duyệt;
- đóng gói bản tĩnh bằng nginx để chạy thử giống môi trường deploy.

Khi đến bước đó tôi sẽ báo để bạn bật Docker Desktop.

## 5. Đề xuất bước tiếp theo (để bạn chọn)

1. **Chốt hướng MVP hành trình dẫn đường**, theo `docs/experience/2026-11-07-cham-guided-journey-mvp-plan.md`:
   - xác nhận bốn mốc;
   - viết câu hỏi dẫn cho từng lát cắt;
   - thêm mốc chương và nút đi tiếp thống nhất;
   - lưu tiến độ toàn chương trong `localStorage`.
2. **Đưa Trang phục, Apsara, Mỹ Sơn sang cấu trúc nội dung mới** như Gốm. Phải rà nguồn trước khi viết.
3. **Hoàn thiện Laboratory theo media thật:**
   - kiểm tra phát và dừng phim YouTube;
   - kiểm tra giới hạn tua;
   - kiểm tra phần đọc dự phòng;
   - kiểm tra quyền và ghi công phim.
4. **Chất lượng kỹ thuật:**
   - tách bundle (dynamic import Three.js theo route);
   - kiểm tra khi thiếu WebGL hoặc ảnh lỗi, khi bật giảm chuyển động, thao tác bàn phím, zoom trình duyệt và mobile;
   - cân nhắc thêm vài test cho `routing.ts` và dữ liệu nội dung.
5. **Góp chuyện có backend** (bước sau, cần Docker): phải quyết định trước nơi nhận bài, người duyệt, quyền sửa/rút bài và chính sách dữ liệu cá nhân.
6. **Trước khi công khai:**
   - nhờ người am hiểu hoặc người thực hành văn hóa Chăm rà nội dung;
   - audit quyền ảnh và phim;
   - chọn nơi host tĩnh và thiết lập CI để chạy `npm run build`.

**Câu hỏi cần bạn trả lời:**

- Nên ưu tiên mục nào trong (1)–(6)?
- Bốn mốc Trang phục → Apsara → Gốm → Mỹ Sơn có giữ làm xương sống hành trình không?
- Có cần chuẩn bị deploy, và nếu có thì lên đâu?
