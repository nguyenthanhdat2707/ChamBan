import { useEffect, useState } from 'preact/hooks';
import type { PinPosition } from './GarmentScene';
import type { Spot } from './content';

type Props = {
  spot: Spot;
  position: PinPosition;
  stageWidth: number;
  stageHeight: number;
  onClose: () => void;
  onRead: () => void;
};

export function SpotCallout({ spot, position, stageWidth, stageHeight, onClose, onRead }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const timer = window.setTimeout(() => setReady(true), 380);
    return () => window.clearTimeout(timer);
  }, [spot.id]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  if (!ready || !position.visible) return null;
  const onLeft = position.x > stageWidth * .58;
  const cardWidth = stageWidth < 400 ? 190 : stageWidth < 500 ? 200 : 230;
  const left = Math.max(10, Math.min(stageWidth - cardWidth - 10, onLeft ? position.x - cardWidth - 30 : position.x + 30));
  const top = Math.max(115, Math.min(stageHeight - 215, position.y - 58));

  return <div class={`spot-callout ${onLeft ? 'callout-left' : ''}`} style={{ left, top }} role="group" aria-label={`Thông tin nhanh: ${spot.title}`}>
    <div class="callout-heading"><span>{spot.title.toUpperCase()} · {spot.side === 'front' ? 'MẶT TRƯỚC' : 'MẶT SAU'}</span><button type="button" onClick={onClose} aria-label="Đóng thẻ thông tin">×</button></div>
    <strong>{spot.question}</strong>
    <p>{spot.story}</p>
    <div class="callout-bottom"><span>CHẠM LẠI ĐỂ ĐI SÂU</span><button type="button" onClick={onRead}>TÌM CÂU TRẢ LỜI ↗</button></div>
  </div>;
}
