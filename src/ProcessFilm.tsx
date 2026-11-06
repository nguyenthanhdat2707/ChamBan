import { stopNarration } from './Narration';

export type ProcessFilmData = {
  title: string;
  embedUrl: string;
  watchUrl: string;
  source: { title: string; url: string };
  credit: string;
  context: string;
  watchFor: string;
  boundary: string;
};

export function ProcessFilm({ film, compact = false, onTry }: { film: ProcessFilmData; compact?: boolean; onTry?: () => void }) {
  return <section class={`artifact-process-film ${compact ? 'compact' : ''}`} aria-label={`Phim tư liệu: ${film.title}`}>
    <span>PHIM TƯ LIỆU · XEM NGƯỜI LÀM</span>
    <h2>{film.title}</h2>
    <p>{film.context}</p>
    <div class="artifact-process-frame" onPointerDownCapture={stopNarration} onFocusCapture={stopNarration}>
      <iframe title={film.title} src={film.embedUrl} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
    </div>
    <p><strong>Khi xem:</strong> {film.watchFor}</p>
    <small>{film.boundary}</small>
    {onTry && <button class="artifact-process-try" type="button" onClick={onTry}>Thử một cử chỉ trong Laboratory ↗</button>}
    <footer>{film.credit} · <a href={film.watchUrl} target="_blank" rel="noopener noreferrer">Mở phim gốc ↗</a> · <a href={film.source.url} target="_blank" rel="noopener noreferrer">Trang nguồn ↗</a></footer>
  </section>;
}
