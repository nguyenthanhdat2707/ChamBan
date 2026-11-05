export type JourneyKey = 'apsara' | 'pottery' | 'myson';
export type EvidenceSource = { title: string; url: string };
export type StoryBeat = {
  id: string;
  title: string;
  question: string;
  observe: string;
  reveal: string;
  boundary: string;
  bridge: string;
  anchor: [number, number, number];
  source: EvidenceSource;
};
export type StoryJourney = {
  key: JourneyKey;
  shortName: string;
  title: string;
  subtitle: string;
  centralQuestion: string;
  introduction: string;
  modelLabel: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageSource: EvidenceSource;
  surfaceNote: string;
  accent: string;
  beats: StoryBeat[];
  endingTitle: string;
  ending: string;
  reflectionPrompt: string;
};

const apsaraSource = { title: 'Cục Di sản văn hóa · Đài thờ Trà Kiệu', url: 'https://dsvh.gov.vn/dai-tho-tra-kieu-3103' };
const apsaraPhoto = { title: 'Ảnh đài thờ Trà Kiệu · Daderot, CC0', url: 'https://commons.wikimedia.org/wiki/File:Altar_with_Apsaras,_view_4,_Tra_Kieu,_7th-8th_century,_Quang_Nam_-_Museum_of_Cham_Sculpture_-_Danang,_Vietnam_-_DSC01501.JPG' };
const potterySource = { title: 'UNESCO · Art of pottery-making of Chăm people', url: 'https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574' };
const potteryPhoto = { title: 'Ảnh gốm Bàu Trúc · Liftold, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:G%E1%BB%91m_B%C3%A0u_Tr%C3%BAc.JPG' };
const mySonSource = { title: 'UNESCO World Heritage Centre · My Son Sanctuary', url: 'https://whc.unesco.org/en/list/949/' };
const mySonPhoto = { title: 'Ảnh Mỹ Sơn · Viktor Pinchuk, CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:My_Son_Temple_Complex.jpg' };

