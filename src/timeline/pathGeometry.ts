// Pure path layout shared by the 3D walk and the SVG mini-map (no Three.js here).
export const STATION_SPACING = 11;

/** Lateral position of the road at depth z (z goes negative as the visitor walks forward). */
export function pathX(z: number): number {
  const s = -z;
  return Math.sin(s * 0.065) * 6 + Math.sin(s * 0.019 + 1) * 11;
}

export type Point2 = { x: number; z: number };

/** Station i sits on the road; control point -1 is behind the first station so the camera has room. */
export function stationPoint(index: number): Point2 {
  const z = -(index + 1) * STATION_SPACING;
  return { x: pathX(z), z };
}

export function controlPoints(count: number): Point2[] {
  const points: Point2[] = [];
  for (let index = -1; index <= count; index += 1) points.push(stationPoint(index));
  return points;
}

/** Unit normal to the road at depth z, pointing to the visitor's right. */
export function roadNormal(z: number): Point2 {
  const dz = -0.5;
  const dx = pathX(z + dz) - pathX(z);
  const length = Math.hypot(dx, dz) || 1;
  return { x: -dz / length, z: dx / length };
}

/** Event markers alternate left/right of the road. */
export function markerPoint(index: number, side: 1 | -1, offset = 2.6): Point2 {
  const base = stationPoint(index);
  const normal = roadNormal(base.z);
  return { x: base.x + normal.x * offset * side, z: base.z + normal.z * offset * side };
}

export const sideFor = (index: number): 1 | -1 => (index % 2 === 0 ? 1 : -1);
