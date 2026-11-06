import { useRef, useState } from 'preact/hooks';

type Point = { x: number; y: number };
const clamp = (value: number) => Math.max(0, Math.min(1, value));

function PotteryTrial() {
  const [points, setPoints] = useState<Point[]>([]);
  const [drawing, setDrawing] = useState(false);
  const strip = useRef<SVGSVGElement>(null);
  const addPoint = (event: PointerEvent) => {
    const bounds = strip.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = clamp((event.clientX - bounds.left) / bounds.width);
    const y = clamp((event.clientY - bounds.top) / bounds.height);
    setPoints(current => [...current, { x, y }]);
  };
  const path = points.map((point, index) => `${index ? 'L' : 'M'} ${point.x * 560} ${point.y * 130}`).join(' ');
  const vesselPath = points.map((point, index) => `${index ? 'L' : 'M'} ${114 + point.x * 212} ${145 + point.y * 50}`).join(' ');
  const finished = points.length > 6;
  return <div class="lab-workbench">
    <div class="lab-instruction"><small>THỬ 01 / GỐM</small><h2>Để lại một đường trên đất</h2><p>Đặt tay lên dải đất và kéo một nét từ trái sang phải. Bạn đang thử cảm giác giữ nhịp của một đường trang trí; đây không phải thao tác nghề được mô phỏng chính xác.</p></div>
    <div class="lab-pottery-preview" aria-hidden="true"><svg viewBox="0 0 440 360" role="img"><defs><linearGradient id="lab-clay" x1="0" x2="1"><stop stop-color="#a94f35"/><stop offset=".5" stop-color="#d99666"/><stop offset="1" stop-color="#8e442f"/></linearGradient><clipPath id="lab-vessel"><path d="M151 42 Q220 57 289 42 L275 86 Q326 117 328 205 Q333 301 264 327 Q220 348 176 327 Q107 301 112 205 Q114 117 165 86 Z"/></clipPath></defs><ellipse cx="220" cy="42" rx="69" ry="12" fill="#5d3428"/><path d="M151 42 Q220 57 289 42 L275 86 Q326 117 328 205 Q333 301 264 327 Q220 348 176 327 Q107 301 112 205 Q114 117 165 86 Z" fill="url(#lab-clay)" stroke="#783c2d" stroke-width="3"/><ellipse cx="220" cy="42" rx="56" ry="7" fill="#6e4130"/><g clip-path="url(#lab-vessel)" opacity={finished ? .92 : .3}><path d="M100 145 Q150 135 220 147 T340 145" fill="none" stroke="#743826" stroke-width="3"/><path d="M100 195 Q150 184 220 196 T340 195" fill="none" stroke="#743826" stroke-width="3"/>{finished && <path d={vesselPath} fill="none" stroke="#633225" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>}</g></svg><span>{finished ? 'DẤU THỬ ĐÃ HIỆN TRÊN LU MINH HỌA' : 'LU MINH HỌA / ĐANG CHỜ MỘT DẤU'}</span></div>
    <div class="lab-strip"><span>DẢI ĐẤT ƯỚT / KÉO ĐỂ VẼ</span><svg ref={strip} viewBox="0 0 560 130" onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); setPoints([]); setDrawing(true); addPoint(event); }} onPointerMove={event => { if (drawing) addPoint(event); }} onPointerUp={() => setDrawing(false)} onPointerCancel={() => setDrawing(false)} aria-label="Vùng kéo để thử tạo một đường trang trí trên đất"><rect width="560" height="130" rx="10" fill="#bd7952"/><path d="M12 17 H548 M12 113 H548" stroke="#efc295" opacity=".4" stroke-width="2"/>{points.length > 1 && <path d={path} fill="none" stroke="#713b2e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>}</svg><div class="lab-strip-footer"><span aria-live="polite">{finished ? 'Bạn đã tạo một nét. Trên gốm thật, độ ẩm của đất và dụng cụ sẽ quyết định vết để lại.' : 'Kéo chuột hoặc ngón tay trên dải đất.'}</span><button type="button" onClick={() => setPoints([])}>Làm lại</button></div></div>
  </div>;
}

