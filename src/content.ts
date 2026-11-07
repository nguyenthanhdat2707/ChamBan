import type { ProcessFilmData } from './ProcessFilm';
import type { NarrationTrack } from './Narration';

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

export const kateSource = {
  title: 'Tạp chí Văn hóa Nghệ thuật · Trang phục Chăm trong lễ Katê',
  url: 'https://vanhoanghethuat.vn/doc-dao-trang-phuc-nguoi-cham-trong-le-hoi-kate-77757992.html',
} as const;

export const katePhoto = {
  title: 'Phụ nữ Chăm trong trang phục biểu diễn tại lễ Katê, Ninh Thuận',
  detail: 'Chụp ngày 16/10/2020. Đây là người tham gia lễ hội, không phải chiếc áo trong ảnh bảo tàng.',
  credit: 'DTH-BD-NVT · Wikimedia Commons · CC BY-SA 4.0 · ảnh đã giảm kích thước',
  license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  url: 'https://commons.wikimedia.org/wiki/File:Cham_women_with_traditional_costume,_Vietnam.jpg',
  image: '/images/kate-2020.jpg',
} as const;

export type EraNote = {
  status: 'change' | 'continuity' | 'unknown';
  before: string;
  now: string;
  takeaway: string;
};

export type Comparison = {
  title: string;
  visual: 'colors' | 'motifs';
  before: { label: string; detail: string };
  now: { label: string; detail: string };
  interpretation: string;
  boundary: string;
  reflectionPrompt: string;
  sources: ReadonlyArray<{ title: string; url: string }>;
};

export type Spot = {
  id: string;
  title: string;
  eyebrow: string;
  side: 'front' | 'back';
  anchor: [number, number, number];
  crop?: string;
  story: string;
  question: string;
  discovery: string;
  bridge: string;
  meaning: string;
  whyItLasts: string;
  boundary: string;
  source: typeof costumeSource | typeof craftSource;
  relatedSources?: ReadonlyArray<{ title: string; url: string }>;
  comparison?: Comparison;
  eraNote?: EraNote;
  narration?: { script: string; estimatedSeconds: number; audioUrl?: string; tracks?: NarrationTrack[] };
  processMedia?: ProcessMedia;
  processFilm?: ProcessFilmData;
  communityStories?: ReadonlyArray<CommunityStory>;
};

export type ProcessMedia = {
  kind: 'documentary' | 'illustration';
  title: string;
  scope: 'artifact' | 'related-technique' | 'general-practice';
  url: string;
  transcript: string;
  steps: ReadonlyArray<{ description: string; evidence: 'recorded' | 'source-interpretation' | 'unknown' }>;
  source: { title: string; url: string };
  creator: string;
  license: string;
  boundary: string;
  poster?: string;
};

export type CommunityStory = {
  id: string;
  spotId: string;
  title: string;
  text: string;
  displayName: string;
  context: string;
  publishedAt: string;
  consentToPublish: true;
  status: 'published';
};

