import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Reflection } from '../Reflection';
import { GuideNarrator, useSpeech } from './GuideNarrator';
import { MiniMap } from './MiniMap';
import { PathScene } from './PathScene';
import { buildStations, endPrompt, journeyTopics, kindLabel, narrationFor, stageOrder, statusLabel, type JourneyTopic, type Station } from './journeyModel';
import { topicTimelines } from './index';
import { sourceById } from './sources';
import type { Source, TimelineEvent } from './types';
import './timeline.css';

const levelLabel: Record<Source['level'], string> = {
  tertiary: 'Bách khoa mở · cần kiểm chứng',
  secondary: 'Báo chí / nghiên cứu',
  primary: 'Hồ sơ gốc',
};
const stageShort = ['Sinh ra', 'Lớn lên', 'Học hỏi', 'Phát triển'];

function readVisited(topic: JourneyTopic): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(`cham-ban:timeline:visited:${topic}`) ?? '[]') as string[]); }
  catch { return new Set(); }
}
function writeVisited(topic: JourneyTopic, visited: Set<string>) {
  try { localStorage.setItem(`cham-ban:timeline:visited:${topic}`, JSON.stringify([...visited])); }
  catch { /* storage blocked: progress just isn't remembered */ }
}

export function topicFromHash(hash: string): JourneyTopic {
  const match = hash.match(/hanh-trinh\/([a-z]+)/);
  return match && (journeyTopics as string[]).includes(match[1]) ? match[1] as JourneyTopic : 'myson';
}
/** Optional 1-based station number: #cham/hanh-trinh/myson/5 */
function stationFromHash(hash: string): number {
  const match = hash.match(/hanh-trinh\/[a-z]+\/(\d+)/);
  return match ? Math.max(0, Number(match[1]) - 1) : 0;
}

function EventCard({ event }: { event: TimelineEvent }) {
  return <article class="tl-card">
    <span class="tl-card-date">{event.dateLabel}</span>
    <h2>{event.title}</h2>
    <div class="tl-badges">
      <span class={`tl-badge kind-${event.kind}`}>{kindLabel[event.kind]}</span>
      <span class={`tl-badge status-${event.status}`}>{statusLabel[event.status]}</span>
      {event.place && <span class="tl-badge">{event.place}</span>}
    </div>
    <p class="tl-summary">{event.summary}</p>
    {event.boundary && <p class="tl-boundary"><strong>Không suy ra:</strong> {event.boundary}</p>}
    {event.conflicts?.length ? <div class="tl-conflicts"><strong>Nguồn ghi khác:</strong><ul>{event.conflicts.map(conflict => <li key={conflict.says}>{conflict.says} <small>({sourceById(conflict.sourceId)?.title ?? conflict.sourceId})</small></li>)}</ul></div> : null}
    <div class="tl-sources">
      <strong>Nguồn</strong>
      <ul>{event.claims.map(claim => {
        const source = sourceById(claim.sourceId);
        return <li key={claim.sourceId + claim.quote}>
          <q>{claim.quote}</q>{claim.quoteType === 'paraphrase' && <small> (diễn đạt lại)</small>}
          <span>{source ? <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a> : claim.sourceId} · mục “{claim.section}”{source && <em> · {levelLabel[source.level]}</em>}</span>
        </li>;
      })}</ul>
    </div>
  </article>;
}

function StationCard({ station, topic, onTopic }: { station: Station; topic: JourneyTopic; onTopic: (topic: JourneyTopic) => void }) {
  if (station.kind === 'event') return <EventCard event={station.event} />;
  if (station.kind === 'gate') return <article class="tl-card tl-card-gate">
    <span class="tl-card-date">Chặng {station.stageIndex + 1} / 4</span>
    <h2>{station.frame.label}</h2>
    <p class="tl-question">{station.frame.question}</p>
    {station.frame.gaps.length > 0 && <div class="tl-gaps"><strong>Điều ta chưa biết ở chặng này</strong><ul>{station.frame.gaps.map(gap => <li key={gap}>{gap}</li>)}</ul></div>}
  </article>;
  if (station.kind === 'start') return <article class="tl-card">
    <span class="tl-card-date">Bản đồ hành trình · bản thử</span>
    <h2>{station.topic.label}</h2>
    <p class="tl-summary">Đi dọc con đường qua bốn chặng <em>Sinh ra → Lớn lên → Học hỏi → Phát triển</em>. Mỗi cột đá bên đường là một mốc có nguồn. Màu đỉnh cột cho biết mức kiểm chứng.</p>
    <ul class="tl-legend">
      <li><i class="dot status-cross-checked" />Đã đối chiếu với nguồn chính thống</li>
      <li><i class="dot status-needs-verification" />Mới có nguồn bách khoa mở, cần kiểm chứng</li>
      <li><i class="dot status-conflict" />Các nguồn ghi khác nhau</li>
    </ul>
    <p class="tl-boundary">Bốn chặng là cách đọc hành trình tìm hiểu của bạn, không phải thước đo “trưởng thành” của một nền văn hóa. Dữ liệu hiện chủ yếu quét từ Wikipedia ngày 07/11/2026.</p>
    <p class="tl-hint">Đi tiếp bằng nút bên dưới, phím → hoặc chạm vào một cột mốc trên đường.</p>
  </article>;
  return <article class="tl-card">
    <span class="tl-card-date">★ Trạm cuối</span>
    <h2>Bạn tiếp nối</h2>
    <Reflection spotId={`timeline-${topic}`} prompt={endPrompt[topic]} />
    <div class="tl-other-topics"><strong>Đi tiếp một con đường khác</strong>{journeyTopics.filter(item => item !== topic).map(item => <button key={item} type="button" onClick={() => onTopic(item)}>{topicTimelines[item].label} ↗</button>)}</div>
  </article>;
}