function WeavingTrial() {
  const [rows, setRows] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [shuttleX, setShuttleX] = useState(0);
  const completed = rows >= 5;
  const advance = () => { setRows(current => Math.min(5, current + 1)); setShuttleX(0); setDragging(false); };
  return <div class="lab-workbench">
    <div class="lab-instruction"><small>THỬ 02 / TRANG PHỤC</small><h2>Một dải vải bắt đầu từ sợi</h2><p>Đưa con thoi từ trái sang phải để thêm từng hàng sợi ngang. Mặt vải dần hiện ra từ hai hướng sợi. Khung này chỉ giải thích nguyên lý đan xen, không sao chép cách dệt dải thắt trên hiện vật.</p></div>
    <div class="lab-loom" aria-label={`${rows} trên 5 hàng sợi đã được thêm`}><div class="lab-loom-frame"><div class="lab-warp">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div><div class="lab-weft">{Array.from({ length: 5 }, (_, index) => <span key={index} class={index < rows ? 'woven' : ''} style={{ top: `${14 + index * 18}%` }} />)}</div></div><div class="lab-shuttle-track" onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); setDragging(true); }} onPointerMove={event => { if (!dragging) return; const bounds = event.currentTarget.getBoundingClientRect(); setShuttleX(clamp((event.clientX - bounds.left) / bounds.width)); }} onPointerUp={() => { if (shuttleX > .72) advance(); else { setShuttleX(0); setDragging(false); } }} onPointerCancel={() => { setDragging(false); setShuttleX(0); }}><span class="lab-shuttle" style={{ left: `${shuttleX * 88}%` }}>◆</span><small>KÉO CON THOI →</small></div><div class="lab-strip-footer"><span aria-live="polite">{completed ? 'Dải thử đã có năm hàng. Một tấm vải thật cần nhiều thao tác và kỹ năng hơn thế.' : `${rows} / 5 hàng sợi ngang`}</span><button type="button" onClick={advance} disabled={completed}>Thêm một hàng bằng phím / chuột</button><button type="button" onClick={() => { setRows(0); setShuttleX(0); }}>Làm lại</button></div></div>
  </div>;
}

export function Laboratory({ onGarment, onPottery, initialTrial = 'pottery' }: { onGarment: () => void; onPottery: () => void; initialTrial?: 'pottery' | 'weaving' }) {
  const [trial, setTrial] = useState<'pottery' | 'weaving'>(initialTrial);
  return <main class="laboratory"><div class="laboratory-heading"><span>CHẠM BẢN / LABORATORY</span><h1>Nhìn người làm.<br /><em>Rồi thử một cử chỉ.</em></h1><p>Đây là góc thực hành của bản thử. Bạn có thể vẽ một đường trên đất hoặc đưa sợi ngang qua khung. Những thao tác ngắn này giúp đặt câu hỏi về nghề; chúng không thay cho học cùng người làm.</p></div><div class="laboratory-tabs" role="group" aria-label="Chọn hoạt động"><button type="button" class={trial === 'pottery' ? 'active' : ''} aria-pressed={trial === 'pottery'} onClick={() => setTrial('pottery')}>01 · Thử tạo dấu trên gốm</button><button type="button" class={trial === 'weaving' ? 'active' : ''} aria-pressed={trial === 'weaving'} onClick={() => setTrial('weaving')}>02 · Thử đưa sợi qua khung</button></div>{trial === 'pottery' ? <PotteryTrial /> : <WeavingTrial />}<p class="laboratory-sources">Thao tác trong Laboratory là minh họa giản lược. Đối chiếu nghề thật: {trial === 'pottery' ? <a href="https://ich.unesco.org/en/USL/art-of-pottery-making-of-chm-people-01574" target="_blank" rel="noopener noreferrer">UNESCO · Nghề gốm Chăm ↗</a> : <a href="https://vietnamnews.vn/video/1638265/weaving-a-culture.html" target="_blank" rel="noopener noreferrer">Việt Nam News · Dệt Mỹ Nghiệp ↗</a>}</p><div class="laboratory-return"><strong>Từ cử chỉ trở lại hiện vật</strong><p>Trên mô hình, mỗi điểm chạm có ảnh, lời giải thích và giới hạn của điều tư liệu cho biết.</p><div><button type="button" onClick={onPottery}>Đến chiếc lu ↗</button><button type="button" onClick={onGarment}>Đến trang phục ↗</button></div></div></main>;
}
