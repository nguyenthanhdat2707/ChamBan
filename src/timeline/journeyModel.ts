import type { DateValue, StageFrame, StageKey, TimelineEvent, TopicKey, TopicTimeline } from './types';
import { contextEvents, topicTimelines } from './index';

export type JourneyTopic = Exclude<TopicKey, 'context'>;
export const journeyTopics: JourneyTopic[] = ['garment', 'apsara', 'pottery', 'myson'];
export const stageOrder: StageKey[] = ['sinh-ra', 'lon-len', 'hoc-hoi', 'phat-trien'];

export type Station =
  | { kind: 'start'; id: string; topic: TopicTimeline }
  | { kind: 'gate'; id: string; frame: StageFrame; stageIndex: number }
  | { kind: 'event'; id: string; event: TimelineEvent; stageIndex: number }
  | { kind: 'end'; id: string; topic: TopicTimeline };

/** Start year used only to order events on the path; undated events keep their authored position. */
export function sortYear(date: DateValue): number | null {
  switch (date.kind) {
    case 'day': return Number.parseInt(date.iso.slice(0, 4), 10);
    case 'year': return date.year;
    case 'range': return date.from;
    case 'century': return (date.from - 1) * 100;
    default: return null;
  }
}

function orderStage(events: TimelineEvent[]): TimelineEvent[] {
  // Stable merge: an undated event inherits the year of the event before it so it stays in place.
  let last = -Infinity;
  return events
    .map((event, index) => {
      const year = sortYear(event.date);
      if (year !== null) last = year;
      return { event, index, key: year ?? last };
    })
    .sort((a, b) => a.key - b.key || a.index - b.index)
    .map(item => item.event);
}

export function buildStations(topicKey: JourneyTopic, withContext: boolean): Station[] {
  const topic = topicTimelines[topicKey];
  const stations: Station[] = [{ kind: 'start', id: `${topicKey}:start`, topic }];
  stageOrder.forEach((stage, stageIndex) => {
    const frame = topic.stages.find(item => item.stage === stage);
    if (!frame) return;
    stations.push({ kind: 'gate', id: `${topicKey}:gate:${stage}`, frame, stageIndex });
    const own = topic.events.filter(event => event.stage === stage);
    const context = withContext ? contextEvents.filter(event => event.stage === stage) : [];
    for (const event of orderStage([...context, ...own])) stations.push({ kind: 'event', id: event.id, event, stageIndex });
  });
  stations.push({ kind: 'end', id: `${topicKey}:end`, topic });
  return stations;
}

export const kindLabel: Record<TimelineEvent['kind'], string> = {
  documented: 'Nguồn ghi nhận',
  tradition: 'Lời truyền',
  'style-date': 'Niên đại theo phong cách',
  context: 'Bối cảnh Champa',
};

export const statusLabel: Record<TimelineEvent['status'], string> = {
  'needs-verification': 'Cần kiểm chứng',
  'cross-checked': 'Đã đối chiếu',
  conflict: 'Nguồn ghi khác nhau',
};

export const endPrompt: Record<JourneyTopic, string> = {
  garment: 'Sau chặng đường này, bạn muốn hỏi điều gì từ những người đang dệt và mặc trang phục Chăm hôm nay?',
  apsara: 'Nếu được đứng trước phù điêu thật, bạn muốn nhìn kỹ chi tiết nào trước, và vì sao?',
  pottery: 'Theo bạn, điều gì cần có để một nghề “cần bảo vệ khẩn cấp” vẫn còn người muốn học?',
  myson: 'Một phế tích đã đổ nát: bạn nghĩ ta nên giữ nguyên dấu vết hay dựng lại? Điều gì khiến bạn chọn như vậy?',
};

/** What the illustrated guide reads aloud. Built only from the data — the guide adds no facts. */
export function narrationFor(station: Station, topicKey: JourneyTopic): string {
  if (station.kind === 'start') {
    return `Chào bạn. Mình là người giữ sổ hành trình, một nhân vật minh họa, không phải người Chăm hay nghệ nhân có thật. Ta sẽ đi qua bốn chặng của ${station.topic.label}: sinh ra, lớn lên, học hỏi và phát triển. Mỗi cột mốc bên đường là một điều có nguồn ghi lại. Có cột còn ghi rõ điều ta chưa biết. Bấm đi tiếp khi bạn sẵn sàng.`;
  }
  if (station.kind === 'gate') {
    const gaps = station.frame.gaps.length ? ` Ở chặng này, có những điều ta chưa biết. ${station.frame.gaps.join(' ')}` : '';
    return `Chặng ${station.stageIndex + 1}. ${station.frame.label}. ${station.frame.question}${gaps}`;
  }
  if (station.kind === 'end') {
    return `Bạn đã đi hết con đường ${station.topic.label}. Những cột mốc bạn vừa qua phần lớn mới có nguồn từ bách khoa mở, và còn cần đối chiếu với hồ sơ gốc. ${endPrompt[topicKey]}`;
  }
  const { event } = station;
  const parts = [`${event.dateLabel}. ${event.title}. ${event.summary}`];
  if (event.kind === 'tradition') parts.push('Đây là lời truyền được nguồn thuật lại, chưa phải niên đại đã kiểm chứng.');
  if (event.kind === 'context') parts.push('Đây là bối cảnh lịch sử chung, không phải thay đổi của chính hiện vật.');
  if (event.status === 'conflict') parts.push('Các nguồn ghi khác nhau ở điểm này.');
  if (event.boundary) parts.push(`Lưu ý: ${event.boundary}`);
  return parts.join(' ');
}
