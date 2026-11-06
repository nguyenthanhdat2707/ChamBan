import { useEffect, useRef, useState } from 'preact/hooks';
import { GarmentScene, type PinPosition } from './GarmentScene';
import { Reflection } from './Reflection';
import { costumeSource, craftSource, katePhoto, museumSource, spots } from './content';
import { chamChapters } from './chamStory';

export function FinaleExperience({ onBack, onNext, read = [], onChooseSpot }: { onBack: () => void; onNext?: () => void; read?: readonly number[]; onChooseSpot?: (index: number) => void }) {
  const backButton = useRef<HTMLButtonElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<PinPosition[]>([]);
  const [size, setSize] = useState({ width: 1, height: 1 });
  const frontChapterIndices = chamChapters.map(chapter => spots.findIndex(spot => spot.id === chapter.spotId)).filter(index => index >= 0 && spots[index].side === 'front');
  const frontPoints = frontChapterIndices.flatMap(index => positions[index]?.visible ? [{ ...positions[index], index }] : []);
  const path = frontPoints.length === frontChapterIndices.length ? `M ${frontPoints.map(point => `${point.x} ${point.y}`).join(' L ')}` : '';

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    const observer = new ResizeObserver(() => setSize({ width: visual.clientWidth, height: visual.clientHeight }));
    observer.observe(visual);
    setSize({ width: visual.clientWidth, height: visual.clientHeight });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = document.querySelectorAll<HTMLElement>('.site-header, .experience, .site-footer');
    const previousOverflow = document.body.style.overflow;
    background.forEach(element => element.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    backButton.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onBack(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      background.forEach(element => element.removeAttribute('inert'));
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onBack]);

  return <section class="finale-screen" role="dialog" aria-modal="true" aria-label="Nối câu chuyện trang phục Chăm">
    <header class="finale-header"><span>CHẠM BẢN / ĐIỀU CÒN Ở LẠI</span><button ref={backButton} type="button" onClick={onBack}>← TRỞ VỀ HÀNH TRÌNH</button></header>
    <div class="finale-content">
      <div class="finale-visual" ref={visualRef}>
        <div class="finale-model-label"><span>{chamChapters.length} ĐIỂM / MỘT BỘ TRANG PHỤC</span><strong>Nhìn lại toàn cảnh.</strong></div>
        <GarmentScene selected={null} view="front" focusVersion={0} eraValue={0} onPositions={setPositions} />
        {path && <svg class="finale-thread" viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden="true">
          <path id="connected-spots" d={path} fill="none" stroke="#f4d49b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          {frontPoints.map((point, order) => <g key={point.index} class="finale-point" style={`animation-delay:${order * .19}s`}><circle cx={point.x} cy={point.y} r="20" fill="#f0c47b" opacity=".18"/><circle cx={point.x} cy={point.y} r="13" fill="#f4d69c"/><text x={point.x} y={point.y + 3} text-anchor="middle">{order + 1}</text></g>)}
          <circle class="finale-moving-light" r="5" fill="#fff8d8"><animateMotion dur="4.5s" repeatCount="indefinite"><mpath href="#connected-spots" /></animateMotion></circle>
        </svg>}
        <div class="finale-visual-caption">MÔ HÌNH 3D MINH HỌA · ĐƯỜNG NỐI LÀ CÁCH KỂ CHUYỆN</div>
      </div>
      <div class="finale-reading">
        <span class="section-kicker">{chamChapters.length} CÂU HỎI / MỘT CÂU CHUYỆN</span>
        <h1>Chiếc áo có hình.<br />Câu chuyện cần <em>người.</em></h1>
        <div class="finale-connection-map"><strong>Đường nối năm điểm</strong><p>Đã đọc sâu {read.filter(index => chamChapters.some(chapter => spots[index]?.id === chapter.spotId)).length}/{chamChapters.length} điểm. Chọn một điểm để xem lại nguồn; đường sáng trên mô hình nối bốn điểm mặt trước, còn điểm thứ năm ở mặt sau.</p><ol>{chamChapters.map((chapter, order) => { const index = spots.findIndex(spot => spot.id === chapter.spotId); return <li key={chapter.spotId}><button type="button" onClick={() => onChooseSpot?.(index)} disabled={!onChooseSpot}><small>{String(order + 1).padStart(2, '0')}</small><span>{chapter.title}</span><em>{read.includes(index) ? 'Đã đọc ✓' : 'Xem điểm ↗'}</em></button></li>; })}</ol></div>
        <p class="finale-lead">Bạn trở lại tấm chú giải đã kẻ ở đầu câu chuyện. Dòng “Nhìn thấy” có khăn, áo, hai dải thắt và lớp vải dưới gấu. Dòng “Tư liệu cho biết” có tên talei kabak, cách phối áo dài với váy và thực hành dệt, mặc trang phục còn tiếp diễn. Dòng “Còn phải hỏi” giữ tên người làm, người mặc và ảnh mặt sau của chính bộ đồ này. Đường sáng nối các điểm, nhưng không lấp chỗ trống ấy. Tấm chú giải giờ đầy hơn và cũng trung thực hơn.</p>
        <div class="finale-evidence"><figure><img src={museumSource.image} alt="Hiện vật trang phục Chăm ở bảo tàng"/><figcaption>HIỆN VẬT · ẢNH 2014 · <a href={museumSource.url} target="_blank" rel="noopener noreferrer">NGUỒN ↗</a></figcaption></figure><figure><img src={katePhoto.image} alt="Trang phục biểu diễn tại lễ Katê năm 2020"/><figcaption>KATÊ · ẢNH 2020 · <a href={katePhoto.url} target="_blank" rel="noopener noreferrer">NGUỒN ↗</a></figcaption></figure></div>
        <div class="finale-link-grid"><div><span>01 / THAY ĐỔI</span><p>Nguồn mô tả màu áo dự Katê đa dạng hơn; làng dệt Mỹ Nghiệp bổ sung mô típ mới.</p></div><div><span>02 / TIẾP NỐI</span><p>Áo, váy và dải thắt vẫn hiện diện trong mô tả về trang phục lễ hội. Kỹ thuật và cách mặc còn được thực hành.</p></div><div><span>03 / KHOẢNG TRỐNG</span><p>Ta chưa biết người làm chiếc áo bảo tàng này, ảnh mặt sau, hay lời kể của chính người mặc.</p></div></div>
        <div class="finale-thought"><span>GÓC NHÌN CỦA CHẠM BẢN</span><p>Giữ bản sắc bắt đầu bằng việc gọi đúng điều đã biết, không lấp chỗ trống bằng tưởng tượng, và dành chỗ cho người đang thực hành văn hóa tự kể câu chuyện của họ.</p></div>
        <div class="finale-practitioners"><span>NGƯỜI GIỮ NGHỀ ĐANG HIỆN DIỆN</span><p>Theo bài viết về Mỹ Nghiệp, nghệ nhân Thuận Thị Trào kể nghề dệt được truyền trong gia đình qua các thế hệ; nghệ nhân Kiều Thị Mỹ Thuận nhấn mạnh kỹ thuật và thời gian luyện tập để dệt hoa văn cổ. Đây là lời ghi nhận về làng dệt, chưa phải lời kể của người làm bộ áo bảo tàng. <a href={craftSource.url} target="_blank" rel="noopener noreferrer">Đọc bài gốc ↗</a></p></div>
        <Reflection spotId="journey-kate" prompt="Nếu được trò chuyện với một người đang mặc hoặc dệt trang phục Chăm hôm nay, bạn sẽ hỏi gì để hiểu điều họ muốn trao lại?" />
        <div class="finale-next"><strong>Muốn đi xa hơn một màn hình?</strong><p>Đọc nguồn gốc ảnh, tìm hiểu nghề dệt đang tiếp diễn và ghi lại câu hỏi bạn muốn hỏi người mặc hoặc người dệt. Phần kết nối trực tiếp với cộng đồng cần tư liệu và sự đồng ý của họ trước khi mở.</p><div><a href={museumSource.url} target="_blank" rel="noopener noreferrer">Ảnh hiện vật ↗</a><a href={katePhoto.url} target="_blank" rel="noopener noreferrer">Ảnh Katê 2020 ↗</a><a href={craftSource.url} target="_blank" rel="noopener noreferrer">Nghề dệt Mỹ Nghiệp ↗</a><a href={costumeSource.url} target="_blank" rel="noopener noreferrer">Trang phục Katê ↗</a></div></div>
        <p class="finale-credit">Ảnh Katê: {katePhoto.credit}. <a href={katePhoto.license} target="_blank" rel="noopener noreferrer">Giấy phép CC BY-SA 4.0 ↗</a></p>
        {onNext && <button class="finale-next-scene" type="button" onClick={onNext}>Tiếp chương Chăm: phù điêu Apsara →</button>}
      </div>
    </div>
  </section>;
}
