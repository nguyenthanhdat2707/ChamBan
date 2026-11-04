export const museumSource = {
  title: 'Trang phục Chăm, Ninh Thuận · Bảo tàng Phụ nữ Việt Nam',
  detail: 'Ảnh chụp năm 2014. Tên tệp ghi 1994; chưa có hồ sơ hiện vật để xác nhận đó là năm tạo tác.',
  credit: 'Daderot · Wikimedia Commons · CC0',
  url: 'https://commons.wikimedia.org/wiki/File:Costume,_Cham,_Ninh_Thuan,_1994,_silk_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04100.JPG',
  image: '/images/cham-costume.jpg',
} as const;

export const costumeSource = {
  title: 'VTV · Trang phục truyền thống trong lễ hội Katê, 2024',
  url: 'https://vtv.vn/doi-song/trang-phuc-truyen-thong-trong-le-hoi-kate-cua-nguoi-cham-20241115103108204.htm',
} as const;

export const craftSource = {
  title: 'Báo Văn Hóa · Làng dệt Mỹ Nghiệp, 2023',
  url: 'https://baovanhoa.vn/lang-cham-my-nghiep-hut-khach-du-lich-bang-nghe-det-truyen-thong-18637.html',
} as const;

export type Spot = {
  id: string;
  title: string;
  eyebrow: string;
  side: 'front' | 'back';
  anchor: [number, number, number];
  crop?: string;
  story: string;
  meaning: string;
  whyItLasts: string;
  boundary: string;
  source: typeof costumeSource | typeof craftSource;
};

