export type PotterySourceId = 'UNESCO' | 'IIAS' | 'FILM' | 'REPORT';
export type PotterySection = {
  id: string;
  title: string;
  paragraphs: string[];
  sources?: PotterySourceId[];
  visual?: 'shape' | 'tools' | 'film' | 'waves';
};
export type PotteryLink = { label: string; target: 'shape' | 'wave' | 'clay' | 'fire' | 'process' | 'life' | 'continuity' | 'ending' };
export type PotteryHotspot = {
  id: 'shape' | 'wave' | 'clay' | 'fire';
  title: string;
  question: string;
  teaser: string;
  cta: string;
  quick: string[];
  quickSource: PotterySourceId;
  sourceClaimIds?: string[];
  deepTitle: string;
  sections: PotterySection[];
  links: PotteryLink[];
};
export type PotteryChapter = {
  id: 'process' | 'life' | 'continuity';
  title: string;
  question: string;
  sections: PotterySection[];
  links: PotteryLink[];
};

export const potterySources: Record<PotterySourceId, { title: string; url: string }> = {
  UNESCO: { title: 'UNESCO · Nghệ thuật làm gốm của người Chăm', url: 'https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574' },
  IIAS: { title: 'Trương Văn Món và William Noseworthy · Bàu Trúc, 2019', url: 'https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia' },
  FILM: { title: 'UNESCO · Phim nghề làm gốm Chăm', url: 'https://ich.unesco.org/en/video/62330' },
  REPORT: { title: 'Bộ VHTTDL · Hội thảo về gốm Chăm, 12/10/2026', url: 'https://bvhttdl.gov.vn/khanh-hoa-bao-ton-va-phat-huy-gia-tri-nghe-lam-gom-cham-20260228171220186.htm' },
};

