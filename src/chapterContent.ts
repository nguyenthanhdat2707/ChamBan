export type ChamSceneKey = 'garment' | 'apsara' | 'pottery' | 'myson';

export type ChapterBeat = {
  title: string;
  text: string;
  focus: number | null;
  side?: 'front' | 'back';
};

export type ChapterScene = {
  key: ChamSceneKey;
  label: string;
  title: string;
  premise: string;
  image: string;
  beats: ChapterBeat[];
};

// The second-person visit and transitions are an authored story. Cultural
// claims and meanings belong to the sourced point records, not these scenes.
export const chamScenes: ChapterScene[] = [
  {
    key: 'garment', label: 'Trang phục', title: 'Tấm nhãn còn thiếu một cái tên',
    premise: 'Viết lời giới thiệu cho bộ đồ trong ảnh, rồi nhận ra người mặc và người làm chưa có mặt trong hồ sơ.',
    image: '/images/cham-costume.jpg',
    beats: [
      { title: 'Chỗ trống dưới bức ảnh', focus: null, text: 'Bạn được nhờ viết vài dòng đặt cạnh bức ảnh một bộ trang phục Chăm. Dưới ảnh, chỗ dành cho lời giới thiệu vẫn trắng. Có thể kể màu áo xanh, khăn cam, hai dải vải đỏ; chỉ từng ấy thì người xem sẽ thấy một bộ đồ đẹp rồi đi qua. Bạn thử viết thêm tên người đã mặc nó. Không có tên. Ảnh chụp ma-nơ-canh trong bảo tàng, không chụp một người đang sống trong bộ đồ ấy. Bạn giữ tờ giấy lại và bắt đầu từ chiếc khăn, phần gần gương mặt vắng mặt nhất.' },
      { title: 'Chiếc khăn và người không có trong ảnh', focus: 0, side: 'front', text: 'Khăn cam phủ xuống hai bên đầu ma-nơ-canh. Bạn định viết “khăn đội trong lễ Katê”, rồi dừng ở chữ “trong”. Có tư liệu về cách phụ nữ Chăm phối khăn khi dự lễ; bức ảnh này lại không nói bộ đồ từng được mặc trong dịp nào. Thế là câu trên tờ giấy đổi thành: “Khăn phủ đầu, chụp cùng bộ trang phục trưng bày”. Câu chữ ít hơn mong muốn, nhưng còn chỗ cho câu hỏi quan trọng: người nào đã đội nó, và người ấy sẽ gọi chiếc khăn bằng tên gì?' },
      { title: 'Dải đỏ có tên; người dệt thì chưa', focus: 1, side: 'front', text: 'Một dải đỏ vắt qua ngực khiến mắt bạn đi từ vai xuống eo. Ban đầu bạn tưởng nó là hoa văn trên áo; nhìn gần mới thấy đây là dải vải riêng. Tên gọi talei kabak giúp tờ chú giải tiến thêm một dòng. Nhưng tên của một loại dải không phải tên người dệt ra dải trong ảnh. Ở Mỹ Nghiệp, những người làm nghề vẫn truyền kỹ thuật dệt và phát triển hoa văn. Bạn muốn đặt lời họ cạnh tấm ảnh, rồi tự nhắc: tư liệu về làng dệt chưa nối được với chính bộ đồ này. Ô “người làm” vẫn để trắng.' },
      { title: 'Đừng biến hai chiếc áo thành một', focus: 3, side: 'front', text: 'Kéo thanh đối chiếu, chiếc áo xanh trên mô hình nhường chỗ cho một cách phối màu gợi từ ảnh Katê năm 2020. Một câu chuyện rất dễ kể hiện ra: áo xanh ngày xưa, áo đỏ hôm nay. Nhưng đó là hai bộ đồ khác nhau, ở hai bối cảnh chụp khác nhau. Bạn bỏ câu ấy. Điều có thể kể thú vị hơn: trang phục dự Katê ngày nay có nhiều màu hơn những mô tả cũ; người mặc vẫn chọn cách xuất hiện của mình trong dịp lễ. Chiếc áo bảo tàng không phải điểm đầu của một phép biến hình, mà là một câu hỏi đặt cạnh đời sống hiện tại.' },
      { title: 'Nhìn xuống gấu áo', focus: 4, side: 'front', text: 'Tờ giấy gần hết chỗ, bạn mới nhìn xuống chân ma-nơ-canh. Dưới gấu áo xanh còn một lớp vải khác. Bộ đồ không dừng ở chiếc áo: khăn, dải chéo, dải ngang eo và váy cùng tạo nên cách mặc. Mỗi lần gọi đúng một thành phần, bức ảnh bớt phẳng đi. Nhưng bức ảnh vẫn không cho thấy cách người mặc đã sửa từng nếp, thắt từng dải hay bước đi trong bộ đồ ấy. Bạn ghi thêm lớp váy bên dưới, rồi xoay mô hình về phía sau để xem mình còn bỏ sót gì.' },
      { title: 'Tấm nhãn chưa nên khép lại', focus: 5, side: 'back', text: 'Mô hình cho thấy một mặt sau; ảnh bảo tàng chỉ cho thấy mặt trước. Nếu chép đường vải trên 3D vào tờ chú giải, bạn sẽ biến một cách hình dung thành chứng cứ. Bạn đặt bút xuống. Tấm nhãn giờ có những điều viết được: các phần nhìn thấy, tên một số dải vải, bối cảnh cách mặc được tư liệu ghi lại. Nó cũng có những chỗ cố ý để trống: người mặc, người làm, cấu tạo phía sau. Lúc bắt đầu, bạn nghĩ việc của mình là lấp đầy tờ giấy. Kết thúc, bạn biết mình cần tìm thêm ảnh, hồ sơ và người có thể kể từ kinh nghiệm của họ.' },
    ],
  },
  {
    key: 'apsara', label: 'Điêu khắc', title: 'Ai giữ nhịp cho người múa?',
    premise: 'Một người múa trong đá dẫn mắt sang nhạc công, rồi sang mặt còn lại của phù điêu.',
    image: '/images/apsara-tra-kieu.jpg',
    beats: [
      { title: 'Người múa đứng yên', focus: null, text: 'Thoạt nhìn, phù điêu Apsara Trà Kiệu như một hình ảnh của múa. Cánh tay nâng lên, thân người nghiêng, chân gập lại. Bạn chờ một nhịp nữa, nhưng đá không đi tiếp. Chính chỗ đứng yên ấy giữ mắt ở lại: người thợ đã chọn một khoảnh khắc để khắc vào sa thạch, còn những khoảnh khắc trước sau không nằm trên mặt đá. Muốn hiểu cảnh này, bạn phải nhìn xem người múa đang ở cùng ai, và họ được đặt trong bố cục nào.' },
      { title: 'Một động tác được giữ lại', focus: 0, text: 'Đến gần, dáng Apsara không còn là một nét cong đơn giản. Cánh tay, chân và thân người tạo ra cảm giác trọng lượng đang chuyển. Tư thế ấy được hồ sơ di sản xác định là dáng múa của phong cách Trà Kiệu. Bạn có thể nhìn cách đá được chạm để gợi động tác; bạn không thể nối các dáng ấy thành một bài múa rồi gọi đó là phục dựng. Khi lùi ra một bước, khung nhìn rộng hơn và một nhân vật ngồi cạnh vũ nữ lọt vào mắt.' },
      { title: 'Người giữ nhịp ở bên cạnh', focus: 1, text: 'Người nhạc công không ở ngoài câu chuyện của vũ nữ: họ được chạm cùng trên một mặt phù điêu. Bây giờ cảnh múa có một người đối diện, dù âm thanh đã không còn. Bạn đi từ nhạc công trở lại Apsara và nhận ra hai nhân vật dẫn mắt qua lại. Tóc, trang sức và nền cánh sen cũng nằm trong bố cục ấy; chúng giúp đọc cách tác phẩm được tạo hình, chứ không tự kể tên một giai điệu. Còn một mặt của khối đá mà góc nhìn này chưa chạm tới.' },
      { title: 'Mặt kia cũng có một cuộc gặp', focus: 4, text: 'Đi vòng quanh, bạn gặp thêm một cặp Apsara và nhạc công. Bức ảnh chính diện ban đầu đã cắt mất nửa trải nghiệm nhìn khối đá. Sự lặp lại của cặp nhân vật cho thấy người thợ tổ chức cảnh trên nhiều mặt, để người xem phải đổi chỗ đứng. Đó là điều tác phẩm còn cho ta biết. Tiếng nhạc, động tác nối tiếp và cách khán giả xưa hiểu cảnh này không thể được nghe lại từ đá. Bạn quay về mặt đầu tiên, lần này thấy cả khoảng không giữa hai nhân vật.' },
    ],
  },
  {
    key: 'pottery', label: 'Nghề gốm', title: 'Chiếc lu đứng yên — những bàn tay không đứng yên',
    premise: 'Bắt đầu từ dáng lu hoặc dải sóng để khám phá những thao tác, con người và điều kiện tiếp nối nghề gốm Bàu Trúc.',
    image: '/images/bau-truc.jpg',
    beats: [
      { title: 'Đường sóng trên chiếc lu', focus: null, text: 'Trên vai chiếc lu có một dải sóng chạy vòng. Nó trông như chi tiết cuối cùng được thêm để chiếc lu đẹp hơn. Nhưng nếu lần ngược từ đường ấy, bạn sẽ phải đi qua cả quá trình làm gốm: đất được chuẩn bị, thân lu được dựng lên, bề mặt còn mềm để nhận vết trang trí, rồi mới đến lửa. Mô hình trước mắt là một chiếc lu minh họa, không mang tên người làm. Khi mở điểm chạm về hoa văn, phim tư liệu cho thấy bàn tay người làm thật; lớp đọc sâu giúp phân biệt điều được ghi nhận với điều ta còn phải hỏi.' },
      { title: 'Trước đường khắc là đất', focus: 0, text: 'Chạm vào bề mặt mô hình, bạn thấy màu đất và hạt thô. Đó là lựa chọn của người dựng 3D; đất thật để làm gốm cần được lấy, pha và chuẩn bị bằng tay. UNESCO ghi các vật liệu địa phương gồm đất sét, cát và nước. Chỉ một dòng liệt kê nguyên liệu không kể hết việc biết đất nào vừa tay, đất ẩm tới đâu thì nặn được. Những hiểu biết ấy nằm trong thực hành của người làm. Từ một mặt lu đã cứng, bạn thử hình dung nó khi còn đủ mềm để nâng thành miệng và vai.' },
      { title: 'Chiếc lu không quay', focus: 1, text: 'Một chiếc bàn xoay sẽ khiến đất đi vòng trước người thợ. Ở cách làm gốm Chăm được ghi lại, người làm đi quanh khối đất. Họ nâng thân, chỉnh miệng, làm láng và trở lại những chỗ chưa đều. Bạn xoay mô hình 3D; đó chỉ là cách xem thành phẩm, còn trong quá trình làm, chính người thợ mới phải di chuyển. Nhìn một chiếc lu đứng yên mà nghĩ tới bước chân tạo ra nó, bạn hiểu vì sao kỹ thuật không thể được giữ trọn trong một bức ảnh sản phẩm.' },
      { title: 'Khi đất còn nhận được dấu tay', focus: 2, text: 'Giờ mới đến đường sóng. Trên đất đã nung, bạn không thể ấn một chiếc lược để tạo vệt như thế. Dụng cụ phải đi qua bề mặt khi đất còn ướt; nghiên cứu về Bàu Trúc gọi chiếc lược tạo sóng là tathi. Bạn mở điểm chạm và nhìn thao tác trong phim về nghề gốm Chăm. Máy quay cho thấy con người, dụng cụ và nhịp làm việc mà mô hình thành phẩm không thể giữ lại. Phim kể về nghề, không quay quá trình làm chiếc lu minh họa này. Ý nghĩa riêng của dải sóng vẫn cần người làm hoặc tư liệu đúng hiện vật giải thích.' },
      { title: 'Lửa giữ lại vết khắc', focus: 3, text: 'Những đường mềm trên đất phải qua một mẻ nung mới thành phần bề mặt bạn có thể chạm lâu dài. Gốm Chăm được UNESCO mô tả là không tráng men, nung ngoài trời với củi và rơm. Màu nâu đỏ trên 3D gợi bước ấy, chứ không sao chép vết lửa của một chiếc lu có thật. Đến đây, dải sóng đã dẫn bạn qua vật liệu, bước chân, dụng cụ và lửa. Điều đáng nhớ không chỉ là chiếc lu hoàn thành, mà là một kỹ năng cần người làm, người học và thời gian để tiếp tục tồn tại.' },
    ],
  },
  {
    key: 'myson', label: 'Mỹ Sơn', title: 'Đi tới cửa tháp C1',
    premise: 'Từ thung lũng đến ngưỡng cửa phía đông, mỗi bước làm rõ một phần của C1 và phần đã mất.',
    image: '/images/my-son-c1.jpg',
    beats: [
      { title: 'Thấy tháp từ thung lũng', focus: null, text: 'Từ xa, C1 chỉ là một khối gạch giữa những mảng xanh. Nếu đứng ở đây rồi gọi nó là “một ngôi tháp Chăm”, bạn sẽ bỏ qua nơi nó đứng: thung lũng Mỹ Sơn, một quần thể đền tháp được dựng qua nhiều thế kỷ. Bạn tiến lại gần. Cái tên C1 xuất hiện và câu chuyện thu hẹp vào một công trình cụ thể, đền chính của nhóm C. Cây và lối đi trên mô hình chỉ dựng để gợi cảnh quan, nhưng khoảng cách từ xa tới gần giúp bạn bắt đầu đặt câu hỏi có địa chỉ: phần nào của C1 còn nhìn thấy hôm nay?' },
      { title: 'Ngẩng lên phần đã mất', focus: 0, text: 'Bạn ngước lên, cố nối các mảng gạch còn lại thành một mái hoàn chỉnh. Ảnh C1 hiện nay không cho phép làm vậy. Hồ sơ đề cử UNESCO mô tả mái C1 từng cong như dáng thuyền; đó là một thông tin bằng chữ về phần kiến trúc không còn nguyên vẹn. Mô hình giữ lại sự thiếu hụt ấy thay vì lắp thêm một mái mới cho đẹp. Mắt bạn đi xuống thân tháp. Ở đó, gạch và các đường trang trí vẫn hiện diện đủ gần để quan sát cách một công trình được làm ra.' },
      { title: 'Một bức tường không chỉ để đứng vững', focus: 1, text: 'Tới sát tường, tháp không còn là một nét trên đường chân trời. Hàng gạch, cột giả và mảng trang trí tạo nhịp ngay trên mặt đứng. Kỹ thuật xây gạch và chạm khắc là phần giá trị được UNESCO ghi nhận ở Mỹ Sơn. Nhưng các mạch gạch trong 3D đã được giản lược; bạn không thể dùng chúng để đo cách xây thật của C1. Bạn đi dọc bức tường, lần theo chỗ các đường gạch nhường lối cho cửa. Tháp bắt đầu có một hướng để bước vào.' },
      { title: 'Ngưỡng cửa hướng đông', focus: 2, text: 'Cửa C1 hướng đông. Một dữ kiện nhỏ làm thay đổi cách nhìn: công trình không phải khối gạch để ngắm đều từ mọi phía; nó có mặt đón người bước tới và một không gian bên trong. Bạn đứng ở ngưỡng cửa của mô hình. Ngoài này có tường, mái và cảnh quan có thể so với ảnh. Bên trong, bức ảnh ngoại thất không kể được việc thờ tự từng diễn ra ra sao. Bạn không bước vào một cảnh nghi lễ dựng mới; bạn mở hồ sơ để xem C1 được ghi là nơi thờ gì.' },
      { title: 'Đứng lại trước chỗ không nhìn thấy', focus: 3, text: 'Hồ sơ UNESCO liên hệ C1 với việc thờ Shiva và linga. Từ phía ngoài, bạn biết chức năng ấy nhờ tư liệu, không phải vì đã thấy một nghi thức trong mô hình. Bạn lùi vài bước để C1 lại nằm giữa cảnh quan. Lần này cái nhìn rộng hơn có một điểm tựa: tên công trình, hướng cửa, phần mái từng được mô tả và bề mặt gạch còn hiện diện. Câu chuyện dừng ở ngưỡng mà nguồn cho phép. Nếu muốn đi xa hơn, cần khảo sát tại chỗ và tiếng nói của những người đang giữ, nghiên cứu, chăm sóc di sản.' },
    ],
  },
];

export const chapterClosing = 'Tấm nhãn của bộ trang phục còn thiếu tên người mặc. Phù điêu giữ dáng múa nhưng không giữ tiếng nhạc. Đường sóng trên lu dẫn về bàn tay làm gốm; cửa C1 dẫn tới một không gian thờ mà ảnh mặt ngoài không kể hết. Bốn lát cắt của chương Chăm để lại bốn câu hỏi khác nhau. Chúng cũng chỉ cách tìm tiếp: xem ảnh gốc, đọc hồ sơ, quan sát người thực hành và nghe họ kể bằng lời của mình.';
