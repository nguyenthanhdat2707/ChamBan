import { useState } from 'preact/hooks';
import { WeavingMiniGame } from './WeavingMiniGame';
import { WeavingFilmSlot, type FilmCommand } from './WeavingFilmSlot';
import { weavingScenes } from './weavingFilmContent';
import './weaving-game.css';

export function WeavingGame({ onPottery, onGarment }: { onPottery: () => void; onGarment: () => void }) {
  const [stage, setStage] = useState<'intro' | 'scene' | 'game' | 'finale'>('intro');
  const [sceneIndex, setSceneIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [knowledge, setKnowledge] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [played, setPlayed] = useState<string[]>([]);
  const [atPause, setAtPause] = useState(false);
  const [resumed, setResumed] = useState(false);
  const [filmReady, setFilmReady] = useState(false);
  const [filmFailed, setFilmFailed] = useState(false);
  const [filmFinished, setFilmFinished] = useState(false);
  const [afterGame, setAfterGame] = useState(false);
  const [rowsCompleted, setRowsCompleted] = useState(0);
  const [filmCommand, setFilmCommand] = useState<FilmCommand>({ id: 0, kind: 'play' });
  const [replayNonce, setReplayNonce] = useState(0);
  const scene = weavingScenes[sceneIndex];
  const clipReady = scene.media.status === 'ready';
  const canExplore = !clipReady || filmFailed || atPause || readOnly || filmFinished;

  const openScene = (index: number, returningFromGame = false) => {
    setSceneIndex(index);
    setChoice(null);
    setKnowledge(false);
    setAtPause(false);
    setResumed(false);
    setFilmFinished(false);
    setFilmFailed(false);
    setFilmReady(false);
    setAfterGame(returningFromGame);
    setFilmCommand({ id: 0, kind: 'play' });
    setReplayNonce(current => current + 1);
    setStage('scene');
  };
  const next = () => sceneIndex === 0 ? openScene(1) : setStage('finale');
  const commandFilm = (kind: FilmCommand['kind']) => setFilmCommand(current => ({ id: current.id + 1, kind }));
  const replay = () => {
    setChoice(null);
    setKnowledge(false);
    setAtPause(false);
    setResumed(false);
    setFilmFinished(false);
    setAfterGame(false);
    if (clipReady && filmReady && !filmFailed) commandFilm('replay');
    else { setFilmFailed(false); setFilmReady(false); setReplayNonce(current => current + 1); }
  };
  const reset = () => { setStage('intro'); setSceneIndex(0); setChoice(null); setKnowledge(false); setReadOnly(false); setPlayed([]); setRowsCompleted(0); setReplayNonce(current => current + 1); };
  const resumeFilm = () => { setResumed(true); commandFilm('resume'); };
  const continueScene = () => {
    if (clipReady && atPause && !resumed && !filmFailed) { resumeFilm(); return; }
    next();
  };
  const choose = (index: number) => { setChoice(index); setKnowledge(true); };

  return <main class="weaving-game weaving-film">
    <header class="weave-header"><div><small>CHẠM BẢN / LABORATORY / DỆT</small><h1>Theo nhịp người dệt</h1><p>Một cảnh phim người thật để quan sát và thử nguyên lý; ba chủ đề đọc mở rộng có nguồn riêng.</p></div><div><button type="button" onClick={onPottery}>Lab gốm ↗</button><button type="button" onClick={reset}>Về mở đầu</button></div></header>
    <nav class="weave-phases weave-film-nav weave-main-nav" aria-label="Luồng chính Laboratory dệt">
      <button type="button" class={stage === 'intro' ? 'active' : ''} onClick={() => setStage('intro')}><small>00</small>Mở đầu</button>
      <button type="button" class={stage === 'scene' && sceneIndex === 1 ? 'active' : ''} onClick={() => openScene(1)}><small>01 · PHIM</small>Quan sát người dệt</button>
      <button type="button" class={stage === 'game' ? 'active' : ''} onClick={() => setStage('game')}><small>02 · THỬ</small>Thử nguyên lý</button>
      <button type="button" class={stage === 'finale' ? 'active' : ''} onClick={() => setStage('finale')}><small>03 · KẾT</small>Đối chiếu</button>
    </nav>
    {stage === 'intro' && <div class="weave-film-layout"><section class="weave-film-stage weave-film-intro"><small>PHIM NGƯỜI DỆT THẬT · VIỆT NAM NEWS</small><h2>Một tấm vải không bắt đầu bằng hoa văn</h2><p>Quan sát tay người dệt bên các sợi căng. Phim sẽ dừng khi máy quay chuyển sang bề mặt vải; lúc ấy bạn có thể nhìn lại hoặc thử một nguyên lý trên sơ đồ.</p><div class="weave-intro-lines" aria-hidden="true">|||||||||||||||||||||</div></section><aside class="weave-guide"><small>MỞ ĐẦU</small><h2>Mỗi chuyển động đang làm gì?</h2><p>Bạn có thể mở thẳng cảnh phim đã chọn. Các chủ đề chưa có phim nằm ở phần tìm hiểu thêm.</p><div class="weave-actions"><button class="primary" type="button" onClick={() => { setReadOnly(false); openScene(1); }}>Xem người dệt →</button><button type="button" onClick={() => { setReadOnly(true); openScene(1); }}>Theo bản chữ →</button></div><a href="https://www.youtube.com/watch?v=_spJfWjjlR8" target="_blank" rel="noopener noreferrer">Xem toàn bộ phim tại Việt Nam News ↗</a><p class="weave-reveal">Phim phát bằng trình nhúng YouTube chính thức. Lab không lưu bản sao hoặc che điều khiển của trình phát.</p></aside></div>}
    {stage === 'scene' && <div class="weave-film-layout">
      <section class="weave-film-stage">
        <div class="weave-stage-head"><span>CẢNH {String(sceneIndex + 1).padStart(2, '0')} / 04 · {clipReady ? 'PHIM VIỆT NAM NEWS' : 'CHỦ ĐỀ ĐỌC'}</span><span>{clipReady ? played.includes(scene.id) ? 'ĐÃ PHÁT PHIM' : 'CHƯA XEM PHIM' : 'CÓ NGUỒN THAM KHẢO'}</span></div>
        {clipReady ? <WeavingFilmSlot key={`${scene.id}-${replayNonce}`} media={scene.media} title={scene.title} command={filmCommand} onReady={setFilmReady} onPlaying={() => setPlayed(current => current.includes(scene.id) ? current : [...current, scene.id])} onPausePoint={() => setAtPause(true)} onFinish={() => setFilmFinished(true)} onFailure={() => setFilmFailed(true)} /> : <div class="weave-reading-stage"><small>ĐỌC VÀ KHÁM PHÁ</small><h2>{scene.title}</h2><p>{scene.readingLead}</p>{sceneIndex === 0 && <div class="weave-reading-diagram" aria-label="Sơ đồ hai hướng sợi trong nguyên lý dệt cơ bản"><div class="weave-reading-warps" aria-hidden="true">|||||||||||||</div><div class="weave-reading-weft" aria-hidden="true" /><span>SƠ ĐỒ NGUYÊN LÝ · KHÔNG PHẢI KHUNG DỆT CHĂM</span></div>}<div class="weave-reading-source"><strong>Đọc tiếp tại nguồn</strong><a href={scene.reference.url} target="_blank" rel="noopener noreferrer">{scene.reference.title} ↗</a><p>Chưa có đoạn phim phù hợp được chọn cho chủ đề này.</p></div></div>}
        <div class="weave-stage-foot"><span>{clipReady ? afterGame ? 'Trở lại người dệt thật sau sơ đồ.' : `Điểm dừng: ${scene.pauseAfter}` : 'Chọn một hướng khám phá hoặc mở tư liệu nguồn.'}</span>{clipReady && !filmFailed && <div class="weave-player-actions">{afterGame && !resumed ? <button type="button" disabled={!filmReady} onClick={resumeFilm}>Xem tiếp người dệt từ 0:17 ▶</button> : resumed || filmFinished ? <span>{filmFinished ? 'ĐÃ XEM PHẦN TIẾP' : 'ĐANG XEM PHẦN TIẾP'}</span> : atPause ? <span>PHIM ĐÃ DỪNG · MỞ HƯỚNG QUAN SÁT</span> : <button type="button" disabled={!filmReady} onClick={() => commandFilm('play')}>Phát đoạn phim ▶</button>}</div>}</div>
      </section>
      <aside class="weave-guide weave-film-guide"><small>{clipReady ? 'ĐIỂM DỪNG' : 'KHÁM PHÁ'} {String(sceneIndex + 1).padStart(2, '0')} / 04</small><h2>{scene.title}</h2><p class="weave-question">{scene.question}</p><p class="weave-muted">{filmFailed ? 'Player chưa phát được tại đây; bản chữ và phim gốc vẫn mở được.' : afterGame && !resumed ? 'Nhìn lại người thật sau khi thử sơ đồ.' : clipReady && !atPause && !filmFinished ? 'Phát phim rồi chờ điểm dừng; bạn cũng có thể đọc hoặc bỏ qua.' : clipReady && atPause ? 'Đã dừng sau cảnh tay thao tác. Chọn điều muốn nhìn kỹ.' : 'Chủ đề này có tư liệu đọc; chọn một hướng để tìm hiểu.'}</p>
        {afterGame && !resumed && !filmFailed && <button class="weave-return-film" type="button" disabled={!filmReady} onClick={resumeFilm}>Xem tiếp người dệt từ 0:17 ▶</button>}
        {afterGame && filmFailed && <button class="weave-return-film" type="button" onClick={() => setStage('finale')}>Đến phần đối chiếu bằng bản chữ →</button>}
        {filmFinished && <button class="weave-return-film" type="button" onClick={() => setStage('finale')}>Đến phần đối chiếu →</button>}
        <div class="weave-choices">{scene.choices.map((item, index) => <button key={item.label} type="button" disabled={!canExplore} class={choice === index ? 'selected' : ''} aria-pressed={choice === index} onClick={() => choose(index)}>{item.label} →</button>)}</div>
        {choice !== null && <div class="weave-discovery" role="status"><span>HƯỚNG QUAN SÁT</span><p>{scene.choices[choice].observe}</p><span>ĐIỀU CÓ THỂ HIỂU</span><p>{scene.choices[choice].explain}</p><div class="weave-discovery-actions">{sceneIndex === 1 && <button class="primary" type="button" onClick={() => setStage('game')}>Thử trên sơ đồ →</button>}{clipReady && atPause && !resumed && !filmFailed && <button type="button" onClick={resumeFilm}>Xem phim tiếp →</button>}{!clipReady && <button type="button" onClick={next}>Tiếp tục →</button>}</div></div>}
        {clipReady && <button class="weave-text-toggle" type="button" aria-expanded={readOnly} onClick={() => setReadOnly(value => !value)}>{readOnly ? 'Thu gọn bản chữ' : 'Đọc bản chữ dự phòng'} ↓</button>}
        {clipReady && (readOnly || filmFailed) && <div class="weave-transcript"><strong>Bản chữ biên tập · chưa phải phụ đề phim</strong><p>{scene.shotNeeded}</p><p>Điểm dừng: {scene.pauseAfter}</p></div>}
        {knowledge && <dl class="weave-evidence"><dt>Thấy trong phim</dt><dd>{played.includes(scene.id) && clipReady ? scene.shotNeeded : 'Chưa xem phim trong Laboratory; không khẳng định một chi tiết hình ảnh cụ thể.'}</dd><dt>Nguồn xác nhận</dt><dd>{scene.sourced} <a href={scene.reference.url} target="_blank" rel="noopener noreferrer">{scene.reference.title} ↗</a></dd><dt>Chưa rõ</dt><dd>{scene.unknown}</dd></dl>}
        <div class="weave-actions">{clipReady && <button type="button" onClick={replay}>Xem lại động tác ↺</button>}<button type="button" onClick={() => setKnowledge(value => !value)}>{knowledge ? 'Ẩn thông tin' : 'Đọc điều đã biết'}</button>{sceneIndex === 1 && <button class="primary" type="button" disabled={clipReady && !canExplore} onClick={() => setStage('game')}>Thử một nguyên lý →</button>}<button class="primary" type="button" onClick={continueScene}>{clipReady && atPause && !resumed ? 'Xem phim tiếp →' : 'Đến phần kết →'}</button><button type="button" onClick={next}>Bỏ qua cảnh này →</button></div>
        <div class="weave-source-box"><span>NGUỒN PHIM VÀ NỘI DUNG</span><a href={scene.reference.url} target="_blank" rel="noopener noreferrer">{scene.reference.title} ↗</a>{scene.candidate && <a href={scene.candidate.url} target="_blank" rel="noopener noreferrer">{scene.candidate.title} ↗</a>}<small>{clipReady ? 'Phim gốc được nhúng từ YouTube; mốc 0:11 / 0:17 / 0:32 đã đối chiếu với khung hình. Đoạn dựng không chứng minh chu kỳ đưa thoi trọn vẹn.' : 'Chưa xác minh quyền nhúng và timecode cho cảnh này.'}</small></div>
      </aside>
    </div>}
    {stage === 'game' && <><div class="weave-game-bridge"><span>THỬ NGUYÊN LÝ</span><p>Thử ba thao tác trên sơ đồ, nhìn dải vải hình thành, rồi trở lại cảnh phim người dệt. Bạn có thể xem phim trước hoặc sau khi thử.</p></div><WeavingMiniGame onBack={() => openScene(1)} onNext={(rows) => { setRowsCompleted(rows); openScene(1, true); }} /></>}
    {stage === 'finale' && <div class="weave-film-layout">
      <section class="weave-film-stage weave-film-intro">
        <small>KẾT · TRỞ LẠI NGƯỜI LÀM</small>
        <h2>Ba nút không thay được đôi tay người dệt</h2>
        <p>{rowsCompleted > 0 ? `Bạn đã tạo ${rowsCompleted} hàng trên sơ đồ bằng các thao tác mở đường, đưa sợi qua và đặt hàng.` : 'Bạn có thể thử ba thao tác trên sơ đồ để thấy một hàng sợi hình thành.'} Trong phim, tay người làm phối hợp với nhiều sợi, công cụ và chất liệu thực; đoạn phim ngắn chưa cho thấy hết kỹ năng ấy.</p>
        <a href="https://www.youtube.com/watch?v=_spJfWjjlR8" target="_blank" rel="noopener noreferrer">Xem phim đầy đủ tại Việt Nam News ↗</a>
        <small>{played.includes('shuttle') ? 'Bạn đã phát phim trong Laboratory.' : 'Bạn đã đi theo bản chữ; phim chưa phát trong Laboratory.'}</small>
      </section>
      <aside class="weave-guide">
        <small>MANG THEO TỪ LAB</small>
        <h2>{rowsCompleted > 0 ? 'Bạn vừa tự thử điều gì?' : 'Bạn muốn tự thử điều gì?'}</h2>
        <p>Sợi dọc và sợi ngang liên kết; mở đường, đưa sợi qua rồi đặt hàng mới tạo thêm một phần mặt vải trên sơ đồ. Đây là nguyên lý giản lược, không phải hướng dẫn kỹ thuật dệt Chăm.</p>
        <div class="weave-actions"><button type="button" onClick={() => openScene(1)}>Xem lại đoạn phim ↺</button><button type="button" onClick={() => setStage('game')}>Thử lại sơ đồ ↺</button></div>
        <div class="weave-more-topics"><strong>Tìm hiểu thêm</strong>{[0, 2, 3].map(index => <button key={weavingScenes[index].id} type="button" onClick={() => openScene(index)}>{weavingScenes[index].title} →</button>)}</div>
        <p class="weave-reveal">Tư liệu Mỹ Nghiệp không chứng minh trang phục trong mô hình 3D của Chạm Bản được dệt ở đây.</p>
        <div class="weave-actions"><button type="button" onClick={onPottery}>Trở về Laboratory</button><button class="primary" type="button" onClick={onGarment}>Trở về trang phục ↗</button></div>
      </aside>
    </div>}
  </main>;
}
