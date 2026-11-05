import { render } from 'preact';
import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { GarmentScene, type PinPosition } from './GarmentScene';
import { costumeSource, craftSource, museumSource, spots } from './content';
import { DetailExperience } from './DetailExperience';
import { EraSlider } from './EraSlider';
import { SpotCallout } from './SpotCallout';
import { FinaleExperience } from './FinaleExperience';
import { stopNarration } from './Narration';
import { JourneyHome } from './JourneyHome';
import { JourneyExperience } from './JourneyExperience';
import { storyJourneys, type JourneyKey } from './journeyContent';
import { chamChapters } from './chamStory';
import './style.css';
import './journey.css';

const frontCount = spots.filter(spot => spot.side === 'front').length;
const curatedIndices = chamChapters.map(chapter => spots.findIndex(spot => spot.id === chapter.spotId)).filter(index => index >= 0);

function ChamExperience({ onHome }: { onHome: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [view, setView] = useState<'front' | 'back'>('front');
  const [focusVersion, setFocusVersion] = useState(0);
  const [visited, setVisited] = useState<number[]>([]);
  const [readChapters, setReadChapters] = useState<number[]>([]);
  const [positions, setPositions] = useState<PinPosition[]>([]);
  const [finale, setFinale] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [calloutOpen, setCalloutOpen] = useState(false);
  const [depthSpot, setDepthSpot] = useState<number | null>(null);
  const [depthOrigin, setDepthOrigin] = useState({ x: 50, y: 50 });
  const [eraValue, setEraValue] = useState(0);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const stageRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const spot = selected === null ? null : spots[selected];
  const chapter = spot ? chamChapters.find(item => item.spotId === spot.id) : undefined;
  const nextUnread = curatedIndices.find(index => !readChapters.includes(index));
  const closeDetail = useCallback(() => setDepthSpot(null), []);
  const closeFinale = useCallback(() => setFinale(false), []);
  const openDetail = (index: number) => {
    stopNarration();
    setReadChapters(current => current.includes(index) ? current : [...current, index]);
    const point = positions[index];
    const bounds = stageRef.current?.getBoundingClientRect();
    if (point && bounds) setDepthOrigin({ x: (bounds.left + point.x) / window.innerWidth * 100, y: (bounds.top + point.y) / window.innerHeight * 100 });
    setCalloutOpen(false);
    setDepthSpot(index);
  };
  const clearFocus = useCallback(() => {
    stopNarration();
    if (selected === null) return;
    setSelected(null);
    setCalloutOpen(false);
  }, [selected]);
  const handleStageClick = (event: MouseEvent) => {
    if (selected === null) return;
    if (event.target instanceof Element && event.target.closest('.model-pin, .spot-callout, .view-switch, .overview-control, .webgl-fallback')) return;
    clearFocus();
  };
  const finaleReady = curatedIndices.every(index => readChapters.includes(index));
  useEffect(() => { if (panelRef.current) panelRef.current.scrollTop = 0; }, [selected, view, finale]);
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setStageSize({ width: element.clientWidth, height: element.clientHeight }));
    observer.observe(element);
    setStageSize({ width: element.clientWidth, height: element.clientHeight });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (selected === null || depthSpot !== null || finale) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') clearFocus(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, depthSpot, finale, clearFocus]);
  const choose = (index: number) => {
    if (selected === index && !finale) {
      openDetail(index);
      return;
    }
    stopNarration();
    setSelected(index);
    setView(spots[index].side);
    setFocusVersion(value => value + 1);
    setFinale(false);
    setCalloutOpen(true);
    setVisited(current => current.includes(index) ? current : [...current, index]);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  };
  const showView = (side: 'front' | 'back') => {
    stopNarration();
    setSelected(null);
    setView(side);
    setFinale(false);
    setCalloutOpen(false);
  };
  const showFinale = () => {
    stopNarration();
    setSelected(null);
    setView('front');
    setFinale(true);
    setCalloutOpen(false);
  };
  const advanceFromDetail = () => {
    if (depthSpot === null) return;
    const currentPosition = curatedIndices.indexOf(depthSpot);
    const next = curatedIndices.slice(currentPosition + 1).find(index => !readChapters.includes(index)) ?? curatedIndices.find(index => !readChapters.includes(index));
    setDepthSpot(null);
    if (next === undefined) showFinale();
    else choose(next);
  };

  return <div class="app-shell">
    <header class="site-header">
      <button class="brand" type="button" onClick={onHome} aria-label="Chạm Bản, các hành trình"><span class="brand-mark">✳</span><span>Chạm Bản</span></button>
      <div class="header-center"><span class="header-line" />HÀNH TRÌNH TRANG PHỤC CHĂM</div>
      <span class="header-tag">BẢN THỬ · MÁY TÍNH</span>
    </header>

    <main id="main" class="experience">
      <div class="stage-shell"><section class="stage" ref={stageRef} onClick={handleStageClick} aria-label="Khám phá mô hình trang phục">
        <div class="stage-glow" aria-hidden="true" />
        <div class="stage-rings" aria-hidden="true" />
        <div class="stage-top"><span><i class="live-dot" />MÔ HÌNH 3D MINH HỌA</span><span class="stage-counter">{String(readChapters.filter(index => curatedIndices.includes(index)).length).padStart(2, '0')} / {String(curatedIndices.length).padStart(2, '0')} CHƯƠNG ĐÃ ĐỌC</span></div>
        <GarmentScene onPositions={setPositions} selected={selected} view={view} focusVersion={focusVersion} eraValue={eraValue} onBackgroundClick={clearFocus} onSelectSpot={choose} />
        <div class="era-divider" style={{ left: `${100 - eraValue}%`, opacity: eraValue === 0 || eraValue === 100 ? 0 : 1 }} aria-hidden="true"><span>↔</span></div>
        <div class="view-switch" role="group" aria-label="Chọn góc nhìn"><button type="button" class={view === 'front' ? 'active' : ''} onClick={() => showView('front')}>Mặt trước</button><button type="button" class={view === 'back' ? 'active' : ''} onClick={() => showView('back')}>Mặt sau</button></div>
        {selected !== null && <button class="overview-control" type="button" onClick={clearFocus}>↗ Nhìn toàn cảnh</button>}
        {!finale && positions.map((p, i) => <button key={spots[i].id} class={`model-pin ${selected === i ? 'active' : ''} ${visited.includes(i) ? 'visited' : ''} ${p.visible ? '' : 'hidden'}`} style={{ left: p.x, top: p.y }} onClick={() => choose(i)} aria-label={`${selected === i ? 'Khám phá sâu' : 'Xem'} điểm ${i + 1}: ${spots[i].title}`} aria-pressed={selected === i} aria-hidden={!p.visible} tabIndex={p.visible ? 0 : -1} type="button"><span>{String(i + 1).padStart(2, '0')}</span></button>)}
        {spot && selected !== null && calloutOpen && positions[selected] && <SpotCallout key={spot.id} spot={spot} position={positions[selected]} stageWidth={stageSize.width} stageHeight={stageSize.height} onClose={clearFocus} onRead={() => openDetail(selected)} />}
        <div class="stage-bottom"><span class="stage-instruction"><span class="drag-icon">↔</span> {selected === null ? 'KÉO ĐỂ XOAY · CHẠM MỘT ĐIỂM ĐỂ TIẾN GẦN' : 'BẤM VÙNG TRỐNG ĐỂ THU VỀ · CHẠM LẠI ĐỂ ĐI SÂU'}</span><span>{view === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'} · KHÔNG PHẢI BẢN QUÉT HIỆN VẬT</span></div>
      </section><EraSlider value={eraValue} onChange={setEraValue} /></div>

      <aside class="story-panel" ref={panelRef} aria-live="polite">
        <div class="panel-top"><span>{finale ? 'CÂU CHUYỆN KẾT NỐI' : 'CÂU CHUYỆN TỪ CHI TIẾT'}</span><span class="panel-step">{finale ? `${frontCount} + ${spots.length - frontCount}` : spot ? spot.eyebrow : view === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}</span></div>
        {finale ? <div class="finale-story">
          <span class="section-kicker">TỪ MẶT TRƯỚC ĐẾN MẶT SAU</span>
          <h2>Một bộ đồ.<br /><em>Nhiều bàn tay.</em></h2>
          <p>Những dấu phía trước nối thành một đường sáng. Các dấu phía sau tiếp tục câu chuyện về cách mặc và lớp vải thường bị khuất khỏi ảnh chụp chính diện.</p>
          <div class="finale-note"><strong>Điều có nguồn</strong><p>Khăn, áo dài, váy và hai dải thắt được mô tả trong tư liệu về trang phục phụ nữ Chăm. Nghề dệt Mỹ Nghiệp còn được thực hành và phát triển sản phẩm.</p></div>
          <div class="finale-note muted"><strong>Điều cần tìm tiếp</strong><p>Ảnh mặt sau và hồ sơ của chính hiện vật; lời người mặc hoặc người dệt về ý nghĩa của hoa văn trên bộ đồ này.</p></div>
          <button class="text-button" type="button" onClick={() => { setFinale(false); showView('back'); }}>Khám phá mặt sau →</button>
        </div> : spot ? <div class="spot-story" key={spot.id}>
          <span class="section-kicker">{chapter ? `${chamChapters.indexOf(chapter) + 1} / ${curatedIndices.length} · ${chapter.act}` : `DẤU VẾT ${String(selected! + 1).padStart(2, '0')}`} / CÂU HỎI</span>
          <h2>{spot.question}</h2>
          <div class="spot-subtitle">{spot.title} · {spot.side === 'front' ? 'ẢNH HIỆN VẬT' : 'MÔ HÌNH DIỄN GIẢI'}</div>
          <p class="spot-intro">{chapter?.invitation || spot.story}</p>
          {spot.crop ? <div class="evidence-card"><div class="photo-wrap">{!imageFailed ? <img src={museumSource.image} alt={`Ảnh hiện vật trang phục Chăm, cắt vùng ${spot.title.toLowerCase()}`} style={{ objectPosition: spot.crop }} onError={() => setImageFailed(true)} /> : <div class="photo-fallback">Không tải được ảnh hiện vật.<br /><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a></div>}<span class="photo-label">CẮT TỪ CÙNG MỘT ẢNH HIỆN VẬT</span></div><div class="evidence-caption"><strong>{museumSource.title}</strong><p>{museumSource.detail}</p><span>{museumSource.credit}</span><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Xem ảnh gốc ↗</a></div></div> : <div class="back-evidence"><span>GIỚI HẠN TƯ LIỆU</span><strong>Chưa có ảnh mặt sau của cùng hiện vật.</strong><p>Phần bạn đang xem là mô hình diễn giải. Không dùng ảnh mặt trước để chứng minh cấu tạo phía sau.</p></div>}
          {spot.eraNote && <div class={`spot-era-teaser status-${spot.eraNote.status}`}><span>{spot.eraNote.status === 'change' ? 'DẤU VẾT THAY ĐỔI' : spot.eraNote.status === 'continuity' ? 'ĐIỀU TIẾP NỐI' : 'KHOẢNG TRỐNG TƯ LIỆU'}</span><p>{spot.eraNote.takeaway}</p></div>}
          <div class="preview-depth"><span>CHẠM THÊM MỘT LẦN</span><strong>Ảnh và nguồn kể thêm điều gì?</strong><p>{chapter?.nextHint || 'Đi vào chương riêng để xem tư liệu, giới hạn và dấu vết tiếp theo.'}</p><button type="button" onClick={() => { if (selected !== null) openDetail(selected); }}>Mở lớp tư liệu <span>↗</span></button></div>
          <div class="spot-source">Nguồn chính: <a href={spot.source.url} target="_blank" rel="noopener noreferrer">{spot.source.title} ↗</a></div>
        </div> : <div class="welcome-story">
          <span class="section-kicker">CHỌN MỘT ĐIỂM ĐỂ BẮT ĐẦU</span>
          <h2>{view === 'front' ? <>Một chiếc áo.<br /><em>Một người chưa tên.</em></> : <>Câu chuyện<br /><em>tiếp ở mặt sau.</em></>}</h2>
          <p>{view === 'front' ? 'Bức ảnh giữ lại một bộ trang phục, nhưng chưa cho ta biết ai đã làm, ai đã mặc và câu chuyện nào được truyền lại. Mỗi điểm chạm là một câu hỏi. Hãy theo các dấu vết từ chiếc khăn đến lớp váy, rồi tự quyết định điều gì cần hỏi tiếp.' : 'Mặt sau không phải khoảng trống. Đây là nơi bức ảnh dừng lại, còn những câu hỏi về cách mặc và người làm vẫn tiếp tục.'}</p>
          <div class="welcome-steps"><span>01 <i /> CHẠM VÀO CHI TIẾT</span><span>02 <i /> CHẠM LẠI ĐỂ ĐI SÂU</span><span>03 <i /> KÉO THANH ĐỂ ĐỔI MÔ HÌNH</span></div>
          <div class="welcome-source"><span>CÂU HỎI XUYÊN SUỐT</span><strong>Ta biết gì khi chỉ còn một ảnh chụp?</strong><p>Đi từ điều nhìn thấy đến điều nguồn cho biết, rồi xoay tới nơi bức ảnh dừng lại. Bạn có thể mở các điểm khác bất cứ lúc nào.</p>{nextUnread !== undefined && <button class="cham-guide-button" type="button" onClick={() => choose(nextUnread)}>Theo tuyến kể: {chamChapters.find(item => item.spotId === spots[nextUnread].id)?.title} ↗</button>}</div>
        </div>}
        <div class="panel-footer"><span>{finaleReady ? 'CÁC CHƯƠNG ĐÃ SẴN SÀNG' : `${readChapters.filter(index => curatedIndices.includes(index)).length} / ${curatedIndices.length} CHƯƠNG ĐÃ ĐỌC`}</span>{finaleReady && !finale && <button class="finish-button" onClick={showFinale} type="button">Nối câu chuyện <span>↗</span></button>}</div>
      </aside>
    </main>
    <footer class="site-footer"><span>CHẠM BẢN — MÔ HÌNH 3D MINH HỌA</span><span>NGUỒN: <a href={museumSource.url} target="_blank" rel="noopener noreferrer">ẢNH BẢO TÀNG</a> · <a href={costumeSource.url} target="_blank" rel="noopener noreferrer">TRANG PHỤC CHĂM</a> · <a href={craftSource.url} target="_blank" rel="noopener noreferrer">NGHỀ DỆT MỸ NGHIỆP</a></span></footer>
    {depthSpot !== null && <DetailExperience spot={spots[depthSpot]} index={depthSpot} eraValue={eraValue} onEraChange={setEraValue} onBack={closeDetail} onContinue={advanceFromDetail} continueLabel={curatedIndices.find(index => !readChapters.includes(index)) === undefined ? 'Kết nối câu chuyện' : `Theo dấu: ${chamChapters.find(item => item.spotId === spots[curatedIndices.find(index => !readChapters.includes(index))!].id)?.title}`} originX={depthOrigin.x} originY={depthOrigin.y} />}
    {finale && <FinaleExperience onBack={closeFinale} />}
  </div>;
}

function routeFromHash(): 'home' | 'cham' | JourneyKey {
  const route = window.location.hash.replace('#', '');
  return route === 'cham' || route === 'apsara' || route === 'pottery' || route === 'myson' ? route : 'home';
}

function Root() {
  const [route, setRoute] = useState(routeFromHash);
  useEffect(() => {
    document.title = route === 'home' ? 'Chạm Bản — Bốn hành trình' : `Chạm Bản — ${route === 'cham' ? 'Trang phục Chăm' : storyJourneys[route]?.shortName ?? 'Hành trình'}`;
  }, [route]);
  useEffect(() => {
    const update = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const choose = (key: 'cham' | JourneyKey) => { window.location.hash = key; setRoute(key); };
  const home = () => { window.location.hash = ''; setRoute('home'); };
  if (route === 'home') return <JourneyHome onChoose={choose} />;
  if (route === 'cham') return <ChamExperience onHome={home} />;
  const journey = storyJourneys[route];
  return journey ? <JourneyExperience key={route} journey={journey} onHome={home} /> : <JourneyHome onChoose={choose} />;
}

render(<Root />, document.getElementById('app')!);
