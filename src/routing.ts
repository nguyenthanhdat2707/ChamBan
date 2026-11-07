import type { ChamSceneKey } from './chapterContent';

export type Route = 'home' | ChamSceneKey | 'end' | 'laboratory' | 'timeline';

const chapterRoutes: readonly ChamSceneKey[] = ['garment', 'apsara', 'pottery', 'myson'];

export function routeFromHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, '');
  if (path === 'cham') return 'garment';
  const route = path.replace(/^cham\//, '');
  if (chapterRoutes.includes(route as ChamSceneKey)) return route as ChamSceneKey;
  if (route === 'hanh-trinh' || route.startsWith('hanh-trinh/')) return 'timeline';
  if (route === 'end' || route === 'laboratory' || /^laboratory\/(pottery|weaving)$/.test(route)) {
    return route.startsWith('laboratory') ? 'laboratory' : 'end';
  }
  return 'home';
}

export function hashForRoute(route: Route): string {
  if (route === 'timeline') return 'cham/hanh-trinh';
  return route === 'home' ? '' : `cham/${route}`;
}

export function laboratoryTrialFromHash(hash: string): 'pottery' | 'weaving' {
  return hash.replace(/^#\/?(?:cham\/)?/, '') === 'laboratory/weaving' ? 'weaving' : 'pottery';
}