export const potteryHotspots: PotteryHotspot[] = [
  {
    id: 'shape', title: 'Dáng lu', teaser: 'Điều gì tạo nên hình dáng này?', cta: 'Xem một dáng gốm được tạo thành thế nào',
    question: 'Bạn đang xoay chiếc lu. Nhưng khi làm gốm, ai mới là người chuyển động?',
    quick: [
      'Trong nghệ thuật làm gốm Chăm được UNESCO ghi nhận, người thợ di chuyển quanh khối đất để tạo hình, thay vì dùng bàn xoay.',
      'Chuyển động của người làm là một phần quan trọng trong kỹ thuật tạo dáng. Đó là điều bạn không thể thấy chỉ bằng cách nhìn một sản phẩm đã hoàn thành.',
    ],
    quickSource: 'UNESCO', deepTitle: 'Từ một khối đất đến một hình dáng',
    sections: [
      { id: 'shape-stages', title: 'Hình dáng không xuất hiện trong một lần nặn', sources: ['IIAS'], visual: 'shape', paragraphs: [
        'Đi quanh khối đất là đặc điểm dễ nhận ra, nhưng đó không phải toàn bộ quá trình tạo hình.',
        'Nghiên cứu của Trương Văn Món (Sakaya) và William Noseworthy tại Bàu Trúc mô tả người làm bắt đầu bằng một khối đất đã được chuẩn bị, tạo phần dáng ban đầu rồi tiếp tục nâng và mở rộng phần thân.',
        'Thân gốm được phát triển qua nhiều thao tác nối tiếp. Người làm phải xử lý bề mặt, điều chỉnh độ dày và hoàn thiện phần miệng.',
        'Vì vậy, hình dáng một chiếc bình là kết quả của một chuỗi công việc cần phối hợp. Điều đáng quan sát là những thay đổi của khối đất ở từng giai đoạn tạo hình.',
      ] },
      { id: 'shape-tools', title: 'Nặn bằng tay có nghĩa là không dùng công cụ?', sources: ['IIAS'], visual: 'tools', paragraphs: [
        'Không sử dụng bàn xoay không đồng nghĩa với việc người làm không sử dụng dụng cụ.',
        'Nghiên cứu năm 2019 ghi nhận vòng tre lớn để chỉnh và làm nhẵn bề mặt, vòng tre nhỏ hơn để làm mỏng thân gốm, cùng mảnh vải ẩm dùng khi xử lý bề mặt và miệng sản phẩm.',
        'Từng dụng cụ tham gia một công việc khác nhau. Bàn tay trực tiếp tạo hình, còn dụng cụ hỗ trợ người làm điều chỉnh những phần cụ thể. Kỹ thuật nằm ở cách phối hợp các thao tác và dụng cụ trong quá trình làm.',
      ] },
      { id: 'shape-film', title: 'Có điều gì video cho thấy rõ hơn lời giải thích?', sources: ['FILM'], visual: 'film', paragraphs: [
        'Trong phim tư liệu về nghề gốm Chăm, bạn có thể quan sát sự phối hợp giữa vị trí cơ thể, bàn tay và khối đất đang được tạo hình.',
        'Hãy xem hai khoảnh khắc khác nhau: chú ý hình dáng khối đất, nơi tay tiếp xúc, rồi nhìn phần thân, miệng và vị trí người làm đã thay đổi ra sao.',
        'Phim ghi một thực hành làm gốm Chăm; nó không chứng minh quy trình tạo chiếc lu 3D minh họa.',
      ] },
      { id: 'shape-limit', title: 'Điều gì vẫn chưa nhìn được từ chiếc lu?', paragraphs: [
        'Sơ đồ giải thích các giai đoạn. Phim cho thấy thao tác của người đang thực hành. Mô hình 3D giúp quan sát một hình dáng minh họa. Ba cách thể hiện bổ sung cho nhau, nhưng không thay thế nhau.',
        'Từ mô hình, ta không thể xác định một nghệ nhân đã dùng chính xác bao nhiêu thao tác, dụng cụ nào hay mất bao lâu để làm ra một sản phẩm tương ứng. Muốn hiểu kỹ thuật của một người cụ thể, cần tư liệu về quá trình họ thực hành.',
        'Muốn hiểu kỹ thuật ấy được tiếp tục thế nào, cần tìm hiểu cả cách người khác học được nó.',
      ] },
    ],
    links: [
      { label: 'Một khối đất được chuẩn bị ra sao?', target: 'process' },
      { label: 'Ai học và truyền lại những kỹ năng này?', target: 'continuity' },
    ],
  },
  {
    id: 'wave', title: 'Dải sóng', teaser: 'Một dấu trang trí được tạo ra thế nào?', cta: 'Khám phá cách người làm tạo hoa văn',
    question: 'Một đường sóng trên đất được tạo ra bằng cách nào?',
    quick: [
      'Nghiên cứu tại Bàu Trúc ghi nhận một dụng cụ dạng lược gọi là tathi, được dùng để tạo đường sóng trên gốm.',
      'Như vậy, một họa tiết có thể gắn với cách người làm đưa dụng cụ trên bề mặt đất.',
      'Dải sóng trên mô hình chỉ là minh họa, không phải dấu của một dụng cụ thật đã được xác minh.',
    ],
    quickSource: 'IIAS', deepTitle: 'Những dấu vết được tạo trên đất',
    sections: [
      { id: 'wave-stage', title: 'Khi nào một hoa văn được thêm vào?', sources: ['IIAS'], paragraphs: [
        'Trong quy trình Bàu Trúc được nghiên cứu, việc trang trí diễn ra sau những công đoạn tạo và chỉnh dáng, trước khi sản phẩm được phơi và nung. Hoa văn thuộc một công đoạn của quá trình chế tác.',
        'Với kỹ thuật dùng tathi được nghiên cứu ghi nhận, dạng dấu tạo ra là những đường sóng. Để hiểu một hoa văn, ta có thể hỏi: dấu được tạo bằng công cụ gì, trên bề mặt ở trạng thái nào và thuộc công đoạn nào?',
      ] },
      { id: 'wave-methods', title: 'Một bề mặt có thể được trang trí bằng nhiều cách', sources: ['IIAS'], paragraphs: [
        'Tathi không phải dụng cụ duy nhất được nghiên cứu ghi nhận ở Bàu Trúc. Nghiên cứu còn mô tả việc sử dụng vải, vỏ sò, hoa và lá cây để tạo họa tiết.',
        'Những cách làm khác nhau tạo ra những khả năng khác nhau khi xử lý bề mặt đất. Vì thế, có thể hỏi về phương pháp tạo hoa văn trước khi cố giải thích ý nghĩa biểu tượng của nó.',
        'Một họa tiết nhìn giống sóng không tự chứng minh rằng nó tượng trưng cho biển, nước hoặc một nghi lễ.',
      ] },
      { id: 'wave-compare', title: 'Hoa văn trên mô hình và trên sản phẩm thật', sources: ['IIAS'], visual: 'waves', paragraphs: [
        'Dải sóng bạn đang xem do nhóm thiết kế đặt trên mô hình 3D để gợi một kỹ thuật được nghiên cứu ghi nhận tại Bàu Trúc.',
        'Một dải sóng dựng bằng phần mềm và một dấu tạo trên đất là hai loại tư liệu khác nhau. Muốn xác định một sản phẩm thật được trang trí ra sao, cần ảnh, hồ sơ hoặc tư liệu ghi lại quá trình tạo dấu của chính sản phẩm đó.',
      ] },
      { id: 'wave-life', title: 'Hoa văn chỉ là thứ làm chiếc bình đẹp hơn?', paragraphs: [
        'Tìm hiểu công cụ và thao tác giúp ta thấy trang trí cũng là một phần của kỹ năng làm gốm. Nhưng sản phẩm còn có thể được sử dụng trong một hoàn cảnh cụ thể.',
        'Một chiếc bình, một chiếc nồi hoặc một món đồ trang trí có vị trí khác nhau thế nào trong đời sống? Câu hỏi ấy không thể trả lời chỉ bằng việc phóng to dải hoa văn.',
      ] },
    ],
    links: [
      { label: 'Những sản phẩm gốm được dùng vào việc gì?', target: 'life' },
      { label: 'Điều gì xảy ra sau khi trang trí?', target: 'process' },
    ],
  },
  {
    id: 'clay', title: 'Bề mặt mộc', teaser: 'Màu đất kể được gì?', cta: 'Nhìn kỹ vật liệu và giới hạn của mô hình',
    question: 'Nhìn bề mặt này, bạn biết được đất làm gốm từ đâu?',
    quick: [
      'Trong thực hành làm gốm Chăm được UNESCO ghi nhận, đất sét, cát và nước là những vật liệu được sử dụng; sản phẩm không tráng men.',
      'Bề mặt sần và màu đất của chiếc lu 3D chỉ là cách nhóm thiết kế gợi chất liệu. Nhìn nó không thể xác định thành phần hay nơi lấy đất của một sản phẩm thật.',
    ],
    quickSource: 'UNESCO', sourceClaimIds: ['CB-08', 'CB-16'], deepTitle: 'Bề mặt không tự kể chuyện về đất',
    sections: [
      { id: 'clay-material', title: 'Trước khi thành bề mặt, đất đã đi qua những gì?', sources: ['IIAS'], paragraphs: [
        'Nghiên cứu về Bàu Trúc mô tả đất được lấy ở khu vực gần sông Quao, rồi trải qua các bước làm khô, ngâm, phối trộn với cát và nhào trước khi tạo hình.',
        'Thứ bạn đang nhìn trên chiếc lu là một bề mặt đã hoàn thành. Nó không cho thấy người làm đã chuẩn bị khối đất ra sao, hay quyết định khi nào đất đủ phù hợp để tiếp tục nặn.',
      ] },
      { id: 'clay-model', title: 'Vân đất trên màn hình có phải dấu vật liệu?', sources: ['UNESCO'], paragraphs: [
        'Độ sần và các chấm sáng tối trên mô hình được tạo bằng đồ họa. Chúng giúp bạn nhận ra đây là một chiếc lu gốm minh họa, nhưng không phải ảnh phóng đại của đất Bàu Trúc.',
        'Tư liệu UNESCO xác nhận vật liệu và đặc điểm không tráng men ở cấp thực hành. Muốn biết thành phần của một hiện vật cụ thể, cần hồ sơ hoặc phân tích của chính hiện vật đó.',
      ] },
      { id: 'clay-question', title: 'Một mẫu đất còn đặt ra câu hỏi gì?', sources: ['IIAS', 'REPORT'], paragraphs: [
        'Địa điểm lấy đất được mô tả trong nghiên cứu năm 2019; tin về hội thảo tháng 10/2026 lại ghi nhận khó khăn về nguồn đất sét. Hai tư liệu nói ở hai thời điểm khác nhau.',
        'Vật liệu không chỉ là màu sắc của thành phẩm. Khả năng tiếp cận đất phù hợp cũng ảnh hưởng đến việc người làm có thể tiếp tục thực hành nghề.',
      ] },
    ],
    links: [
      { label: 'Đất được chuẩn bị trước khi tạo dáng thế nào?', target: 'process' },
      { label: 'Ai biến khối đất thành dáng lu?', target: 'shape' },
    ],
  },
  {
    id: 'fire', title: 'Vệt màu', teaser: 'Màu sắc có cho biết cách nung?', cta: 'Tìm hiểu điều xảy ra sau khi tạo dáng',
    question: 'Những vùng nâu đỏ này có phải dấu của một mẻ lửa thật?',
    quick: [
      'Hồ sơ UNESCO ghi nhận gốm Chăm được nung ngoài trời với củi và rơm.',
      'Các mảng màu trên lu 3D là lựa chọn minh họa. Chúng không ghi lại nhiệt độ, nhiên liệu hay dấu lửa của một chiếc lu có thật.',
    ],
    quickSource: 'UNESCO', sourceClaimIds: ['CB-09', 'CB-17'], deepTitle: 'Sau dáng lu là một mẻ nung',
    sections: [
      { id: 'fire-before', title: 'Vì sao chiếc lu chưa xong khi đã có hình?', sources: ['IIAS', 'UNESCO'], paragraphs: [
        'Nghiên cứu Bàu Trúc mô tả sản phẩm được làm khô trước khi nung. Hồ sơ UNESCO ghi nhận phương thức nung ngoài trời bằng củi và rơm trong thực hành làm gốm Chăm.',
        'Tạo dáng và trang trí để lại một vật còn phải đi qua những công đoạn khác. Màu và độ bền của sản phẩm hoàn thành không thể giải thích chỉ bằng thao tác nặn.',
      ] },
      { id: 'fire-colour', title: 'Màu trên 3D cho ta biết được gì?', sources: ['UNESCO'], paragraphs: [
        'Màu nâu đỏ trên chiếc lu này do nhóm thiết kế đặt vào bề mặt số. Nó giúp gợi một sản phẩm gốm đã hoàn thành, không phải bản đồ những chỗ nhận nhiều hay ít nhiệt trong một mẻ nung.',
        'Từ màu của mô hình, không thể kết luận thời gian nung, cách xếp nhiên liệu hoặc nguyên nhân tạo từng vệt màu trên sản phẩm thật.',
      ] },
      { id: 'fire-space', title: 'Một mẻ nung cần cả không gian', sources: ['REPORT'], paragraphs: [
        'Tại hội thảo tháng 10/2026, các đại biểu đề xuất bảo vệ cả nơi sản xuất và không gian nung ngoài trời cho nghề gốm Bàu Trúc.',
        'Thông tin ấy mở rộng câu hỏi từ chiếc lu sang nơi người ta có thể làm nghề. Có kỹ thuật vẫn cần chỗ để thực hiện những công đoạn như nung.',
      ] },
    ],
    links: [
      { label: 'Xem cả quá trình từ đất đến lửa', target: 'process' },
      { label: 'Không gian làm nghề liên quan gì đến việc tiếp nối?', target: 'continuity' },
    ],
  },
];

