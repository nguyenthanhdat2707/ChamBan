import { useEffect, useRef } from 'preact/hooks';
import type { LabEvidence } from './labContent';

export function LabEvidenceCard({ evidence, onClose }: { evidence: LabEvidence; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); previousFocus?.focus(); };
  }, [onClose]);
  return <aside class="lab-evidence" role="dialog" aria-label={`Thông tin về ${evidence.title}`}>
    <div class="lab-evidence-head"><span>SAU KHI THỬ · ĐỌC CHỨNG CỨ</span><button ref={closeButton} type="button" onClick={onClose} aria-label="Đóng thẻ thông tin">×</button></div>
    <h3>{evidence.title}</h3>
    <dl><dt>Bạn vừa làm</dt><dd>{evidence.observed}</dd><dt>Nguồn ghi nhận</dt><dd>{evidence.sourced}</dd>{evidence.interpretation && <><dt>Cách hiểu được nêu</dt><dd>{evidence.interpretation}</dd></>}<dt>Chưa thể khẳng định</dt><dd>{evidence.unknown}</dd></dl>
    <div class="lab-evidence-links">{evidence.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>)}</div>
  </aside>;
}
