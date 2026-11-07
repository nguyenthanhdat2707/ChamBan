import { useEffect, useRef, useState } from 'preact/hooks';
import { ArtifactScene, type ArtifactPin } from './ArtifactScene';
import type { StoryJourney } from './journeyContent';
import { Reflection } from './Reflection';
import { potteryChapters, potteryHotspots, potterySources, type PotteryChapter, type PotteryLink, type PotterySection, type PotterySourceId } from './potteryV3Content';
import './potteryV3.css';

type Target = 'shape' | 'wave' | 'clay' | 'fire' | 'process' | 'life' | 'continuity';

function SourceLinks({ ids }: { ids: PotterySourceId[] }) {
  return <div class="pottery-v3-sources" aria-label="Nguồn cho mục này">{ids.map(id => <a key={id} href={potterySources[id].url} target="_blank" rel="noopener noreferrer">Nguồn: {potterySources[id].title} ↗</a>)}</div>;
}

function FilmMoments({ kind }: { kind: 'shape' | 'process' }) {
  const [moment, setMoment] = useState<number | null>(null);
  const choices = kind === 'shape'
    ? [{ time: 190, label: '3:10 · Bắt đầu quan sát' }, { time: 215, label: '3:35 · Nhìn lại thân và miệng' }]
    : [{ time: 164, label: '2:44 · Chuẩn bị đất' }, { time: 270, label: '4:30 · Nung ngoài trời' }];
  return <div class="pottery-v3-film">
    <span class="pottery-v3-kicker">PHIM TƯ LIỆU · UNESCO</span>
    <p>{kind === 'shape' ? 'Chọn hai thời điểm trong cùng đoạn phim để đối chiếu dáng vật, vị trí tay và cơ thể người làm.' : 'Hai cảnh cho thấy công việc trước khi tạo dáng và sau khi sản phẩm đã được phơi.'}</p>
    <div class="pottery-v3-film-choices">{choices.map(choice => <button type="button" key={choice.time} aria-pressed={moment === choice.time} onClick={() => setMoment(choice.time)}>{choice.label}</button>)}</div>
    {moment !== null && <div class="pottery-v3-film-frame"><iframe key={moment} title={`Phim nghề gốm Chăm từ ${Math.floor(moment / 60)}:${String(moment % 60).padStart(2, '0')}`} src={`https://www.youtube-nocookie.com/embed/KMkqMxA6sHg?start=${moment}&rel=0`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}
    <p class="pottery-v3-note">Mốc theo bản phim YouTube đã đối chiếu trong dự án; trình phát có thể tiếp tục sau cảnh được gợi ý. Phim ghi thực hành nghề gốm Chăm, không phải quá trình làm chiếc lu 3D.</p>
    <a href="https://www.youtube.com/watch?v=KMkqMxA6sHg" target="_blank" rel="noopener noreferrer">Mở phim gốc nếu không xem được ở đây ↗</a>
  </div>;
}

function SectionVisual({ visual }: { visual: NonNullable<PotterySection['visual']> }) {
  if (visual === 'film') return <FilmMoments kind="shape" />;
  if (visual === 'shape') return <figure class="pottery-v3-diagram"><div><span>01</span><strong>Khối đất ban đầu</strong></div><b aria-hidden="true">→</b><div><span>02</span><strong>Nâng và mở rộng thân</strong></div><b aria-hidden="true">→</b><div><span>03</span><strong>Chỉnh bề mặt, miệng</strong></div><figcaption>Sơ đồ khái quát từ nghiên cứu Bàu Trúc; không phải quy trình đã xác minh của lu 3D.</figcaption></figure>;
  if (visual === 'tools') return <div class="pottery-v3-tools" aria-label="Dụng cụ được nghiên cứu ghi nhận"><div><strong>kagoh</strong><span>Vòng tre lớn · chỉnh, làm nhẵn</span></div><div><strong>tanuk</strong><span>Vòng tre nhỏ · làm mỏng thân</span></div><div><strong>tanaik</strong><span>Vải ẩm · xử lý bề mặt và miệng</span></div><small>Tên và công dụng theo nghiên cứu IIAS; đây là thẻ chữ diễn giải, không phải ảnh dụng cụ.</small></div>;
  return <div class="pottery-v3-comparison"><strong>Dải sóng 3D: minh họa</strong><span>Chưa có ảnh cận cảnh một hiện vật cùng hồ sơ để đối chiếu đúng chi tiết này. <a href={potterySources.IIAS.url} target="_blank" rel="noopener noreferrer">Đọc nghiên cứu về kỹ thuật tạo sóng ↗</a></span></div>;
}

function SectionList({ sections }: { sections: PotterySection[] }) {
  return <div class="pottery-v3-section-list">{sections.map((section, index) => <details key={section.id} open={index === 0}>
    <summary><span>{String(index + 1).padStart(2, '0')}</span>{section.title}<b aria-hidden="true">＋</b></summary>
    <div class="pottery-v3-section-body">{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{section.visual && <SectionVisual visual={section.visual} />}{section.sources && <SourceLinks ids={section.sources} />}</div>
  </details>)}</div>;
}

export function PotteryJourney({ journey, onHome, onNextScene }: { journey: StoryJourney; onHome: () => void; onNextScene: () => void }) {
  const potteryJourney = { ...journey, modelLabel: 'Mẫu lu 3D minh họa nghề gốm Bàu Trúc, không phải bản quét một hiện vật có hồ sơ.', beats: potteryHotspots.map(item => journey.beats.find(beat => beat.id === item.id)!) };
  const [selected, setSelected] = useState<number | null>(null);
  const [focusVersion, setFocusVersion] = useState(0);
  const [positions, setPositions] = useState<ArtifactPin[]>([]);
  const [quickSeen, setQuickSeen] = useState<string[]>([]);
  const [deepSeen, setDeepSeen] = useState<string[]>([]);
  const [chapterSeen, setChapterSeen] = useState<string[]>([]);
  const [deepTarget, setDeepTarget] = useState<Target | null>(null);
  const [ending, setEnding] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const current = selected === null ? null : potteryHotspots[selected];
  const deepHotspot = potteryHotspots.find(item => item.id === deepTarget);
  const deepChapter = potteryChapters.find(item => item.id === deepTarget);
  const exploredCount = new Set([...quickSeen, ...deepSeen, ...chapterSeen]).size;

  useEffect(() => { if (storyRef.current) storyRef.current.scrollTop = 0; }, [selected, ending]);
  useEffect(() => {
    if (!deepTarget) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = document.querySelectorAll<HTMLElement>('.chapter-nav, .pottery-v3-header, .pottery-v3-layout');
    const prior = Array.from(background, item => item.hasAttribute('inert'));
    const priorOverflow = document.body.style.overflow;
    background.forEach(item => item.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    backRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setDeepTarget(null); return; }
      if (event.key !== 'Tab') return;
      const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),summary,[tabindex]:not([tabindex="-1"])') ?? []).filter(item => item.getClientRects().length > 0);
      if (!focusable.length) return;
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable[focusable.length - 1].focus(); }
      if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) { event.preventDefault(); focusable[0].focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); background.forEach((item, index) => { if (!prior[index]) item.removeAttribute('inert'); }); document.body.style.overflow = priorOverflow; previousFocus?.focus(); };
  }, [deepTarget]);

  const choose = (index: number) => {
    if (selected === index && !deepTarget && !ending) { setDeepSeen(old => old.includes(potteryHotspots[index].id) ? old : [...old, potteryHotspots[index].id]); setDeepTarget(potteryHotspots[index].id); return; }
    setSelected(index);
    setQuickSeen(old => old.includes(potteryHotspots[index].id) ? old : [...old, potteryHotspots[index].id]);
    setDeepTarget(null);
    setEnding(false);
    setFocusVersion(old => old + 1);
  };
  const openDeep = (index: number) => { setSelected(index); setDeepSeen(old => old.includes(potteryHotspots[index].id) ? old : [...old, potteryHotspots[index].id]); setDeepTarget(potteryHotspots[index].id); setEnding(false); };
  const openChapter = (id: PotteryChapter['id']) => { setChapterSeen(old => old.includes(id) ? old : [...old, id]); setDeepTarget(id); setEnding(false); };
  const go = (link: PotteryLink) => {
    if (link.target === 'ending') { setDeepTarget(null); setSelected(null); setEnding(true); return; }
    const index = potteryHotspots.findIndex(item => item.id === link.target);
    if (index >= 0) { setSelected(null); choose(index); return; }
    openChapter(link.target as PotteryChapter['id']);
  };
  const showEnding = () => { setDeepTarget(null); setSelected(null); setEnding(true); };
  const closeDeep = () => setDeepTarget(null);

  return <div class="pottery-v3 story-journey" style={{ '--journey-accent': journey.accent }}>
    <header class="pottery-v3-header story-journey-header"><button type="button" onClick={onHome}>← CHƯƠNG CHĂM</button><div><span>CHẠM BẢN / GỐM BÀU TRÚC</span><strong>Chiếc lu đứng yên — những bàn tay không đứng yên</strong></div><small>{exploredCount}/{potteryHotspots.length + potteryChapters.length} nhánh đã mở</small></header>
    <main class="pottery-v3-layout story-journey-layout">
      <section class="pottery-v3-stage artifact-stage" ref={stageRef} aria-label="Mẫu lu gốm Bàu Trúc minh họa">
        <div class="artifact-stage-halo" aria-hidden="true" /><div class="artifact-stage-top"><span>3D / MÔ HÌNH MINH HỌA</span><span>KÉO ĐỂ XOAY · CHẠM ĐIỂM ĐỂ TIẾN GẦN</span></div>
        <ArtifactScene journey={potteryJourney} selected={selected} focusVersion={focusVersion} onPositions={setPositions} onSelectBeat={choose} onBackgroundClick={() => { if (!deepTarget) setSelected(null); }} />
        {positions.map((position, index) => <button key={potteryHotspots[index]?.id} class={`artifact-pin ${selected === index ? 'active' : ''} ${deepSeen.includes(potteryHotspots[index]?.id) ? 'read' : ''} ${position.visible ? '' : 'hidden'}`} type="button" style={{ left: position.x, top: position.y }} onClick={() => choose(index)} aria-label={`${selected === index ? 'Đọc sâu' : 'Khám phá'} ${potteryHotspots[index]?.title}`} aria-hidden={!position.visible} tabIndex={position.visible ? 0 : -1}>{String(index + 1).padStart(2, '0')}</button>)}
        {current && !deepTarget && !ending && positions[selected!]?.visible && <div class="artifact-callout" style={{ left: Math.max(16, Math.min((stageRef.current?.clientWidth || 700) - 248, positions[selected!].x > (stageRef.current?.clientWidth || 700) * .58 ? positions[selected!].x - 254 : positions[selected!].x + 30)), top: current.id === 'clay' || current.id === 'fire' ? Math.max(100, positions[selected!].y - 240) : Math.max(108, Math.min((stageRef.current?.clientHeight || 650) - 190, positions[selected!].y - 50)) }}><span>ĐIỂM CHẠM {String(selected! + 1).padStart(2, '0')} · {current.title.toUpperCase()}</span><button type="button" class="artifact-callout-close" onClick={() => setSelected(null)} aria-label="Đóng thẻ">×</button><strong>{current.question}</strong><button type="button" class="artifact-callout-read" onClick={() => openDeep(selected!)}>Đọc sâu ↗</button></div>}
        <div class="artifact-stage-caption"><strong>Mẫu lu minh họa</strong><p>{potteryJourney.modelLabel}</p><a href={potterySources.IIAS.url} target="_blank" rel="noopener noreferrer">Đọc về nghề Bàu Trúc ↗</a></div>
      </section>
      <section class="pottery-v3-story artifact-story" ref={storyRef} aria-live="polite">
        <div class="journey-connect-bar"><span>{quickSeen.length} điểm chạm · {deepSeen.length} hồ sơ sâu · {chapterSeen.length} chương</span><button type="button" onClick={showEnding}>Nhìn lại chiếc lu ↗</button></div>
        {ending ? <div class="pottery-v3-ending"><span class="pottery-v3-kicker">ĐIỀU CHIẾC LU KHÔNG TỰ KỂ</span>{exploredCount < 2 ? <><h1>Bạn đã bắt đầu từ một chi tiết.</h1><p>Chiếc lu còn có thể dẫn bạn đến kỹ thuật chế tác, cách sử dụng sản phẩm và những người đang tiếp tục thực hành nghề gốm Bàu Trúc.</p><p>Bạn có thể quay lại bất kỳ lúc nào để khám phá các phần còn lại.</p></> : <><h1>Bạn đang nhìn chiếc lu khác đi chưa?</h1><div class="pottery-v3-ending-views"><div><span>01 · MÔ HÌNH</span><p>Đây là hình dáng minh họa của một sản phẩm đã hoàn thành.</p></div><div><span>02 · PHIM TƯ LIỆU</span><p>Phim cho thấy những chuyển động và thao tác mà hình dáng hoàn chỉnh không tự cho thấy.</p></div><div><span>03 · NGƯỜI VÀ ĐIỀU KIỆN</span><p>Tư liệu về truyền nghề giúp hiểu kỹ năng được tiếp nhận và tiếp tục thực hành ra sao.</p></div></div><p>Ba cách nhìn không kể cùng một điều. Một sản phẩm đã hoàn thành là kết quả của một quá trình; câu chuyện của nghề còn nằm ở người dạy, người học và nơi để thực hành.</p></>}
          <div class="pottery-v3-links">{potteryHotspots.map((item, index) => <button type="button" key={item.id} onClick={() => choose(index)}>{quickSeen.includes(item.id) ? 'Xem lại' : 'Khám phá'} {item.title} ↗</button>)}{potteryChapters.map(item => <button type="button" key={item.id} onClick={() => openChapter(item.id)}>{chapterSeen.includes(item.id) ? 'Xem lại' : 'Khám phá'} {item.title} ↗</button>)}</div><Reflection spotId="journey-pottery-v3" prompt="Nếu chỉ được chọn một cách để giúp người khác hiểu nghề gốm Bàu Trúc, bạn sẽ cho họ xem sản phẩm, xem người làm nghề hay trực tiếp tham gia một buổi thực hành? Vì sao?" /><button type="button" class="artifact-primary-button" onClick={onNextScene}>Tiếp câu chuyện chương Chăm →</button><button type="button" class="artifact-text-button" onClick={() => setEnding(false)}>← Trở về chiếc lu</button></div>
        : current ? <div class="pottery-v3-quick"><span class="pottery-v3-kicker">ĐIỂM CHẠM {String(selected! + 1).padStart(2, '0')} · PHÁT HIỆN NHANH</span><h1>{current.title}</h1><p class="pottery-v3-question">{current.question}</p><div class="pottery-v3-quick-answer">{current.quick.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><SourceLinks ids={[current.quickSource]} /><button type="button" class="artifact-primary-button" onClick={() => openDeep(selected!)}>{current.cta} ↗</button><p class="pottery-v3-note">Chạm lại đúng điểm trên mô hình cũng mở hồ sơ sâu.</p><button type="button" class="artifact-text-button" onClick={() => setSelected(null)}>← Trở về toàn cảnh</button></div>
        : <div class="pottery-v3-intro"><span class="pottery-v3-kicker">GỐM BÀU TRÚC · {potteryHotspots.length} ĐIỂM CHẠM</span><h1>Bạn đang nhìn thấy bao nhiêu phần của chiếc lu này?</h1><p>Trước mắt bạn là một chiếc lu. Bạn có thể xoay nó, nhìn đường cong trên thân và những dấu trang trí trên bề mặt.</p><p>Nhưng một sản phẩm đã hoàn thành không tự cho thấy tất cả những gì diễn ra trong quá trình tạo ra nó. Hãy thử bắt đầu từ một chi tiết.</p><div class="pottery-v3-links">{potteryHotspots.map((item, index) => <button type="button" key={item.id} onClick={() => choose(index)}><strong>{item.title}</strong><span>{item.teaser}</span></button>)}</div><figure class="pottery-v3-photo">{!imageFailed ? <img src={journey.image} alt={journey.imageAlt} onError={() => setImageFailed(true)} /> : <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh tư liệu gốc ↗</a>}<figcaption>{journey.imageCredit}. Ảnh chụp nhiều sản phẩm, không phải chiếc lu 3D. <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Ảnh gốc ↗</a></figcaption></figure></div>}
        {!ending && <div class="pottery-v3-chapter-nav"><span class="pottery-v3-kicker">KHÁM PHÁ THÊM · MỞ THEO BẤT KỲ THỨ TỰ</span>{potteryChapters.map(item => <button type="button" key={item.id} onClick={() => openChapter(item.id)}>{item.title}<span>{chapterSeen.includes(item.id) ? 'Đã mở ✓' : 'Đọc chương ↗'}</span></button>)}</div>}
      </section>
    </main>
    {deepTarget && (deepHotspot || deepChapter) && <div ref={dialogRef} class="pottery-v3-detail artifact-detail-screen" role="dialog" aria-modal="true" aria-label={`Đọc sâu: ${deepHotspot?.title ?? deepChapter?.title}`}>
      <header><button ref={backRef} type="button" onClick={closeDeep}>← Trở về chiếc lu</button><span>CHẠM BẢN / GỐM BÀU TRÚC</span><small>{deepHotspot ? 'HỒ SƠ ĐIỂM CHẠM' : 'CHƯƠNG KIẾN THỨC'}</small></header>
      <div class="pottery-v3-detail-layout"><aside class="pottery-v3-detail-aside"><div class="pottery-v3-detail-art"><ArtifactScene journey={potteryJourney} selected={deepHotspot ? potteryHotspots.findIndex(item => item.id === deepHotspot.id) : null} focusVersion={focusVersion} onPositions={() => {}} onSelectBeat={choose} onBackgroundClick={() => {}} /></div><strong>3D minh họa · không phải hiện vật có hồ sơ</strong><p>{deepHotspot ? 'Xoay mô hình để quan sát chi tiết. Các nguồn trong bài mô tả nghề và thực hành được nghiên cứu, không ghi lịch sử chiếc lu 3D.' : 'Các chương bối cảnh nói về thực hành và đời sống của nghề; màu và chi tiết trên mô hình không phải chứng cứ vật liệu.'}</p></aside><article class="pottery-v3-reading"><span class="pottery-v3-kicker">{deepHotspot ? `ĐIỂM CHẠM · ${deepHotspot.title.toUpperCase()}` : 'CHƯƠNG KIẾN THỨC'}</span><h1>{deepHotspot?.deepTitle ?? deepChapter?.title}</h1>{deepChapter && <p class="pottery-v3-question">{deepChapter.question}</p>}<p class="pottery-v3-reading-guide">Chọn mục bạn muốn đọc. Mỗi mục có nguồn riêng ở cuối.</p><SectionList key={deepTarget} sections={(deepHotspot?.sections ?? deepChapter?.sections)!} />{deepChapter?.id === 'process' && <FilmMoments kind="process" />}{deepChapter?.id === 'life' && <figure class="pottery-v3-photo">{!imageFailed ? <img src={journey.image} alt={journey.imageAlt} onError={() => setImageFailed(true)} /> : <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh tư liệu gốc ↗</a>}<figcaption>{journey.imageCredit}. Ảnh chụp nhiều sản phẩm Bàu Trúc, không xác định công dụng chiếc lu 3D. <a href={journey.imageSource.url} target="_blank" rel="noopener noreferrer">Ảnh và giấy phép ↗</a></figcaption></figure>}
        <div class="pottery-v3-deep-links"><span class="pottery-v3-kicker">CÓ THỂ KHÁM PHÁ TIẾP</span>{(deepHotspot?.links ?? deepChapter?.links)?.map(link => <button type="button" key={link.target} onClick={() => go(link)}>{link.label} ↗</button>)}<button type="button" onClick={closeDeep}>Trở về chiếc lu ←</button></div></article></div>
    </div>}
  </div>;
}
