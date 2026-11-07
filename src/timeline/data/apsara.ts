import type { TopicTimeline } from '../types';

export const apsaraTimeline: TopicTimeline = {
  topic: 'apsara',
  label: 'Điêu khắc · Apsara Trà Kiệu',
  stages: [
    { stage: 'sinh-ra', label: 'Sinh ra — Kinh đô bên sông Thu Bồn', question: 'Trà Kiệu là nơi như thế nào trước khi có phù điêu?',
      gaps: ['Wikipedia tiếng Việt và tiếng Anh không thống nhất thời kỳ Trà Kiệu làm kinh đô.'] },
    { stage: 'lon-len', label: 'Lớn lên — Người múa và nhạc công trên đá', question: 'Ai giữ nhịp cho người múa?',
      gaps: ['Wikipedia không mô tả y phục của Apsara; chỉ hồ sơ Cục Di sản có mô tả tạo hình.'] },
    { stage: 'hoc-hoi', label: 'Học hỏi — Được tìm thấy và được giữ', question: 'Một phù điêu đi từ phế tích vào bảo tàng như thế nào?',
      gaps: ['Năm phát hiện chính xác của phù điêu: không có.', 'Năm đổi tên Musée Henri Parmentier: hai bản ghi khác nhau.'] },
    { stage: 'phat-trien', label: 'Phát triển — Bảo vật hôm nay', question: 'Vì sao một tảng đá được gọi là bảo vật?',
      gaps: ['Năm phù điêu Apsara Trà Kiệu được công nhận bảo vật quốc gia: chưa xác minh được (trang danh sách lỗi 404).'] },
  ],
  events: [
    {
      id: 'apsara-site-c1-c2', topic: 'apsara', stage: 'sinh-ra', kind: 'documented', status: 'needs-verification',
      date: { kind: 'century', from: 1, to: 2 }, dateLabel: 'Thế kỷ I – II',
      title: 'Người đến ở Trà Kiệu', summary: 'Wikipedia tiếng Anh ghi địa điểm có người cư trú từ thế kỷ I – II; ảnh hưởng Chăm bắt đầu khoảng giữa đến cuối thế kỷ IV.',
      place: 'Trà Kiệu, Duy Xuyên',
      claims: [{ sourceId: 'wiki-en-tra-kieu', section: 'Champa theory', quote: 'Occupation of the Trà Kiệu site began in the 1st-2nd century' }],
    },
    {
      id: 'apsara-simhapura', topic: 'apsara', stage: 'sinh-ra', kind: 'documented', status: 'conflict',
      date: { kind: 'range', from: 605, to: 757 }, dateLabel: '605 – 757 (theo Wikipedia tiếng Việt)',
      title: 'Kinh đô Simhapura', summary: 'Trà Kiệu được ghi là kinh đô Simhapura, nhưng các trang không thống nhất về thời kỳ.',
      claims: [{ sourceId: 'wiki-vi-tra-kieu', section: 'Kinh đô Lâm Ấp', quote: 'từ khoảng năm 605 đến năm 757, với tên gọi là Simhapura' }],
      conflicts: [
        { sourceId: 'wiki-en-tra-kieu', says: 'Phần History: "from the 4th century to the 8th century CE"' },
        { sourceId: 'wiki-en-tra-kieu', says: 'Phần Champa theory: Simhapura chỉ thành kinh đô Champa từ thế kỷ X' },
      ],
    },
    {
      id: 'apsara-c10-relief', topic: 'apsara', stage: 'lon-len', kind: 'documented', status: 'cross-checked',
      date: { kind: 'century', from: 10 }, dateLabel: 'Thế kỷ X',
      title: 'Phù điêu vũ nữ Apsara và nhạc công', summary: 'Hồ sơ Cục Di sản ghi phù điêu sa thạch thế kỷ X, mỗi mặt có một Apsara và một nhạc công; Wikipedia tiếng Anh ghi cùng niên đại.',
      claims: [
        { sourceId: 'repo-dsvh-apsara', section: 'Hồ sơ hiện vật', quote: 'phù điêu sa thạch, thế kỷ X, mỗi mặt có một Apsara và một nhạc công', quoteType: 'paraphrase' },
        { sourceId: 'wiki-en-cham-museum', section: 'Sculptures at the Museum', quote: 'Danseuse apsara et musicien gandharva, 10th century' },
      ],
      conflicts: [{ sourceId: 'wiki-en-tra-kieu', says: 'Tên tệp ảnh trên Commons ghi "7th-8th century"; ưu tiên hồ sơ Cục Di sản.' }],
      boundary: 'Đây là hình tượng thiên nữ; không chứng minh người Chăm thời đó mặc như vậy hằng ngày.',
    },
    {
      id: 'apsara-1927-claeys', topic: 'apsara', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1927 }, dateLabel: 'Năm 1927',
      title: 'J.-Y. Claeys khảo sát Trà Kiệu', summary: 'Wikipedia tiếng Anh ghi Claeys (EFEO) khảo sát Trà Kiệu từ trên không năm 1927.',
      claims: [{ sourceId: 'wiki-en-tra-kieu', section: 'Lin Yi theory', quote: 'Claeys conducted flyovers of Trà Kiệu in 1927' }],
    },
    {
      id: 'apsara-museum-1915-1919', topic: 'apsara', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'range', from: 1915, to: 1919 }, dateLabel: 'Xây 1915 – khánh thành 1919',
      title: 'Bảo tàng Điêu khắc Chăm Đà Nẵng ra đời', summary: 'EFEO đề xuất xây bảo tàng năm 1902; công trình khởi công năm 1915 và khánh thành năm 1919.',
      place: 'Đà Nẵng',
      claims: [
        { sourceId: 'wiki-vi-cham-museum', section: 'Lịch sử', quote: 'khởi công xây dựng năm 1915 ... đến năm 1919 thì hoàn tất và khánh thành với 160 cổ vật' },
        { sourceId: 'wiki-en-cham-museum', section: 'Intro', quote: 'its first building opened in 1919' },
      ],
    },
    {
      id: 'apsara-1936-collection', topic: 'apsara', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1936, approx: true }, dateLabel: 'Giữa thập niên 1930',
      title: 'Bộ sưu tập Trà Kiệu vào bảo tàng', summary: 'Bảo tàng mở rộng lần đầu để nhận thêm bộ sưu tập cổ vật khai quật ở Trà Kiệu và Tháp Mẫm.',
      claims: [{ sourceId: 'wiki-vi-cham-museum', section: 'Lịch sử', quote: 'thu nhận thêm bộ sưu tập cổ vật khai quật ở Trà Kiệu và Tháp Mẫm' }],
      boundary: 'Không nói rõ phù điêu Apsara có nằm trong đợt này hay không.',
    },
    {
      id: 'apsara-1946-looting', topic: 'apsara', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'range', from: 1946, to: 1948 }, dateLabel: '1946 – 1948',
      title: 'Bảo tàng bị cướp phá trong chiến tranh', summary: 'Bảo tàng bị cướp phá năm 1946; đến năm 1948 thu hồi lại được 150 món.',
      claims: [{ sourceId: 'wiki-vi-cham-museum', section: 'Lịch sử', quote: 'Năm 1946 ... Viện Bảo tàng Chàm bị cướp phá ... Đến năm 1948 thì thu thập lại được 150 món' }],
    },
    {
      id: 'apsara-2002-expansion', topic: 'apsara', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 2002 }, dateLabel: 'Năm 2002',
      title: 'Bảo tàng mở rộng', summary: 'Một tòa nhà hai tầng được xây thêm làm không gian trưng bày.',
      claims: [{ sourceId: 'wiki-en-cham-museum', section: 'Intro', quote: 'In 2002, the Museum was again expanded' }],
      conflicts: [{ sourceId: 'wiki-vi-cham-museum', says: 'Diện tích thêm khoảng 2.000 m² (bản tiếng Anh ghi 1.000 m²)' }],
    },
    {
      id: 'apsara-national-treasures', topic: 'apsara', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 2024 }, dateLabel: 'Tính đến năm 2024',
      title: '12 bảo vật quốc gia tại bảo tàng', summary: 'Theo Wikipedia, bảo tàng có 12 hiện vật được Thủ tướng công nhận bảo vật quốc gia, tính đến năm 2024.',
      claims: [{ sourceId: 'wiki-vi-cham-museum', section: 'Infobox', quote: '12 bảo vật quốc gia được Thủ tướng Chính phủ kí quyết định công nhận (đến năm 2024)' }],
      boundary: 'Chưa xác nhận phù điêu Apsara Trà Kiệu có trong danh sách này và được công nhận năm nào.',
    },
  ],
};
