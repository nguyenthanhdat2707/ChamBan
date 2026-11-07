import type { TopicTimeline } from '../types';

export const potteryTimeline: TopicTimeline = {
  topic: 'pottery',
  label: 'Nghề gốm · Bàu Trúc',
  stages: [
    { stage: 'sinh-ra', label: 'Sinh ra — Người tổ nghề', question: 'Nghề gốm Bàu Trúc bắt đầu từ ai, theo lời ai kể?',
      gaps: ['Bằng chứng khảo cổ hoặc niên đại sớm nhất của nghề: Wikipedia không có.', 'Wikipedia không tách truyền thuyết khỏi lịch sử khi nói về Po K’long Chan.'] },
    { stage: 'lon-len', label: 'Lớn lên — Đất sông Quao và lửa ngoài trời', question: 'Làm gốm không cần bàn xoay thì đôi tay phải làm gì?',
      gaps: ['Thời điểm hình thành các kỹ thuật: không ghi.'] },
    { stage: 'hoc-hoi', label: 'Học hỏi — Làng dời, nghề còn', question: 'Khi làng phải dời đi, nghề đi theo bằng cách nào?',
      gaps: ['Các thay đổi trong thế kỷ XX ngoài trận lụt 1964: không ghi năm.'] },
    { stage: 'phat-trien', label: 'Phát triển — Di sản cần bảo vệ khẩn cấp', question: 'Vì sao một nghề được ghi danh lại cần được bảo vệ khẩn cấp?',
      gaps: ['Số nghệ nhân và số hộ còn làm nghề: không có.', 'Số quyết định công nhận di sản cấp quốc gia: không có.'] },
  ],
  events: [
    {
      id: 'pottery-po-klong-chan', topic: 'pottery', stage: 'sinh-ra', kind: 'tradition', status: 'needs-verification',
      date: { kind: 'range', from: 1150, to: 1205 }, dateLabel: 'Thời vua Po K’long Garai (1150 – 1205, theo Wikipedia)',
      title: 'Tổ nghề Po K’long Chan', summary: 'Wikipedia ghi tổ nghề là Po K’long Chan, cận thần của vua Po K’long Garai. Khoảng năm 1150 – 1205 là thời trị vì của vua, không phải năm ra đời của nghề.',
      place: 'Bàu Trúc (Paley Hamu Trok)',
      claims: [{ sourceId: 'wiki-vi-bau-truc', section: 'Xuất xứ', quote: 'Ông tổ của nghề này là Po K\'long Chan, cận thần của vua Po K\'long Garai (1150 - 1205)' }],
      boundary: 'Được trình bày như một truyền thống về tổ nghề; cần nguồn học thuật trước khi gọi đây là mốc lịch sử.',
    },
    {
      id: 'pottery-technique', topic: 'pottery', stage: 'lon-len', kind: 'documented', status: 'cross-checked',
      date: { kind: 'unknown' }, dateLabel: 'Chưa rõ thời điểm hình thành',
      title: 'Không bàn xoay, nung ngoài trời', summary: 'Người thợ đi vòng quanh bàn gốm thay cho bàn xoay; đất sét lấy từ sông Quao; gốm nung bằng củi, rơm rạ và trấu, không dùng lò.',
      claims: [
        { sourceId: 'wiki-vi-bau-truc', section: 'Đặc điểm', quote: 'không sử dụng bàn xoay mà người thợ sẽ di chuyển quanh bàn gốm' },
        { sourceId: 'wiki-vi-bau-truc', section: 'Nung gốm', quote: 'không sử dụng lò nung để nung gốm' },
        { sourceId: 'repo-unesco-pottery', section: 'Description', quote: 'hồ sơ ghi danh nghệ thuật làm gốm của người Chăm (đối chiếu kỹ thuật khi rà)', quoteType: 'paraphrase' },
      ],
    },
    {
      id: 'pottery-women', topic: 'pottery', stage: 'lon-len', kind: 'documented', status: 'needs-verification',
      date: { kind: 'relative', text: 'Trước đây' }, dateLabel: 'Trước đây – nay',
      title: 'Phụ nữ nặn gốm, đàn ông làm việc nặng', summary: 'Trước đây phụ nữ đảm nhiệm nghề nặn gốm, đàn ông đào đất, nung và gánh gốm; theo Wikipedia, truyền thống ấy vẫn được tiếp nối.',
      claims: [{ sourceId: 'wiki-vi-bau-truc', section: 'Xuất xứ', quote: 'Trước đây, nghề này do phụ nữ đảm nhiệm' }],
    },
    {
      id: 'pottery-1832-name', topic: 'pottery', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1832 }, dateLabel: 'Năm 1832',
      title: 'Làng mang tên hành chính Vĩnh Thuận', summary: 'Wikipedia ghi làng có tên hành chính Vĩnh Thuận từ thời Minh Mạng (1832).',
      claims: [{ sourceId: 'wiki-vi-bau-truc', section: 'Xuất xứ', quote: 'làng có địa danh hành chính là làng Vĩnh Thuận từ thời Minh Mạng (1832)' }],
      boundary: 'Chỉ nói về tên làng, không nói về thay đổi kỹ thuật làm gốm.',
    },
    {
      id: 'pottery-1964-flood', topic: 'pottery', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1964 }, dateLabel: 'Năm 1964 (Giáp Thìn)',
      title: 'Lụt lớn, làng dời đi', summary: 'Sau trận lụt năm 1964, làng dời lên chỗ cao có nhiều trúc, cạnh ao Danaw Panrang; tên Bàu Trúc có từ đó.',
      claims: [{ sourceId: 'wiki-vi-bau-truc', section: 'Xuất xứ', quote: 'Sau trận lụt lớn năm 1964 (Giáp Thìn), làng dời về nơi cao ráo hơn' }],
    },
    {
      id: 'pottery-2017-national', topic: 'pottery', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'day', iso: '2017-10-20' }, dateLabel: '20/10/2017 (lễ công bố)',
      title: 'Di sản văn hóa phi vật thể quốc gia', summary: '“Nghệ thuật làm gốm truyền thống của người Chăm làng Bàu Trúc” được công bố đưa vào danh mục di sản phi vật thể quốc gia.',
      claims: [{ sourceId: 'wiki-vi-bau-truc', section: 'Giá trị sản phẩm', quote: 'ngày 20/10/2017, Ủy ban nhân dân tỉnh Ninh Thuận ... tổ chức Lễ công bố và đón nhận' }],
      boundary: 'Đây là ngày lễ công bố, không phải ngày ký quyết định. Liên kết nguồn [3] trên Wikipedia đã hỏng.',
    },
    {
      id: 'pottery-2022-unesco', topic: 'pottery', stage: 'phat-trien', kind: 'documented', status: 'cross-checked',
      date: { kind: 'day', iso: '2022-11-29' }, dateLabel: '29/11/2022',
      title: 'UNESCO ghi danh cần bảo vệ khẩn cấp', summary: 'Nghệ thuật làm gốm của người Chăm được ghi danh vào Danh sách Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp.',
      claims: [
        { sourceId: 'wiki-vi-bau-truc', section: 'Giá trị sản phẩm', quote: 'Ngày 29 tháng 11 năm 2022 ... chính thức được UNESCO ghi danh' },
        { sourceId: 'repo-unesco-pottery', section: 'Hồ sơ', quote: 'Art of pottery-making of Chăm people (USL 01574)', quoteType: 'paraphrase' },
      ],
      boundary: 'Ghi danh áp dụng cho nghệ thuật làm gốm của người Chăm, không riêng làng Bàu Trúc.',
    },
    {
      id: 'pottery-recent-market', topic: 'pottery', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'relative', text: 'Những năm gần đây' }, dateLabel: 'Những năm gần đây',
      title: 'Thị trường làm hoa văn đổi khác', summary: 'Theo Wikipedia, nhu cầu thị trường khiến hoa văn tinh vi hơn và kiểu dáng gốm thay đổi dần.',
      claims: [{ sourceId: 'wiki-vi-bau-truc', section: 'Tạo hình', quote: 'nhu cầu thị trường khiến hoa văn trở nên tinh vi hơn' }],
    },
  ],
};
