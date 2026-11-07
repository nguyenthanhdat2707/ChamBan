import { useEffect, useState } from 'preact/hooks';
import { ChamExperience } from './ChamExperience';
import { JourneyHome } from './JourneyHome';
import { JourneyExperience } from './JourneyExperience';
import { storyJourneys, type JourneyKey } from './journeyContent';
import { chamScenes, chapterClosing } from './chapterContent';
import { Reflection } from './Reflection';
import { Laboratory } from './Laboratory';
import { TimelineJourney, topicFromHash } from './timeline/TimelineJourney';
import { hashForRoute, laboratoryTrialFromHash, routeFromHash, type Route } from './routing';

function titleForRoute(route: Route): string {
  if (route === 'home') return 'Chạm Bản — Chương Chăm';
  if (route === 'laboratory') return 'Chạm Bản — Laboratory';
  if (route === 'end') return 'Chạm Bản — Chương Chăm';
  if (route === 'timeline') return 'Chạm Bản — Bản đồ hành trình';
  return `Chạm Bản — Chương Chăm · ${chamScenes.find(scene => scene.key === route)?.label ?? ''}`;
}

export function App() {
  const [route, setRoute] = useState(() => routeFromHash(window.location.hash));

  useEffect(() => { document.title = titleForRoute(route); }, [route]);
  useEffect(() => {
    const update = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  const go = (destination: Route) => {
    window.location.hash = hashForRoute(destination);
    setRoute(destination);
    window.scrollTo(0, 0);
  };
  const goLaboratory = (trial: 'pottery' | 'weaving' = 'pottery') => {
    window.location.hash = `cham/laboratory/${trial}`;
    setRoute('laboratory');
    window.scrollTo(0, 0);
  };
  const choose = (key: 'cham' | JourneyKey) => go(key === 'cham' ? 'garment' : key);
  const home = () => go('home');

  const goTimeline = () => go('timeline');
  if (route === 'home') return <JourneyHome onChoose={choose} onLaboratory={() => goLaboratory()} onTimeline={goTimeline} />;

  const currentIndex = chamScenes.findIndex(scene => scene.key === route);
  const nextScene = () => go(currentIndex < 0 || currentIndex === chamScenes.length - 1 ? 'end' : chamScenes[currentIndex + 1].key);
  const journey = route !== 'laboratory' && route !== 'garment' && route !== 'end' && route !== 'timeline' ? storyJourneys[route] : undefined;

  return <div class="chapter-flow">
    <nav class="chapter-nav" aria-label="Các lát cắt của chương Chăm">
      <button class="chapter-nav-brand" type="button" onClick={home}>✳ <span>Chạm Bản</span></button>
      <span class="chapter-nav-label">CHƯƠNG 01 / CHĂM</span>
      <div class="chapter-nav-scenes">
        {chamScenes.map((scene, index) => <button key={scene.key} type="button" class={route === scene.key ? 'active' : ''} aria-current={route === scene.key ? 'step' : undefined} onClick={() => go(scene.key)}><small>{String(index + 1).padStart(2, '0')}</small> {scene.label}</button>)}
        <button type="button" class={route === 'end' ? 'active' : ''} onClick={() => go('end')}>Kết</button>
        <button type="button" class={route === 'timeline' ? 'active' : ''} onClick={goTimeline}>Bản đồ hành trình</button>
        <button type="button" class={route === 'laboratory' ? 'active laboratory-nav-link' : 'laboratory-nav-link'} onClick={() => goLaboratory()}>Laboratory ↗</button>
      </div>
    </nav>
    {route === 'laboratory' && <Laboratory key={window.location.hash} initialTrial={laboratoryTrialFromHash(window.location.hash)} onGarment={() => go('garment')} onPottery={() => go('pottery')} />}
    {route === 'timeline' && <TimelineJourney initialTopic={topicFromHash(window.location.hash)} />}
    {route === 'garment' && <ChamExperience onHome={home} onNextScene={nextScene} onLaboratory={() => goLaboratory('weaving')} />}
    {route === 'end' && <main class="chapter-ending">
      <span>CHƯƠNG 01 / CHĂM · LỜI KẾT</span>
      <h1>Một câu chuyện.<br /><em>Nhiều cách đến gần.</em></h1>
      <p>{chapterClosing}</p>
      <div class="chapter-ending-scenes">{chamScenes.map(scene => <button type="button" key={scene.key} onClick={() => go(scene.key)}><img src={scene.image} alt="" /><span>{scene.label} ↗</span></button>)}</div>
      <Reflection spotId="cham-chapter" prompt="Sau bốn lát cắt, bạn muốn tìm hiểu thêm điều gì từ người Chăm đang gìn giữ và thực hành văn hóa hôm nay?" />
      <small>Câu trả lời được lưu trong trình duyệt này, có thể sửa hoặc xóa.</small>
    </main>}
    {journey && <JourneyExperience key={route} journey={journey} onHome={home} onNextScene={nextScene} onLaboratory={() => goLaboratory('pottery')} />}
  </div>;
}
