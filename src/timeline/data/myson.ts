import type { TopicTimeline } from '../types';

export const mysonTimeline: TopicTimeline = {
  topic: 'myson',
  label: 'Mỹ Sơn · tháp C1',
  stages: [
    { stage: 'sinh-ra', label: 'Sinh ra — Ngôi đền gỗ đầu tiên', question: 'Một thánh địa bắt đầu từ đâu khi ngôi đền đầu tiên đã không còn?',
      gaps: ['Năm trị vì của Bhadravarman I: hai bản Wikipedia lệch nhau một năm.'] },
    { stage: 'lon-len', label: 'Lớn lên — Chín thế kỷ xây dựng', question: 'Vì sao các vua nối nhau xây ở cùng một thung lũng?',
      gaps: ['Wikipedia không ghi niên đại xây dựng riêng của tháp C1 (chỉ có niên đại theo phong cách A1, thế kỷ X).', 'Vị thần thờ ở C1: Wikipedia không ghi, chỉ hồ sơ UNESCO có.'] },
    { stage: 'hoc-hoi', label: 'Học hỏi — Lãng quên, tìm lại, đổ nát', question: 'Một di tích “được tìm lại” nghĩa là ai tìm, tìm cho ai?',
      gaps: ['Năm phát hiện lại: 1898 (bản tiếng Anh) hay 1885 (bản tiếng Việt).', 'Mức hư hại riêng của C1 trong chiến tranh: không có.'] },
    { stage: 'phat-trien', label: 'Phát triển — Di sản thế giới', question: 'Bảo tồn một phế tích là giữ lại điều gì?',
      gaps: ['Hiện trạng riêng của C1 và các đợt trùng tu C1: không có.'] },
  ],
  events: [
    {
      id: 'myson-bhadravarman', topic: 'myson', stage: 'sinh-ra', kind: 'documented', status: 'conflict',
      date: { kind: 'century', from: 4 }, dateLabel: 'Thế kỷ IV',
      title: 'Vua Bhadravarman I lập đền thờ', summary: 'Bhadravarman I dựng thánh đường thờ linga và Shiva (Bhadreśvara); ngôi đền đầu tiên được làm bằng gỗ.',
      claims: [
        { sourceId: 'wiki-en-my-son', section: 'Bhadravarman and Bhadreśvara', quote: 'who ruled from 380 until 413' },
        { sourceId: 'wiki-vi-my-son', section: 'Lịch sử', quote: 'một đền thờ đầu tiên được làm bằng gỗ vào thế kỷ IV' },
      ],
      conflicts: [{ sourceId: 'wiki-vi-my-son', says: 'Trị vì 381 – 413 (bản tiếng Anh ghi 380 – 413); trang Wikipedia tiếng Việt về Chăm Pa lại ghi Bhadravarman 349 – 361' }],
    },
    {
      id: 'myson-fire-535', topic: 'myson', stage: 'lon-len', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 535, approx: true }, dateLabel: 'Năm 535 hoặc 536',
      title: 'Đền gỗ bị lửa thiêu', summary: 'Ngôi đền ban đầu bị một trận hỏa hoạn lớn thiêu hủy dưới thời Rudravarman I.',
      claims: [{ sourceId: 'wiki-en-my-son', section: 'Sambhuvarman', quote: 'consumed by a great fire in 535 or 536 AD' }],
    },
    {
      id: 'myson-sambhuvarman', topic: 'myson', stage: 'lon-len', kind: 'documented', status: 'conflict',
      date: { kind: 'century', from: 7 }, dateLabel: 'Đầu thế kỷ VII',
      title: 'Sambhuvarman dựng lại đền', summary: 'Vua Sambhuvarman dựng lại đền và dâng đền A1 cho thần Sambhubhadreśvara; Wikipedia tiếng Việt ghi đền được xây lại bằng gạch.',
      claims: [
        { sourceId: 'wiki-en-my-son', section: 'Sambhuvarman', quote: 'who reigned from 572 until 629 ... rebuilt the temple' },
        { sourceId: 'wiki-vi-my-son', section: 'Lịch sử', quote: 'đã dùng gạch để xây dựng lại ngôi đền' },
      ],
      conflicts: [{ sourceId: 'wiki-vi-my-son', says: 'Trị vì 577 – 629' }],
    },
    {
      id: 'myson-c10-c11', topic: 'myson', stage: 'lon-len', kind: 'documented', status: 'needs-verification',
      date: { kind: 'century', from: 10, to: 11 }, dateLabel: 'Cuối thế kỷ X – thế kỷ XI',
      title: 'Phần lớn đền còn lại được xây', summary: 'Wikipedia tiếng Anh ghi phần lớn các đền còn lại do Harivarman II và Harivarman IV xây.',
      claims: [{ sourceId: 'wiki-en-my-son', section: 'Later developments', quote: 'Most of the extant temples ... were built in the late 10th century and 11th century AD' }],
    },
    {
      id: 'myson-c1-style', topic: 'myson', stage: 'lon-len', kind: 'style-date', status: 'needs-verification',
      date: { kind: 'century', from: 10 }, dateLabel: 'Phong cách thế kỷ X',
      title: 'C1 theo phong cách Mỹ Sơn A1', summary: 'Wikipedia tiếng Việt xếp C1 vào kiểu kiến trúc Mỹ Sơn A1, thế kỷ X.',
      place: 'Nhóm C',
      claims: [{ sourceId: 'wiki-vi-my-son', section: 'Kiến trúc', quote: 'kiểu Mỹ Sơn A1 (thế kỷ X, Mỹ Sơn B5, B6, B7, B9, C1, C2, C5, D1, D2, D4)' }],
      boundary: 'Đây là niên đại theo phong cách, không phải năm xây dựng.',
    },
    {
      id: 'myson-1243', topic: 'myson', stage: 'lon-len', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1243 }, dateLabel: 'Năm 1243',
      title: 'Bia đáng kể cuối cùng', summary: 'Wikipedia tiếng Anh ghi bia trụ của vua Jaya Indravarman V năm 1243 là ghi chép Chăm quan trọng cuối cùng ở Mỹ Sơn.',
      claims: [{ sourceId: 'wiki-en-my-son', section: 'Later developments', quote: 'a pillar inscription of King Jaya Indravarman V dated 1243 AD' }],
    },
    {
      id: 'myson-abandoned', topic: 'myson', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'century', from: 15, approx: true }, dateLabel: 'Từ đầu thế kỷ XV',
      title: 'Chìm vào lãng quên', summary: 'Đầu thế kỷ XV, người Chăm mất vùng đất phía bắc, trong đó có Mỹ Sơn; khu đền dần bị bỏ hoang.',
      claims: [
        { sourceId: 'wiki-en-my-son', section: 'Later developments', quote: 'By the early 15th century, the Cham had lost their northernmost lands, including the area of Mỹ Sơn' },
        { sourceId: 'wiki-vi-my-son', section: 'Khảo cổ học', quote: 'đã chìm trong lãng quên hàng thế kỷ' },
      ],
    },
    {
      id: 'myson-rediscovery', topic: 'myson', stage: 'hoc-hoi', kind: 'documented', status: 'conflict',
      date: { kind: 'year', year: 1898 }, dateLabel: 'Cuối thế kỷ XIX (1898 hoặc 1885 tùy nguồn)',
      title: 'Người Pháp “phát hiện lại”', summary: 'Wikipedia tiếng Anh ghi Camille Paris phát hiện lại khu đền năm 1898; một năm sau, EFEO bắt đầu nghiên cứu.',
      claims: [{ sourceId: 'wiki-en-my-son', section: 'Modern scholarship', quote: 'It was rediscovered in 1898 by the Frenchman Camille Michel Paris' }],
      conflicts: [{ sourceId: 'wiki-vi-my-son', says: '"đến năm 1885, nó mới được phát hiện"' }],
      boundary: '“Phát hiện lại” là cách nhìn của giới nghiên cứu phương Tây; không ngụ ý cư dân địa phương không biết đến nơi này.',
    },
    {
      id: 'myson-1904-befeo', topic: 'myson', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1904 }, dateLabel: 'Năm 1904',
      title: 'Parmentier và Finot công bố', summary: 'Henri Parmentier mô tả phế tích và Louis Finot công bố văn bia trên tập san BEFEO.',
      claims: [{ sourceId: 'wiki-en-my-son', section: 'Modern scholarship', quote: 'In 1904, they published their initial findings in the journal ... (BEFEO)' }],
    },
    {
      id: 'myson-1937-restoration', topic: 'myson', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'range', from: 1937, to: 1943 }, dateLabel: '1937 – 1943',
      title: 'Những đợt trùng tu đầu tiên', summary: 'Người Pháp trùng tu đền A1 năm 1937 – 1938, rồi các đền khác năm 1939 – 1943; Wikipedia tiếng Việt kể tên C2 và C3.',
      claims: [
        { sourceId: 'wiki-en-my-son', section: 'Restoration', quote: 'In 1937, French scholars began to restore the temples' },
        { sourceId: 'wiki-vi-my-son', section: 'Bảo tồn', quote: 'từ năm 1939 đến 1943, các tháp B5, B4, C2, C3, D1, D2 được trùng tu' },
      ],
      boundary: 'Không có nguồn nói C1 được trùng tu trong giai đoạn này.',
    },
    {
      id: 'myson-1969-bombing', topic: 'myson', stage: 'hoc-hoi', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1969 }, dateLabel: 'Tháng 8/1969',
      title: 'Bom đạn chiến tranh', summary: 'Máy bay Mỹ ném bom khu vực; tổ hợp A, gồm tháp A1, gần như bị phá hủy.',
      claims: [
        { sourceId: 'wiki-en-my-son', section: 'Restoration', quote: 'when United States aircraft bombed the region in August 1969' },
        { sourceId: 'wiki-vi-my-son', section: 'Bảo tồn', quote: 'bị hủy diệt năm 1969' },
      ],
    },
    {
      id: 'myson-1981-poland', topic: 'myson', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'year', year: 1981 }, dateLabel: 'Năm 1981',
      title: 'Kazimierz Kwiatkowski và đoàn Ba Lan', summary: 'Một nhóm chuyên gia bảo tồn Ba Lan do Kazimierz Kwiatkowski dẫn đầu tiến hành trùng tu.',
      claims: [{ sourceId: 'wiki-en-my-son', section: 'Restoration', quote: 'In 1981, the restoration works were carried out by a team of Polish conservators from Lublin' }],
    },
    {
      id: 'myson-1999-unesco', topic: 'myson', stage: 'phat-trien', kind: 'documented', status: 'cross-checked',
      date: { kind: 'year', year: 1999 }, dateLabel: 'Năm 1999',
      title: 'Di sản thế giới UNESCO', summary: 'Thánh địa Mỹ Sơn được ghi danh tại kỳ họp thứ 23 của Ủy ban Di sản Thế giới, theo tiêu chí (ii) và (iii).',
      claims: [
        { sourceId: 'wiki-en-my-son', section: 'Infobox', quote: '1999 (23rd Session) · Cultural: (ii), (iii)' },
        { sourceId: 'repo-unesco-myson', section: 'List entry 949', quote: 'My Son Sanctuary', quoteType: 'paraphrase' },
      ],
      conflicts: [{ sourceId: 'wiki-vi-my-son', says: 'Phần chữ ghi “C (III)” hai lần; infobox ghi (ii), (iii)' }],
    },
    {
      id: 'myson-2002-2022', topic: 'myson', stage: 'phat-trien', kind: 'documented', status: 'needs-verification',
      date: { kind: 'range', from: 2002, to: 2022 }, dateLabel: '2002 – 2022',
      title: 'Nhiều bên cùng bảo tồn', summary: 'Việt Nam chi khoảng 440.000 USD giai đoạn 2002 – 2004; Ý tài trợ dự án UNESCO; Nhật tài trợ nhà trưng bày khánh thành năm 2005; Ấn Độ (ASI) trùng tu ba nhóm đền giai đoạn 2017 – 2022.',
      claims: [
        { sourceId: 'wiki-vi-my-son', section: 'Bảo tồn', quote: 'Trong giai đoạn từ năm 2002 đến 2004 ... khoảng 7 tỷ VNĐ (USD 440.000)' },
        { sourceId: 'wiki-en-my-son', section: 'Restoration', quote: 'restored by ASI during 2017-22 at an outlay of US$2.25 million' },
      ],
    },
  ],
};
