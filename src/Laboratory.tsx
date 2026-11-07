import { useState } from 'preact/hooks';
import { PotteryGame } from './PotteryGame';
import { WeavingGame } from './WeavingGame';
import type { LabTrial } from './labContent';

export function Laboratory({ onGarment, onPottery, initialTrial = 'pottery' }: { onGarment: () => void; onPottery: () => void; initialTrial?: LabTrial }) {
  const [trial, setTrial] = useState<LabTrial>(initialTrial);
  const selectTrial = (next: LabTrial) => {
    window.location.hash = `cham/laboratory/${next}`;
    setTrial(next);
  };
  if (trial === 'pottery') return <PotteryGame onWeaving={() => selectTrial('weaving')} onPottery={onPottery} />;
  return <WeavingGame onPottery={() => selectTrial('pottery')} onGarment={onGarment} />;
}