export const storyJourneys: Partial<Record<JourneyKey, StoryJourney>> = {
  apsara: {
    key: 'apsara', shortName: 'Apsara', title: 'Chuyển động trong đá', subtitle: 'Đài thờ Trà Kiệu · điêu khắc Chăm',
    centralQuestion: 'Một hình chạm đứng yên có thể kể gì về chuyển động?',
    introduction: 'Bắt đầu bằng một mặt đài thờ: những dáng người lặp lại, mỗi dáng giữ một khoảnh khắc. Ta nhìn kỹ điều đá còn giữ, rồi hỏi điều đá không thể tự kể.',
    modelLabel: 'Ảnh nguồn đặt trên phiến 3D có độ dày ước lệ; không phải bản quét hiện vật.',
    image: '/images/apsara-tra-kieu.jpg', imageAlt: 'Mặt đài thờ Trà Kiệu có hình người trong tư thế múa tại Bảo tàng Điêu khắc Chăm Đà Nẵng',
    imageCredit: 'Daderot · ảnh chụp 2014 · CC0', imageSource: apsaraPhoto,
    surfaceNote: 'Độ dày của phiến 3D do Chạm Bản tạo để xem theo góc, không phải dữ liệu đo hình chạm. Ảnh thật giữ vai trò chứng cứ thị giác.', accent: '#cf9d6d',
    beats: [
      { id: 'row', title: 'Một hàng người', question: 'Vì sao mắt ta thấy nhịp điệu?', observe: 'Ảnh hiện có ghi một góc đài thờ với hai hình người trong tư thế múa.', reveal: 'Hồ sơ Cục Di sản văn hóa mô tả một cạnh đài thờ có 11 nhân vật gần giống nhau. Đặt các hình cạnh nhau tạo nhịp thị giác; đó là cách đọc hình của Chạm Bản, còn ảnh này chỉ cho thấy một góc.', boundary: 'Không dùng một góc ảnh để khẳng định đã thấy đủ cả 11 hình người hay toàn bộ bốn mặt đài thờ.', bridge: 'Từ cả hàng người được hồ sơ nhắc tới, hãy đến gần một dáng trong ảnh để xem đá giữ lại được gì.', anchor: [0, .82, .27], source: apsaraSource },
      { id: 'pose', title: 'Một tư thế', question: 'Một tư thế có đủ để biết cả điệu múa?', observe: 'Một thân người và hai tay được chạm ở một khoảnh khắc cố định.', reveal: 'Nguồn xác nhận đây là các nhân vật trong tư thế múa. Ảnh và phù điêu không ghi lại chuỗi động tác, tốc độ hay người biểu diễn.', boundary: 'Không biến chuyển động của mô hình thành “vũ đạo Chăm cổ” khi chưa có chứng cứ.', bridge: 'Nhìn tiếp tóc, y phục và đường chạm: nghệ nhân đã chọn giữ chi tiết nào trên đá?', anchor: [-.33, .16, .34], source: apsaraSource },
      { id: 'carving', title: 'Dấu chạm', question: 'Chi tiết nào giúp nhận ra phong cách tạo hình?', observe: 'Đường nổi ở tóc, trang sức và nếp y phục làm dáng người hiện lên khỏi mặt đá.', reveal: 'Hồ sơ di sản xem búi tóc, trang sức, y phục và dáng điệu là những chi tiết tiêu biểu để nghiên cứu phong cách Trà Kiệu.', boundary: 'Nguồn không giải thích ý nghĩa riêng của từng đường chạm trên ảnh này. Mô hình không sao lại các chi tiết đó.', bridge: 'Khi đá không thể phát ra nhịp múa, ai có thể giúp ta hiểu sự diễn giải hôm nay?', anchor: [.35, -.42, .34], source: apsaraSource },
      { id: 'voice', title: 'Điều đá không kể', question: 'Ai sẽ kể phần chuyển động còn thiếu?', observe: 'Ta có hình tượng, chất liệu và bối cảnh lưu giữ tại bảo tàng; ta chưa nghe tiếng người tạo tác hoặc người diễn giải.', reveal: 'Đài thờ là một tác phẩm trong bối cảnh thờ tự Champa. Muốn nói về một tiết mục biểu diễn hôm nay, cần tư liệu và lời của chính nghệ sĩ, không suy từ dáng chạm sang một điệu múa nguyên vẹn.', boundary: 'Chưa có lời kể hoặc ghi hình được cấp quyền cho hành trình này.', bridge: 'Quay về toàn cảnh: tác phẩm còn đó, và câu hỏi về người làm cho hình tượng tiếp tục sống cũng còn đó.', anchor: [0, -1.02, .32], source: apsaraSource },
    ],
    endingTitle: 'Đá giữ một khoảnh khắc.', ending: 'Một hàng Apsara trên đài thờ cho thấy nghệ thuật tạo hình có thể gợi chuyển động mạnh đến đâu. Phần còn thiếu không nên được lấp bằng một điệu múa tự dựng; nó mở lời mời tìm hiểu người đang nghiên cứu và diễn giải hình tượng này.',
    reflectionPrompt: 'Bạn muốn hỏi người nghiên cứu hoặc người biểu diễn hôm nay điều gì trước khi gọi một tiết mục là sự tiếp nối của hình tượng cổ?',
  },
  pottery: {
    key: 'pottery', shortName: 'Gốm Chăm', title: 'Đi quanh một khối đất', subtitle: 'Nghề làm gốm của người Chăm',
    centralQuestion: 'Vì sao người làm đi quanh gốm, và ai sẽ đi tiếp vòng ấy?',
    introduction: 'Một chiếc bình trong ảnh không cho ta xem bàn tay đã tạo ra nó. Hành trình bắt đầu từ vật liệu, đi theo cách tạo dáng và nung, rồi trở lại câu hỏi ai truyền kỹ năng ấy cho người sau.',
    modelLabel: 'Bình 3D diễn giải từ đặc điểm chung của gốm Chăm; không phải bản sao một sản phẩm Bàu Trúc cụ thể.',
    image: '/images/bau-truc.jpg', imageAlt: 'Các sản phẩm gốm tại Bàu Trúc trong ảnh tư liệu',
    imageCredit: 'Liftold · ảnh chụp 2008 · CC BY-SA 3.0', imageSource: potteryPhoto,
    surfaceNote: 'Người xem xoay mô hình để quan sát; chuyển động này không mô phỏng bàn xoay làm gốm. Hình dáng và hoa văn bình là đề xuất minh họa.', accent: '#c98159',
    beats: [
      { id: 'earth', title: 'Đất ở đâu?', question: 'Một chiếc bình bắt đầu trước khi nặn ra sao?', observe: 'Bề mặt 3D có màu đất và hạt thô. Đó là lựa chọn đồ họa để nhắc rằng vật liệu có nguồn gốc.', reveal: 'UNESCO ghi nhận đất sét, cát, nước, củi và rơm được thu thập tại địa phương trong thực hành làm gốm Chăm được mô tả. Vật liệu là phần đầu của câu chuyện, không chỉ là màu cuối trên sản phẩm.', boundary: 'Màu, tỉ lệ pha trộn và địa điểm lấy nguyên liệu của chiếc bình trong ảnh chưa được nguồn này xác định.', bridge: 'Từ đất đã chuẩn bị, hãy xem người thợ tạo hình bằng cách nào.', anchor: [0, .85, .62], source: potterySource },
      { id: 'shape', title: 'Bước chân quanh gốm', question: 'Ai chuyển động khi hình dáng lớn dần?', observe: 'Mô hình có thể xoay trên màn hình. Trong xưởng gốm, chuyển động được nguồn mô tả lại thuộc về người làm.', reveal: 'Theo UNESCO, phụ nữ Chăm đi quanh khối gốm để tạo dáng thay vì dùng bàn xoay. Kỹ năng nằm ở quan sát, bước chân và bàn tay phối hợp.', boundary: 'App không tái hiện chính xác động tác của một nghệ nhân. Việc xoay 3D trên màn hình chỉ giúp nhìn vật thể.', bridge: 'Hình dáng chưa phải thành phẩm. Điều gì xảy ra khi đất gặp lửa?', anchor: [.55, .15, .68], source: potterySource },
      { id: 'fire', title: 'Lửa ngoài trời', question: 'Điều gì làm đất trở thành gốm?', observe: 'Chiếc bình đã thành hình; mô hình không thể cho thấy nhiệt và thời gian nung.', reveal: 'UNESCO ghi nhận gốm Chăm trong thực hành được mô tả không tráng men và được nung ngoài trời bằng củi, rơm. Nguồn nêu thời gian khoảng bảy đến tám giờ.', boundary: 'Màu trên mô hình không mô phỏng nhiệt độ, kỹ thuật xếp lò hay màu sau nung của một sản phẩm cụ thể.', bridge: 'Sau lửa, câu chuyện chưa kết thúc ở chiếc bình. Ai giúp kỹ năng này đi tiếp?', anchor: [-.42, -.52, .67], source: potterySource },
      { id: 'hands', title: 'Người truyền nghề', question: 'Điều gì được trao lại cùng một kỹ năng?', observe: 'Ảnh chụp cho thấy sản phẩm; mô hình cho xem hình khối. Cả hai không tự ghi lại một buổi học nghề.', reveal: 'UNESCO mô tả tri thức được truyền cho thế hệ trẻ trong gia đình bằng thực hành trực tiếp. Hồ sơ cũng nêu những sức ép lên khả năng tiếp nối của nghề, trong đó có tiếp cận nguyên liệu và sự quan tâm của người trẻ.', boundary: 'Không lấy câu chuyện chung này thay lời một gia đình hay nghệ nhân Bàu Trúc cụ thể.', bridge: 'Quay lại chiếc bình: điều đáng giữ không chỉ là hình dáng, mà còn là người biết làm và điều kiện để họ tiếp tục.', anchor: [.28, -1.13, -.46], source: potterySource },
    ],
    endingTitle: 'Chiếc bình không tự đi qua các thế hệ.', ending: 'Đất, bước chân, lửa và việc học nghề làm nên một thực hành sống. Mô hình chỉ giúp nhìn hình khối; để hiểu vì sao nghề còn tiếp tục, phải nghe người làm và nhìn những điều kiện cho phép họ truyền nghề.',
    reflectionPrompt: 'Nếu gặp một người làm gốm Chăm, bạn muốn hỏi điều gì về phần việc không thể nhìn thấy trên một chiếc bình đã hoàn thành?',
  },
  myson: {
    key: 'myson', shortName: 'Mỹ Sơn', title: 'Một tháp, nhiều lớp thời gian', subtitle: 'Kiến trúc và công việc bảo tồn',
    centralQuestion: 'Giữ một di tích nghĩa là giữ điều gì?',
    introduction: 'Từ xa, ta nhận ra dáng tháp. Đến gần, từng lớp gạch, lối vào và dấu hư hại đặt ra những câu hỏi khó hơn vẻ ngoài của công trình.',
    modelLabel: 'Khối tháp 3D là sơ đồ diễn giải, không tương ứng với một tháp cụ thể ở Mỹ Sơn.',
    image: '/images/my-son-today.jpg', imageAlt: 'Một góc quần thể đền tháp Mỹ Sơn trong ảnh chụp năm 2020',
    imageCredit: 'Viktor Pinchuk · ảnh chụp 2020 · CC BY 4.0', imageSource: mySonPhoto,
    surfaceNote: 'Gạch và cửa trên mô hình được cách điệu để dẫn câu hỏi. Không dùng chúng để đo niên đại hay tình trạng một tháp thật.', accent: '#d68e66',
    beats: [
      { id: 'silhouette', title: 'Dáng tháp', question: 'Một hình dáng nói được bao nhiêu?', observe: 'Các tầng khối dựng lên thành một dáng tháp có thể nhận ra từ xa.', reveal: 'UNESCO mô tả Mỹ Sơn gồm nhiều đền tháp với thiết kế kiến trúc khác nhau. Mô hình này gợi nguyên lý nhìn khối, không chọn một tháp để phục dựng.', boundary: 'Không suy từ mô hình ra chiều cao, mặt bằng hay hình dáng nguyên gốc của một công trình cụ thể.', bridge: 'Đi gần hơn: dáng tháp được tạo thành từ vật liệu nào?', anchor: [0, 1.02, .55], source: mySonSource },
      { id: 'brick', title: 'Lớp gạch', question: 'Viên gạch lưu lại điều gì?', observe: 'Mặt tường có nhiều lớp gạch và khoảng tối giữa chúng.', reveal: 'UNESCO ghi nhận đền tháp Mỹ Sơn được xây bằng gạch nung, có cột đá và phù điêu sa thạch. Kỹ thuật và vật liệu là một phần giá trị của di tích.', boundary: 'Hoa văn, mạch ghép và độ cũ trên mô hình chỉ là đồ họa diễn giải.', bridge: 'Theo lớp gạch tới cửa: không gian ấy từng phục vụ điều gì?', anchor: [-.58, .16, .6], source: mySonSource },
      { id: 'door', title: 'Ngưỡng cửa', question: 'Ta bước vào nơi này bằng cách nào?', observe: 'Lối vào chia mặt tháp thành phần sáng ngoài trời và khoảng tối bên trong.', reveal: 'Mỹ Sơn là quần thể đền tháp gắn với đời sống tôn giáo và chính trị của Champa theo hồ sơ UNESCO. Lối vào 3D giúp đặt câu hỏi về không gian, chưa mô tả nghi lễ của một tháp riêng.', boundary: 'Chưa có hồ sơ mặt bằng của tháp cụ thể để xác nhận kích thước và cấu trúc cửa được dựng ở đây.', bridge: 'Khi xoay sang phần không còn nguyên vẹn, câu chuyện chuyển từ xây dựng sang chăm sóc.', anchor: [.5, -.55, .58], source: mySonSource },
      { id: 'care', title: 'Dấu còn lại', question: 'Bảo tồn phải đối diện điều gì?', observe: 'Khi xoay ra mặt sau, mô hình vẫn nguyên vẹn theo một cách dựng giả định. Ảnh tư liệu cho thấy công trình thật mang nhiều dấu thời gian hơn.', reveal: 'UNESCO ghi nhận nhiều tháp chịu hư hại bởi chiến tranh và điều kiện khí hậu; các nhóm trong và ngoài Việt Nam đã tham gia bảo tồn. Mỗi can thiệp cần căn cứ riêng.', boundary: 'Mô hình không ghi lại vết hỏng thật. Không thể gán nguyên nhân cho một vết hỏng cụ thể chỉ từ hình ảnh.', bridge: 'Trở ra toàn cảnh: thứ cần giữ không chỉ là dáng tháp mà còn là cách ta hiểu và chăm sóc phần còn lại.', anchor: [.48, -1.13, -.45], source: mySonSource },
    ],
    endingTitle: 'Một tháp không đứng ngoài thời gian.', ending: 'Hình khối khiến ta muốn tưởng tượng một công trình nguyên vẹn. Tư liệu bảo tồn buộc ta nhìn phần đang còn, phần đã mất và các quyết định chăm sóc di tích hôm nay. Mô hình mở câu hỏi; hồ sơ và người làm bảo tồn mới giúp trả lời.',
    reflectionPrompt: 'Nếu phải giới thiệu một tháp đã hư hại, bạn sẽ cho người xem thấy phần còn lại và phần chưa biết như thế nào?',
  },
};
