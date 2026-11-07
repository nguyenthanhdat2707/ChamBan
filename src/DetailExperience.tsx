import { useEffect, useRef, useState } from 'preact/hooks';
import { GarmentScene } from './GarmentScene';
import { EraSlider } from './EraSlider';
import { katePhoto, museumSource, type Spot } from './content';
import { Narration } from './Narration';
import { Contribution } from './Contribution';
import { Reflection } from './Reflection';
import { chamChapters } from './chamStory';
import { ProcessFilm } from './ProcessFilm';

const ignorePositions = () => {};

type Props = {
  spot: Spot;
  index: number;
  eraValue: number;
  onEraChange: (value: number) => void;
  onBack: () => void;
  onContinue: () => void;
  onLaboratory: () => void;
  continueLabel: string;
  originX?: number;
  originY?: number;
};

export function DetailExperience({ spot, index, eraValue, onEraChange, onBack, onContinue, onLaboratory, continueLabel, originX = 50, originY = 50 }: Props) {
  const [museumFailed, setMuseumFailed] = useState(false);
  const [kateFailed, setKateFailed] = useState(false);
  const backButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const comparison = spot.comparison;
  const era = spot.eraNote;
  const chapter = chamChapters.find(item => item.spotId === spot.id);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = document.querySelectorAll<HTMLElement>('.site-header, .experience, .site-footer');
    const previousOverflow = document.body.style.overflow;
    background.forEach(element => element.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    backButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onBack(); return; }
      if (event.key !== 'Tab') return;
      const focusable = Array.from(dialog.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])') ?? []).filter(element => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      background.forEach(element => element.removeAttribute('inert'));
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onBack]);

  return <section ref={dialog} class="detail-screen" style={{ '--portal-x': `${originX}%`, '--portal-y': `${originY}%` }} role="dialog" aria-modal="true" aria-label={`Khám phá sâu: ${spot.title}`}>
    <header class="detail-header"><button ref={backButton} type="button" onClick={onBack}>← TRỞ LẠI MÔ HÌNH</button><span>CHẠM BẢN / TRANG PHỤC CHĂM</span><strong>{String(index + 1).padStart(2, '0')} / {spot.side === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}</strong></header>
    <div class="detail-layout">
      <div class="detail-stage stage">
        <div class="stage-glow" aria-hidden="true" /><div class="stage-rings" aria-hidden="true" />
        <div class="detail-stage-label"><span>ĐI SÂU / {String(index + 1).padStart(2, '0')}</span><strong>{spot.title}</strong><small>{spot.side === 'front' ? 'Hai ảnh, hai bối cảnh. Một câu hỏi về điều còn lại.' : 'Mặt sau của mô hình là diễn giải; ảnh hiện vật chưa cho thấy góc này.'}</small></div>
        <GarmentScene selected={index} view={spot.side} focusVersion={1} onPositions={ignorePositions} eraValue={eraValue} detail />
        <div class="era-divider" style={{ left: `${100 - eraValue}%`, opacity: eraValue === 0 || eraValue === 100 ? 0 : 1 }} aria-hidden="true"><span>↔</span></div><EraSlider value={eraValue} onChange={onEraChange} compact />
      </div>
      <div class="detail-story">
        <span class="detail-kicker">{chapter ? `${chamChapters.indexOf(chapter) + 1} / ${chamChapters.length} · ${chapter.act}` : `DẤU VẾT ${String(index + 1).padStart(2, '0')}`} / {era?.status === 'change' ? 'CÓ THAY ĐỔI ĐƯỢC GHI NHẬN' : era?.status === 'continuity' ? 'SỰ TIẾP NỐI' : 'ĐIỀU CẦN TÌM TIẾP'}</span>
        <h2>{spot.question}</h2>
        <div class="detail-subtitle">{spot.title} · {spot.side === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}</div>
        <p class="detail-lead">{spot.story}</p>
        {spot.processFilm && <ProcessFilm film={spot.processFilm} compact onTry={onLaboratory} />}
        <div class="detail-photo-pair">
          <figure class="detail-photo"><div>{spot.crop && !museumFailed ? <img src={museumSource.image} alt={`Ảnh thật vùng ${spot.title.toLowerCase()} trên hiện vật bảo tàng`} style={{ objectPosition: spot.crop }} onError={() => setMuseumFailed(true)} /> : <p>{museumFailed ? 'Không tải được ảnh hiện vật.' : 'Chưa có ảnh mặt sau của hiện vật.'} <a href={museumSource.url} target="_blank" rel="noopener noreferrer">Xem nguồn ↗</a></p>}</div><figcaption>HIỆN VẬT · ẢNH 2014 · <a href={museumSource.url} target="_blank" rel="noopener noreferrer">CC0 ↗</a></figcaption></figure>
          <figure class="detail-photo"><div>{!kateFailed ? <img src={katePhoto.image} alt="Hai phụ nữ Chăm trong trang phục biểu diễn tại lễ Katê năm 2020" onError={() => setKateFailed(true)} /> : <p>Không tải được ảnh Katê. <a href={katePhoto.url} target="_blank" rel="noopener noreferrer">Xem nguồn ↗</a></p>}</div><figcaption>KATÊ 2020 · TRANG PHỤC BIỂU DIỄN · <a href={katePhoto.url} target="_blank" rel="noopener noreferrer">NGUỒN ↗</a></figcaption></figure>
        </div>
        <p class="detail-photo-context">Hai ảnh không chụp cùng người hay cùng bộ đồ. Ảnh Katê: {katePhoto.credit}. <a href={katePhoto.license} target="_blank" rel="noopener noreferrer">Giấy phép ↗</a></p>
        <div class="detail-answer"><span>ĐIỀU TƯ LIỆU TRẢ LỜI</span><p>{spot.discovery}</p></div>
        <details class="detail-audio-more"><summary>Nghe lời dẫn hoặc đọc bản chữ</summary><Narration spot={spot} heritageLanguage="Tiếng Chăm" /></details>
        {era && <div class={`detail-time-story status-${era.status}`}><span>ĐỐI CHIẾU CÓ GIỚI HẠN</span><div><section><small>TƯ LIỆU TRƯỚC / HIỆN VẬT</small><p>{era.before}</p></section><section><small>THỰC HÀNH HIỆN NAY</small><p>{era.now}</p></section></div><strong>{era.takeaway}</strong></div>}
        <div class="detail-chapter"><span>VAI TRÒ CỦA CHI TIẾT</span><h3>Chi tiết này thuộc cách mặc ra sao?</h3><p>{spot.meaning}</p></div>
        <div class="detail-chapter"><span>SỰ TIẾP NỐI</span><h3>Trong đời sống hôm nay</h3><p>{spot.whyItLasts}</p></div>
        <div class="detail-chapter detail-era-story"><span>ĐỐI CHIẾU TƯ LIỆU</span><h3>{comparison ? comparison.title : era?.status === 'unknown' ? 'Chưa thể kết luận' : 'Điều được giữ lại'}</h3>{comparison ? <><p>{comparison.interpretation}</p><small>{comparison.boundary}</small><div class="detail-sources">{comparison.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>)}</div></> : <p>{era?.takeaway}</p>}</div>
        <div class="detail-chapter detail-unknown"><span>ĐIỀU CHƯA CÓ LỜI ĐÁP</span><p>{spot.boundary}</p></div>
        {spot.processMedia && <section class="process-media" data-kind={spot.processMedia.kind}><span>{spot.processMedia.kind === 'documentary' ? 'VIDEO TƯ LIỆU' : 'HOẠT HỌA MINH HỌA'}</span><h3>{spot.processMedia.title}</h3><p>Phạm vi: {spot.processMedia.scope === 'artifact' ? 'chính hiện vật' : spot.processMedia.scope === 'related-technique' ? 'kỹ thuật liên quan' : 'thực hành chung'}.</p><video controls preload="none" poster={spot.processMedia.poster} src={spot.processMedia.url} aria-label={spot.processMedia.title} /><div class="process-media-still">{spot.processMedia.poster && <img src={spot.processMedia.poster} alt={`Khung tĩnh: ${spot.processMedia.title}`} />}<p>Đã tắt hoạt họa theo cài đặt giảm chuyển động. Đọc bản chữ và các bước bên dưới.</p></div><details><summary>Bản chữ và các bước có nguồn</summary><p>{spot.processMedia.transcript}</p><ol>{spot.processMedia.steps.map((step, stepIndex) => <li key={stepIndex}>{step.description} <small>({step.evidence === 'recorded' ? 'ghi hình thực tế' : step.evidence === 'source-interpretation' ? 'diễn giải từ nguồn' : 'chưa rõ'})</small></li>)}</ol></details><p>{spot.processMedia.boundary}</p><small>{spot.processMedia.creator} · {spot.processMedia.license} · <a href={spot.processMedia.source.url} target="_blank" rel="noopener noreferrer">{spot.processMedia.source.title} ↗</a></small></section>}
        {!!spot.communityStories?.length && <section class="community-stories"><span>LỜI KỂ TỪ NGƯỜI XEM</span>{spot.communityStories.filter(story => story.status === 'published' && story.consentToPublish && story.spotId === spot.id).map(story => <article key={story.id}><small>CÂU CHUYỆN CÁ NHÂN · {story.publishedAt}</small><h3>{story.title}</h3><p>{story.text}</p><footer>{story.displayName} · {story.context}</footer></article>)}</section>}
        <div class="detail-bridge"><span>CUỘC TÌM KIẾM TIẾP TỤC</span><p>{chapter?.nextHint || spot.bridge}</p><button type="button" onClick={onContinue}>{continueLabel} ↗</button><button class="detail-bridge-secondary" type="button" onClick={onBack}>Trở lại mô hình</button></div>
        <Reflection spotId={spot.id} prompt={spot.comparison?.reflectionPrompt || spot.question} />
        <details class="detail-contribute-more"><summary>Góp một câu chuyện cá nhân (bản thử)</summary><Contribution spot={spot} /></details>
        <div class="detail-source-list"><strong>NGUỒN ĐỂ ĐỌC TIẾP</strong><a href={spot.source.url} target="_blank" rel="noopener noreferrer">{spot.source.title} ↗</a>{spot.relatedSources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>)}</div>
      </div>
    </div>
  </section>;
}