// CB-08/09 come from the V3 claim ledger. CB-16/17 record boundaries of the
// project's illustrative 3D asset; they are not claims about a real vessel.
export const potteryAddedClaimLedger = {
  'CB-16': { claim: 'Vân và màu đất trên mô hình là đồ họa minh họa, không phải dữ liệu vật liệu của một hiện vật.', source: 'src/artifactModels.ts · clayTexture()', status: 'verified-project-asset' },
  'CB-17': { claim: 'Vệt nâu đỏ trên mô hình không phải bản ghi của một mẻ nung có thật.', source: 'src/artifactModels.ts · makePottery()', status: 'verified-project-asset' },
} as const;

export const potteryChapters: PotteryChapter[] = [
  {
    id: 'process', title: 'Từ đất đến lửa', question: 'Trước và sau công đoạn tạo hình, người làm còn phải làm những gì?',
    sections: [
      { id: 'process-clay', title: 'Trước khi có hình dáng', sources: ['UNESCO', 'IIAS'], paragraphs: [
        'Nguyên liệu được UNESCO ghi nhận trong thực hành làm gốm Chăm gồm đất sét, cát và nước.',
        'Tại Bàu Trúc, nghiên cứu năm 2019 mô tả việc thu lấy đất ở khu vực gần sông Quao, sau đó làm khô, ngâm nước, phối trộn cát và nhào trước khi tạo hình.',
        'Quá trình làm gốm bắt đầu trước khi khối đất có dáng một chiếc bình. Những công đoạn chuẩn bị này khó nhận ra trên sản phẩm đã hoàn thành.',
      ] },
      { id: 'process-fire', title: 'Khi hình dáng đã hoàn thành', sources: ['UNESCO', 'IIAS'], paragraphs: [
        'Tạo dáng và trang trí chưa phải bước cuối. Nghiên cứu Bàu Trúc mô tả sản phẩm còn phải được làm khô trước khi nung.',
        'Hồ sơ UNESCO ghi nhận phương thức nung ngoài trời, sử dụng nhiên liệu như củi và rơm.',
        'Không thể xác định đầy đủ phương thức, nhiệt độ hay thời gian nung của một sản phẩm từ màu nâu trên mô hình 3D.',
      ] },
      { id: 'process-space', title: 'Nguyên liệu và không gian có luôn sẵn không?', sources: ['IIAS', 'REPORT'], paragraphs: [
        'Nghiên cứu năm 2019 mô tả nguồn đất được sử dụng tại Bàu Trúc. Điều kiện thực hành không nhất thiết giữ nguyên qua thời gian.',
        'Tại hội thảo tháng 10/2026, các đại biểu nêu khó khăn về đất sét và đề xuất bảo vệ vùng nguyên liệu, nơi sản xuất, không gian nung ngoài trời.',
        'Người làm có thể nắm kỹ thuật nhưng vẫn cần nguyên liệu và nơi phù hợp để thực hành. Hiểu nghề cũng là hiểu điều kiện để các bước ấy tiếp tục được thực hiện.',
      ] },
    ],
    links: [
      { label: 'Người làm xử lý khối đất thành hình thế nào?', target: 'shape' },
      { label: 'Vì sao không gian sản xuất liên quan đến việc tiếp nối nghề?', target: 'continuity' },
    ],
  },
  {
    id: 'life', title: 'Gốm trong đời sống', question: 'Sau khi hoàn thành, một sản phẩm gốm đi vào cuộc sống thế nào?',
    sections: [
      { id: 'life-uses', title: 'Không phải sản phẩm nào cũng phục vụ một mục đích', sources: ['UNESCO', 'IIAS'], paragraphs: [
        'Hồ sơ UNESCO ghi nhận sản phẩm gốm Chăm gồm đồ dùng trong gia đình, vật dùng trong thực hành tôn giáo và tác phẩm mỹ nghệ.',
        'Nghiên cứu riêng Bàu Trúc mô tả đồ chứa, đồ nấu, đồ trang trí và những vật dụng khác. Nghề gốm có nhiều mối liên hệ với đời sống, thay vì chỉ tạo ra đồ vật để ngắm.',
        'Muốn giải thích công dụng một hiện vật cần biết nó là loại sản phẩm gì, được dùng trong bối cảnh nào. Chiếc lu 3D không có hồ sơ để gán công dụng của một sản phẩm thật.',
      ] },
      { id: 'life-new', title: 'Một nghề truyền thống có thể tạo sản phẩm mới không?', sources: ['IIAS'], paragraphs: [
        'Nghiên cứu công bố năm 2019 ghi nhận các mẫu trang trí và loại sản phẩm mới tại Bàu Trúc, một số liên quan đến nhu cầu thị trường.',
        'Người làm có thể tiếp tục dùng kỹ thuật được học trong khi phát triển hình thức sản phẩm. Không thể suy ra mọi nghệ nhân đều lựa chọn như nhau, hoặc sản phẩm mới luôn bảo đảm điều kiện kinh tế tốt hơn.',
      ] },
      { id: 'life-context', title: 'Sử dụng khác gì trưng bày?', paragraphs: [
        'Ảnh trưng bày cho biết một sản phẩm có hình dáng gì. Công dụng và vị trí của nó trong đời sống cần thêm bối cảnh.',
        'Đồ dùng cần tư liệu về cách sử dụng; vật dùng trong thực hành tín ngưỡng cần được giải thích trong đúng hoàn cảnh văn hóa; sản phẩm mỹ nghệ đặt thêm câu hỏi về thiết kế và người làm.',
        'Muốn hiểu một sản phẩm cụ thể, ta cần nhiều hơn một bức ảnh đẹp: cần thông tin về chính loại sản phẩm đang được giới thiệu.',
      ] },
    ],
    links: [
      { label: 'Hoa văn được tạo như thế nào?', target: 'wave' },
      { label: 'Sản phẩm mới liên quan gì đến người làm nghề?', target: 'continuity' },
    ],
  },
  {
    id: 'continuity', title: 'Nghề tiếp tục bằng gì?', question: 'Điều gì cần có để kỹ thuật làm gốm vẫn được thực hành qua các thế hệ?',
    sections: [
      { id: 'continuity-learning', title: 'Học nghề không chỉ là đọc hướng dẫn', sources: ['UNESCO'], paragraphs: [
        'UNESCO ghi nhận tri thức làm gốm Chăm được truyền trong gia đình và cộng đồng qua thực hành. Phụ nữ giữ vai trò chủ yếu trong hoạt động được lập hồ sơ.',
        'Đọc về cách tạo dáng, nhìn ảnh công cụ hoặc xem phim đều giúp tìm hiểu nghề. Chúng không tự thay thế cơ hội quan sát, trực tiếp thực hiện và rèn luyện kỹ năng.',
        'Khi nói đến truyền nghề, ta nói đến người có kỹ năng, người học và hoạt động thực hành nối giữa họ.',
      ] },
      { id: 'continuity-unesco', title: 'Vì sao được ghi vào danh sách cần bảo vệ khẩn cấp?', sources: ['UNESCO'], paragraphs: [
        'Năm 2022, nghệ thuật làm gốm của người Chăm được UNESCO ghi vào Danh sách di sản văn hóa phi vật thể cần bảo vệ khẩn cấp. Điều đó không có nghĩa nghề đã biến mất.',
        'Hồ sơ nêu nguy cơ từ đô thị hóa ảnh hưởng nguồn nguyên liệu, sức ép kinh tế thị trường và mức độ quan tâm của thế hệ trẻ. Những điều này liên quan đến khả năng tiếp tục thực hành và truyền kỹ năng.',
      ] },
      { id: 'continuity-now', title: 'Tình hình Bàu Trúc được ghi nhận gần đây', sources: ['REPORT'], paragraphs: [
        'Tại hội thảo tháng 10/2026, các đại biểu nêu khó khăn về nguyên liệu, người có khả năng truyền dạy và sức ép thị trường tại Bàu Trúc.',
        'Tin hội thảo cho biết số người thực hành nghề ở Bàu Trúc còn 360 vào năm 2024. Đây là số liệu được thuật lại cho một thời điểm cụ thể, không phải thống kê tại ngày bạn truy cập.',
        'Các đại biểu cũng nhấn mạnh nhu cầu bảo vệ không gian sản xuất và giúp người làm phát triển sản phẩm, gắn nghề với sinh kế. Có người biết làm vẫn chưa đủ nếu thiếu nguyên liệu, không gian, người học và cơ hội tiêu thụ sản phẩm.',
      ] },
      { id: 'continuity-meaning', title: 'Giữ sản phẩm và tiếp nối nghề có cùng là một việc?', paragraphs: [
        'Một sản phẩm có thể được chụp ảnh, lưu giữ hoặc giới thiệu bằng mô hình 3D. Một kỹ thuật có thể được ghi lại trong nghiên cứu hoặc video. Những tư liệu ấy giúp người khác tiếp cận kiến thức.',
        'Để kỹ thuật tiếp tục như một hoạt động thực hành, vẫn cần người thực hiện, người học và điều kiện phù hợp để họ làm nghề. Lưu giữ tư liệu và duy trì thực hành có liên quan nhưng không đồng nhất.',
        'Đó là lý do câu chuyện nghề gốm không kết thúc ở một sản phẩm đã hoàn thành.',
      ] },
    ],
    links: [
      { label: 'Kỹ năng được thể hiện trong thao tác nào?', target: 'shape' },
      { label: 'Nhu cầu sử dụng sản phẩm thay đổi ra sao?', target: 'life' },
      { label: 'Nhìn lại chiếc lu ban đầu', target: 'ending' },
    ],
  },
];
