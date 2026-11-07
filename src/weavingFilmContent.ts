export type WeavingMedia =
  | { status: 'pending'; source: null; start: null; pause: null; end: null }
  | { status: 'ready'; source: { provider: 'youtube'; videoId: string; pageUrl: string; owner: string }; start: number; pause: number; end: number };

export type WeavingScene = {
  id: string;
  title: string;
  shotNeeded: string;
  pauseAfter: string;
  question: string;
  readingLead?: string;
  choices: { label: string; observe: string; explain: string }[];
  sourced: string;
  unknown: string;
  reference: { title: string; url: string };
  candidate?: { title: string; url: string };
  media: WeavingMedia;
};

const pending: WeavingMedia = { status: 'pending', source: null, start: null, pause: null, end: null };
const vietnamNewsFilm = { provider: 'youtube' as const, videoId: '_spJfWjjlR8', pageUrl: 'https://www.youtube.com/watch?v=_spJfWjjlR8', owner: 'Việt Nam News' };
const vtv2024 = { title: 'VTV · Trăn trở tìm người kế thừa nghề dệt thổ cẩm, 2024', url: 'https://vtv.vn/doi-song/tran-tro-tim-nguoi-ke-thua-nghe-det-tho-cam-2024072922240892.htm' };
const vov2026 = { title: 'VOV World · Nghề dệt Mỹ Nghiệp', url: 'https://vovworld.vn/village-life/cham-artisans-breathe-new-life-into-my-nghiep-brocade-2461038.vov5' };
const khanhHoa2026 = { title: 'Báo Khánh Hòa · Theo những đường chỉ ở làng dệt Mỹ Nghiệp', url: 'https://baokhanhhoa.vn/xa-hoi/202606/theo-nhung-duong-chi-o-lang-detmy-nghiep-4760e73/' };

