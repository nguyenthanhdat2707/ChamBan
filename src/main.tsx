import { render } from 'preact';
import { useState } from 'preact/hooks';
import { GarmentScene, type PinPosition } from './GarmentScene';
import { craftSource, museumSource, spots } from './content';
import './style.css';

function App() {
  const [selected, setSelected] = useState<number | null>(null);
  const [visited, setVisited] = useState<number[]>([]);
  const [positions, setPositions] = useState<PinPosition[]>([]);
  const [finale, setFinale] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const spot = selected === null ? null : spots[selected];
  const choose = (index: number) => {
    setSelected(index);
    setFinale(false);
    setVisited(current => current.includes(index) ? current : [...current, index]);
  };
  const linePoints = positions.length === spots.length
    ? [...positions, positions[0]].map(({ x, y }) => `${x},${y}`).join(' ')
    : '';

  return <div class="app-shell">
    <header class="site-header">
      <a class="brand" href="#main" aria-label="Chạm Bản, về đầu trang"><span class="brand-mark">✳</span><span>Chạm Bản</span></a>
      <div class="header-center"><span class="header-line" />TRẢI NGHIỆM TƯƠNG TÁC · 01 / 04</div>
      <span class="header-tag">BẢN THỬ · MÁY TÍNH</span>
    </header>

    <main id="main" class="experience">
      <aside class="left-rail">
        <div class="rail-top"><span class="rail-index">01</span><span class="rail-label">HÀNH TRÌNH ĐẦU TIÊN</span></div>
        <div class="rail-copy">
          <span class="eyebrow">DI SẢN · GÓC NHÌN</span>
          <h1>Chạm vào<br /><em>câu chuyện.</em></h1>
          <p>Một bộ trang phục Chăm, năm điểm để nhìn gần hơn. Xoay mô hình và đối chiếu với ảnh hiện vật.</p>
        </div>
        <div class="rail-bottom">
          <div class="rail-ornament" aria-hidden="true">✺</div>
          <p>Mỗi chi tiết mở ra một câu hỏi.<br />Tư liệu cho biết đến đâu, câu chuyện kể đến đó.</p>
          <span>CHẠM BẢN / THỬ NGHIỆM 3D</span>
        </div>
      </aside>

      <section class="stage" aria-label="Khám phá mô hình trang phục">
        <div class="stage-glow" aria-hidden="true" />
        <div class="stage-rings" aria-hidden="true" />
        <div class="stage-top">
          <span><i class="live-dot" />TRANG PHỤC CHĂM · NINH THUẬN</span>
          <span class="stage-counter">{String(visited.length).padStart(2, '0')} / 05 ĐIỂM ĐÃ XEM</span>
        </div>
        <GarmentScene onPositions={setPositions} selected={selected} />
        {finale && positions.length === spots.length && <svg class="finale-lines" viewBox={`0 0 ${Math.max(1, document.querySelector('.stage')?.clientWidth ?? 1)} ${Math.max(1, document.querySelector('.stage')?.clientHeight ?? 1)}`} preserveAspectRatio="none" aria-hidden="true">
          <polyline points={linePoints} fill="none" stroke="rgba(255,220,147,.18)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
          <polyline points={linePoints} fill="none" stroke="#f6d695" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          {positions.map((p, i) => <g key={i}>
            <circle cx={p.x} cy={p.y} r="18" fill="none" stroke="#f6d695" opacity=".55" class="pulse-ring" style={`animation-delay: ${i * .22}s`} />
            <circle cx={p.x} cy={p.y} r="4" fill="#fff4d8" />
          </g>)}
          <path id="finale-path" d={`M ${positions.map(p => `${p.x} ${p.y}`).join(' L ')} Z`} fill="none" stroke="none" />
          <circle class="moving-light" r="5" fill="#fff4d8"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#finale-path" /></animateMotion></circle>
          <circle class="moving-light" r="3" fill="#ffe3a9" opacity=".7"><animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite"><mpath href="#finale-path" /></animateMotion></circle>
        </svg>}
        {!finale && positions.map((p, i) => <button
          key={spots[i].id}
          class={`model-pin ${selected === i ? 'active' : ''} ${visited.includes(i) ? 'visited' : ''}`}
          style={{ left: p.x, top: p.y }}
          onClick={() => choose(i)}
          aria-label={`Xem điểm ${i + 1}: ${spots[i].title}`}
          aria-pressed={selected === i}
          type="button"
        ><span>{String(i + 1).padStart(2, '0')}</span></button>)}
        <div class="stage-bottom">
          <span class="stage-instruction"><span class="drag-icon">↔</span> KÉO ĐỂ XOAY MÔ HÌNH</span>
          <span>MÔ HÌNH MINH HỌA · KHÔNG PHẢI BẢN QUÉT 3D</span>
        </div>
      </section>

      <aside class="story-panel" aria-live="polite">
        <div class="panel-top"><span>NĂM DẤU VẾT</span><span class="panel-step">{finale ? 'KẾT NỐI' : spot ? spot.eyebrow : 'CHỌN MỘT ĐIỂM'}</span></div>
        {finale ? <div class="finale-story">
          <span class="section-kicker">05 / 05 · KHI CÁC ĐIỂM GẶP NHAU</span>
          <h2>Một vật thể.<br /><em>Nhiều lớp kể.</em></h2>
          <p>Đường sáng nối năm điều bạn vừa xem trên cùng một hiện vật. Những vòng tròn chuyển động nhắc rằng câu chuyện tiếp tục khi ta đặt câu hỏi và tìm thêm nguồn.</p>
          <div class="finale-note"><strong>Điều đã được ghi nhận</strong><p>Ảnh bảo tàng cho thấy bộ trang phục. Tư liệu năm 2023 ghi nhận nghề dệt Mỹ Nghiệp còn được thực hành và phát triển sản phẩm.</p></div>
          <div class="finale-note muted"><strong>Điều còn bỏ ngỏ</strong><p>Hai nguồn chưa chứng minh một đường thay đổi trực tiếp của chính bộ trang phục này.</p></div>
          <button class="text-button" onClick={() => setFinale(false)}>← Trở lại năm điểm</button>
        </div> : spot ? <div class="spot-story" key={spot.id}>
          <span class="section-kicker">{spot.eyebrow}</span>
          <h2>{spot.title}<span class="title-dot">.</span></h2>
          <p class="spot-intro">{spot.observation}</p>
          <div class="evidence-card">
            <div class="photo-wrap">
              {!imageFailed ? <img src={museumSource.image} alt={`Ảnh hiện vật trang phục Chăm, cắt vùng ${spot.title.toLowerCase()}`} style={{ objectPosition: spot.crop }} onError={() => setImageFailed(true)} /> : <div class="photo-fallback">Không tải được ảnh từ Wikimedia Commons.<br /><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Mở ảnh nguồn ↗</a></div>}
              <span class="photo-label">ẢNH HIỆN VẬT · CẮT CHI TIẾT</span>
            </div>
            <div class="evidence-caption"><strong>{museumSource.title}</strong><p>{museumSource.detail}</p><span>{museumSource.credit}</span><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Xem ảnh gốc và giấy phép ↗</a></div>
          </div>
          <div class="insight"><span>TƯ LIỆU LIÊN QUAN</span><p>{spot.context}</p></div>
          <div class="source-limit"><span>CHƯA THỂ KẾT LUẬN</span><p>{spot.limit}</p></div>
        </div> : <div class="welcome-story">
          <span class="section-kicker">BẮT ĐẦU TỪ MỘT CHI TIẾT</span>
          <h2>Nhìn gần hơn,<br /><em>hiểu rõ hơn.</em></h2>
          <p>Chạm vào một trong năm điểm sáng trên mô hình. Ảnh hiện vật sẽ xuất hiện ngay bên cạnh điều bạn đang khám phá.</p>
          <div class="welcome-steps"><span>01 <i /> XOAY MÔ HÌNH</span><span>02 <i /> CHẠM ĐIỂM SÁNG</span><span>03 <i /> ĐỐI CHIẾU ẢNH THẬT</span></div>
          <div class="welcome-source"><span>TƯ LIỆU ĐƯỢC DÙNG</span><strong>Ảnh hiện vật và lời kể về nghề dệt</strong><p>Hai nguồn nói về hai đối tượng khác nhau; chúng được đặt cạnh nhau để gợi câu hỏi, không để khẳng định bộ áo đã thay đổi.</p></div>
        </div>}
        <div class="panel-footer">
          <nav class="spot-navigation" aria-label="Chọn một trong năm điểm">
            {spots.map((item, i) => <button class={`${selected === i && !finale ? 'active' : ''} ${visited.includes(i) ? 'visited' : ''}`} onClick={() => choose(i)} title={item.title} aria-label={`Điểm ${i + 1}: ${item.title}`} type="button">{i + 1}</button>)}
          </nav>
          {visited.length === spots.length && <button class="finish-button" onClick={() => { setSelected(null); setFinale(true); }} type="button">Nối 5 điểm <span>↗</span></button>}
        </div>
      </aside>
    </main>

    <footer class="site-footer">
      <span>CHẠM BẢN — BẢN THỬ HÀNH TRÌNH CHĂM</span>
      <span>ẢNH: <a href={museumSource.url} target="_blank" rel="noopener noreferrer">WIKIMEDIA COMMONS</a> · NGHỀ DỆT: <a href={craftSource.url} target="_blank" rel="noopener noreferrer">BÁO VĂN HÓA, 2023</a></span>
    </footer>
  </div>;
}

render(<App />, document.getElementById('app')!);
