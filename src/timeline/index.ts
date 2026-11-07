import type { TopicKey, TopicTimeline } from './types';
import { contextEvents } from './data/context';
import { garmentTimeline } from './data/garment';
import { apsaraTimeline } from './data/apsara';
import { potteryTimeline } from './data/pottery';
import { mysonTimeline } from './data/myson';

export { contextEvents } from './data/context';
export { timelineSources, sourceById } from './sources';

export const topicTimelines: Record<Exclude<TopicKey, 'context'>, TopicTimeline> = {
  garment: garmentTimeline,
  apsara: apsaraTimeline,
  pottery: potteryTimeline,
  myson: mysonTimeline,
};
