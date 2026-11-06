import { useEffect, useRef, useState } from 'preact/hooks';
type NarratedItem = { id: string; title: string; narration?: { script: string; estimatedSeconds: number; audioUrl?: string } };

let activeStop: (() => void) | null = null;

export function stopNarration() {
  activeStop?.();
  activeStop = null;
}

export function Narration({ spot, compact = false, autoPlay = false }: { spot: NarratedItem; compact?: boolean; autoPlay?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState('');
  const [transcriptOpen, setTranscriptOpen] = useState(!compact);
  const audio = useRef<HTMLAudioElement>(null);
  const ownsPlayback = useRef(false);
  const narration = spot.narration ?? { script: '', estimatedSeconds: 0 };

  const stop = () => {
    if (!ownsPlayback.current) return;
    audio.current?.pause();
    if (!narration?.audioUrl && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    ownsPlayback.current = false;
    setPlaying(false);
    setPaused(false);
    if (activeStop === stop) activeStop = null;
  };


  const play = () => {
    if (playing && !paused) {
      if (narration.audioUrl) audio.current?.pause();
      else window.speechSynthesis.pause();
      setPaused(true);
      return;
    }
    if (playing && paused) {
      if (narration.audioUrl) void audio.current?.play().catch(() => setError('Không phát được audio. Bạn vẫn có thể đọc bản chữ.'));
      else window.speechSynthesis.resume();
      setPaused(false);
      return;
    }
    stopNarration();
    setError('');
    ownsPlayback.current = true;
    activeStop = stop;
    if (narration.audioUrl) {
      void audio.current?.play().then(() => { if (ownsPlayback.current) setPlaying(true); }).catch(() => {
        stop();
        setError('Không tải được bản ghi. Bạn vẫn có thể đọc bản chữ.');
      });
    } else if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
      const utterance = new SpeechSynthesisUtterance(narration.script);
      utterance.lang = 'vi-VN';
      utterance.rate = 0.9;
      utterance.onend = stop;
      utterance.onerror = () => { stop(); setError('Trình duyệt không phát được giọng đọc. Bạn vẫn có thể đọc bản chữ.'); };
      window.speechSynthesis.speak(utterance);
      setPlaying(true);
    } else {
      stop();
      setError('Trình duyệt này chưa hỗ trợ phát giọng đọc.');
    }
  };

  useEffect(() => {
    if (autoPlay && spot.narration) play();
    return () => stop();
  }, [spot.id]);

  if (!spot.narration) return null;

  return <section class={`narration ${compact ? 'narration-compact' : ''}`} aria-label={`Nghe lời dẫn: ${spot.title}`}>
    <div class="narration-heading"><span>NGHE LỜI DẪN · {spot.title}</span><small>Khoảng {narration.estimatedSeconds} giây</small></div>
    <div class="narration-actions">
      <button type="button" onClick={play} aria-label={`${playing && !paused ? 'Tạm dừng' : 'Phát'} lời dẫn ${spot.title}`}>{playing && !paused ? 'Ⅱ Tạm dừng' : paused ? '▶ Nghe tiếp' : '▶ Nghe'}</button>
      <button type="button" class="narration-transcript-button" onClick={() => setTranscriptOpen(value => !value)} aria-expanded={transcriptOpen}>{transcriptOpen ? 'Ẩn bản chữ' : 'Đọc bản chữ'}</button>
    </div>
    {narration.audioUrl && <audio ref={audio} src={narration.audioUrl} preload="none" onEnded={stop} />}
    {!narration.audioUrl && <small class="narration-note">Giọng đọc máy trên trình duyệt; bản ghi biên tập chưa được sản xuất.</small>}
    {error && <p class="narration-error" role="status">{error}</p>}
    {transcriptOpen && <p class="narration-transcript"><strong>Bản chữ:</strong> {narration.script}</p>}
  </section>;
}