export function TimelineJourney({ initialTopic }: { initialTopic: JourneyTopic }) {
  const [topic, setTopic] = useState(initialTopic);
  const [withContext, setWithContext] = useState(false);
  const stations = useMemo(() => buildStations(topic, withContext), [topic, withContext]);
  const [current, setCurrent] = useState(() => Math.min(stationFromHash(window.location.hash), stations.length - 1));
  const [visited, setVisited] = useState(() => readVisited(initialTopic));
  const [webgl, setWebgl] = useState(true);
  const [autoRead, setAutoRead] = useState(true);
  const interacted = useRef(false);
  const speech = useSpeech();
  const station = stations[Math.min(current, stations.length - 1)];
  const script = narrationFor(station, topic);
  const panel = useRef<HTMLDivElement>(null);

  const changeTopic = (next: JourneyTopic) => {
    speech.stop();
    setTopic(next);
    setCurrent(0);
    setVisited(readVisited(next));
  };
  const go = (index: number) => {
    interacted.current = true;
    setCurrent(Math.max(0, Math.min(stations.length - 1, index)));
  };

  useEffect(() => {
    setVisited(previous => {
      if (previous.has(station.id)) return previous;
      const next = new Set(previous).add(station.id);
      writeVisited(topic, next);
      return next;
    });
    panel.current?.scrollTo({ top: 0 });
    const index = stations.findIndex(item => item.id === station.id);
    history.replaceState(null, '', `#cham/hanh-trinh/${topic}${index > 0 ? `/${index + 1}` : ''}`);
    if (interacted.current && autoRead && speech.available) speech.speak(script);
    else speech.stop();
  }, [station.id]);

  // Keep the current station valid when the context layer adds/removes stations.
  useEffect(() => {
    const index = stations.findIndex(item => item.id === station.id);
    setCurrent(index >= 0 ? index : 0);
  }, [stations]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('textarea, input, select')) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); go(current + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(current - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, stations.length]);

  const stageIndex = station.kind === 'gate' || station.kind === 'event' ? station.stageIndex : station.kind === 'end' ? 4 : -1;
  const counts = stageOrder.map((_, index) => stations.filter(item => item.kind === 'event' && item.stageIndex === index).length);

  return <main class="tl-shell">
    <section class={`tl-stage ${webgl ? '' : 'tl-stage-flat'}`} aria-label="Con đường hành trình">
      {webgl && <PathScene stations={stations} current={current} onSelect={go} onUnavailable={() => setWebgl(false)} />}
      <div class="tl-topbar">
        <div class="tl-topics" role="tablist" aria-label="Chọn con đường">
          {journeyTopics.map(item => <button key={item} type="button" role="tab" aria-selected={item === topic} onClick={() => changeTopic(item)}>{topicTimelines[item].label}</button>)}
        </div>
        <label class="tl-check tl-check-dark"><input type="checkbox" checked={withContext} onChange={event => setWithContext(event.currentTarget.checked)} /> Thêm mốc bối cảnh Champa</label>
      </div>
      {!webgl && <p class="tl-fallback-note">Trình duyệt không mở được cảnh 3D. Bạn vẫn đi được toàn bộ hành trình qua bản đồ và bảng đọc.</p>}
      <MiniMap stations={stations} current={current} visited={visited} onSelect={go} large={!webgl} />
      <div class="tl-hud">
        <ol class="tl-progress" aria-label="Bốn chặng">
          {stageShort.map((label, index) => <li key={label} class={index === stageIndex ? 'is-current' : index < stageIndex ? 'is-past' : ''}>
            <button type="button" onClick={() => go(stations.findIndex(item => item.kind === 'gate' && item.stageIndex === index))}>{index + 1}. {label}<small>{counts[index]} mốc</small></button>
          </li>)}
        </ol>
        <small class="tl-disclaimer">Cảnh 3D là minh họa, không phải bản đồ địa lý hay phục dựng di tích.</small>
      </div>
    </section>
    <section class="tl-panel" aria-live="polite">
      <div class="tl-panel-scroll" ref={panel}>
        <GuideNarrator script={script} speech={speech} autoRead={autoRead} onAutoRead={setAutoRead} onInteract={() => { interacted.current = true; }} />
        <StationCard station={station} topic={topic} onTopic={changeTopic} />
      </div>
      <nav class="tl-steps" aria-label="Đi trên đường">
        <button type="button" onClick={() => go(current - 1)} disabled={current === 0}>← Lùi lại</button>
        <span>{current + 1} / {stations.length} · đã ghé {stations.filter(item => visited.has(item.id)).length}</span>
        <button type="button" class="tl-next" onClick={() => go(current + 1)} disabled={current === stations.length - 1}>Đi tiếp →</button>
      </nav>
    </section>
  </main>;
}
