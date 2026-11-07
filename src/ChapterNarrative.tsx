import { Narration, stopNarration } from './Narration';
import type { ChapterScene } from './chapterContent';

export function ChapterNarrative({ scene, beatIndex, onBeatChange, onNextScene, onOpenPoint, onConnect }: {
  scene: ChapterScene;
  beatIndex: number;
  onBeatChange: (index: number) => void;
  onNextScene: () => void;
  onOpenPoint: (index: number) => void;
  onConnect?: () => void;
}) {
  const beat = scene.beats[beatIndex];
  const change = (index: number) => { stopNarration(); onBeatChange(index); };
  return <div class="chapter-narrative" key={`${scene.key}-${beatIndex}`}>
    <span class="chapter-narrative-kicker">CHƯƠNG CHĂM · {scene.label.toUpperCase()} · CẢNH KỂ {beatIndex + 1}/{scene.beats.length}</span>
    <div class="chapter-narrative-rule"><span style={{ width: `${(beatIndex + 1) / scene.beats.length * 100}%` }} /></div>
    {beatIndex === 0 && <div class="chapter-narrative-guide"><span>CÂU HỎI DẪN ĐƯỜNG</span><strong>{scene.title}</strong><p>Lời kể do Chạm Bản viết. Chạm điểm trên mô hình để xem ảnh, tư liệu và điều còn chưa rõ; sau đó trở lại câu chuyện.</p></div>}
    <h1>{beat.title}</h1>
    <p class="chapter-narrative-text">{beat.text}</p>
    <Narration key={`${scene.key}-${beatIndex}-audio`} spot={{ id: `${scene.key}-${beatIndex}`, title: beat.title, narration: { script: beat.text, estimatedSeconds: Math.ceil(beat.text.split(/\s+/).length / 2.5) } }} heritageLanguage="Tiếng Chăm" compact />
    {beat.focus !== null && <button class="chapter-narrative-point" type="button" onClick={() => onOpenPoint(beat.focus!)}>Xem điểm chạm: {scene.key === 'garment' ? beat.title.split(' — ')[0] : beat.title} ↗</button>}
    <div class="chapter-narrative-actions">
      <button type="button" disabled={beatIndex === 0} onClick={() => change(beatIndex - 1)}>← Cảnh trước</button>
      <button type="button" class="chapter-narrative-next" onClick={() => beatIndex < scene.beats.length - 1 ? change(beatIndex + 1) : onConnect ? onConnect() : onNextScene()}>{beatIndex < scene.beats.length - 1 ? `Tiếp: ${scene.beats[beatIndex + 1].title} →` : onConnect ? 'Nối các điểm thành câu chuyện →' : 'Sang lát cắt tiếp theo →'}</button>
    </div>
    <p class="chapter-narrative-note">Lời kể giúp bạn đi qua hiện vật. Thông tin và nguồn nằm tại từng điểm chạm.</p>
  </div>;
}
