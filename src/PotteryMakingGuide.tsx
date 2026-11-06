import type { StoryJourney } from './journeyContent';

const steps = [
  {
    title: 'Chuẩn bị đất',
    action: 'Nhìn khối đất trong sân 3D. Chưa có dáng lu hay dải sóng: mọi dấu bạn sẽ thấy ở các bước sau đều bắt đầu từ vật liệu này.',
    explanation: 'UNESCO ghi đất sét, cát và nước là nguyên liệu địa phương. Cách chọn và chuẩn bị đất cần kinh nghiệm của người làm, không thể đọc ra từ màu trên 3D.',
  },
  {
    title: 'Đi quanh để tạo dáng',
    action: 'Lu xuất hiện với miệng, vai và thân nhưng chưa có hoa văn. Kéo mô hình để xem dáng từ nhiều phía; dấu sáng gợi đường đi quanh vật.',
    explanation: 'Người làm gốm Chăm đi quanh vật để nâng và chỉnh hình, thay vì đặt đất lên bàn xoay. Hoạt họa gợi khối đất nâng thành dáng lu; nó không sao chép từng động tác của người làm.',
  },
  {
    title: 'Tạo dải sóng',
    action: 'Theo dõi đường sóng dần hiện trên vai lu. Hoạt họa gợi thứ tự tạo vết trên đất mềm; tốc độ và nhịp tay không phải bản ghi của một nghệ nhân.',
    explanation: 'Kiểm kê di sản ghi mô típ sóng nước, sóng biển. Nghiên cứu IIAS mô tả lược tathi tạo đường sóng trên đất ướt. Hình sóng 3D chỉ minh họa kỹ thuật ở cấp nghề.',
  },
  {
    title: 'Nung và nhìn lại',
    action: 'Đường sóng đã nằm trên chiếc lu màu đất nung. Xoay để xem toàn bộ dải, rồi đối chiếu với ảnh gốm thật ở điểm chạm.',
    explanation: 'UNESCO mô tả gốm không tráng men được nung ngoài trời bằng củi và rơm. Sau bước này, dáng và đường trang trí trở thành bề mặt của vật dùng.',
  },
] as const;

export function PotteryMakingGuide({ journey, stepIndex, onStepChange, onReadPoint, onBackToStory }: {
  journey: StoryJourney;
  stepIndex: number;
  onStepChange: (index: number) => void;
  onReadPoint: (index: number) => void;
  onBackToStory: () => void;
}) {
  const step = steps[stepIndex];
  const point = journey.beats[stepIndex];
  const film = journey.beats.find(beat => beat.processFilm)?.processFilm;
  return <div class="making-guide">
    <span class="artifact-eyebrow">XEM CÁCH LÀM · GỐM CHĂM</span>
    <h1>Từ đất đến đường sóng</h1>
    <p class="making-guide-intro">Chọn một bước, rồi nhìn mô hình bên trái đổi theo. Bạn có thể xoay lu, đọc tư liệu ở từng điểm và trở lại câu chuyện bất cứ lúc nào. Chuyển động là minh họa, không phải bản ghi quá trình làm một hiện vật cụ thể.</p>
    <div class="making-3d-cue"><span aria-hidden="true">◌</span><strong>Bước {String(stepIndex + 1).padStart(2, '0')} đang hiện trên mô hình 3D</strong><small>Kéo để xoay · chạm lại bước để xem chuyển động từ đầu</small></div>
    <div class="making-steps" role="group" aria-label="Chọn bước tìm hiểu cách làm gốm">
      {steps.map((item, index) => <button key={item.title} type="button" class={stepIndex === index ? 'active' : ''} aria-pressed={stepIndex === index} onClick={() => onStepChange(index)}><small>{String(index + 1).padStart(2, '0')}</small><span>{item.title}</span></button>)}
    </div>
    <section class="making-step-detail" aria-live="polite">
      <span>BƯỚC {String(stepIndex + 1).padStart(2, '0')} / 04 · {point.title.toUpperCase()}</span>
      <h2>{step.title}</h2>
      <p class="making-action"><strong>Thử quan sát:</strong> {step.action}</p>
      <p>{step.explanation}</p>
      <div class="making-step-actions">
        <button type="button" onClick={() => onReadPoint(stepIndex)}>Đọc tư liệu của điểm này ↗</button>
        {stepIndex < steps.length - 1 && <button type="button" onClick={() => onStepChange(stepIndex + 1)}>Bước tiếp theo →</button>}
      </div>
      <div class="making-step-sources"><a href={point.source.url} target="_blank" rel="noopener noreferrer">Nguồn: {point.source.title} ↗</a>{point.relatedSources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>)}</div>
    </section>
    <button class="making-back" type="button" onClick={onBackToStory}>← Trở lại câu chuyện chiếc lu</button>
    {film && <p class="making-documentary-link">Muốn xem thao tác thật? <a href={film.source.url} target="_blank" rel="noopener noreferrer">Phim tư liệu gốc của UNESCO ↗</a></p>}
  </div>;
}
