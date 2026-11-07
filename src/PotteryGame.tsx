import { useEffect, useRef, useState } from 'preact/hooks';
import './pottery-lab-flow.css';

const videoId = 'KMkqMxA6sHg';
const filmUrl = `https://www.youtube.com/watch?v=${videoId}`;
const sourceUrl = 'https://ich.unesco.org/en/video/62330';
type Clip = { title: string; start: number; end: number; watch: string; question: string; choices: { label: string; reply: string }[]; fact: string; limit: string };
// Mốc giây đã đối chiếu với hình ảnh trong phim 9:47 trên kênh YouTube của UNESCO.
const clips: Clip[] = [
  { title: 'Chuẩn bị đất', start: 164, end: 181, watch: 'Nhìn cách người làm trộn và nhồi đất trước khi tạo dáng.', question: 'Bạn muốn nhìn kỹ điều gì khi chuẩn bị đất?',
    choices: [{ label: 'Các động tác với đất', reply: 'Cảnh phim cho thấy người làm chuẩn bị vật liệu bằng tay và chân trước khi nặn.' }, { label: 'Vì sao chưa tạo dáng ngay?', reply: 'Đất được chuẩn bị trước khi tạo hình. Phim không đủ để xác định tỉ lệ pha hoặc cách người làm kiểm tra độ dẻo.' }],
    fact: 'UNESCO ghi đất sét, cát và nước là nguyên liệu địa phương; kỹ năng xử lý đất được truyền qua thực hành.', limit: 'Đoạn phim không đủ để học tỉ lệ pha hoặc kiểm tra độ dẻo của đất thật.' },
  { title: 'Tạo dáng', start: 190, end: 225, watch: 'Theo dõi vị trí cơ thể và bàn tay khi chiếc lu dần có thành, vai và miệng.', question: 'Bạn muốn theo dõi phần nào của chuyển động?',
    choices: [{ label: 'Vị trí người làm', reply: 'Người làm di chuyển quanh khối đất trong lúc tạo dáng. UNESCO ghi nhận kỹ thuật này không dùng bàn xoay.' }, { label: 'Bàn tay và thành gốm', reply: 'Bàn tay liên tục nâng, chỉnh và làm nhẵn thành gốm; đoạn ngắn không thể truyền hết cảm giác lực tay.' }],
    fact: 'Theo hồ sơ UNESCO, phụ nữ Chăm tạo dáng gốm bằng cách đi quanh sản phẩm thay cho bàn xoay.', limit: 'Một đoạn phim ngắn chỉ cho thấy một phần nhịp tay và kinh nghiệm giữ thành gốm.' },
  { title: 'Tạo dấu', start: 228, end: 240, watch: 'Nhìn vật chạm vào thân gốm và những dấu lặp lại sau mỗi lần chạm.', question: 'Bạn muốn đọc gì về những dấu vừa xuất hiện?',
    choices: [{ label: 'Người làm tạo dấu thế nào?', reply: 'Cảnh phim cho thấy dụng cụ được ấn từng lần lên đất còn mềm, tạo một hàng dấu lặp lại.' }, { label: 'Những dấu này có ý nghĩa gì?', reply: 'Phim không ghi lời người làm giải thích ý nghĩa riêng của hàng dấu này. Chưa thể gán nó với một ký ức hay nghi lễ cụ thể.' }],
    fact: 'Tư liệu về nghề gốm Chăm ghi nhận người làm dùng các dụng cụ và vật liệu tự nhiên để tạo hoa văn trên đất chưa nung.', limit: 'Hàng dấu trong phim khác dải sóng trên mô hình 3D của Chạm Bản; không thể coi là cùng một mô típ.' },
  { title: 'Nung ngoài trời', start: 270, end: 299, watch: 'Quan sát cách những chiếc gốm được xếp cùng nhiên liệu và lúc lửa bắt đầu cháy.', question: 'Bạn muốn quan sát điều gì ở nơi nung?',
    choices: [{ label: 'Cách xếp những chiếc gốm', reply: 'Cảnh phim cho thấy nhiều sản phẩm được xếp cùng nhau trước khi đốt ngoài trời.' }, { label: 'Nhiên liệu quanh gốm', reply: 'Củi và rơm xuất hiện trong cảnh; UNESCO cũng mô tả cách nung ngoài trời bằng những vật liệu này.' }],
    fact: 'UNESCO mô tả gốm Chăm không tráng men và được nung ngoài trời bằng củi và rơm.', limit: 'Đoạn phim không phải hướng dẫn an toàn hoặc công thức nung. Màu mỗi sản phẩm chịu nhiều yếu tố không thể học qua một cảnh ngắn.' },
];
type Player = { cueVideoById: (arg: { videoId: string; startSeconds: number; endSeconds: number }) => void; loadVideoById: (arg: { videoId: string; startSeconds: number; endSeconds: number }) => void; destroy: () => void };
type VideoWindow = Window & { YT?: { Player: new (node: HTMLElement, options: Record<string, unknown>) => Player }; onYouTubeIframeAPIReady?: () => void };
const segment = (clip: Clip) => ({ videoId, startSeconds: clip.start, endSeconds: clip.end });

