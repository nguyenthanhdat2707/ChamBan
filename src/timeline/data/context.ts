import type { TimelineEvent } from '../types';

// Shared Champa background. kind = 'context': these events frame the four
// topics but are never evidence that a garment, relief, pot or tower changed.
export const contextEvents: TimelineEvent[] = [
  {
    id: 'ctx-192-lam-ap', topic: 'context', stage: 'sinh-ra', kind: 'context', status: 'needs-verification',
    date: { kind: 'year', year: 192 }, dateLabel: 'Năm 192',
    title: 'Lâm Ấp hình thành', summary: 'Cả hai bản Wikipedia ghi Lâm Ấp xuất hiện từ năm 192 sau cuộc nổi dậy chống nhà Hán; quan hệ Lâm Ấp – Champa được bản tiếng Anh ghi là chưa rõ.',
    claims: [
      { sourceId: 'wiki-vi-champa', section: 'Lâm Ấp (192 - 757)', quote: 'bắt đầu từ năm 192 ở khu vực Huế ngày nay' },
      { sourceId: 'wiki-en-champa', section: 'Lead', quote: 'that was in existence since 192 AD' },
    ],
    boundary: 'Không dùng làm "năm ra đời" của bất kỳ hiện vật hay trang phục nào.',
  },
  {
    id: 'ctx-c4-indianization', topic: 'context', stage: 'sinh-ra', kind: 'context', status: 'conflict',
    date: { kind: 'century', from: 4 }, dateLabel: 'Khoảng thế kỷ IV',
    title: 'Tiếp nhận văn minh Ấn Độ', summary: 'Wikipedia ghi Champa hấp thu văn minh Ấn Độ qua Phù Nam vào thế kỷ IV; infobox bản tiếng Anh lại ghi Hindu–Phật giáo "từ thế kỷ V".',
    claims: [
      { sourceId: 'wiki-vi-champa', section: 'Lâm Ấp', quote: 'Vào thế kỷ 4, từ nước láng giềng Phù Nam... hấp thu nền văn minh Ấn Độ' },
      { sourceId: 'wiki-en-champa', section: 'Lead', quote: 'from neighboring Funan in the 4th century AD' },
    ],
    conflicts: [{ sourceId: 'wiki-en-champa', says: 'Infobox: "From 5th century: Hinduism–Buddhism"' }],
  },
  {
    id: 'ctx-875-indrapura', topic: 'context', stage: 'lon-len', kind: 'context', status: 'needs-verification',
    date: { kind: 'range', from: 875, to: 982 }, dateLabel: '875 – 982',
    title: 'Indrapura (Đồng Dương)', summary: 'Vua Indravarman II lập triều mới ở Indrapura, Quảng Nam; Phật giáo Đại thừa giữ vai trò lớn đến năm 925.',
    claims: [{ sourceId: 'wiki-vi-champa', section: 'Indrapura', quote: 'Năm 875, vua Indravarman II đã xây dựng nên triều đại mới ở Indrapura' }],
  },
  {
    id: 'ctx-c9-c10-apogee', topic: 'context', stage: 'lon-len', kind: 'context', status: 'needs-verification',
    date: { kind: 'century', from: 9, to: 10 }, dateLabel: 'Thế kỷ IX – X',
    title: 'Thời kỳ hưng thịnh', summary: 'Cả hai bản Wikipedia mô tả thế kỷ IX – X là đỉnh cao của Champa.',
    claims: [
      { sourceId: 'wiki-en-champa', section: 'Lead', quote: 'Champa reached its apogee in the 9th and 10th centuries CE' },
      { sourceId: 'wiki-vi-champa', section: 'Indrapura', quote: 'hưng thịnh nhất vào thế kỷ 9 và 10' },
    ],
  },
  {
    id: 'ctx-982-vijaya', topic: 'context', stage: 'hoc-hoi', kind: 'context', status: 'needs-verification',
    date: { kind: 'range', from: 982, to: 1471 }, dateLabel: '982 – 1471',
    title: 'Vijaya (Đồ Bàn, Bình Định)', summary: 'Sau khi Lê Hoàn đánh Indrapura năm 982, trung tâm Champa chuyển vào Vijaya.',
    claims: [{ sourceId: 'wiki-vi-champa', section: 'Vijaya', quote: 'Lê Hoàn đánh chiếm và tàn phá Indrapura' }],
  },
  {
    id: 'ctx-1471', topic: 'context', stage: 'hoc-hoi', kind: 'context', status: 'needs-verification',
    date: { kind: 'year', year: 1471 }, dateLabel: 'Năm 1471',
    title: 'Kinh đô Vijaya thất thủ', summary: 'Lê Thánh Tông tấn công và phá kinh đô Vijaya; lãnh thổ Champa thu hẹp về phía nam.',
    claims: [
      { sourceId: 'wiki-vi-champa', section: 'Vijaya', quote: 'tới năm 1471 vua Lê Thánh Tông chỉ huy tấn công Chăm Pa, phá hủy kinh đô Vijaya' },
      { sourceId: 'wiki-en-champa', section: 'Infobox', quote: 'Vietnamese conquest of Champa 1471' },
    ],
  },
  {
    id: 'ctx-1693-1697-panduranga', topic: 'context', stage: 'hoc-hoi', kind: 'context', status: 'conflict',
    date: { kind: 'range', from: 1692, to: 1697 }, dateLabel: 'Cuối thế kỷ XVII (1692/1693/1697 tùy nguồn)',
    title: 'Panduranga thành Thuận Thành Trấn', summary: 'Panduranga trở thành vùng tự trị dưới chúa Nguyễn; các trang ghi năm khác nhau.',
    claims: [
      { sourceId: 'wiki-vi-champa', section: 'Mục lục', quote: 'Thuận Thành Trấn (1693 - 1832)' },
      { sourceId: 'wiki-en-champa', section: 'Infobox caption', quote: 'reorganized as vassal state of Đại Việt in 1697' },
    ],
    conflicts: [{ sourceId: 'wiki-en-chams', says: 'Cùng một trang ghi cả 1692 và 1693' }],
  },
  {
    id: 'ctx-1832-annexation', topic: 'context', stage: 'hoc-hoi', kind: 'context', status: 'needs-verification',
    date: { kind: 'year', year: 1832 }, dateLabel: 'Năm 1832',
    title: 'Minh Mạng sáp nhập Panduranga', summary: 'Phần lãnh thổ cuối cùng của Champa bị sáp nhập dưới triều Nguyễn.',
    claims: [
      { sourceId: 'wiki-en-champa', section: 'Lead', quote: 'In 1832, the Vietnamese emperor Minh Mạng annexed the remaining Cham territories' },
      { sourceId: 'wiki-vi-nguoi-cham', section: 'Sự sụp đổ', quote: 'Năm 1832, Hoàng đế Việt Nam là Minh Mạng sáp nhập phần lãnh thổ cuối cùng' },
    ],
    boundary: 'Wikipedia không nói gì về tác động của sự kiện này lên trang phục, nghề gốm hay nghề dệt. Không tự nối.',
  },
];
