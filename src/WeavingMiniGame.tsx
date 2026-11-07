import { useEffect, useRef, useState } from 'preact/hooks';

export function WeavingMiniGame({ onBack, onNext }: { onBack: () => void; onNext: (rows: number) => void }) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [rows, setRows] = useState(0);
  const [moving, setMoving] = useState(false);
  const [auto, setAuto] = useState(false);
  const [hint, setHint] = useState('Mở đường cho sợi ngang để bắt đầu.');
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const timers = useRef<number[]>([]);
  const locked = useRef(false);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const later = (action: () => void, delay: number) => { timers.current.push(window.setTimeout(action, reduced ? 0 : delay)); };
  const reset = () => { timers.current.forEach(window.clearTimeout); timers.current = []; locked.current = false; setAuto(false); setMoving(false); setStep(0); setRows(0); setHint('Mở đường cho sợi ngang để bắt đầu.'); };
  const open = () => { if (locked.current || rows >= 3) return; setStep(1); setHint('Đường đã mở trên sơ đồ. Đưa sợi ngang qua.'); };
  const pass = () => {
    if (locked.current || rows >= 3) return;
    if (step !== 1) { setHint('Đường sợi chưa sẵn sàng — thử mở đường trước.'); return; }
    locked.current = true; setMoving(true); setHint('Sợi ngang đang đi qua khoảng mở.');
    later(() => { setMoving(false); setStep(2); setHint('Đặt hàng sợi vào vị trí để thấy kết quả.'); locked.current = false; }, 650);
  };
  const place = () => {
    if (locked.current) return;
    if (step !== 2) { setHint('Đưa sợi ngang qua trước khi đặt hàng.'); return; }
    setRows(current => Math.min(3, current + 1)); setStep(0); setHint('Một hàng mới đã xuất hiện. Bạn có thể thử thêm.');
  };
  const autoRows = (count: number) => {
    if (locked.current || rows >= 3) return;
    locked.current = true; setAuto(true); setStep(0); setHint('Đang xem một lượt minh họa ba trạng thái.');
    const play = (remaining: number) => {
      setStep(1);
      later(() => { setMoving(true); setHint('Sợi ngang đi qua khoảng mở.'); }, 350);
      later(() => { setMoving(false); setStep(2); setHint('Đặt hàng sợi vào vị trí.'); }, 1050);
      later(() => {
        setRows(current => Math.min(3, current + 1)); setStep(0);
        if (remaining > 1) later(() => play(remaining - 1), 220);
        else { locked.current = false; setAuto(false); setHint('Lượt mẫu đã xong. Sơ đồ vẫn chưa diễn tả kỹ năng dệt thật.'); }
      }, 1500);
    };
    play(Math.min(count, 3 - rows));
  };
  const disabled = auto || moving;
  return <div class="weave-game-layout">
    <section class="weave-stage" aria-label="Sơ đồ nguyên lý dệt thoi cơ bản"><div class="weave-stage-head"><span>SƠ ĐỒ GIÁO DỤC · KHÔNG PHẢI KHUNG DỆT CHĂM</span><span aria-live="polite">{rows} / 3 HÀNG</span></div><div class={`weave-diagram detail ${moving ? 'moving' : ''} ${reduced ? 'reduced' : ''} ${rows % 2 ? 'reverse' : ''}`}><div class="lab-loom-frame"><div class="lab-warp" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div><div class="lab-weft" aria-hidden="true">{Array.from({ length: 3 }, (_, index) => <span key={index} class={index < rows ? 'woven' : ''} style={{ top: `${15 + index * 28}%` }} />)}</div>{step > 0 && <div class="weave-shed" style={{ top: `${15 + Math.min(rows, 2) * 28}%` }} aria-hidden="true" />}<div class="weave-shuttle" style={{ top: `${16 + Math.min(rows, 2) * 28}%` }} aria-hidden="true">◆</div></div><div class="weave-diagram-labels"><span>↑ SỢI DỌC</span><span>← SỢI NGANG →</span></div></div><div class="weave-stage-foot" aria-live="polite">{rows ? `${rows} hàng đã hiện sau ${rows} lượt hoàn chỉnh.` : 'Chưa có hàng sợi ngang nào được đặt.'}</div></section>
    <aside class="weave-guide"><small>THỬ MỘT NGUYÊN LÝ</small><h2>Một lượt sợi, ba trạng thái</h2><p>Đây là sơ đồ giản lược, không hướng dẫn vận hành một khung dệt Chăm. Hàng chỉ được thêm sau bước thứ ba.</p><div class="weave-game-steps"><span class={step === 0 ? 'active' : ''}>1 · Mở đường</span><span class={step === 1 ? 'active' : ''}>2 · Đưa sợi qua</span><span class={step === 2 ? 'active' : ''}>3 · Đặt hàng</span></div><div class="weave-actions"><button type="button" class={step === 0 ? 'primary' : ''} onClick={open} disabled={disabled || step !== 0 || rows >= 3}>1 · Mở đường sợi</button><button type="button" class={step === 1 ? 'primary' : ''} onClick={pass} disabled={disabled || rows >= 3}>2 · Đưa sợi ngang</button><button type="button" class={step === 2 ? 'primary' : ''} onClick={place} disabled={disabled || rows >= 3}>3 · Đặt hàng sợi</button></div><p class="weave-hint" role="status">{hint}</p><div class="weave-actions"><button type="button" onClick={() => autoRows(1)} disabled={disabled || rows >= 3}>Xem lượt mẫu</button><button type="button" onClick={() => autoRows(2)} disabled={disabled || rows > 1}>Xem tự động hai hàng</button><button type="button" onClick={reset}>Chơi lại ↺</button></div><label class="weave-reduce"><input type="checkbox" checked={reduced} onChange={event => setReduced(event.currentTarget.checked)} /> Giảm chuyển động</label><p class="weave-reveal">Vài lần bấm có thể làm dải sơ đồ dài ra. Chúng không đo được thời gian, lực tay hay quyết định của người dệt thật.</p><div class="weave-actions"><button type="button" onClick={onBack}>Xem lại tay người dệt</button><button class="primary" type="button" onClick={() => onNext(rows)}>Trở lại phim người dệt →</button></div></aside>
  </div>;
}
