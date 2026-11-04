export const museumSource = {
  title: 'Trang phục Chăm, Ninh Thuận · Bảo tàng Phụ nữ Việt Nam',
  detail: 'Ảnh chụp năm 2014. Tên tệp ghi 1994; chưa có hồ sơ hiện vật để xác nhận đó là năm tạo tác.',
  credit: 'Daderot · Wikimedia Commons · CC0',
  url: 'https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG',
  image: '/images/cham-costume.jpg',
} as const;

export const craftSource = {
  title: 'Làng dệt Mỹ Nghiệp · tư liệu năm 2023',
  detail: 'Báo Văn Hóa ghi nhận lời nghệ nhân về việc tiếp tục dệt thủ công, phát triển hoa văn và sản phẩm.',
  url: 'https://baovanhoa.vn/van-hoa-du-lich-dan-toc-thieu-so/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html',
} as const;

export type Spot = {
  id: string;
  title: string;
  eyebrow: string;
  observation: string;
  context: string;
  limit: string;
  anchor: [number, number, number];
  crop: string;
};

export const spots: Spot[] = [
  {
    id: 'khan', title: 'Khăn đội đầu', eyebrow: '01 · Màu và nếp vải',
    observation: 'Ảnh hiện vật cho thấy một lớp khăn cam phủ trên đầu ma-nơ-canh.',
    context: 'Mô hình dựng lại dáng khái quát để bạn có thể xoay và nhìn tổng thể.',
    limit: 'Chưa có thông tin đủ để giải thích cách quấn, chất liệu hay ý nghĩa của chiếc khăn này.',
    anchor: [.05, 1.27, .30], crop: '50% 5%',
  },
  {
    id: 'tay', title: 'Tay áo', eyebrow: '02 · Đường viền',
    observation: 'Có thể nhìn thấy tay áo dài màu xanh và đường viền ở cổ tay trong ảnh.',
    context: 'Tư liệu về Mỹ Nghiệp cho biết vải dệt hiện nay còn được dùng cho nhiều loại sản phẩm.',
    limit: 'Ảnh không cung cấp bản vẽ kỹ thuật hoặc cho biết ai đã may tay áo.',
    anchor: [.53, .57, .17], crop: '75% 34%',
  },
  {
    id: 'that-eo', title: 'Dải thắt eo', eyebrow: '03 · Hoa văn ở giữa',
    observation: 'Dải thắt đỏ có hoa văn chạy ngang phần eo của bộ trang phục trưng bày.',
    context: 'Mô hình thể hiện chi tiết này bằng họa tiết gợi hình, không sao chép chính xác từng sợi.',
    limit: 'Nguồn hiện có chưa giải thích tên gọi hay ý nghĩa cụ thể của hoa văn trên dải thắt.',
    anchor: [-.25, -.10, .46], crop: '47% 41%',
  },
  {
    id: 'vai', title: 'Lớp vải xanh', eyebrow: '04 · Bề mặt và nếp rủ',
    observation: 'Ảnh cho thấy thân áo xanh dài, xòe dần về phía gấu.',
    context: 'Nghệ nhân Mỹ Nghiệp được phỏng vấn năm 2023 nói về việc duy trì nghề dệt và phát triển mẫu hoa văn.',
    limit: 'Đây là thông tin về nghề dệt hôm nay; không chứng minh chính chiếc áo trong ảnh đã thay đổi.',
    anchor: [.35, -.63, .42], crop: '55% 67%',
  },
  {
    id: 'gau', title: 'Gấu áo và người làm', eyebrow: '05 · Điều ảnh chưa kể',
    observation: 'Phần gấu áo và lớp vải bên trong được nhìn thấy ở mép dưới ảnh hiện vật.',
    context: 'Bài viết về Mỹ Nghiệp đưa tiếng nói của người đang giữ nghề vào câu chuyện hiện tại.',
    limit: 'Trang ảnh hiện vật chưa cho biết tên người dệt hoặc may bộ trang phục này.',
    anchor: [-.49, -1.19, .39], crop: '50% 87%',
  },
];
