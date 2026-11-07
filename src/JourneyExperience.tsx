import { useEffect, useRef, useState } from 'preact/hooks';
import { ArtifactScene, type ArtifactPin } from './ArtifactScene';
import type { StoryJourney } from './journeyContent';
import { Reflection } from './Reflection';
import { Narration, stopNarration } from './Narration';
import { ChapterNarrative } from './ChapterNarrative';
import { chamScenes } from './chapterContent';
import { ProcessFilm } from './ProcessFilm';
import { PotteryJourney } from './PotteryJourney';

type JourneyProps = { journey: StoryJourney; onHome: () => void; onNextScene: () => void; onLaboratory: () => void };

export function JourneyExperience(props: JourneyProps) {
  if (props.journey.key === 'pottery') return <PotteryJourney journey={props.journey} onHome={props.onHome} onNextScene={props.onNextScene} />;
  return <GenericJourneyExperience {...props} />;
}

function GenericJourneyExperience({ journey, onHome, onNextScene, onLaboratory }: JourneyProps) {
  const chapterScene = chamScenes.find(scene => scene.key === journey.key)!;
  const [storyIndex, setStoryIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [focusVersion, setFocusVersion] = useState(0);
  const [positions, setPositions] = useState<ArtifactPin[]>([]);
  const [read, setRead] = useState<string[]>([]);
  const [deep, setDeep] = useState(false);
  const [ending, setEnding] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const detailBackRef = useRef<HTMLButtonElement>(null);
  const beat = selected === null ? null : journey.beats[selected];
  const reverseFace = journey.key === 'apsara' && beat?.id === 'reverse';
  const pointImage = reverseFace ? '/images/apsara-tra-kieu-back.jpg' : journey.image;
  const markImageFailed = (source: string) => setFailedImages(current => ({ ...current, [source]: true }));
  const pointImageSource = reverseFace ? 'https://commons.wikimedia.org/wiki/File:Altar_with_Apsaras,_view_2,_Tra_Kieu,_7th-8th_century,_Quang_Nam_-_Museum_of_Cham_Sculpture_-_Danang,_Vietnam_-_DSC01497.JPG' : journey.imageSource.url;
  const allRead = journey.beats.every(item => read.includes(item.id));
  const nextUnreadIndex = journey.beats.findIndex(item => !read.includes(item.id));
  useEffect(() => { if (storyRef.current) storyRef.current.scrollTop = 0; }, [selected, storyIndex, ending]);
  useEffect(() => {
    if (!deep) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = document.querySelectorAll<HTMLElement>('.chapter-nav, .story-journey-header, .story-journey-layout');
    const previouslyInert = Array.from(background, element => element.hasAttribute('inert'));
    const oldOverflow = document.body.style.overflow;
    background.forEach(element => element.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    detailBackRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setDeep(false); return; }
      if (event.key !== 'Tab') return;
      const focusable = Array.from(detailRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])') ?? []).filter(element => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      background.forEach((element, index) => { if (!previouslyInert[index]) element.removeAttribute('inert'); });
      document.body.style.overflow = oldOverflow;
      previousFocus?.focus();
    };
  }, [deep]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (deep) return;
      if (ending) setEnding(false);
      else setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deep, ending]);
  const choose = (index: number) => {
    if (selected === index && !ending) { openDeep(index); return; }
    stopNarration();
    setSelected(index);
    const linkedBeatIndex = chapterScene.beats.findIndex(item => item.focus === index);
    if (linkedBeatIndex >= 0) setStoryIndex(linkedBeatIndex);
    setFocusVersion(value => value + 1);
    setDeep(false);
    setEnding(false);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  };
  const resumeStory = () => {
    stopNarration();
    setSelected(null);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  };
  const openDeep = (index: number) => {
    stopNarration();
    setSelected(index);
    setRead(current => current.includes(journey.beats[index].id) ? current : [...current, journey.beats[index].id]);
    setDeep(true);
    setEnding(false);
  };
  const nextPoint = () => {
    setDeep(false);
    const next = journey.beats.findIndex((item, index) => index > (selected ?? -1) && !read.includes(item.id));
    const firstUnread = journey.beats.findIndex(item => !read.includes(item.id));
    if (next >= 0 || firstUnread >= 0) choose(next >= 0 ? next : firstUnread);
    else { setSelected(null); setEnding(true); }
  };
  return <div class={`story-journey story-${journey.key}`} style={{ '--journey-accent': journey.accent }}>
    <header class="story-journey-header"><button type="button" onClick={onHome}>← CHƯƠNG CHĂM</button><div><span>CHẠM BẢN / {journey.subtitle.toUpperCase()}</span><strong>{journey.shortName}</strong></div><small>{read.length} / {journey.beats.length} ĐIỂM ĐÃ ĐỌC</small></header>
    <main class="story-journey-layout">
      <section class="artifact-stage" ref={stageRef} aria-label={`Mô hình ${journey.shortName}`}>
        <div class="artifact-stage-halo" aria-hidden="true" />
        <div class="artifact-stage-top"><span>3D / MÔ HÌNH DIỄN GIẢI</span><span>KÉO ĐỂ XOAY · CHẠM ĐIỂM ĐỂ TIẾN GẦN</span></div>
        <ArtifactScene journey={journey} selected={selected} storyFocus={selected === null && !ending ? chapterScene.beats[storyIndex].focus : null} focusVersion={focusVersion} onPositions={setPositions} onSelectBeat={choose} onBackgroundClick={() => { if (!deep) setSelected(null); }} />
        {positions.map((position, index) => <button key={journey.beats[index]?.id} class={`artifact-pin ${selected === index ? 'active' : ''} ${read.includes(journey.beats[index]?.id) ? 'read' : ''} ${position.visible ? '' : 'hidden'}`} type="button" style={{ left: position.x, top: position.y }} onClick={() => choose(index)} aria-label={`${selected === index ? 'Đọc sâu' : 'Xem'} ${journey.beats[index]?.title}`} aria-hidden={!position.visible} tabIndex={position.visible ? 0 : -1}>{String(index + 1).padStart(2, '0')}</button>)}
        {beat && !deep && !ending && positions[selected!]?.visible && <div class="artifact-callout" style={{ left: Math.max(16, Math.min((stageRef.current?.clientWidth || 700) - 248, positions[selected!].x > (stageRef.current?.clientWidth || 700) * .58 ? positions[selected!].x - 254 : positions[selected!].x + 30)), top: Math.max(108, Math.min((stageRef.current?.clientHeight || 650) - 190, positions[selected!].y - 50)) }}><span>DẤU VẾT {String(selected! + 1).padStart(2, '0')} · {beat.title.toUpperCase()}</span><button type="button" class="artifact-callout-close" onClick={() => setSelected(null)} aria-label="Đóng thẻ">×</button><strong>{beat.question}</strong><p>{beat.observe}</p><button type="button" class="artifact-callout-read" onClick={() => openDeep(selected!)}>Đọc tư liệu ↗</button></div>}
        <div class="artifact-stage-caption"><strong>{journey.shortName}</strong><p>{journey.modelLabel}</p><a href={journey.modelReference.url} target="_blank" rel="noopener noreferrer">Mẫu và hồ sơ ↗</a></div>
      </section>
      <section class="artifact-story" ref={storyRef} aria-live="polite">
        <div class="journey-connect-bar"><span>{read.length}/{journey.beats.length} điểm đã đọc sâu</span><button type="button" onClick={() => { setSelected(null); setEnding(true); stopNarration(); }}>Nối các điểm ↗</button></div>
        {ending ? <div class="artifact-ending"><span class="artifact-eyebrow">KẾT NỐI CÁC ĐIỂM CHẠM</span><h1>{journey.endingTitle}</h1><p class="artifact-lead">{journey.ending}</p><ol class="artifact-connection-map">{journey.beats.map((item, index) => <li key={item.id}><button type="button" onClick={() => choose(index)}><small>{String(index + 1).padStart(2, '0')}</small><span><strong>{item.title}</strong><em>{item.meaning}</em></span><b>{read.includes(item.id) ? 'Đã đọc ✓' : 'Xem điểm ↗'}</b></button></li>)}</ol><div class="artifact-ending-evidence">{!failedImages[journey.image] && <img src={journey.image} alt={journey.imageAlt} onError={() => markImageFailed(journey.image)} />}<p>{journey.imageCredit}. {journey.imageNote} <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Ảnh gốc ↗</a></p></div><Reflection spotId={`journey-${journey.key}`} prompt={journey.reflectionPrompt} /><button class="artifact-primary-button" type="button" onClick={onNextScene}>Tiếp câu chuyện chương Chăm →</button><button class="artifact-text-button" type="button" onClick={() => { setEnding(false); setSelected(null); }}>← Trở lại mô hình</button></div>
        : beat ? <div class="artifact-quick" key={beat.id}><div class="journey-story-resume"><span>CÂU CHUYỆN ĐANG TẠM DỪNG · CẢNH {storyIndex + 1}/{chapterScene.beats.length}</span><strong>{chapterScene.beats[storyIndex].title}</strong><button type="button" onClick={resumeStory}>← Đọc tiếp câu chuyện</button></div><span class="artifact-eyebrow">ĐIỂM CHẠM {String(selected! + 1).padStart(2, '0')} / {journey.beats.length} · THÔNG TIN NHANH</span><h1>{beat.question}</h1><p class="artifact-lead">{beat.observe}</p><div class="artifact-quick-photo">{!failedImages[pointImage] ? <img src={pointImage} alt={reverseFace ? 'Mặt đối diện của phù điêu Apsara Trà Kiệu' : journey.imageAlt} onError={() => markImageFailed(pointImage)} /> : <a href={pointImageSource} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a>}<small>{journey.imageCredit}</small></div><div class="artifact-evidence-chip"><span>ĐIỀU TƯ LIỆU GHI NHẬN</span><strong>{beat.title}</strong><small>{beat.reveal}</small></div><div class="artifact-quick-meaning"><span>VAI TRÒ / Ý NGHĨA</span><p>{beat.meaning}</p><span>VÌ SAO CÓ ĐIỂM CHẠM NÀY?</span><p>{beat.reason}</p></div><div class="artifact-quick-boundary"><span>ĐIỀU CHƯA THỂ KẾT LUẬN</span><p>{beat.boundary}</p></div><a class="artifact-source" href={beat.source.url} target="_blank" rel="noopener noreferrer">Nguồn: {beat.source.title} ↗</a>{beat.relatedSources?.map(source => <a class="artifact-source" key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">Đọc thêm: {source.title} ↗</a>)}<button class="artifact-primary-button" type="button" onClick={() => openDeep(selected!)}>Đọc sâu, xem ảnh và nguồn ↗</button>{beat.processFilm && <p class="artifact-small-note">Phim ghi hình người làm thật nằm trong phần đọc sâu của điểm này.</p>}<p class="artifact-small-note">Chạm lại đúng điểm trên mô hình cũng mở phần này.</p></div>
        : <ChapterNarrative scene={chapterScene} beatIndex={storyIndex} onBeatChange={setStoryIndex} onNextScene={onNextScene} onOpenPoint={choose} />}
        <details class="artifact-point-index"><summary>Chọn một điểm chạm khác · {read.length}/{journey.beats.length} đã đọc</summary><div class="artifact-point-list">{journey.beats.map((item, index) => <button key={item.id} type="button" onClick={() => choose(index)}><small>{String(index + 1).padStart(2, '0')}</small>{item.title}<span>{read.includes(item.id) ? '✓' : '↗'}</span></button>)}{!ending && <button type="button" onClick={() => { setSelected(null); setEnding(true); }}>Nối các điểm chạm →</button>}</div></details>
      </section>
    </main>
    {deep && beat && <div ref={detailRef} class="artifact-detail-screen" role="dialog" aria-modal="true" aria-label={`Đọc sâu: ${beat.title}`}>
      <header><button ref={detailBackRef} type="button" onClick={() => setDeep(false)}>← Trở lại mô hình</button><span>CHƯƠNG CHĂM / {journey.shortName.toUpperCase()}</span><small>ĐIỂM {String(selected! + 1).padStart(2, '0')} / {journey.beats.length}</small></header>
      <div class="artifact-detail-layout"><section class="artifact-detail-model" aria-label="Góc nhìn gần của mô hình 3D"><ArtifactScene journey={journey} selected={selected} focusVersion={focusVersion} onPositions={() => {}} onSelectBeat={choose} onBackgroundClick={() => {}} /><span>3D DIỄN GIẢI · KÉO ĐỂ XOAY</span></section><article class="artifact-detail-reading"><span class="artifact-eyebrow">ĐIỀU TƯ LIỆU GHI NHẬN</span><h1>{beat.question}</h1><p class="artifact-reveal">{beat.reveal}</p><Narration spot={{ id: `${journey.key}-${beat.id}`, title: beat.title, narration: { script: beat.reveal, estimatedSeconds: Math.ceil(beat.reveal.split(/\s+/).length / 2.5) } }} heritageLanguage="Tiếng Chăm" compact /><div class="artifact-meaning"><span>VAI TRÒ / Ý NGHĨA</span><p>{beat.meaning}</p><span>VÌ SAO CHI TIẾT NÀY Ở ĐÂY?</span><p>{beat.reason}</p></div>{beat.processFilm && <ProcessFilm film={beat.processFilm} compact onTry={onLaboratory} />}<figure>{!failedImages[pointImage] ? <img src={pointImage} alt={reverseFace ? 'Mặt đối diện của phù điêu Apsara Trà Kiệu' : journey.imageAlt} onError={() => markImageFailed(pointImage)} /> : <p>Không tải được ảnh. <a href={pointImageSource} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a></p>}<figcaption>{journey.imageCredit} · {journey.imageNote} · <a href={pointImageSource} target="_blank" rel="noopener noreferrer">Ảnh gốc ↗</a></figcaption></figure><div class="artifact-boundary"><span>ĐIỀU CHƯA THỂ KẾT LUẬN</span><p>{beat.boundary}</p></div><a class="artifact-source" href={beat.source.url} target="_blank" rel="noopener noreferrer">Đọc nguồn: {beat.source.title} ↗</a>{beat.relatedSources?.map(source => <a class="artifact-source" key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">Đọc thêm: {source.title} ↗</a>)}<div class="artifact-bridge"><span>DẤU VẾT TIẾP THEO</span><p>{beat.bridge}</p><button class="artifact-primary-button" type="button" onClick={nextPoint}>{allRead ? 'Kết nối các điểm chạm →' : 'Theo dấu tiếp theo →'}</button></div></article></div>
    </div>}
  </div>;
}