export const spots: Spot[] = [
  {
    id: 'khan', title: 'Khăn đội đầu', eyebrow: '01 · Mặt trước', side: 'front', anchor: [.05, 1.27, .30], crop: '50% 5%',
    story: 'Bộ trang phục bắt đầu từ chiếc khăn cam phủ lên đầu ma-nơ-canh. Một chi tiết dễ thấy, nhưng ảnh bảo tàng không kể ai đã quấn khăn hay trong dịp nào.',
    meaning: 'Tư liệu về lễ Katê ghi khăn choàng đầu là một phần làm đẹp của trang phục phụ nữ Chăm. Trong không gian đền tháp của lễ hội, việc che đầu còn liên quan tới cách ăn mặc thể hiện sự tôn kính. Đó là bối cảnh chung, chưa phải lời giải thích riêng cho chiếc khăn cam trong ảnh.',
    whyItLasts: 'Khăn tiếp tục hiện diện cùng áo dài trong lễ Katê; cách dùng cụ thể có thể khác nhau theo người và hoàn cảnh.',
    boundary: 'Chưa có hồ sơ để xác định tên gọi, cách quấn hay ý nghĩa nghi lễ riêng của chiếc khăn trên hiện vật này.', source: costumeSource,
  },
  {
    id: 'day-cheo', title: 'Dải thắt chéo', eyebrow: '02 · Mặt trước', side: 'front', anchor: [.22, .51, .43], crop: '55% 30%',
    story: 'Dải đỏ đi từ vai qua ngực, kéo mắt người xem theo một đường chéo giữa màu áo xanh. Nó làm bộ trang phục có nhịp và cũng dẫn ta tới công việc của người dệt.',
    meaning: 'Tư liệu gọi dải thắt chéo qua ngực là talei kabak. Cùng với dải ngang eo, nó là một thành phần của bộ trang phục phụ nữ Chăm; hoa văn dệt tạo điểm nhấn thẩm mỹ.',
    whyItLasts: 'Dải thắt lưng còn được mặc trong các dịp lễ và cưới. Nghề dệt Mỹ Nghiệp tiếp tục làm vải và phát triển mẫu hoa văn, nhưng chưa có chứng cứ nối trực tiếp làng dệt với chiếc dải này.',
    boundary: 'Không gán một biểu tượng cụ thể cho từng họa tiết của dải trong ảnh khi chưa có người am hiểu xác nhận.', source: costumeSource,
  },
  {
    id: 'day-ngang', title: 'Dải ngang eo', eyebrow: '03 · Mặt trước', side: 'front', anchor: [-.25, -.10, .46], crop: '48% 40%',
    story: 'Ở eo, một dải hoa văn khác giữ bố cục bộ áo lại. Nhìn gần mới thấy dải chéo và dải ngang là hai thành phần, không phải một họa tiết in lên thân áo.',
    meaning: 'Tư liệu gọi dải buộc ngang eo là talei ka-in. Hai dải thắt chéo và ngang cùng tạo nét riêng cho cách phối áo dài Chăm trong mô tả về trang phục lễ hội.',
    whyItLasts: 'Việc tiếp tục mặc bộ trang phục trong ngày hội và truyền nghề dệt giữ kỹ thuật làm dải vải trong đời sống hiện nay.',
    boundary: 'Ảnh hiện vật không cho biết cấu tạo nút buộc, người làm hay niên đại của dải thắt này.', source: costumeSource,
  },
  {
    id: 'ao-dai', title: 'Thân áo dài', eyebrow: '04 · Mặt trước', side: 'front', anchor: [.35, -.63, .42], crop: '53% 67%',
    story: 'Màu xanh trải dài từ vai tới gần mắt cá. Khi đặt bàn tay tưởng tượng lên mặt vải, ta nhận ra ảnh chỉ giữ được màu và dáng, chưa giữ được cảm giác chạm.',
    meaning: 'Áo dài Chăm được tư liệu mô tả là may kín, không xẻ tà, mặc cùng váy. Dáng áo vừa che phủ cơ thể vừa tạo sự mềm mại trong chuyển động.',
    whyItLasts: 'Áo dài truyền thống tiếp tục được mặc trong những dịp quan trọng như lễ hội và cưới hỏi; màu sắc, cách phối có thể đổi theo thời gian.',
    boundary: 'Mô hình chỉ gợi dáng. Không thể từ một ảnh mặt trước xác định chính xác đường may hay chất liệu của toàn bộ áo.', source: costumeSource,
  },
  {
    id: 'gau-vay', title: 'Gấu áo và váy', eyebrow: '05 · Mặt trước', side: 'front', anchor: [-.45, -1.30, .39], crop: '50% 85%',
    story: 'Ở dưới gấu áo xanh, một lớp vải khác xuất hiện. Điểm này nhắc rằng ta đang nhìn một bộ trang phục gồm nhiều lớp, không chỉ một chiếc áo.',
    meaning: 'Mô tả về trang phục phụ nữ Chăm nêu váy là thành phần đi cùng áo dài. Phần hở dưới đầu gối và độ dài áo liên quan tới cách bước đi, đồng thời tạo dáng cho bộ đồ.',
    whyItLasts: 'Việc phối áo với váy vẫn được nhắc trong tư liệu về trang phục truyền thống; cách chọn màu và chất liệu có nhiều biến thể.',
    boundary: 'Ảnh không đủ để nhận diện chính xác lớp vải dưới áo của hiện vật theo tên gọi địa phương.', source: costumeSource,
  },
  {
    id: 'sau-day', title: 'Dải vải sau lưng', eyebrow: '06 · Mặt sau', side: 'back', anchor: [.02, .36, -.41],
    story: 'Xoay ra sau, đường dải chéo không biến mất ở vai. Trong mô hình, nó đi tiếp xuống lưng để gợi câu hỏi: một dải vải được đặt lên người như thế nào?',
    meaning: 'Talei kabak là dải thắt chéo của bộ trang phục. Góc nhìn sau giúp nhận ra đây là một vật thể có chiều dài và cách đặt trên cơ thể, không chỉ là một đường trang trí phẳng ở phía trước.',
    whyItLasts: 'Dải dệt còn được dùng trong trang phục lễ hội; kỹ thuật dệt hoa văn tiếp tục được nghệ nhân Mỹ Nghiệp thực hành.',
    boundary: 'Đường dải phía sau của mô hình là diễn giải từ ảnh tham khảo, không phải bản sao được kiểm chứng của hiện vật bảo tàng.', source: costumeSource,
  },
  {
    id: 'sau-ao', title: 'Lưng áo liền', eyebrow: '07 · Mặt sau', side: 'back', anchor: [-.31, -.45, -.37],
    story: 'Mặt sau ít hoa văn hơn khiến dáng áo và độ rủ của vải trở nên rõ. Nó không phải phần trống của câu chuyện: cách áo ôm lưng và chuyển xuống váy cũng là thiết kế.',
    meaning: 'Tư liệu mô tả áo dài Chăm may kín, không xẻ tà. Khi xoay ra sau, người xem có thể hình dung tính liên tục của thân áo và đặt câu hỏi về cách cắt may.',
    whyItLasts: 'Áo dài vẫn có mặt trong lễ hội và cưới hỏi. Người thợ hôm nay còn cắt may vải dệt thành nhiều sản phẩm, dù không thể coi đó là lịch sử của chiếc áo này.',
    boundary: 'Chưa có ảnh mặt sau cùng hiện vật; đường may và nếp gấp sau lưng trong mô hình chưa được xác thực.', source: costumeSource,
  },
  {
    id: 'sau-lop', title: 'Lớp váy phía sau', eyebrow: '08 · Mặt sau', side: 'back', anchor: [.05, -1.41, -.32],
    story: 'Ở góc sau và dưới cùng, lớp váy cho thấy bộ đồ được mặc theo nhiều lớp. Phần khuất này quan trọng vì ảnh chính diện dễ khiến người ta nhầm cả bộ là một khối vải duy nhất.',
    meaning: 'Áo dài và váy là hai thành phần được mô tả riêng trong trang phục phụ nữ Chăm. Mặt sau giúp nhìn lại mối quan hệ giữa chúng thay vì chỉ đọc hoa văn ở phía trước.',
    whyItLasts: 'Cách phối áo và váy còn được nhắc trong các mô tả về trang phục truyền thống đương đại; cần thêm ảnh và lời người mặc để hiểu từng biến thể.',
    boundary: 'Lớp váy phía sau của mô hình là hình dung 3D. Ảnh bảo tàng đang dùng chỉ ghi mặt trước.', source: costumeSource,
  },
];
