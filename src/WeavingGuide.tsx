import type { ProcessFilmData } from './ProcessFilm';

const steps = [
  { title: 'Sợi dọc', prompt: 'Nhìn các sợi căng song song trong khung. Chúng tạo hướng dài của tấm vải; khung 3D chỉ là sơ đồ để nhìn rõ cấu trúc.', note: 'Bản minh họa bắt đầu từ sợi, không khẳng định loại khung hay cách mắc sợi đã làm dải vải bảo tàng.' },
  { title: 'Sợi ngang', prompt: 'Một sợi khác đi qua hàng sợi dọc. Kéo góc nhìn để thấy hai hướng sợi giao nhau; chuyển động ngắn giúp đọc nguyên lý đan xen.', note: 'Đây là nguyên lý dệt được cách điệu, không ghi lại nhịp tay hoặc thao tác của một người thợ cụ thể.' },
  { title: 'Mặt vải', prompt: 'Các hàng sợi thành một bề mặt. Màu đỏ và đường viền chỉ giúp liên hệ với dải thắt trong ảnh; hình 3D không sao chép hoa văn của hiện vật.', note: 'Chưa có ảnh đủ gần và lời người làm để dựng chính xác từng mô típ trên dải ấy.' },
  { title: 'Dải thắt trên áo', prompt: 'Trở lại bộ trang phục. Dải talei kabak nằm chéo qua ngực, là một phần của cách mặc được tư liệu ghi nhận. Kéo để xoay và xem vị trí của nó.', note: 'Cảnh sợi giải thích cách một mặt vải có thể hình thành; nó không chứng minh ai đã dệt dải trong bảo tàng.' },
] as const;

export function WeavingGuide({ step, film, onStep, onClose }: { step: number; film: ProcessFilmData; onStep: (step: number) => void; onClose: () => void }) {
  const current = steps[step];
  return <section class="weaving-guide" aria-label="Khám phá cấu trúc dệt bằng 3D">
    <span>THAO TÁC MINH HỌA · 3D</span>
    <h3>Một dải vải thành hình</h3>
    <p class="weaving-guide-intro">Đi qua bốn góc nhìn, từ sợi đến vị trí dải thắt trên bộ trang phục. Chọn bước để đổi cảnh bên trái.</p>
    <div class="weaving-guide-steps" role="group" aria-label="Chọn bước minh họa dệt">
      {steps.map((item, index) => <button key={item.title} type="button" class={step === index ? 'active' : ''} aria-pressed={step === index} onClick={() => onStep(index)}><small>{String(index + 1).padStart(2, '0')}</small>{item.title}</button>)}
    </div>
    <div class="weaving-guide-current" aria-live="polite"><small>BƯỚC {String(step + 1).padStart(2, '0')} / 04</small><strong>{current.title}</strong><p>{current.prompt}</p><em>{current.note}</em></div>
    <div class="weaving-guide-actions"><button type="button" disabled={step === 0} onClick={() => onStep(step - 1)}>← Trước</button><button type="button" disabled={step === 3} onClick={() => onStep(step + 1)}>Tiếp →</button><button type="button" onClick={onClose}>Trở lại hiện vật</button></div>
    <p class="weaving-guide-source">Đối chiếu nghề dệt thật: <a href={film.source.url} target="_blank" rel="noopener noreferrer">{film.source.title} ↗</a>. Phim là tư liệu về nghề Mỹ Nghiệp, không phải quá trình làm dải vải trong ảnh.</p>
  </section>;
}
