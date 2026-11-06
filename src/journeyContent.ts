import type { ProcessFilmData } from './ProcessFilm';

export type JourneyKey = 'apsara' | 'pottery' | 'myson';
export type EvidenceSource = { title: string; url: string };
export type StoryBeat = {
  id: string; title: string; question: string; observe: string; reveal: string;
  meaning: string; reason: string; boundary: string; bridge: string;
  anchor: [number, number, number]; source: EvidenceSource;
  relatedSources?: EvidenceSource[];
  processFilm?: ProcessFilmData;
};
export type StoryJourney = {
  key: JourneyKey; shortName: string; title: string; subtitle: string;
  centralQuestion: string; introduction: string; modelLabel: string;
  modelReference: EvidenceSource; image: string; imageAlt: string;
  imageCredit: string; imageNote: string; imageSource: EvidenceSource;
  surfaceNote: string; accent: string; beats: StoryBeat[];
  endingTitle: string; ending: string; reflectionPrompt: string;
};

const apsaraRecord = { title: 'Cục Di sản văn hóa · Phù điêu Apsara Trà Kiệu', url: 'https://dsvh.gov.vn/phu-dieu-apsara-tra-kieu-da-nang-22224' };
const apsaraPhoto = { title: 'Daderot · ảnh phù điêu Apsara Trà Kiệu · CC0', url: 'https://commons.wikimedia.org/wiki/File:Altar_with_Apsaras,_view_4,_Tra_Kieu,_7th-8th_century,_Quang_Nam_-_Museum_of_Cham_Sculpture_-_Danang,_Vietnam_-_DSC01501.JPG' };
const potteryRecord = { title: 'UNESCO · Nghệ thuật làm gốm của người Chăm', url: 'https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574' };
const potteryTechnique = { title: 'IIAS · Kỹ thuật và hoa văn Bàu Trúc', url: 'https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia' };
const potteryMotifs = { title: 'Kiểm kê di sản · Hoa văn gốm Chăm', url: 'https://dsvhpvt.dsvh.gov.vn/Upload/Document/2019/Document26_2_201934_7.pdf' };
const potteryPhoto = { title: 'Liftold · ảnh gốm Bàu Trúc · CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:G%E1%BB%91m_B%C3%A0u_Tr%C3%BAc.JPG' };
const potteryForm = { title: 'MLifeOn · ảnh bình gốm có dải sóng', url: 'https://mlifeon.com/en/articles/bau-truc-cham-ceramics-from-ancient-craft-to-present/' };
const mySonRecord = { title: 'UNESCO · Hồ sơ đề cử Mỹ Sơn, mục C1', url: 'https://whc.unesco.org/uploads/nominations/949.pdf' };
const mySonValue = { title: 'UNESCO · Giá trị của thánh địa Mỹ Sơn', url: 'https://whc.unesco.org/en/list/949/' };
const mySonPhoto = { title: 'Sgnpkd · ảnh tháp C1 · CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:My_Son_C1.jpg' };

