import type { JourneyKey } from './journeyContent';

const cards: Array<{ key: 'cham' | JourneyKey; number: string; title: string; eyebrow: string; question: string; image: string; alt: string }> = [
  { key: 'cham', number: '01', title: 'Trang phục Chăm', eyebrow: 'MỘT BỨC ẢNH · NHIỀU NGƯỜI CÒN THIẾU', question: 'Ta biết gì về một bộ trang phục khi chưa nghe người làm và người mặc kể?', image: '/images/cham-costume.jpg', alt: 'Ảnh bộ trang phục Chăm tại Bảo tàng Phụ nữ Việt Nam' },
  { key: 'apsara', number: '02', title: 'Apsara', eyebrow: 'MỘT KHOẢNH KHẮC TRONG ĐÁ', question: 'Hình chạm đứng yên có thể gợi chuyển động đến đâu?', image: '/images/apsara-tra-kieu.jpg', alt: 'Ảnh đài thờ Trà Kiệu với hình người múa' },
  { key: 'pottery', number: '03', title: 'Gốm', eyebrow: 'ĐẤT · BÀN TAY · LỬA', question: 'Một vật được làm ra như thế nào, và ai giữ kỹ năng ấy?', image: '/images/bau-truc.jpg', alt: 'Ảnh gốm Bàu Trúc' },
  { key: 'myson', number: '04', title: 'Tháp Mỹ Sơn', eyebrow: 'GẠCH · THỜI GIAN · CHĂM SÓC', question: 'Giữ một di tích nghĩa là giữ điều gì?', image: '/images/my-son-today.jpg', alt: 'Ảnh quần thể tháp Mỹ Sơn' },
];

export function JourneyHome({ onChoose }: { onChoose: (key: 'cham' | JourneyKey) => void }) {
  return <div class="journey-home">
    <header class="journey-home-header"><a href="#" aria-label="Chạm Bản, trang hành trình"><span>✳</span> Chạm Bản</a><small>BỘ SƯU TẬP HÀNH TRÌNH / BẢN THỬ</small></header>
    <main><section class="journey-home-hero"><span>KHÁM PHÁ QUA CÂU HỎI</span><h1>Chạm vào một dấu vết.<br /><em>Để câu chuyện mở ra.</em></h1><p>Mỗi mô hình 3D là một cách đến gần. Ảnh và nguồn có bối cảnh giúp ta biết điều gì đã được ghi nhận, điều gì chỉ là diễn giải và điều gì còn cần tìm tiếp.</p><div class="journey-home-line">CHỌN MỘT HÀNH TRÌNH ↓</div></section><section class="journey-grid" aria-label="Bốn hành trình">{cards.map(card => <button key={card.key} type="button" class={`journey-card card-${card.key}`} onClick={() => onChoose(card.key)}><div class="journey-card-image"><img src={card.image} alt={card.alt} loading={card.number === '01' ? 'eager' : 'lazy'} /><span>{card.number} / 04</span></div><div class="journey-card-body"><small>{card.eyebrow}</small><h2>{card.title}</h2><p>{card.question}</p><span>ĐI VÀO HÀNH TRÌNH ↗</span></div></button>)}</section><p class="journey-home-caution">Các mô hình là minh họa diễn giải, không phải bản quét hay phục dựng chính xác. Mỗi hành trình ghi nguồn và giới hạn ngay nơi người xem cần đối chiếu.</p></main>
  </div>;
}
