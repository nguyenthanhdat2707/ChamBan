import type { Station } from './journeyModel';
import { markerPoint, sideFor, stationPoint } from './pathGeometry';

type Props = { stations: Station[]; current: number; visited: Set<string>; onSelect: (index: number) => void; large?: boolean };

const statusClass = { 'needs-verification': 'is-unverified', 'cross-checked': 'is-checked', conflict: 'is-conflict' } as const;

function titleOf(station: Station): string {
  if (station.kind === 'start') return 'Điểm xuất phát';
  if (station.kind === 'end') return 'Bạn tiếp nối';
  if (station.kind === 'gate') return `Chặng ${station.stageIndex + 1}: ${station.frame.label}`;
  return `${station.event.dateLabel} · ${station.event.title}`;
}

/** Top-down map of the same road. Doubles as the full navigation when WebGL is unavailable. */
export function MiniMap({ stations, current, visited, onSelect, large = false }: Props) {
  const points = stations.map((station, index) => (station.kind === 'event' ? markerPoint(index, sideFor(index)) : stationPoint(index)));
  const road = stations.map((_, index) => stationPoint(index));
  const xs = points.map(point => point.x);
  const zs = points.map(point => point.z);
  const pad = 6;
  const minX = Math.min(...xs) - pad;
  const maxX = Math.max(...xs) + pad;
  const minZ = Math.min(...zs) - pad;
  const maxZ = Math.max(...zs) + pad;
  // Rotate so the road runs bottom → top: screen x = world x, screen y = world z.
  const width = maxX - minX;
  const height = maxZ - minZ;

  return <nav class={`tl-minimap ${large ? 'tl-minimap-large' : ''}`} aria-label="Bản đồ các cột mốc">
    <svg viewBox={`${minX} ${minZ} ${width} ${height}`} preserveAspectRatio="xMidYMid meet" role="presentation">
      <polyline class="tl-minimap-road" points={road.map(point => `${point.x},${point.z}`).join(' ')} />
      {points.map((point, index) => {
        const station = stations[index];
        const kind = station.kind === 'event' ? `${statusClass[station.event.status]} ${station.event.kind === 'context' ? 'is-context' : ''}` : `is-${station.kind}`;
        return <g key={station.id} onClick={() => onSelect(index)} class={`tl-minimap-node ${kind} ${index === current ? 'is-current' : ''} ${visited.has(station.id) ? 'is-visited' : ''}`}>
          <circle cx={point.x} cy={point.z} r={station.kind === 'gate' ? 2.4 : station.kind === 'event' ? 1.6 : 2} />
          {index === current && <circle class="tl-minimap-you" cx={point.x} cy={point.z} r={3.6} />}
        </g>;
      })}
    </svg>
    <ol class="tl-minimap-list">
      {stations.map((station, index) => <li key={station.id}>
        <button type="button" aria-current={index === current ? 'step' : undefined} class={visited.has(station.id) ? 'is-visited' : ''} onClick={() => onSelect(index)}>
          <span>{index + 1}</span>{titleOf(station)}
        </button>
      </li>)}
    </ol>
  </nav>;
}
