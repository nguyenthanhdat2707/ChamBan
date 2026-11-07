export type LabTrial = 'pottery' | 'weaving';

export type LabSource = { title: string; url: string };
export type LabEvidence = {
  title: string;
  observed: string;
  sourced: string;
  interpretation?: string;
  unknown: string;
  sources: LabSource[];
};

export const labContent: Record<LabTrial, {
  title: string;
  question: string;
  steps: { title: string; detail: string }[];
  evidence: LabEvidence;
  comparison: { image: string; alt: string; caption: string; source: LabSource };
}> = {
  pottery: {
    title: 'Từ đất đến đường sóng',
    question: 'Một đường trên đất mềm liên quan thế nào đến chiếc lu đã nung?',
    steps: [
      { title: 'Chuẩn bị đất', detail: 'UNESCO ghi đất sét, cát và nước là vật liệu địa phương. Độ ẩm và cách xử lý đất ảnh hưởng đến thao tác; màn hình không tái tạo cảm giác này.' },
      { title: 'Tạo dáng', detail: 'Người làm đi quanh khối đất để nâng và chỉnh dáng. Chiếc lu trên màn hình chỉ là mô hình diễn giải.' },
      { title: 'Tạo dấu', detail: 'Nghiên cứu của IIAS mô tả lược tathi tạo đường sóng trên đất còn ướt. Bạn thử giữ nhịp của một nét; thao tác thật cần dụng cụ và kinh nghiệm.' },
      { title: 'Nung', detail: 'UNESCO mô tả cách nung ngoài trời bằng củi và rơm. Màu trên chiếc lu minh họa không cho biết nhiệt độ hoặc lịch sử của một hiện vật cụ thể.' },
    ],
    evidence: {
      title: 'Đường sóng trên gốm Chăm',
      observed: 'Bạn đã kéo trực tiếp trên chiếc lu 3D để làm hiện dải sóng minh họa. Đường sóng này được dựng sẵn, không ghi lại chính xác nét tay của bạn.',
      sourced: 'Tư liệu về Bàu Trúc ghi nhận mô típ sóng nước và dụng cụ dạng lược gọi là tathi dùng để tạo đường sóng trên đất ướt.',
      interpretation: 'Một bài giới thiệu của Ủy ban Nhà nước về người Việt Nam ở nước ngoài mô tả hoa văn gốm Bàu Trúc thể hiện sông nước và các hình ảnh thiên nhiên. Đây là diễn giải ở cấp nghề, không phải lời giải cho dải sóng trên mô hình 3D.',
      unknown: 'Chưa có lời người làm về ý nghĩa của một đường sóng cụ thể trên chiếc lu minh họa. Không thể khẳng định nó gợi nhớ một sự kiện hay mang ý nghĩa nghi lễ.',
      sources: [
        { title: 'IIAS · Kỹ thuật và hoa văn Bàu Trúc', url: 'https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia' },
        { title: 'Ủy ban Nhà nước về người Việt Nam ở nước ngoài · Tinh hoa gốm Chăm', url: 'https://scov.gov.vn/ban-sac-van-hoa/tinh-hoa-gom-cham.html' },
      ],
    },
    comparison: {
      image: '/images/bau-truc.jpg',
      alt: 'Ảnh gốm Bàu Trúc dùng để đối chiếu với mô hình minh họa',
      caption: 'Ảnh gốm Bàu Trúc; chiếc lu 3D là mô hình diễn giải để thử thao tác.',
      source: { title: 'Wikimedia Commons · Ảnh gốm Bàu Trúc', url: 'https://commons.wikimedia.org/wiki/File:G%E1%BB%91m_B%C3%A0u_Tr%C3%BAc.JPG' },
    },
  },
  weaving: {
    title: 'Từ sợi đến mặt vải',
    question: 'Điều gì thay đổi khi từng hàng sợi ngang đi qua sợi dọc?',
    steps: [
      { title: 'Nhìn sợi dọc', detail: 'Các sợi chạy theo chiều dài tạo một hướng của mặt vải. Khung trong lab là sơ đồ, không phải bản sao khung dệt của người làm.' },
      { title: 'Đưa sợi ngang', detail: 'Thử đưa con thoi qua lại để thấy hai hướng sợi đan với nhau. Bản thử giản lược nhiều động tác và kỹ năng thật.' },
      { title: 'Đọc mô típ', detail: 'Sau khi có mặt vải, bạn có thể mở thẻ về mô típ quả trám được ghi nhận ở Mỹ Nghiệp. Thẻ không gán mô típ đó cho dải vải bảo tàng.' },
      { title: 'Trở lại trang phục', detail: 'Đối chiếu vị trí dải thắt trên ảnh hiện vật. Ảnh chưa đủ để xác nhận kỹ thuật, hoa văn và người dệt chính dải ấy.' },
    ],
    evidence: {
      title: 'Bingu tamun · mô típ quả trám',
      observed: 'Dải trong lab là sơ đồ đan sợi, chưa tái hiện một hoa văn dệt thật.',
      sourced: 'Hội Liên hiệp Phụ nữ Việt Nam ghi bingu tamun (hình quả trám) là một hoa văn được nghệ nhân Mỹ Nghiệp dệt làm nền cho khăn, vải may áo và dây thắt lưng.',
      interpretation: 'Cổng thông tin du lịch nông thôn mô tả bingu tamun là biểu tượng cho sự sinh sôi. Đây là cách giải thích của nguồn đó về mô típ truyền thống, không phải ý nghĩa mặc định của mọi hình quả trám.',
      unknown: 'Chưa có ảnh đủ gần hoặc hồ sơ để xác nhận dải thắt trên hiện vật bảo tàng mang mô típ này, được dệt tại Mỹ Nghiệp hay có cùng cách hiểu.',
      sources: [
        { title: 'Hội Liên hiệp Phụ nữ Việt Nam · Nghề dệt Mỹ Nghiệp', url: 'https://www.vwu.vn/web/ho-tro-phu-nu-khoi-nghiep-va-khoi-su-kinh-doanh/tin-chi-tiet/-/chi-tiet/ninh-thuan-phu-nu-my-nghiep-phat-huy-gia-tri-tho-cam-57122-4405.html' },
        { title: 'Cổng thông tin du lịch nông thôn · Hoa văn Mỹ Nghiệp', url: 'https://nongthon.vietnamtourism.gov.vn/lang-det-tho-cam-my-nghiep-noi-soi-chi-ke-chuyen-tram-nam/' },
      ],
    },
    comparison: {
      image: '/images/cham-costume.jpg',
      alt: 'Ảnh trang phục Chăm trong bảo tàng để đối chiếu vị trí dải thắt',
      caption: 'Ảnh hiện vật bảo tàng chụp năm 2014. Chưa xác nhận mô típ hoặc nơi dệt của dải thắt.',
      source: { title: 'Wikimedia Commons · Trang phục Chăm tại Bảo tàng Phụ nữ Việt Nam', url: 'https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG' },
    },
  },
};
