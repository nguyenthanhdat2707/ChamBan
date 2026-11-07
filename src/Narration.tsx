import { useEffect, useRef, useState } from 'preact/hooks';

export type NarrationTrack = {
  language: string;
  label: string;
  script: string;
  estimatedSeconds: number;
  audioUrl?: string;
  credit?: string;
  reviewedBy?: string;
  rights?: string;
};
type NarratedItem = { id: string; title: string; narration?: { script: string; estimatedSeconds: number; audioUrl?: string; tracks?: NarrationTrack[] } };

let activeStop: (() => void) | null = null;

export function stopNarration() {
  activeStop?.();
  activeStop = null;
}

export function Narration({ spot, compact = false, autoPlay = false, heritageLanguage }: { spot: NarratedItem; compact?: boolean; autoPlay?: boolean; heritageLanguage?: string }) {
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState('');
  const [transcriptOpen, setTranscriptOpen] = useState(!compact);
  const [selectedLanguage, setSelectedLanguage] = useState('vi-VN');
  const audio = useRef<HTMLAudioElement>(null);
  const ownsPlayback = useRef(false);
  const narration = spot.narration ?? { script: '', estimatedSeconds: 0 };
  const tracks: NarrationTrack[] = [
    { language: 'vi-VN', label: 'Tiếng Việt', script: narration.script, estimatedSeconds: narration.estimatedSeconds, audioUrl: narration.audioUrl },
    ...(narration.tracks ?? []).filter(track => !!track.audioUrl && !!track.script && !!track.reviewedBy && !!track.rights),
  ];
  const currentTrack = tracks.find(track => track.language === selectedLanguage) ?? tracks[0];

  const stop = () => {
    if (!ownsPlayback.current) return;
    audio.current?.pause();
    if (!currentTrack.audioUrl && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    ownsPlayback.current = false;
    setPlaying(false);
    setPaused(false);
    if (activeStop === stop) activeStop = null;
  };


  const play = () => {
    if (playing && !paused) {
      if (currentTrack.audioUrl) audio.current?.pause();
      else window.speechSynthesis.pause();
      setPaused(true);
      return;
    }
    if (playing && paused) {
      if (currentTrack.audioUrl) void audio.current?.play().catch(() => setError('Không phát được audio. Bạn vẫn có thể đọc bản chữ.'));
      else window.speechSynthesis.resume();
      setPaused(false);
      return;
    }
    stopNarration();
    setError('');
    ownsPlayback.current = true;
    activeStop = stop;
    if (currentTrack.audioUrl) {
      void audio.current?.play().then(() => { if (ownsPlayback.current) setPlaying(true); }).catch(() => {
        stop();
        setError('Không tải được bản ghi. Bạn vẫn có thể đọc bản chữ.');
      });
    } else if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
      const utterance = new SpeechSynthesisUtterance(currentTrack.script);
      utterance.lang = currentTrack.language;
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
    <div class="narration-heading"><span>NGHE LỜI DẪN · {spot.title}</span><small>Khoảng {currentTrack.estimatedSeconds} giây</small></div>
    <div class="narration-language" aria-label="Ngôn ngữ lời dẫn">{tracks.map(track => <button key={track.language} type="button" aria-pressed={currentTrack.language === track.language} onClick={() => { stop(); setSelectedLanguage(track.language); }}>{track.label}</button>)}</div>
    {heritageLanguage && !tracks.some(track => track.label === heritageLanguage) && <small class="narration-note">{heritageLanguage}: đang chờ bản dịch và bản thu do người nói ngôn ngữ này kiểm tra. Bản đang nghe là tiếng Việt.</small>}
    <div class="narration-actions">
      <button type="button" onClick={play} aria-label={`${playing && !paused ? 'Tạm dừng' : 'Phát'} lời dẫn ${spot.title}`}>{playing && !paused ? 'Ⅱ Tạm dừng' : paused ? '▶ Nghe tiếp' : '▶ Nghe'}</button>
      <button type="button" class="narration-transcript-button" onClick={() => setTranscriptOpen(value => !value)} aria-expanded={transcriptOpen}>{transcriptOpen ? 'Ẩn bản chữ' : 'Đọc bản chữ'}</button>
    </div>
    {currentTrack.audioUrl && <audio ref={audio} src={currentTrack.audioUrl} preload="none" onEnded={stop} />}
    {!currentTrack.audioUrl && <small class="narration-note">Giọng đọc máy {currentTrack.label.toLowerCase()} trên trình duyệt; bản ghi biên tập chưa được sản xuất.</small>}
    {currentTrack.credit && <small class="narration-note">Giọng đọc: {currentTrack.credit} · Kiểm tra ngôn ngữ: {currentTrack.reviewedBy} · Quyền dùng: {currentTrack.rights}</small>}
    {error && <p class="narration-error" role="status">{error}</p>}
    {transcriptOpen && <p class="narration-transcript" lang={currentTrack.language}><strong>Bản chữ ({currentTrack.label}):</strong> {currentTrack.script}</p>}
  </section>;
}
