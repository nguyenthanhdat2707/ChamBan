import { useEffect, useRef, useState } from 'preact/hooks';
import { ArtifactScene, type ArtifactPin } from './ArtifactScene';
import type { StoryJourney } from './journeyContent';
import { Reflection } from './Reflection';

export function JourneyExperience({ journey, onHome }: { journey: StoryJourney; onHome: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [focusVersion, setFocusVersion] = useState(0);
  const [positions, setPositions] = useState<ArtifactPin[]>([]);
  const [read, setRead] = useState<string[]>([]);
  const [deep, setDeep] = useState(false);
  const [ending, setEnding] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const storyRef = useRef<HTMLElement>(null);
  const beat = selected === null ? null : journey.beats[selected];
  const nextUnreadIndex = journey.beats.findIndex(item => !read.includes(item.id));
  const allRead = nextUnreadIndex === -1;
  const suggestedIndex = allRead ? 0 : nextUnreadIndex;
  useEffect(() => { if (storyRef.current) storyRef.current.scrollTop = 0; }, [selected, deep, ending]);

  const choose = (index: number) => {
    if (selected === index && !ending) { openDeep(index); return; }
    setSelected(index);
    setFocusVersion(value => value + 1);
    setDeep(false);
    setEnding(false);
  };
  const openDeep = (index: number) => {
    setSelected(index);
    setRead(current => current.includes(journey.beats[index].id) ? current : [...current, journey.beats[index].id]);
    setDeep(true);
    setEnding(false);
  };
  const followNext = () => {
    if (selected === null) return;
    if (selected < journey.beats.length - 1) {
      setSelected(selected + 1);
      setFocusVersion(value => value + 1);
      setDeep(false);
    } else if (allRead) {
      setSelected(null);
      setDeep(false);
      setEnding(true);
    } else {
      setSelected(nextUnreadIndex);
      setFocusVersion(value => value + 1);
      setDeep(false);
    }
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { if (deep) setDeep(false); else if (ending) setEnding(false); else setSelected(null); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deep, ending]);

  return <div class={`story-journey story-${journey.key}`} style={{ '--journey-accent': journey.accent }}>
    <header class="story-journey-header"><button type="button" onClick={onHome}>← CÁC HÀNH TRÌNH</button><div><span>CHẠM BẢN / {journey.subtitle.toUpperCase()}</span><strong>{journey.shortName}</strong></div><small>{read.length} / {journey.beats.length} CHƯƠNG ĐÃ ĐỌC</small></header>
    <main class="story-journey-layout">
      <section class="artifact-stage" aria-label={`Mô hình ${journey.shortName}`}>
        <div class="artifact-stage-halo" aria-hidden="true" />
        <div class="artifact-stage-top"><span>3D / MÔ HÌNH DIỄN GIẢI</span><span>KÉO ĐỂ XOAY · CHỌN DẤU VẾT</span></div>
        <ArtifactScene journey={journey} selected={selected} focusVersion={focusVersion} onPositions={setPositions} onSelectBeat={choose} onBackgroundClick={() => { if (!deep) setSelected(null); }} />
        {positions.map((position, index) => <button key={journey.beats[index]?.id} class={`artifact-pin ${selected === index ? 'active' : ''} ${read.includes(journey.beats[index]?.id) ? 'read' : ''} ${position.visible ? '' : 'hidden'}`} type="button" style={{ left: position.x, top: position.y }} onClick={() => choose(index)} aria-label={`${selected === index ? 'Đọc sâu' : 'Xem'} ${journey.beats[index]?.title}`} aria-hidden={!position.visible} tabIndex={position.visible ? 0 : -1}>{String(index + 1).padStart(2, '0')}</button>)}
        <div class="artifact-stage-caption"><strong>{journey.shortName}</strong><p>{journey.modelLabel}</p></div>
      </section>
      <section class="artifact-story" ref={storyRef} aria-live="polite">
        {ending ? <div class="artifact-ending"><span class="artifact-eyebrow">KẾT NỐI CÁC DẤU VẾT</span><h1>{journey.endingTitle}</h1><p class="artifact-lead">{journey.ending}</p><div class="artifact-ending-evidence">{!imageFailed && <img src={journey.image} alt={journey.imageAlt} onError={() => setImageFailed(true)} />}<p>Ảnh tư liệu: {journey.imageCredit}. <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Xem ảnh gốc ↗</a></p></div><Reflection spotId={`journey-${journey.key}`} prompt={journey.reflectionPrompt} /><button class="artifact-text-button" type="button" onClick={() => { setEnding(false); setSelected(null); }}>← Khám phá lại các dấu vết</button></div>
        : beat ? <div key={beat.id} class="artifact-beat"><span class="artifact-eyebrow">DẤU VẾT {String(selected! + 1).padStart(2, '0')} / {journey.beats.length}</span><h1>{beat.question}</h1><p class="artifact-lead">{beat.observe}</p><div class="artifact-evidence-chip"><span>ĐANG NHÌN THẤY</span><strong>{beat.title}</strong><small>Mô hình chỉ giúp định hướng vị trí; nội dung có nguồn nằm ở lớp đọc sâu.</small></div>{!deep ? <><p class="artifact-tease">{journey.key === 'apsara' ? 'Điều gì trong ảnh thật xác nhận được cách ta đang nhìn?' : journey.key === 'myson' ? 'Tư liệu về di tích nói được đến đâu?' : 'Tư liệu về nghề gốm nói được đến đâu?'}</p><button class="artifact-primary-button" type="button" onClick={() => openDeep(selected!)}>Mở lớp tư liệu và câu chuyện ↗</button><p class="artifact-small-note">Chạm lại cùng dấu trên mô hình cũng mở phần này.</p></> : <div class="artifact-deep"><div class="artifact-deep-head"><span>ĐIỀU TƯ LIỆU BỔ SUNG</span><button type="button" onClick={() => setDeep(false)}>Thu gọn ↑</button></div><p class="artifact-reveal">{beat.reveal}</p><figure><div>{!imageFailed ? <img src={journey.image} alt={journey.imageAlt} onError={() => setImageFailed(true)} /> : <p>Không tải được ảnh. <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a></p>}</div><figcaption>{journey.imageCredit} · {journey.key === 'apsara' ? 'Góc ảnh của tác phẩm đang kể' : journey.key === 'pottery' ? 'Ảnh sản phẩm, không ghi lại quy trình' : 'Ảnh quần thể, không phải tháp của mô hình'} · <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Ảnh gốc ↗</a></figcaption></figure><div class="artifact-boundary"><span>RANH GIỚI CỦA ĐIỀU TA BIẾT</span><p>{beat.boundary}</p></div><a class="artifact-source" href={beat.source.url} target="_blank" rel="noopener noreferrer">Đọc nguồn: {beat.source.title} ↗</a><div class="artifact-bridge"><span>DẤU VẾT TIẾP THEO</span><p>{beat.bridge}</p><button class="artifact-primary-button" type="button" onClick={followNext}>{selected === journey.beats.length - 1 ? allRead ? 'Kết nối câu chuyện ↗' : `Theo dấu chưa đọc: ${journey.beats[nextUnreadIndex].title} ↗` : `Theo dấu: ${journey.beats[selected! + 1].title} ↗`}</button></div></div>}</div>
        : <div class="artifact-welcome"><span class="artifact-eyebrow">HÀNH TRÌNH / {journey.shortName.toUpperCase()}</span><h1>{journey.title}</h1><p class="artifact-central">{journey.centralQuestion}</p><p>{journey.introduction}</p><div class="artifact-opening-photo">{!imageFailed ? <img src={journey.image} alt={journey.imageAlt} onError={() => setImageFailed(true)} /> : <p>Không tải được ảnh. <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a></p>}<span>{journey.imageCredit} · <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Nguồn ↗</a></span></div><p class="artifact-small-note">{journey.surfaceNote}</p><button class="artifact-primary-button" type="button" onClick={() => choose(suggestedIndex)}>{allRead ? 'Đi lại từ dấu vết đầu tiên' : `Bắt đầu: ${journey.beats[suggestedIndex].title}`} ↗</button></div>}
        <nav class="artifact-chapters" aria-label="Các dấu vết trong hành trình"><span>CHỌN DẤU VẾT KHÁC</span>{journey.beats.map((item, index) => <button key={item.id} type="button" class={selected === index ? 'active' : ''} onClick={() => choose(index)}><small>{String(index + 1).padStart(2, '0')}</small>{item.title}<span>{read.includes(item.id) ? '✓' : '↗'}</span></button>)}{allRead && !ending && <button class="artifact-ending-link" type="button" onClick={() => { setSelected(null); setDeep(false); setEnding(true); }}>Nối câu chuyện →</button>}</nav>
      </section>
    </main>
  </div>;
}