const spotContent: Spot[] = [
  {
    id: 'khan', title: 'Khăn đội đầu', eyebrow: '01 · Mặt trước', side: 'front', anchor: [.05, 1.27, .30], crop: '50% 5%',
    story: 'Khăn cam phủ đầu ma-nơ-canh trong ảnh bảo tàng. Vị trí của nó nhìn thấy rõ; người từng đội và dịp mặc thì không có trong ảnh.',
    question: 'Chiếc khăn này đã đi cùng ai?',
    discovery: 'Ảnh cho thấy chiếc khăn cam trên ma-nơ-canh. Tư liệu về Katê cho biết khăn vẫn là một phần của cách mặc trong lễ hội; ảnh không cho biết người từng đội chiếc khăn này.',
    bridge: 'Ta thấy một dấu vết của cách mặc, nhưng vẫn chưa gặp người mặc. Đường dải đỏ đưa cuộc tìm kiếm tới bàn tay làm vải.',
    meaning: 'Tư liệu về lễ Katê ghi khăn choàng đầu là một phần làm đẹp của trang phục phụ nữ Chăm. Trong không gian đền tháp của lễ hội, việc che đầu còn liên quan tới cách ăn mặc thể hiện sự tôn kính. Đó là bối cảnh chung, chưa phải lời giải thích riêng cho chiếc khăn cam trong ảnh.',
    whyItLasts: 'Khăn tiếp tục hiện diện cùng áo dài trong lễ Katê; cách dùng cụ thể có thể khác nhau theo người và hoàn cảnh.',
    boundary: 'Chưa có hồ sơ để xác định tên gọi, cách quấn hay ý nghĩa nghi lễ riêng của chiếc khăn trên hiện vật này.', source: costumeSource, relatedSources: [kateSource],
    eraNote: { status: 'continuity', before: 'Ảnh hiện vật chụp năm 2014 cho thấy một khăn cam phủ đầu ma-nơ-canh.', now: 'Tư liệu Katê ngày nay vẫn ghi khăn là thành phần trang phục; ảnh lễ hội 2020 cho thấy những cách đội đầu theo vai trò biểu diễn.', takeaway: 'Sự hiện diện tiếp nối; chưa đủ tư liệu để khẳng định kiểu quấn khăn này đã thay đổi.' },
  },
  {
    id: 'day-cheo', title: 'Dải thắt chéo', eyebrow: '02 · Mặt trước', side: 'front', anchor: [.22, .51, .43], crop: '55% 30%',
    story: 'Dải đỏ nằm tách trên thân áo xanh, đi chéo từ vai qua ngực. Đây là một phần của cách mặc, không phải đường hoa văn in trên áo.',
    question: 'Ai đã làm nên đường vải này?',
    discovery: 'Nguồn gọi dải chéo là talei kabak. Bài viết về Mỹ Nghiệp ghi lời nghệ nhân Thuận Thị Trào và Kiều Thị Mỹ Thuận về việc truyền nghề và kỹ thuật dệt hoa văn. Chưa có chứng cứ họ hay làng dệt đã làm dải vải trong ảnh.',
    bridge: 'Tên người giữ nghề đã xuất hiện trong tư liệu, nhưng tác giả của hiện vật vẫn bỏ ngỏ. Nhìn xuống eo, ta thấy dải chéo không đứng một mình.',
    meaning: 'Tư liệu gọi dải thắt chéo qua ngực là talei kabak. Cùng với dải ngang eo, nó là một thành phần của bộ trang phục phụ nữ Chăm; hoa văn dệt tạo điểm nhấn thẩm mỹ.',
    whyItLasts: 'Dải thắt lưng còn được mặc trong các dịp lễ và cưới. Nghề dệt Mỹ Nghiệp tiếp tục làm vải và phát triển mẫu hoa văn, nhưng chưa có chứng cứ nối trực tiếp làng dệt với chiếc dải này.',
    boundary: 'Không gán một biểu tượng cụ thể cho từng họa tiết của dải trong ảnh khi chưa có người am hiểu xác nhận.', source: costumeSource, relatedSources: [craftSource],
    processFilm: {
      title: 'Nhìn người dệt ở Mỹ Nghiệp',
      embedUrl: 'https://www.youtube-nocookie.com/embed/_spJfWjjlR8?rel=0',
      watchUrl: 'https://www.youtube.com/watch?v=_spJfWjjlR8',
      source: { title: 'Việt Nam News · Weaving a culture', url: 'https://vietnamnews.vn/video/1638265/weaving-a-culture.html' },
      credit: 'Việt Nam News · 2023',
      context: 'Phóng sự ghi hình nghề dệt ở làng Mỹ Nghiệp. Đây là bối cảnh nghề, không phải quá trình làm dải vải trong ảnh bảo tàng.',
      watchFor: 'Quan sát khung dệt và cách người thợ làm ra hoa văn trên vải. Sau đó trở lại dải thắt chéo để phân biệt kỹ thuật của nghề với lịch sử của chính hiện vật.',
      boundary: 'Phim không xác nhận ai đã dệt talei kabak trong ảnh, cũng không giải nghĩa riêng hoa văn trên dải ấy.',
    },
    comparison: {
      title: 'Hoa văn dệt: tiếp nối và thêm mới',
      visual: 'motifs',
      before: { label: 'Hoa văn được lưu truyền', detail: 'Nghệ nhân Mỹ Nghiệp tiếp tục dệt các hoa văn được bài báo gọi là cổ, trong đó có hình quả trám và hình rồng cách điệu.' },
      now: { label: 'Mô típ thêm gần đây', detail: 'Bài báo ghi nhận làng dệt gần đây phát triển thêm hình voi Tây Nguyên và hoa mai của người Kinh; các hoa văn cũ vẫn được dệt.' },
      interpretation: 'Việc thêm mô típ đặt ra câu hỏi: một nghề dệt có thể vừa lưu giữ kỹ thuật vừa tiếp nhận hình ảnh mới như thế nào? Đây là câu hỏi biên tập, không phải lời giải thích thay nghệ nhân.',
      boundary: 'So sánh nói về nghề dệt tại Mỹ Nghiệp, không chứng minh chiếc dải trong ảnh được dệt ở đó hoặc mang những mô típ vừa nêu.',
      reflectionPrompt: 'Theo bạn, việc thêm mô típ mới có thể đi cùng việc giữ nghề dệt truyền thống như thế nào?',
      sources: [craftSource],
    },
    eraNote: { status: 'change', before: 'Bài về Mỹ Nghiệp kể đến các mô típ được lưu truyền như quả trám, rồng cách điệu.', now: 'Nghệ nhân tiếp tục dệt và bổ sung mô típ mới như voi Tây Nguyên, hoa mai.', takeaway: 'Thay đổi có nguồn ở cấp nghề dệt; chưa thể gán các mô típ đó cho dải trên hiện vật.' },
  },
  {
    id: 'day-ngang', title: 'Dải ngang eo', eyebrow: '03 · Mặt trước', side: 'front', anchor: [-.25, -.10, .46], crop: '48% 40%',
    story: 'Một dải khác nằm ngang ở eo. Nhìn gần mới phân biệt được nó với dải chéo phía trên: hai dải vải, hai vị trí trên cùng bộ đồ.',
    question: 'Đây là hoa văn trên áo hay một dải vải riêng?',
    discovery: 'Ảnh cho thấy một dải vắt ngang eo; nguồn mô tả talei ka-in là dải thắt đi cùng dải chéo. Cách buộc cụ thể trên chiếc áo bảo tàng vẫn cần ảnh và lời người mặc.',
    bridge: 'Từng thành phần có tên và vị trí riêng. Khi ghép chúng lại, câu hỏi tiếp theo là màu áo đã được chọn ra sao qua thời gian.',
    meaning: 'Tư liệu gọi dải buộc ngang eo là talei ka-in. Hai dải thắt chéo và ngang cùng tạo nét riêng cho cách phối áo dài Chăm trong mô tả về trang phục lễ hội.',
    whyItLasts: 'Việc tiếp tục mặc bộ trang phục trong ngày hội và truyền nghề dệt giữ kỹ thuật làm dải vải trong đời sống hiện nay.',
    boundary: 'Ảnh hiện vật không cho biết cấu tạo nút buộc, người làm hay niên đại của dải thắt này.', source: costumeSource, relatedSources: [craftSource],
    eraNote: { status: 'continuity', before: 'Ảnh bảo tàng ghi lại một dải ngang thêu hoa văn đặt trên eo.', now: 'Tư liệu về Katê vẫn mô tả talei ka-in trong cách phối trang phục lễ hội.', takeaway: 'Điểm khác nhau hiện xác nhận được là hai ngữ cảnh tư liệu, chưa phải sự đổi kiểu của cùng dải thắt.' },
  },
  {
    id: 'ao-dai', title: 'Thân áo dài', eyebrow: '04 · Mặt trước', side: 'front', anchor: [.35, -.63, .42], crop: '53% 67%',
    story: 'Áo xanh phủ gần hết ma-nơ-canh. Bức ảnh cho thấy màu và dáng nhìn từ trước; đường may, độ dày và cách áo cử động trên người mặc vẫn ở ngoài khung hình.',
    question: 'Nếu màu áo đổi, điều gì còn ở lại?',
    discovery: 'Nguồn về Katê mô tả màu áo phụ nữ Chăm nay đa dạng hơn. Ảnh lễ hội 2020 cho thấy trang phục biểu diễn màu đỏ; chiếc áo xanh bảo tàng là một đối tượng khác, không phải “bản xưa” của ảnh ấy.',
    bridge: 'Màu có thể đa dạng, còn chiếc áo vẫn được mặc cùng những lớp vải khác. Câu chuyện tiếp tục ở gấu áo và váy.',
    meaning: 'Tư liệu về Katê mô tả áo dài phụ nữ Chăm được may kín, không xẻ tà và mặc cùng váy. Thân áo là phần dễ nhận ra nhất trong ảnh, nhưng chỉ là một thành phần của cả cách phối.',
    whyItLasts: 'Áo dài truyền thống tiếp tục được mặc trong những dịp quan trọng như lễ hội và cưới hỏi; màu sắc, cách phối có thể đổi theo thời gian.',
    boundary: 'Mô hình chỉ gợi dáng. Không thể từ một ảnh mặt trước xác định chính xác đường may hay chất liệu của toàn bộ áo.', source: costumeSource,
    comparison: {
      title: 'Màu sắc áo dài trong lễ Katê',
      visual: 'colors',
      before: { label: 'Trước đây', detail: 'Tư liệu mô tả áo dài trắng dành cho thiếu nữ chưa chồng và áo dài đen dành cho phụ nữ đã có gia đình hoặc lớn tuổi.' },
      now: { label: 'Ngày nay', detail: 'Áo dài được cách điệu với nhiều màu sắc hơn khi dự lễ Katê; một Cả sư tại tháp Pô Klong Garai cũng ghi nhận sự đa dạng này.' },
      interpretation: 'Màu sắc mở thêm cách thể hiện bản thân trong một dịp lễ vẫn tiếp nối. Đó là góc nhìn để suy ngẫm, không phải lý do thay đổi đã được nguồn chứng minh.',
      boundary: 'Hai đầu thanh nói về thực hành trang phục Chăm trong lễ Katê, không phải hai thời điểm của chính chiếc áo xanh trong bảo tàng.',
      reflectionPrompt: 'Khi màu sắc trang phục thay đổi, bạn thấy điều gì được tiếp nối? Bạn muốn tìm hiểu thêm điều gì?',
      sources: [costumeSource, kateSource],
    },
    eraNote: { status: 'change', before: 'Nguồn mô tả quy ước áo trắng hoặc đen theo tuổi và tình trạng hôn nhân trong bối cảnh Katê trước đây.', now: 'Nguồn ghi nhận áo dài dự Katê hiện có nhiều màu sắc hơn. Ảnh 2020 cho thấy trang phục biểu diễn màu đỏ.', takeaway: 'Màu sắc và cách phối đa dạng hơn, nhưng không phải quá trình biến đổi của chiếc áo xanh trong bảo tàng.' },
  },
  {
    id: 'gau-vay', title: 'Gấu áo và váy', eyebrow: '05 · Mặt trước', side: 'front', anchor: [-.45, -1.30, .39], crop: '50% 85%',
    story: 'Dưới gấu áo xanh còn thấy một lớp vải khác. Nếu chỉ gọi đây là “chiếc áo Chăm”, ta đã bỏ sót phần váy trong cách phối trang phục.',
    question: 'Một chiếc áo đã là toàn bộ trang phục chưa?',
    discovery: 'Không. Ảnh cho thấy lớp vải dưới gấu; tư liệu về Katê mô tả váy đi cùng áo dài. Ảnh người biểu diễn năm 2020 cũng cho thấy áo và váy là hai lớp nhìn được.',
    bridge: 'Nhìn từ trước, ta mới hiểu một phần cách phối. Phần phía sau buộc người xem chấp nhận rằng ảnh tư liệu cũng có giới hạn.',
    meaning: 'Tư liệu về trang phục phụ nữ Chăm nêu váy là thành phần đi cùng áo dài. Lớp vải hiện dưới gấu khiến người xem nhận ra bộ đồ được phối từ nhiều phần, thay vì xem mọi thứ là một chiếc áo.',
    whyItLasts: 'Việc phối áo với váy vẫn được nhắc trong tư liệu về trang phục truyền thống; cách chọn màu và chất liệu có nhiều biến thể.',
    boundary: 'Ảnh không đủ để nhận diện chính xác lớp vải dưới áo của hiện vật theo tên gọi địa phương.', source: costumeSource,
    eraNote: { status: 'continuity', before: 'Ảnh hiện vật cho thấy một lớp vải lộ ra dưới gấu áo xanh.', now: 'Ảnh Katê 2020 cho thấy váy sáng màu dưới áo của người biểu diễn.', takeaway: 'Hai ảnh cho thấy cách phối nhiều lớp trong hai bối cảnh khác nhau; chưa đủ căn cứ nói gấu áo đã đổi.' },
  },
  {
    id: 'sau-day', title: 'Dải vải sau lưng', eyebrow: '06 · Mặt sau', side: 'back', anchor: [.02, .36, -.41],
    story: 'Xoay ra sau, đường dải chéo không biến mất ở vai. Trong mô hình, nó đi tiếp xuống lưng để gợi câu hỏi: một dải vải được đặt lên người như thế nào?',
    question: 'Đường dải đi đâu khi khuất khỏi mắt ta?',
    discovery: 'Mô hình gợi một đường đi xuống lưng, nhưng ảnh hiện vật chỉ có mặt trước. Chưa có tư liệu xác nhận đường đi phía sau của chính dải vải này.',
    bridge: 'Đây là lúc cuộc tìm hiểu dừng trước một khoảng trống thật. Cần ảnh mặt sau hoặc lời người từng làm, từng mặc.',
    meaning: 'Talei kabak là loại dải thắt chéo trong mô tả về trang phục phụ nữ Chăm. Điểm ở mặt sau nhắc người xem rằng ảnh chính diện không cho biết dải đi tiếp và được cố định ra sao trên chính bộ đồ này.',
    whyItLasts: 'Dải dệt còn được dùng trong trang phục lễ hội; kỹ thuật dệt hoa văn tiếp tục được nghệ nhân Mỹ Nghiệp thực hành.',
    boundary: 'Đường dải phía sau của mô hình là diễn giải từ ảnh tham khảo, không phải bản sao được kiểm chứng của hiện vật bảo tàng.', source: costumeSource, relatedSources: [craftSource],
    eraNote: { status: 'unknown', before: 'Ảnh bảo tàng chỉ chụp mặt trước; không thấy đường đi của dải ở phía sau.', now: 'Ảnh Katê tìm được cũng không xác nhận mặt sau của chính bộ đồ này.', takeaway: 'Sự khác biệt ở đây là điều ta chưa nhìn được. Cần ảnh mặt sau và lời người mặc hoặc người dệt.' },
  },
  {
    id: 'sau-ao', title: 'Lưng áo liền', eyebrow: '07 · Mặt sau', side: 'back', anchor: [-.31, -.45, -.37],
    story: 'Mặt sau ít hoa văn hơn khiến dáng áo và độ rủ của vải trở nên rõ. Nó không phải phần trống của câu chuyện: cách áo ôm lưng và chuyển xuống váy cũng là thiết kế.',
    question: 'Điều gì mất đi khi chỉ chụp mặt trước?',
    discovery: 'Ta mất thông tin về đường may, nếp vải và cách dải thắt đi quanh người. Nguồn chỉ mô tả áo dài may kín; mặt lưng 3D hiện là một giả định để đặt câu hỏi.',
    bridge: 'Mặt sau chưa được xác nhận không nên bị lấp bằng một lời giải thích tưởng tượng. Một bức ảnh bổ sung có thể thay đổi cách ta hiểu hiện vật.',
    meaning: 'Tư liệu mô tả áo dài Chăm may kín, không xẻ tà. Khi xoay ra sau, người xem có thể hình dung tính liên tục của thân áo và đặt câu hỏi về cách cắt may.',
    whyItLasts: 'Áo dài vẫn có mặt trong lễ hội và cưới hỏi. Người thợ hôm nay còn cắt may vải dệt thành nhiều sản phẩm, dù không thể coi đó là lịch sử của chiếc áo này.',
    boundary: 'Chưa có ảnh mặt sau cùng hiện vật; đường may và nếp gấp sau lưng trong mô hình chưa được xác thực.', source: costumeSource, relatedSources: [craftSource],
    eraNote: { status: 'unknown', before: 'Không có ảnh mặt sau của hiện vật bảo tàng.', now: 'Tư liệu hiện tại mô tả áo may kín, nhưng không cung cấp cặp ảnh cùng phom để đối chiếu đường may.', takeaway: 'Không thể biến đường lưng áo 3D thành một khẳng định lịch sử.' },
  },
  {
    id: 'sau-lop', title: 'Lớp váy phía sau', eyebrow: '08 · Mặt sau', side: 'back', anchor: [.05, -1.41, -.32],
    story: 'Ở góc sau và dưới cùng, lớp váy cho thấy bộ đồ được mặc theo nhiều lớp. Phần khuất này quan trọng vì ảnh chính diện dễ khiến người ta nhầm cả bộ là một khối vải duy nhất.',
    question: 'Ai có thể kể tiếp phần ảnh không thấy?',
    discovery: 'Nguồn cho biết áo và váy là hai thành phần; ảnh hiện có không cho thấy cấu tạo váy phía sau của bộ đồ này. Người mặc, người làm và hồ sơ bảo tàng có thể bổ sung những phần còn thiếu.',
    bridge: 'Từ một lớp vải khuất, câu hỏi mở rộng ra toàn bộ hành trình: ai được quyền kể và trao lại câu chuyện của bộ trang phục?',
    meaning: 'Áo dài và váy là hai thành phần được mô tả riêng trong trang phục phụ nữ Chăm. Mặt sau giúp nhìn lại mối quan hệ giữa chúng thay vì chỉ đọc hoa văn ở phía trước.',
    whyItLasts: 'Cách phối áo và váy còn được nhắc trong các mô tả về trang phục truyền thống đương đại; cần thêm ảnh và lời người mặc để hiểu từng biến thể.',
    boundary: 'Lớp váy phía sau của mô hình là hình dung 3D. Ảnh bảo tàng đang dùng chỉ ghi mặt trước.', source: costumeSource,
    eraNote: { status: 'unknown', before: 'Lớp váy sau của hiện vật chưa được ảnh nguồn ghi lại.', now: 'Ảnh Katê 2020 cho thấy váy ở góc chính diện, không cho thấy kết cấu phía sau.', takeaway: 'Cần thêm một cặp tư liệu chụp đúng góc mới có thể so sánh.' },
  },
];

// The spoken preview uses the same checked text that appears in the reading panel.
// Recorded audio can replace it per point after editorial review and production.
export const spots: Spot[] = spotContent.map(spot => ({
  ...spot,
  narration: { script: spot.discovery, estimatedSeconds: Math.ceil(spot.discovery.split(/\s+/).length / 2.5) },
}));
