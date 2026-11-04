import { render } from 'preact';
import { useState } from 'preact/hooks';
import { GarmentScene, type PinPosition } from './GarmentScene';
import { costumeSource, craftSource, museumSource, spots } from './content';
import './style.css';

const frontCount = spots.filter(spot => spot.side === 'front').length;

function App() {
  const [selected, setSelected] = useState<number | null>(null);
  const [view, setView] = useState<'front' | 'back'>('front');
  const [focusVersion, setFocusVersion] = useState(0);
  const [visited, setVisited] = useState<number[]>([]);
  const [positions, setPositions] = useState<PinPosition[]>([]);
  const [finale, setFinale] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const spot = selected === null ? null : spots[selected];
  const choose = (index: number) => {
    setSelected(index);
    setView(spots[index].side);
    setFocusVersion(value => value + 1);
    setFinale(false);
    setVisited(current => current.includes(index) ? current : [...current, index]);
  };
  const showView = (side: 'front' | 'back') => {
    setSelected(null);
    setView(side);
    setFinale(false);
  };
  const showFinale = () => {
    setSelected(null);
    setView('front');
    setFinale(true);
  };
  const frontPositions = positions.slice(0, frontCount);
  const linePoints = frontPositions.length === frontCount
    ? [...frontPositions, frontPositions[0]].map(({ x, y }) => `${x},${y}`).join(' ')
    : '';

  return <div class="app-shell">
    <header class="site-header">
      <a class="brand" href="#main" aria-label="Chạm Bản, về đầu trang"><span class="brand-mark">✳</span><span>Chạm Bản</span></a>
      <div class="header-center"><span class="header-line" />HÀNH TRÌNH TRANG PHỤC CHĂM</div>
      <span class="header-tag">BẢN THỬ · MÁY TÍNH</span>
    </header>

    <main id="main" class="experience">
      <aside class="left-rail" aria-label="Bản đồ khám phá">
        <div class="rail-top"><span class="rail-index">01</span><span class="rail-label">TRANG PHỤC CHĂM</span></div>
        <div class="rail-copy">
          <span class="eyebrow">BẢN ĐỒ KHÁM PHÁ</span>
          <h1>Hai mặt nhìn.<br /><em>Nhiều câu chuyện.</em></h1>
          <p>Chọn một chi tiết để mô hình tự xoay và tiến lại gần. Ảnh và câu chuyện sẽ mở ở bên phải.</p>
        </div>
        <div class="rail-progress"><span>ĐÃ KHÁM PHÁ</span><strong>{visited.length} <small>/ {spots.length}</small></strong></div>
        <nav class="rail-map" aria-label="Danh sách điểm khám phá">
          <div class="rail-group-heading">MẶT TRƯỚC <span>{frontCount} ĐIỂM</span></div>
          {spots.map((item, index) => item.side === 'front' && <button key={item.id} type="button" class={`${selected === index ? 'current' : ''} ${visited.includes(index) ? 'done' : ''}`} onClick={() => choose(index)}><span>{String(index + 1).padStart(2, '0')}</span>{item.title}<b>{visited.includes(index) ? '✓' : '↗'}</b></button>)}
          <div class="rail-group-heading back-heading">MẶT SAU <span>{spots.length - frontCount} ĐIỂM</span></div>
          {spots.map((item, index) => item.side === 'back' && <button key={item.id} type="button" class={`${selected === index ? 'current' : ''} ${visited.includes(index) ? 'done' : ''}`} onClick={() => choose(index)}><span>{String(index + 1).padStart(2, '0')}</span>{item.title}<b>{visited.includes(index) ? '✓' : '↗'}</b></button>)}
        </nav>
      </aside>

      <section class="stage" aria-label="Khám phá mô hình trang phục">
        <div class="stage-glow" aria-hidden="true" />
        <div class="stage-rings" aria-hidden="true" />
        <div class="stage-top"><span><i class="live-dot" />MÔ HÌNH 3D MINH HỌA</span><span class="stage-counter">{String(visited.length).padStart(2, '0')} / {String(spots.length).padStart(2, '0')} ĐIỂM ĐÃ XEM</span></div>
        <GarmentScene onPositions={setPositions} selected={selected} view={view} focusVersion={focusVersion} />
        <div class="view-switch" role="group" aria-label="Chọn góc nhìn"><button type="button" class={view === 'front' ? 'active' : ''} onClick={() => showView('front')}>Mặt trước</button><button type="button" class={view === 'back' ? 'active' : ''} onClick={() => showView('back')}>Mặt sau</button></div>
        {finale && frontPositions.length === frontCount && <svg class="finale-lines" viewBox={`0 0 ${Math.max(1, document.querySelector('.stage')?.clientWidth ?? 1)} ${Math.max(1, document.querySelector('.stage')?.clientHeight ?? 1)}`} preserveAspectRatio="none" aria-hidden="true">
          <polyline points={linePoints} fill="none" stroke="rgba(255,220,147,.18)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
          <polyline points={linePoints} fill="none" stroke="#f6d695" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          {frontPositions.map((p, i) => <g key={i}><circle cx={p.x} cy={p.y} r="18" fill="none" stroke="#f6d695" opacity=".55" class="pulse-ring" style={`animation-delay: ${i * .22}s`} /><circle cx={p.x} cy={p.y} r="4" fill="#fff4d8" /></g>)}
          <path id="finale-path" d={`M ${frontPositions.map(p => `${p.x} ${p.y}`).join(' L ')} Z`} fill="none" stroke="none" />
          <circle class="moving-light" r="5" fill="#fff4d8"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#finale-path" /></animateMotion></circle>
          <circle class="moving-light" r="3" fill="#ffe3a9" opacity=".7"><animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite"><mpath href="#finale-path" /></animateMotion></circle>
        </svg>}
        {!finale && positions.map((p, i) => <button key={spots[i].id} class={`model-pin ${selected === i ? 'active' : ''} ${visited.includes(i) ? 'visited' : ''} ${p.visible ? '' : 'hidden'}`} style={{ left: p.x, top: p.y }} onClick={() => choose(i)} aria-label={`Xem điểm ${i + 1}: ${spots[i].title}`} aria-pressed={selected === i} aria-hidden={!p.visible} tabIndex={p.visible ? 0 : -1} type="button"><span>{String(i + 1).padStart(2, '0')}</span></button>)}
        <div class="stage-bottom"><span class="stage-instruction"><span class="drag-icon">↔</span> KÉO ĐỂ XOAY · CHẠM ĐỂ ĐỌC</span><span>{view === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'} · KHÔNG PHẢI BẢN QUÉT HIỆN VẬT</span></div>
      </section>

      <aside class="story-panel" aria-live="polite">
        <div class="panel-top"><span>{finale ? 'CÂU CHUYỆN KẾT NỐI' : 'CÂU CHUYỆN TỪ CHI TIẾT'}</span><span class="panel-step">{finale ? '05 + 03' : spot ? spot.eyebrow : view === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}</span></div>
        {finale ? <div class="finale-story">
          <span class="section-kicker">TỪ MẶT TRƯỚC ĐẾN MẶT SAU</span>
          <h2>Một bộ đồ.<br /><em>Nhiều bàn tay.</em></h2>
          <p>Năm dấu phía trước nối thành một đường sáng. Ba dấu phía sau tiếp tục câu chuyện về cách mặc và lớp vải thường bị khuất khỏi ảnh chụp chính diện.</p>
          <div class="finale-note"><strong>Điều có nguồn</strong><p>Khăn, áo dài, váy và hai dải thắt được mô tả trong tư liệu về trang phục phụ nữ Chăm. Nghề dệt Mỹ Nghiệp còn được thực hành và phát triển sản phẩm.</p></div>
          <div class="finale-note muted"><strong>Điều cần tìm tiếp</strong><p>Ảnh mặt sau và hồ sơ của chính hiện vật; lời người mặc hoặc người dệt về ý nghĩa của hoa văn trên bộ đồ này.</p></div>
          <button class="text-button" type="button" onClick={() => { setFinale(false); showView('back'); }}>Xem ba điểm mặt sau →</button>
        </div> : spot ? <div class="spot-story" key={spot.id}>
          <span class="section-kicker">{spot.eyebrow} · {spot.side === 'front' ? 'ẢNH HIỆN VẬT' : 'MÔ HÌNH DIỄN GIẢI'}</span>
          <h2>{spot.title}<span class="title-dot">.</span></h2>
          <p class="spot-intro">{spot.story}</p>
          {spot.crop ? <div class="evidence-card"><div class="photo-wrap">{!imageFailed ? <img src={museumSource.image} alt={`Ảnh hiện vật trang phục Chăm, cắt vùng ${spot.title.toLowerCase()}`} style={{ objectPosition: spot.crop }} onError={() => setImageFailed(true)} /> : <div class="photo-fallback">Không tải được ảnh hiện vật.<br /><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a></div>}<span class="photo-label">CẮT TỪ CÙNG MỘT ẢNH HIỆN VẬT</span></div><div class="evidence-caption"><strong>{museumSource.title}</strong><p>{museumSource.detail}</p><span>{museumSource.credit}</span><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Xem ảnh gốc ↗</a></div></div> : <div class="back-evidence"><span>GIỚI HẠN TƯ LIỆU</span><strong>Chưa có ảnh mặt sau của cùng hiện vật.</strong><p>Phần bạn đang xem là mô hình diễn giải. Không dùng ảnh mặt trước để chứng minh cấu tạo phía sau.</p></div>}
          <div class="meaning"><span>Ý NGHĨA & VAI TRÒ</span><p>{spot.meaning}</p></div>
          <div class="insight"><span>VÌ SAO CÒN ĐƯỢC GÌN GIỮ?</span><p>{spot.whyItLasts}</p></div>
          <div class="source-limit"><span>ĐIỀU CHƯA BIẾT</span><p>{spot.boundary}</p></div>
          <div class="spot-source">Đọc nguồn: <a href={spot.source.url} target="_blank" rel="noopener noreferrer">{spot.source.title} ↗</a><a href={craftSource.url} target="_blank" rel="noopener noreferrer">{craftSource.title} ↗</a></div>
        </div> : <div class="welcome-story">
          <span class="section-kicker">CHỌN MỘT ĐIỂM ĐỂ BẮT ĐẦU</span>
          <h2>{view === 'front' ? <>Nhìn gần hơn,<br /><em>hiểu rõ hơn.</em></> : <>Câu chuyện<br /><em>tiếp ở mặt sau.</em></>}</h2>
          <p>{view === 'front' ? 'Chọn một điểm trên áo hoặc trong bản đồ bên trái. Mô hình sẽ xoay, tiến gần; câu chuyện và ảnh hiện vật xuất hiện ở đây.' : 'Mặt sau không phải khoảng trống. Hãy chọn dải vải, lưng áo hoặc lớp váy để đọc vai trò của chúng và xem giới hạn tư liệu.'}</p>
          <div class="welcome-steps"><span>01 <i /> CHỌN CHI TIẾT</span><span>02 <i /> XEM MÔ HÌNH TIẾN GẦN</span><span>03 <i /> ĐỌC CÂU CHUYỆN & NGUỒN</span></div>
          <div class="welcome-source"><span>NGUYÊN TẮC KỂ CHUYỆN</span><strong>Ý nghĩa có nguồn, phần thiếu được nói rõ.</strong><p>Ảnh bảo tàng chỉ cho thấy mặt trước. Mặt sau trong 3D là diễn giải để khám phá, chưa phải bản phục dựng chính xác.</p></div>
        </div>}
        <div class="panel-footer"><span>{selected === null ? 'CHỌN ĐIỂM TRÊN BẢN ĐỒ' : `${String(selected + 1).padStart(2, '0')} / ${String(spots.length).padStart(2, '0')} · ${spot?.side === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}`}</span>{visited.length >= frontCount && !finale && <button class="finish-button" onClick={showFinale} type="button">Nối câu chuyện <span>↗</span></button>}</div>
      </aside>
    </main>
    <footer class="site-footer"><span>CHẠM BẢN — MÔ HÌNH 3D MINH HỌA</span><span>NGUỒN: <a href={museumSource.url} target="_blank" rel="noopener noreferrer">ẢNH BẢO TÀNG</a> · <a href={costumeSource.url} target="_blank" rel="noopener noreferrer">TRANG PHỤC CHĂM</a> · <a href={craftSource.url} target="_blank" rel="noopener noreferrer">NGHỀ DỆT MỸ NGHIỆP</a></span></footer>
  </div>;
}

render(<App />, document.getElementById('app')!);