export const storyJourneys: Partial<Record<JourneyKey, StoryJourney>> = {
  apsara: {
    key: 'apsara', shortName: 'Apsara', title: 'Một điệu múa ở lại trong đá', subtitle: 'Phù điêu Apsara Trà Kiệu · Bảo tàng Điêu khắc Chăm',
    centralQuestion: 'Một khối sa thạch giữ lại được điều gì của điệu múa?',
    introduction: 'Ta theo dấu một tác phẩm: phù điêu Apsara Trà Kiệu, bảo vật quốc gia ở Đà Nẵng. Dáng múa, nhạc công, trang sức và nền cánh sen đều có điều để hỏi.',
    modelLabel: 'Hai mặt phù điêu dùng ảnh Daderot (CC0); hình khối và độ nổi được diễn giải, không phải bản quét.', modelReference: apsaraRecord,
    image: '/images/apsara-tra-kieu.jpg', imageAlt: 'Phù điêu Apsara Trà Kiệu với vũ nữ và nhạc công',
    imageCredit: 'Daderot · ảnh chụp 2014 · CC0', imageNote: 'Ảnh của tác phẩm đang kể; độ sâu trong mô hình là ước lệ.', imageSource: apsaraPhoto,
    surfaceNote: 'Chạm dáng người, nhạc công, trang sức và cánh sen. Ảnh thật giữ vai trò chứng cứ thị giác.', accent: '#cf9d6d',
    beats: [
      { id: 'pose', title: 'Dáng múa', question: 'Vì sao đá đứng yên vẫn gợi chuyển động?', observe: 'Thân người uốn, một tay nâng và chân gập trong khối đá.', reveal: 'Hồ sơ di sản xác định đây là Apsara trong tư thế múa; dáng điệu là nét tiêu biểu của phong cách Trà Kiệu.', meaning: 'Nghệ nhân diễn tả chuyển động qua hình thể được chạm nổi.', reason: 'Tư thế đặt cùng nhạc công trong bố cục phù điêu, giữ một khoảnh khắc của cảnh múa và nhạc.', boundary: 'Không suy ra cả chuỗi động tác hay một bài múa cổ hoàn chỉnh từ dáng chạm.', bridge: 'Hãy nhìn sang người đi cùng vũ nữ.', anchor: [-.65, .24, .48], source: apsaraRecord },
      { id: 'musician', title: 'Người nhạc công', question: 'Vì sao vũ nữ không đứng một mình?', observe: 'Một nhân vật khác ngồi cạnh dáng múa.', reveal: 'Cục Di sản văn hóa ghi mỗi mặt phù điêu có một Apsara và một nhạc công.', meaning: 'Cặp nhân vật đặt hình múa và hình nhạc trong cùng một cảnh.', reason: 'Hai vai được chạm gần nhau để tạo quan hệ thị giác giữa động tác và nhạc công.', boundary: 'Hình chạm không cho biết âm thanh hay bản nhạc cụ thể.', bridge: 'Trở lại các chi tiết trên người vũ nữ.', anchor: [.82, -.05, .41], source: apsaraRecord },
      { id: 'adornment', title: 'Tóc và trang sức', question: 'Điều gì giúp nhận ra phong cách Trà Kiệu?', observe: 'Búi tóc, vòng cổ và nếp y phục làm nhân vật khác một dáng người trơn.', reveal: 'Hồ sơ di sản xem tóc, trang sức, y phục, khuôn mặt và dáng điệu là các chi tiết điển hình để nghiên cứu phong cách Trà Kiệu.', meaning: 'Đó là chứng cứ tạo hình để nhận diện và so sánh phong cách.', reason: 'Nhiều lớp chạm trên cùng khối đá làm nhân vật hiện rõ; mô hình chỉ gợi độ nổi.', boundary: 'Nguồn chưa giải nghĩa riêng từng món trang sức trên tác phẩm.', bridge: 'Phía sau nhân vật còn một lớp hình khác.', anchor: [-.53, .83, .38], source: apsaraRecord },
      { id: 'lotus', title: 'Nền cánh sen', question: 'Vì sao phía sau nhân vật cũng được chạm?', observe: 'Các nét kỷ hà tựa cánh sen nằm quanh nền phù điêu.', reveal: 'Cục Di sản văn hóa mô tả cánh sen cách điệu sau Apsara và nhạc công, tạo đường kỷ hà làm tôn vẻ đẹp tác phẩm.', meaning: 'Lớp nền này tham gia bố cục thị giác của chính phù điêu.', reason: 'Nét nền giúp hình người nổi bật hơn trên mặt đá.', boundary: 'Nguồn chưa xác nhận ý nghĩa nghi lễ riêng của từng cánh sen.', bridge: 'Ta đã thấy hình chạm; phần âm thanh và động tác thật vẫn là câu hỏi mở.', anchor: [.32, .72, .36], source: apsaraRecord },
      { id: 'reverse', title: 'Mặt phù điêu còn lại', question: 'Vì sao cần đi vòng quanh khối đá?', observe: 'Mặt đối diện cũng chạm một Apsara và một nhạc công.', reveal: 'Hồ sơ Cục Di sản văn hóa xác nhận mỗi mặt của hiện vật đều có cặp Apsara và nhạc công. Ảnh mặt này do Daderot chụp năm 2014.', meaning: 'Tác phẩm được xem như một khối có nhiều mặt, không chỉ là một bức hình chính diện.', reason: 'Cặp nhân vật ở cả hai mặt là đặc điểm bố cục của chính hiện vật BTC 118.', boundary: 'Ảnh trên mô hình giúp nhận ra mặt thứ hai nhưng độ sâu và tỉ lệ 3D chưa được đo từ hiện vật.', bridge: 'Từ đây, hãy trở lại toàn khối để nối các điểm đã đọc.', anchor: [0, .18, -.5], source: apsaraRecord },
    ],
    endingTitle: 'Đá giữ hình, người giữ cách hiểu.', ending: 'Phù điêu cho ta đọc dáng múa, cặp nhân vật và cách chạm đá. Nó không phát lại âm nhạc hay vũ đạo quá khứ; điều ấy cần thêm tư liệu và người diễn giải.',
    reflectionPrompt: 'Bạn muốn hỏi gì về mối liên hệ giữa hình Apsara trên đá và cách biểu diễn ngày nay?',
  },
  pottery: {
    key: 'pottery', shortName: 'Lu gốm Bàu Trúc', title: 'Đường sóng trên một chiếc lu', subtitle: 'Lu nước minh họa · nghề làm gốm Chăm',
    centralQuestion: 'Một dải hoa văn được làm ra thế nào và nói được gì?',
    introduction: 'Ta theo một dáng lu nước thân tròn, miệng mở, có dải sóng quanh vai. Từ vết khắc ấy, lần ngược về đất, bàn tay và lửa.',
    modelLabel: 'Lu nước 3D minh họa dáng gốm Bàu Trúc và dải sóng; chưa phải bản sao của một hiện vật có hồ sơ.', modelReference: potteryForm,
    image: '/images/bau-truc.jpg', imageAlt: 'Nhiều sản phẩm gốm Bàu Trúc trong ảnh tư liệu',
    imageCredit: 'Liftold · ảnh chụp 2008 · CC BY-SA 3.0', imageNote: 'Ảnh đối chiếu về nghề, không phải đúng chiếc lu mẫu của 3D.', imageSource: potteryPhoto,
    surfaceNote: 'Ảnh mẫu dáng được liên kết ngoài; ảnh trong phần đọc có phép sử dụng. Xoay 3D để xem lu, không mô phỏng bàn xoay.', accent: '#c98159',
    beats: [
      { id: 'clay', title: 'Bề mặt đất', question: 'Chiếc bình bắt đầu từ đâu?', observe: 'Bề mặt mộc, không men bóng; màu trên 3D là diễn giải.', reveal: 'UNESCO ghi đất sét, cát và nước là vật liệu địa phương cho nghề gốm Chăm; sản phẩm không tráng men.', meaning: 'Vật liệu và bề mặt giữ dấu của quy trình làm gốm.', reason: 'Đất được xử lý trước khi tạo dáng và trang trí.', boundary: 'Không có hồ sơ nguyên liệu của đúng chiếc lu tham khảo.', bridge: 'Từ đất, ai làm cho bình thành hình?', anchor: [-.48, -.65, .73], source: potteryRecord },
      { id: 'shape', title: 'Dáng lu', question: 'Nếu không có bàn xoay, điều gì chuyển động?', observe: 'Miệng loe, cổ hẹp và thân tròn nối thành một khối.', reveal: 'UNESCO mô tả người làm đi quanh khối gốm để tạo dáng. Nghiên cứu IIAS ghi dụng cụ tre và vải dùng để chỉnh, láng thân và miệng.', meaning: 'Dáng lu gắn với kỹ năng của bàn tay và bước chân người thợ.', reason: 'Người làm vừa đi quanh vật vừa nâng, vuốt và chỉnh khối đất.', boundary: 'Ảnh thành phẩm không cho biết người làm hay từng thao tác của lu mẫu.', bridge: 'Hãy nhìn đường lặp trên thân lu.', anchor: [.43, .42, .72], source: potteryTechnique },
      { id: 'wave', title: 'Dải hoa văn sóng', question: 'Đường sóng được tạo ra thế nào?', observe: 'Các đường gợn lặp quanh vai lu; đây là hoa văn dựng cho mô hình.', reveal: 'Kiểm kê di sản ghi sóng nước, sóng biển là mô típ trên gốm Chăm. Nghiên cứu IIAS mô tả lược tathi tạo đường sóng khi đất còn ướt.', meaning: 'Đường nét cho thấy một quyết định của người làm: chọn mô típ, đặt dụng cụ lên đất mềm và giữ nhịp tay quanh thân lu.', reason: 'Điểm này dẫn từ hoa văn thành phẩm trở lại thao tác tạo ra nó.', boundary: 'Chưa có lời người làm chiếc lu mẫu về ý nghĩa riêng của dải sóng; không gán biểu tượng tín ngưỡng cho nó.', bridge: 'Đường khắc còn trên đất mềm; chiếc lu vẫn phải qua lửa.', anchor: [0, .1, .88], source: potteryMotifs, relatedSources: [potteryTechnique], processFilm: { title: 'Theo bàn tay làm gốm Chăm', embedUrl: 'https://www.youtube-nocookie.com/embed/KMkqMxA6sHg?rel=0', watchUrl: 'https://www.youtube.com/watch?v=KMkqMxA6sHg', source: { title: 'UNESCO · Phim nghề làm gốm của người Chăm', url: 'https://ich.unesco.org/en/video/62330' }, credit: 'Phân viện Văn hóa Nghệ thuật quốc gia Việt Nam tại TP. Hồ Chí Minh · 2018 · UNESCO đăng 2022', context: 'Phim ghi lại nghề làm gốm Chăm ở cấp thực hành, không ghi hình quá trình làm chiếc lu 3D này.', watchFor: 'Xem cách người làm xử lý đất, đi quanh vật để tạo dáng và trang trí bề mặt. Đối chiếu thao tác trong phim với đường sóng trên mô hình, thay vì coi hai vật là một.', boundary: 'Phim không xác nhận người làm, niên đại hay dụng cụ đã tạo đúng dải sóng trên mẫu 3D. Mô tả về lược tathi dựa trên nghiên cứu IIAS.' } },
      { id: 'fire', title: 'Dấu lửa', question: 'Vì sao màu gốm không đều như sơn?', observe: 'Các vùng nâu và đỏ trên 3D gợi bề mặt sau nung.', reveal: 'UNESCO mô tả gốm Chăm không tráng men, nung ngoài trời bằng củi và rơm khoảng bảy đến tám giờ.', meaning: 'Lửa hoàn tất vật thể và góp phần tạo màu mộc.', reason: 'Nhiệt và khói tác động lên bề mặt trong lúc nung lộ thiên.', boundary: 'Vết màu trên 3D không phải bản đồ nhiệt của bình tham khảo.', bridge: 'Ai trao lại kỹ năng này cho người sau?', anchor: [.47, -1.04, .57], source: potteryRecord },
    ],
    endingTitle: 'Hoa văn không tự xuất hiện.', ending: 'Đường sóng gắn hình dáng chiếc lu với dụng cụ và bàn tay. Ta biết mô típ và kỹ thuật ở cấp nghề; ý nghĩa riêng của bình này còn cần người làm xác nhận.',
    reflectionPrompt: 'Bạn muốn hỏi người làm lu điều gì về cách chọn và tạo dải sóng?',
  },
  myson: {
    key: 'myson', shortName: 'Mỹ Sơn C1', title: 'Bước vào tháp C1', subtitle: 'Đền tháp C1 · nhóm C, Mỹ Sơn',
    centralQuestion: 'Một ngôi tháp cụ thể cho ta hiểu gì về thánh địa?',
    introduction: 'C1 là đền chính nhóm C. Ta theo dấu mái còn lại, tường gạch, lối vào và không gian thờ để hiểu một công trình có địa chỉ rõ ràng.',
    modelLabel: '3D diễn giải khối C1 và cảnh quan xung quanh; cây, đường và núi là minh họa, không phải bản đo quét.', modelReference: mySonRecord,
    image: '/images/my-son-c1.jpg', imageAlt: 'Tháp C1 tại Mỹ Sơn trong ảnh chụp năm 2021',
    imageCredit: 'Sgnpkd · ảnh chụp 2021 · CC BY-SA 4.0', imageNote: 'Ảnh đúng tháp C1; mô hình không sao chép chính xác từng viên gạch.', imageSource: mySonPhoto,
    surfaceNote: 'Chạm mái, tường gạch, cửa và không gian thờ; điều không thấy trong ảnh được ghi theo hồ sơ hoặc đánh dấu diễn giải.', accent: '#d68e66',
    beats: [
      { id: 'roof', title: 'Đỉnh tháp còn lại', question: 'Hình khối tháp gợi đến điều gì?', observe: 'Phần trên C1 trong ảnh không còn nguyên hình dáng ban đầu.', reveal: 'UNESCO mô tả kiến trúc đền tháp Mỹ Sơn gợi núi thiêng Meru. Hồ sơ đề cử ghi riêng C1 từng có mái cong dạng thuyền.', meaning: 'Tháp chính đặt một trục thiêng trong không gian thờ; mái C1 có đặc điểm riêng.', reason: 'C1 là đền chính của nhóm C; hình khối vươn cao làm công trình nổi bật trong cụm.', boundary: 'Không dựng mái nguyên gốc như một điều còn thấy; 3D gợi phần hiện còn.', bridge: 'Từ đỉnh xuống, điều gì giữ thân tháp?', anchor: [0, 1.75, .55], source: mySonRecord },
      { id: 'brick', title: 'Tường gạch', question: 'Vì sao các hàng gạch đáng nhìn kỹ?', observe: 'Gạch, cột giả và dải trang trí còn hiện ở mặt tường.', reveal: 'UNESCO ghi đền tháp Mỹ Sơn xây bằng gạch nung, có cột đá và phù điêu sa thạch; kỹ thuật xây là một phần giá trị di sản.', meaning: 'Tường vừa chịu lực vừa là bề mặt thể hiện tay nghề xây dựng.', reason: 'Cách xếp vật liệu tạo thành không gian thờ và lớp trang trí ngoài.', boundary: 'Mạch gạch và hoa văn 3D được giản lược, không phải hồ sơ kỹ thuật C1.', bridge: 'Bước tới cửa tháp.', anchor: [-.72, -.12, .91], source: mySonValue },
      { id: 'entry', title: 'Lối vào phía đông', question: 'Vì sao cần biết hướng cửa?', observe: 'Mô hình gợi một lối vào ở mặt trước.', reveal: 'Hồ sơ UNESCO nêu C1 là đền chính nhóm C và cửa hướng đông.', meaning: 'Hướng cửa là dữ kiện giúp đặt C1 vào bố cục cả nhóm tháp.', reason: 'Lối vào nối bên ngoài với nơi thờ bên trong.', boundary: 'Kích thước ngưỡng cửa 3D chưa đo từ bản vẽ khảo cổ.', bridge: 'Bên trong từng thờ gì?', anchor: [0, -.65, 1.02], source: mySonRecord },
      { id: 'worship', title: 'Không gian thờ Shiva', question: 'C1 hiện diện ở thánh địa để làm gì?', observe: 'Ảnh ngoài tháp không cho thấy đầy đủ nội thất và nghi lễ.', reveal: 'Hồ sơ UNESCO mô tả việc thờ tại C1 gắn với hình tượng vua Champa được thần hóa thành Shiva và linga.', meaning: 'C1 thuộc không gian tôn giáo của Mỹ Sơn.', reason: 'Đền chính được xây để đặt đối tượng thờ và tổ chức không gian phụng thờ.', boundary: 'Không đặt tượng hoặc nghi thức tự dựng vào 3D khi chưa có hồ sơ trực tiếp về trạng thái chọn dựng.', bridge: 'Quay lại phần C1 hiện còn.', anchor: [.52, -1.04, -.52], source: mySonRecord },
    ],
    endingTitle: 'C1 là một công trình, không phải tháp Chăm chung chung.', ending: 'Tên tháp, hướng cửa, vai trò đền chính và bối cảnh thờ tự cho phép kể câu chuyện có địa chỉ. 3D giúp bước quanh phần còn lại; hồ sơ và ảnh thật giữ ranh giới điều đã biết.',
    reflectionPrompt: 'Bạn muốn cho người xem thấy phần hiện còn và phần chỉ biết qua hồ sơ của C1 như thế nào?',
  },
};