export function PotteryGame({ onWeaving, onPottery }: { onWeaving: () => void; onPottery: () => void }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [loadTimedOut, setLoadTimedOut] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const [complete, setComplete] = useState(false);
  const mount = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const clip = clips[index];
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const videoWindow = window as VideoWindow;
    let disposed = false;
    const initialize = () => {
      if (disposed || !videoWindow.YT || player.current) return;
      player.current = new videoWindow.YT.Player(host, {
        videoId, width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com',
        playerVars: { start: clips[0].start, end: clips[0].end, rel: 0, playsinline: 1, origin: window.location.origin },
        events: { onReady: () => { if (!disposed) setReady(true); }, onStateChange: (event: { data: number }) => { if (!disposed && event.data === 0) setEnded(true); }, onError: () => { if (!disposed) setLoadTimedOut(true); } },
      });
    };
    const previous = videoWindow.onYouTubeIframeAPIReady;
    videoWindow.onYouTubeIframeAPIReady = () => { previous?.(); initialize(); };
    if (videoWindow.YT) initialize();
    else if (!document.querySelector('script[data-pottery-youtube]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.dataset.potteryYoutube = 'true';
      document.head.appendChild(script);
    }
    const timeout = window.setTimeout(() => { if (!disposed) setLoadTimedOut(true); }, 7000);
    return () => { disposed = true; window.clearTimeout(timeout); videoWindow.onYouTubeIframeAPIReady = previous; player.current?.destroy(); player.current = null; };
  }, []);
  const play = () => { if (!player.current) return; setComplete(false); setStarted(true); setEnded(false); setReadOnly(false); setAnswer(null); player.current.loadVideoById(segment(clip)); };
  const reveal = () => { setStarted(true); setEnded(true); setReadOnly(true); };
  const next = () => {
    if (!ended) return;
    if (index >= clips.length - 1) { setComplete(true); return; }
    const nextIndex = index + 1;
    setIndex(nextIndex); setStarted(false); setEnded(false); setReadOnly(false); setAnswer(null);
    player.current?.cueVideoById(segment(clips[nextIndex]));
  };
  const restart = () => { setComplete(false); setIndex(0); setStarted(false); setEnded(false); setReadOnly(false); setAnswer(null); player.current?.cueVideoById(segment(clips[0])); };
  return <main class="laboratory-game pottery-film-lab">
    <header class="pottery-game-header"><div><span>CHẠM BẢN / LABORATORY · GỐM CHĂM</span><h1>Theo tay người làm gốm</h1><p>Bốn trích đoạn từ phim tư liệu, mỗi đoạn dừng lại để bạn quan sát một công đoạn và mở thêm điều đã biết.</p></div><div class="pottery-game-switch"><button type="button" aria-current="page">Làm gốm</button><button type="button" onClick={onWeaving}>Sang bàn dệt ↗</button></div></header>
    <div class="pottery-game-steps" aria-label="Bốn trích đoạn làm gốm">{clips.map((item, step) => <div key={item.title} class={step === index ? 'current' : step < index ? 'done' : ''}><small>{String(step + 1).padStart(2, '0')}</small><span>{item.title}</span>{step < index && <b aria-label="Đã xem">✓</b>}</div>)}</div>
    <div class="pottery-game-layout">
      <section class="pottery-game-stage pottery-film-stage" aria-label={`Trích đoạn ${index + 1}: ${clip.title}`}>
        <div class="pottery-film-player" ref={mount} />
        {!started && <div class="pottery-film-curtain"><span>PHIM TƯ LIỆU · {String(index + 1).padStart(2, '0')} / 04</span><h2>{clip.title}</h2><p>{clip.watch}</p>{ready ? <button type="button" onClick={play}>Xem trích đoạn ▶</button> : loadTimedOut ? <><p>Trình phát nhúng chưa mở được trong cửa sổ này.</p><a class="pottery-film-open" href={`${filmUrl}&t=${clip.start}s`} target="_blank" rel="noopener noreferrer">Mở phim gốc từ mốc {Math.floor(clip.start / 60)}:{String(clip.start % 60).padStart(2, '0')} ↗</a><button type="button" onClick={reveal}>Đọc tư liệu và tiếp tục</button></> : <button type="button" disabled>Đang chuẩn bị phim… ▶</button>}<small>{clip.end - clip.start} giây trong bản xem nhúng; lối mở phim gốc không tự dừng ở cuối đoạn</small></div>}
        {ended && <div class="pottery-film-pause" role="region" aria-label={complete ? 'Kết thúc hành trình gốm' : 'Điểm dừng tương tác'}>
          {complete ? <>
            <span>KẾT THÚC · 4 CÔNG ĐOẠN</span>
            <h2>Từ đất đến chiếc gốm</h2>
            <p>Bạn đã đi qua chuẩn bị đất, tạo dáng, tạo dấu và nung ngoài trời. Phim và bản chữ chỉ cho thấy một phần công việc; chúng chưa thay thế trải nghiệm học cùng người làm.</p>
            <div class="pottery-film-flow-actions"><button class="pottery-film-continue" type="button" onClick={onPottery}>Đến câu chuyện chiếc lu →</button><button type="button" onClick={restart}>Xem lại từ đầu ↺</button><button type="button" onClick={onWeaving}>Sang Lab dệt ↗</button></div>
          </> : <>
            <span>{readOnly ? 'BẢN CHỮ DỰ PHÒNG' : 'PHIM DỪNG · CHỌN ĐIỀU MUỐN KHÁM PHÁ'}</span>
            <h2>{readOnly ? clip.title : clip.question}</h2>
            {readOnly ? <><p>{clip.fact}</p><p>{clip.limit}</p><a class="pottery-film-open" href={filmUrl + '&t=' + clip.start + 's'} target="_blank" rel="noopener noreferrer">Mở phim gốc tại đoạn này ↗</a></> : <>
              <p>Chọn một hướng để xem lời giải thích, hoặc tiếp tục mà không cần trả lời.</p>
              <div class="pottery-film-choices">{clip.choices.map((choice, i) => <button type="button" key={choice.label} class={answer === i ? 'selected' : ''} aria-pressed={answer === i} onClick={() => setAnswer(i)}>{choice.label} →</button>)}</div>
              {answer !== null && <div class="pottery-film-response" role="status"><strong>Điều có thể nhận ra</strong><p>{clip.choices[answer].reply}</p><small>{clip.fact}</small></div>}
            </>}
            <div class="pottery-film-flow-actions"><button type="button" onClick={play} disabled={!ready}>Xem lại đoạn ↺</button><button class="pottery-film-continue" type="button" onClick={next}>{index < clips.length - 1 ? 'Tiếp: ' + clips[index + 1].title + ' →' : 'Xem tổng kết →'}</button></div>
          </>}
        </div>}
      </section>
      <aside class="pottery-game-guide pottery-film-guide" aria-live="polite"><span class="pottery-game-kicker">TRÍCH ĐOẠN {index + 1} / {clips.length}</span><h2>{clip.title}</h2><p class="pottery-game-task">{clip.watch}</p>{(answer !== null || readOnly || complete) && <div class="pottery-game-knowledge"><span>ĐIỀU TƯ LIỆU GHI NHẬN</span><p>{clip.fact}</p><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Nguồn: UNESCO · Nghệ thuật làm gốm của người Chăm ↗</a></div>}{index === 2 && (answer !== null || readOnly) && <div class="pottery-film-context"><span>VỀ Ý NGHĨA HOA VĂN</span><p>Phim cho thấy cách tạo hàng dấu trên đất, nhưng không ghi lời người làm giải thích ý nghĩa riêng của hàng dấu ấy. Chưa thể khẳng định nó dùng để tưởng nhớ một người hay sự kiện.</p><a href="https://www.iias.asia/the-newsletter/article/bau-truc-oldest-extant-pottery-village-vietnam-and-possibly-southeast-asia" target="_blank" rel="noopener noreferrer">Đọc thêm về kỹ thuật tạo hoa văn ↗</a></div>}<p class="pottery-film-boundary"><strong>Giới hạn:</strong> {clip.limit}</p><div class="pottery-game-actions"><button type="button" onClick={restart}>Bắt đầu lại từ đoạn đầu</button></div><p class="pottery-film-credit">Trích từ phim <a href={filmUrl} target="_blank" rel="noopener noreferrer">Art of pottery-making of Chăm people ↗</a> · © Vietnam National Sub-Institute of Culture and Arts Studies in Ho Chi Minh City, 2018. Phát bằng trình xem gốc; không lưu bản sao phim trên website.</p>{!ready && <p class="pottery-film-alternative">Nếu phim không tải được, <button type="button" onClick={reveal}>đọc nội dung và tiếp tục</button> hoặc <a href={filmUrl} target="_blank" rel="noopener noreferrer">mở phim gốc ↗</a>.</p>}</aside>
    </div>
  </main>;
}