export const weavingScenes: WeavingScene[] = [
  {
    id: 'directions', title: 'Hai hướng sợi',
    readingLead: 'Trong nguyên lý dệt cơ bản, sợi dọc và sợi ngang đan xen để tạo thành mặt vải. Tư liệu về Mỹ Nghiệp ghi nhận người làm bên khung dệt; hiện chưa có đoạn phim đủ rõ để chỉ từng đường sợi trong chính chiếc khung đó.',
    shotNeeded: 'Cần cảnh có các sợi căng trên khung và thao tác đủ rõ để quan sát hai hướng sợi.',
    pauseAfter: 'Sau một cử chỉ rõ ràng; chưa xác định khung hình hoặc giây dừng.',
    question: 'Trên sơ đồ nguyên lý, bạn muốn nhìn kỹ hướng sợi nào?',
    choices: [
      { label: 'Những sợi được giữ thẳng', observe: 'Trên sơ đồ nguyên lý, hãy theo các đường chạy dọc. Chúng là phần được giữ theo chiều dài mặt vải.', explain: 'Trong nguyên lý dệt thoi cơ bản, sợi dọc được bố trí theo chiều dài phần vải.' },
      { label: 'Sợi đi ngang qua chúng', observe: 'Trên sơ đồ nguyên lý, hãy theo đường cắt qua nhóm đường dọc.', explain: 'Sợi ngang đan xen với sợi dọc trong một cấu trúc dệt cơ bản.' },
    ],
    sourced: 'Tư liệu về Mỹ Nghiệp mô tả người dệt làm việc với khung dệt và con thoi.',
    unknown: 'Chưa chọn clip và chưa xác minh cấu tạo của chính khung dệt sẽ xuất hiện trong phim.',
    reference: vov2026,
    candidate: { title: 'Ứng viên phim · VTV, Sức sống mới ở làng dệt Mỹ Nghiệp', url: 'https://vtv.vn/video/v-viet-nam-suc-song-moi-o-lang-det-my-nghiep-639858.htm' },
    media: pending,
  },
  {
    id: 'shuttle', title: 'Từ tay người dệt đến mặt vải',
    shotNeeded: 'Phim Việt Nam News cho thấy tay người thao tác bên các sợi căng rồi cắt sang bề mặt vải; không đủ hình để xác nhận một chu kỳ đưa thoi trọn vẹn.',
    pauseAfter: 'Khoảng 0:17, sau cảnh tay thao tác và khi phim đã chuyển sang mặt vải.',
    question: 'Giữa tay người dệt và mặt vải, bạn muốn nhìn kỹ điều gì?',
    choices: [
      { label: 'Theo tay và nhóm sợi', observe: 'Xem lại đoạn 0:11–0:17: tay người di chuyển cạnh các sợi đang căng. Chuyển động nào bạn thấy rõ?', explain: 'Sơ đồ bên dưới chỉ tách nguyên lý dệt cơ bản thành ba trạng thái để thử; không coi đây là mô tả đúng toàn bộ cử chỉ trong phim.' },
      { label: 'Nhìn mặt vải', observe: 'Ở điểm dừng 0:17, máy quay cho thấy vùng sợi dày và mặt vải. Hãy nhìn sự khác nhau giữa hai vùng.', explain: 'Nhiều thao tác góp phần tạo một bề mặt. Đoạn dựng không cho thấy đủ một lượt từ đầu đến cuối để đo kết quả của riêng cử chỉ vừa xem.' },
    ],
    sourced: 'Việt Nam News đăng phim Weaving a culture về người dệt ở Mỹ Nghiệp; Báo Khánh Hòa độc lập ghi nhận người làm, khung dệt và nhịp đưa thoi tại làng.',
    unknown: 'Cảnh 0:11–0:17 có cắt dựng và chưa chứng minh trọn chu kỳ đưa thoi. Không xác định chính xác tên dụng cụ trong tay hay coi một lượt thật bằng một hàng trong game.',
    reference: khanhHoa2026,
    candidate: { title: 'Phim gốc · Việt Nam News, Weaving a culture', url: vietnamNewsFilm.pageUrl },
    media: { status: 'ready', source: vietnamNewsFilm, start: 11, pause: 17, end: 32 },
  },
  {
    id: 'patterns', title: 'Nhìn hoa văn, nhận ra điều chưa biết',
    readingLead: 'Tư liệu về Mỹ Nghiệp ghi nhận nghề dệt thổ cẩm và công đoạn tạo hoa văn. Chúng ta chưa có hình được duyệt cho chính hoa văn đang nói tới, nên chưa thể đặt tên hay giải thích ý nghĩa của một mẫu cụ thể.',
    shotNeeded: 'Cần hình một vùng hoa văn đang làm hoặc thành phẩm. Chưa biết video nào đáp ứng.',
    pauseAfter: 'Khi hoa văn nhìn rõ; không giả định máy quay ghi được lúc tạo hoa văn.',
    question: 'Từ tư liệu về tấm vải, bạn muốn tìm hiểu điều gì?',
    choices: [
      { label: 'Nhìn chi tiết hoa văn', observe: 'Mở tư liệu nguồn để quan sát một mẫu thật; Lab hiện chưa trích ảnh hay khung hình từ nguồn đó.', explain: 'Chưa thể đặt tên hoặc giải nghĩa một mẫu cụ thể khi không có lời giải thích đã kiểm chứng.' },
      { label: 'Người làm quyết định gì?', observe: 'Một câu có thể hỏi người dệt khi có dịp: Khi làm mẫu này, cô/chú phải nhớ hoặc điều chỉnh những gì?', explain: 'Sơ đồ game chỉ cho thấy vài bước nguyên lý, chưa giải thích kỹ thuật tạo mẫu cụ thể.' },
    ],
    sourced: 'Báo Khánh Hòa mô tả công đoạn tạo hoa văn trong nghề dệt tại Mỹ Nghiệp.',
    unknown: 'Chưa xác định tên, ý nghĩa hoặc kỹ thuật của hoa văn trong một cảnh phim cụ thể.',
    reference: khanhHoa2026,
    candidate: { title: 'Ứng viên phim · TTXVN, Giữ gìn nghề dệt Mỹ Nghiệp', url: 'https://video.baotintuc.vn/giu-gin-va-phat-trien-nghe-det-tho-cam-cham-my-nghiep-post1293682.html' },
    media: pending,
  },
  {
    id: 'people', title: 'Người dệt phía sau tấm vải',
    readingLead: 'Phóng sự VTV năm 2024 kể về thời gian làm việc, thu nhập và chuyện người trẻ tiếp tục nghề ở Mỹ Nghiệp. Những thông tin đó thuộc các nhân vật và hoàn cảnh được phóng sự ghi nhận, không phải thước đo chung của nghề.',
    shotNeeded: 'Cần cảnh người làm và khung dệt hoặc lời trực tiếp; phải giữ trọn ý nói nếu có.',
    pauseAfter: 'Sau một ý nói hoặc cử chỉ trọn vẹn.',
    question: 'Điều gì mà vài lần thao tác trên màn hình chưa kể hết?',
    choices: [
      { label: 'Công sức và thời gian', observe: 'Đặt vài thao tác trong game cạnh một trường hợp được phóng sự ghi nhận.', explain: 'VTV kể trường hợp bà Ngụy Thị Mỹ Trang dệt tấm vải cỡ một mét với hoa văn đơn giản trong khoảng ba ngày. Đây không phải định mức của nghề.' },
      { label: 'Người trẻ tiếp tục nghề ra sao?', observe: 'Tìm hiểu điều kiện để một người có thể tiếp tục làm nghề.', explain: 'Phóng sự VTV 2024 nêu khó khăn về thu nhập và việc thu hút người trẻ theo nghề ở Mỹ Nghiệp.' },
    ],
    sourced: 'Phóng sự VTV 2024 ghi nhận lời người làm và những khó khăn về thu nhập, kế thừa nghề tại Mỹ Nghiệp.',
    unknown: 'Chưa có quyền hoặc clip được duyệt để phát lời người làm trong Laboratory. Không áp dụng trường hợp của một người cho mọi thợ dệt.',
    reference: vtv2024,
    candidate: { title: 'Ứng viên phim · VTV, Trăn trở thiếu người kế thừa nghề dệt', url: 'https://vtv.vn/video/ban-khoan-thieu-nguoi-ke-thua-nghe-det-tho-cam-687790.htm' },
    media: pending,
  },
];
