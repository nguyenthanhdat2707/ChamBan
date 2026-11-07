import { useEffect, useRef, useState } from 'preact/hooks';
import type { WeavingMedia } from './weavingFilmContent';

export type FilmCommand = { id: number; kind: 'play' | 'replay' | 'resume' };

type YoutubePlayer = {
  cueVideoById: (clip: { videoId: string; startSeconds: number; endSeconds: number }) => void;
  loadVideoById: (clip: { videoId: string; startSeconds: number; endSeconds: number }) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
};
type YoutubeWindow = Window & {
  YT?: { Player: new (element: HTMLElement, options: Record<string, unknown>) => YoutubePlayer };
  onYouTubeIframeAPIReady?: () => void;
};

export function WeavingFilmSlot({ media, title, command, onReady, onPlaying, onPausePoint, onFinish, onFailure }: {
  media: WeavingMedia;
  title: string;
  command: FilmCommand;
  onReady: (ready: boolean) => void;
  onPlaying: () => void;
  onPausePoint: () => void;
  onFinish: () => void;
  onFailure: () => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const player = useRef<YoutubePlayer | null>(null);
  const pausedAtQuestion = useRef(false);
  const allowedToContinue = useRef(false);
  const finished = useRef(false);
  const lastCommand = useRef(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (media.status !== 'ready' || !mount.current) return;
    const browser = window as YoutubeWindow;
    let disposed = false;
    let didReady = false;
    const fail = () => {
      if (disposed) return;
      try { player.current?.destroy(); } catch { /* The iframe API may not have finished initializing. */ }
      player.current = null;
      setFailed(true);
      onFailure();
    };
    const createPlayer = () => {
      if (disposed || !browser.YT || !mount.current || player.current) return;
      player.current = new browser.YT.Player(mount.current, {
        videoId: media.source.videoId,
        width: '100%', height: '100%',
        playerVars: { controls: 1, playsinline: 1, rel: 0, origin: window.location.origin },
        events: {
          onReady: () => {
            if (disposed || !player.current) return;
            didReady = true;
            player.current.cueVideoById({ videoId: media.source.videoId, startSeconds: media.start, endSeconds: media.end });
            setReady(true);
            onReady(true);
          },
          onStateChange: (event: { data: number }) => {
            if (disposed) return;
            if (event.data === 1) onPlaying();
            if (event.data === 0 && !finished.current) {
              finished.current = true;
              onFinish();
            }
          },
          onError: fail,
        },
      });
    };
    const previous = browser.onYouTubeIframeAPIReady;
    browser.onYouTubeIframeAPIReady = () => { previous?.(); createPlayer(); };
    if (browser.YT) createPlayer();
    else if (!document.querySelector('script[data-weaving-youtube]') && !document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.dataset.weavingYoutube = 'true';
      document.head.appendChild(script);
    }
    const timeout = window.setTimeout(() => { if (!disposed && !didReady) fail(); }, 12000);
    const ticker = window.setInterval(() => {
      const current = player.current;
      if (!current || disposed || failed || !didReady || typeof current.getPlayerState !== 'function') return;
      const state = current.getPlayerState();
      if (state !== 1 && state !== 2) return;
      const time = current.getCurrentTime();
      if (!Number.isFinite(time)) return;
      if (time < media.start - 0.8) { current.seekTo(media.start, true); return; }
      if (pausedAtQuestion.current && !allowedToContinue.current) {
        if (state === 1 || time > media.pause + 0.3) {
          current.pauseVideo();
          current.seekTo(media.pause, true);
        }
        return;
      }
      if (!pausedAtQuestion.current && time >= media.pause) {
        pausedAtQuestion.current = true;
        current.pauseVideo();
        current.seekTo(media.pause, true);
        onPausePoint();
        return;
      }
      if (time >= media.end && !finished.current) {
        finished.current = true;
        current.pauseVideo();
        current.seekTo(media.end, true);
        onFinish();
      }
    }, 180);
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      window.clearInterval(ticker);
      browser.onYouTubeIframeAPIReady = previous;
      player.current?.destroy();
      player.current = null;
      onReady(false);
    };
  }, [media]);

  useEffect(() => {
    if (media.status !== 'ready' || !ready || command.id <= lastCommand.current || !player.current) return;
    lastCommand.current = command.id;
    finished.current = false;
    pausedAtQuestion.current = command.kind === 'resume';
    allowedToContinue.current = command.kind === 'resume';
    const startSeconds = command.kind === 'resume' ? media.pause : media.start;
    player.current.loadVideoById({ videoId: media.source.videoId, startSeconds, endSeconds: media.end });
  }, [command, ready, media]);

  if (media.status === 'pending') return <div class="weave-media-pending"><span>MEDIA SLOT · PENDING</span><strong>Chưa có đoạn phim được xác minh</strong><p>Khung này chờ nguồn phát có quyền sử dụng và mốc bắt đầu, dừng, kết thúc được kiểm tra trên hình thật.</p><small>Không dùng khung hình giả hoặc trích xuất video từ trang nguồn.</small></div>;
  return <div class={`weave-youtube-wrap${failed ? ' is-failed' : ''}`} aria-label={`Phim tư liệu: ${title}`}><div ref={mount} class="weave-youtube-player" />{failed ? <div class="weave-media-pending" role="status"><strong>Không mở được player</strong><p>Bạn vẫn có thể đọc bản chữ, thử sơ đồ và mở phim tại trang gốc.</p><a href={media.source.pageUrl} target="_blank" rel="noopener noreferrer">Mở phim tại {media.source.owner} ↗</a></div> : !ready && <p class="weave-player-loading" role="status">Đang chuẩn bị trình phát YouTube…</p>}</div>;
}
