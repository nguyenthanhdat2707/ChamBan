import type { TopicTimeline } from '../types';

export const garmentTimeline: TopicTimeline = {
  topic: 'garment',
  label: 'Trang phục',
  stages: [
    { stage: 'sinh-ra', label: 'Sinh ra — Dấu vết đầu tiên', question: 'Ta biết sớm nhất điều gì về vải và cách mặc của người Chăm?',
      gaps: ['Không trang Wikipedia nào nêu thời điểm ra đời của trang phục Chăm.', 'Nguồn học thuật về y phục khắc trên điêu khắc Champa: chưa có.'] },
    { stage: 'lon-len', label: 'Lớn lên — Trong đời sống và nghi lễ', question: 'Một bộ đồ được mặc vào dịp nào thì mới có ý nghĩa?',
      gaps: ['Mục Trang phục của Wikipedia tiếng Việt không có chú thích nguồn.', 'Tên talei kabak / talei ka-in chỉ có trong VTV 2024, Wikipedia không có.'] },
    { stage: 'hoc-hoi', label: 'Học hỏi — Truyền nghề và thăng trầm', question: 'Ai giữ cách làm khi hoàn cảnh thay đổi?',
      gaps: ['Wikipedia không có thông tin về thay đổi trang phục thời Nguyễn, Minh Mạng hay thời Pháp.', 'Thời điểm ảnh hưởng của Hồi giáo lên màu lễ phục: không ghi năm.'] },
    { stage: 'phat-trien', label: 'Phát triển — Hôm nay', question: 'Giữ gìn có nghĩa là giữ nguyên không?',
      gaps: ['Năm công nhận di sản (nếu có) của nghề dệt Mỹ Nghiệp: chưa tìm thấy.', 'Năm công nhận di sản của lễ Katê: Wikipedia không ghi.'] },
  ],
  events: [
    {
      id: 'garment-my-nghiep-c10', topic: 'garment', stage: 'sinh-ra', kind: 'tradition', status: 'needs-verification',
      date: { kind: 'century', from: 10, approx: true }, dateLabel: 'Thế kỷ X (theo lời truyền miệng)',
      title: 'Nghề dệt ở Mỹ Nghiệp theo lời truyền', summary: 'Wikipedia thuật lại rằng, theo nghệ nhân truyền miệng, nghề dệt thổ cẩm có ở Mỹ Nghiệp từ thế kỷ X; tổ nghề chưa rõ là ai.',
      place: 'Mỹ Nghiệp, Ninh Phước',
      claims: [{ sourceId: 'wiki-vi-my-nghiep', section: 'Lịch sử', quote: 'theo các nghệ nhân truyền miệng ... từ rất lâu, vào thế kỷ 10' }],
      boundary: 'Đây là lời truyền được thuật lại, không có nguồn ngoài; không trình bày như niên đại đã xác minh.',
    },
    {
      id: 'garment-c2-presence', topic: 'garment', stage: 'sinh-ra', kind: 'context', status: 'needs-verification',
      date: { kind: 'century', from: 2 }, dateLabel: 'Thế kỷ II',
      title: 'Ghi chép sớm nhất về người Chăm', summary: 'Ghi chép sớm nhất về sự hiện diện của người Chăm có từ thế kỷ II; điều này không cho biết gì về trang phục.',
      claims: [
        { sourceId: 'wiki-vi-nguoi-cham', section: 'Lịch sử', quote: 'Những ghi chép sớm nhất được biết đến về sự hiện diện của người Chăm ở Đông Dương có từ thế kỷ 2 SCN' },
        { sourceId: 'wiki-en-chams', section: 'Early history', quote: 'Earliest known records of Cham presence in Indochina date back to the second century CE' },
      ],
      boundary: 'Chỉ nói về sự hiện diện của người Chăm, không phải trang phục.',
    },
    {
      id: 'garment-items', topic: 'garment', stage: 'lon-len', kind: 'documented', status: 'needs-verification',
      date: { kind: 'unknown' }, dateLabel: 'Chưa rõ thời điểm',
      title: 'Lễ phục nữ: áo dài trắng và khăn dài vắt chéo', summary: 'Wikipedia mô tả lễ phục nữ gồm áo dài màu trắng, khăn đội đầu, khăn dài vắt chéo từ vai xuống hông, váy xếp khi làm lễ và váy ống khi mặc thường ngày.',
      claims: [{ sourceId: 'wiki-vi-nguoi-cham', section: 'Trang phục', quote: 'Lễ phục thường có chiếc khăn vắt vai ngoài chiếc áo dài màu trắng' }],
      boundary: 'Mục này không có chú thích nguồn; không gán cho bộ áo trong ảnh bảo tàng.',
    },
    {
      id: 'garment-kate', topic: 'garment', stage: 'lon-len', kind: 'documented', status: 'needs-verification',
      date: { kind: 'relative', text: 'Hằng năm, tháng 7 lịch Chăm (khoảng 25/9 – 25/10 dương lịch)' }, dateLabel: 'Hằng năm · tháng 7 lịch Chăm',
      title: 'Lễ hội Katê', summary: 'Lễ hội tưởng nhớ người đã khuất và các vị anh hùng được tôn làm thần. Phần lễ có nghi thức đón rước phục y và mặc phục y cho tượng thần.',
      claims: [{ sourceId: 'wiki-vi-kate', section: 'Nội dung', quote: 'Nghi thức hành lễ đón rước phục y, lễ mở cửa tháp, lễ tắm tượng thần, lễ mặc phục y cho tượng thần' }],
      boundary: '“Phục y” ở đây là y phục dâng tượng thần, không phải trang phục của người dự lễ.',
    },
    {
      id: 'garment-islam-white', topic: 'garment', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'unknown' }, dateLabel: 'Chưa rõ thời điểm',
      title: 'Lễ phục thiên về màu trắng', summary: 'Wikipedia giải thích lễ phục cả nam lẫn nữ thiên về màu trắng vì có nhóm theo đạo Hồi, nhưng không ghi thời điểm.',
      claims: [{ sourceId: 'wiki-vi-nguoi-cham', section: 'Trang phục', quote: 'vì có nhóm cơ bản là theo đạo Hồi nên cả nam và nữ lễ phục thiên về màu trắng' }],
      boundary: 'Không có chú thích; không suy ra mốc thay đổi.',
    },
    {
      id: 'garment-c21-yarn', topic: 'garment', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'century', from: 21 }, dateLabel: 'Thế kỷ XXI',
      title: 'Sợi và phẩm màu mua từ nơi khác', summary: 'Theo Wikipedia, người Chăm vẫn dệt bằng khung cửi truyền thống, nhưng sang thế kỷ XXI sợi và thuốc nhuộm không còn làm tại địa phương.',
      claims: [{ sourceId: 'wiki-vi-nguoi-cham', section: 'Kinh tế', quote: 'đến thế kỷ 21 thì nguyên liệu sợi và phẩm màu không còn sản xuất ở địa phương nữa' }],
      boundary: 'Chú thích [52] là một bài RFA năm 2018 về du lịch làng Chăm; cần đọc nguồn gốc trước khi dùng.',
    },
    {
      id: 'garment-museum-2014', topic: 'garment', stage: 'phat-trien', kind: 'documented', status: 'cross-checked',
      date: { kind: 'day', iso: '2014-08-04' }, dateLabel: '04/08/2014 (ngày chụp ảnh)',
      title: 'Bộ trang phục trong bảo tàng', summary: 'Ảnh chụp bộ trang phục Chăm trưng bày tại Bảo tàng Phụ nữ Việt Nam; đây là tư liệu cho mô hình 3D hiện có.',
      claims: [{ sourceId: 'repo-museum-photo-2014', section: 'Thông tin tệp', quote: 'Costume, Cham, Ninh Thuan, 1994, silk' }],
      boundary: '“1994” là một phần tên tệp, chưa được xác nhận là năm làm áo.',
    },
    {
      id: 'garment-kate-colors-2024', topic: 'garment', stage: 'phat-trien', kind: 'documented', status: 'cross-checked',
      date: { kind: 'day', iso: '2024-11-15' }, dateLabel: 'Bài báo 15/11/2024',
      title: 'Màu áo dự Katê đa dạng hơn', summary: 'VTV ghi áo dài nữ trước kia thường trắng hoặc đen, nay đa dạng màu sắc hơn ở trang phục dự lễ hội.',
      claims: [{ sourceId: 'repo-vtv-kate-2024', section: 'Bài viết', quote: 'áo dài nữ trước kia thường trắng/đen, nay đa dạng màu sắc hơn', quoteType: 'paraphrase' }],
      boundary: 'Nói về thực hành trang phục dự lễ nói chung, không phải sự thay đổi của bộ áo bảo tàng.',
    },
    {
      id: 'garment-my-nghiep-today', topic: 'garment', stage: 'phat-trien', kind: 'documented', status: 'cross-checked',
      date: { kind: 'day', iso: '2023-11-02' }, dateLabel: 'Bài báo 02/11/2023',
      title: 'Mỹ Nghiệp dệt thủ công hôm nay', summary: 'Báo Văn Hóa ghi lời nghệ nhân về nghề dệt thủ công, hoa văn và sản phẩm hiện nay; Wikipedia mô tả làng vẫn dệt không dùng máy.',
      place: 'Mỹ Nghiệp',
      claims: [
        { sourceId: 'repo-baovanhoa-my-nghiep-2023', section: 'Bài viết', quote: 'lời nghệ nhân về dệt thủ công, hoa văn và sản phẩm hiện nay', quoteType: 'paraphrase' },
        { sourceId: 'wiki-vi-my-nghiep', section: 'Mở đầu', quote: 'không hề sử dụng máy móc, bảo lưu tốt gần như nguyên vẹn các công đoạn' },
      ],
      boundary: 'Không có nguồn nối Mỹ Nghiệp với bộ áo bảo tàng.',
    },
  ],
};
