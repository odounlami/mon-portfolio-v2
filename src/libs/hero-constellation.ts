export type Star = { x: number; y: number; size: number; rotation: number };
export type Rect = { left: number; top: number; right: number; bottom: number };
export type Constellation = {
  width: number; height: number; stars: Star[]; links: [number, number][];
};

export const EMPTY_CONSTELLATION: Constellation = { width: 1, height: 1, stars: [], links: [] };
export const CONNECTION_DISTANCE = 180;
export const starFallDistance = (width: number) => width < 768 ? 30 : 54;

const distance = (a: Star, b: Star) => Math.hypot(a.x - b.x, a.y - b.y);

// Slab intersection includes touching a protected edge.
export function segmentIntersectsRect(a: Star, b: Star, rect: Rect) {
  let from = 0, to = 1;
  for (const [origin, delta, min, max] of [
    [a.x, b.x - a.x, rect.left, rect.right],
    [a.y, b.y - a.y, rect.top, rect.bottom],
  ]) {
    if (delta === 0) {
      if (origin < min || origin > max) return false;
    } else {
      const first = (min - origin) / delta, last = (max - origin) / delta;
      from = Math.max(from, Math.min(first, last));
      to = Math.min(to, Math.max(first, last));
      if (from > to) return false;
    }
  }
  return true;
}

export function generateConstellation(width: number, height: number, protectedRect: Rect, random = Math.random): Constellation {
  const mobile = width < 768;
  const margin = mobile ? 17 : 32;
  const top = Math.max(margin, 74);
  // Reserve the swept area above the text, so stars cannot fall onto it.
  protectedRect = {...protectedRect, top: protectedRect.top - starFallDistance(width)};
  const freeWidth = Math.max(0,width - 2*margin);
  const freeHeight = Math.max(0,height - top - margin);
  const occupiedWidth = Math.max(0,Math.min(width-margin,protectedRect.right)-Math.max(margin,protectedRect.left));
  const occupiedHeight = Math.max(0,Math.min(height-margin,protectedRect.bottom)-Math.max(top,protectedRect.top));
  const freeArea = Math.max(0,freeWidth*freeHeight-occupiedWidth*occupiedHeight);
  // Density follows the available surface, with enough variation to feel organic.
  const density = mobile ? 13000 : 27000;
  const nominal = Math.min(mobile ? 9 : 43,freeArea/density);
  const count = Math.max(mobile ? 4 : 12,Math.min(mobile ? 11 : 54,Math.round(nominal*(.83+random()*.37))));
  const stars: Star[] = [];
  const links: [number, number][] = [];
  const valid = (star: Star) => {
    // The bounding circle contains the star at any rotation.
    const radius = star.size * Math.SQRT1_2 + 3;
    return star.x - radius >= margin && star.x + radius <= width - margin
      && star.y - radius >= top && star.y + radius <= height - margin
      && !(star.x + radius >= protectedRect.left && star.x - radius <= protectedRect.right
        && star.y + radius >= protectedRect.top && star.y - radius <= protectedRect.bottom)
      && stars.every(existing => distance(existing, star) >= (mobile ? 30 : 40));
  };
  const candidate = (near?: Star): Star => {
    const angle = random() * Math.PI * 2;
    const spacing = 52 + random() * 100;
    return {
      x: near ? near.x + Math.cos(angle) * spacing : margin + random() * Math.max(0, width - 2 * margin),
      y: near ? near.y + Math.sin(angle) * spacing : top + random() * Math.max(0, height - top - margin),
      size: mobile ? 8 + random() * 6 : 10 + random() * 10,
      rotation: random() * 360,
    };
  };
  for (let i = 0; i < count; i++) {
    // Small, irregular clusters mixed with independently placed stars.
    // Prefer a detached final star when sufficient free room exists.
    const anchor = i === 1 ? stars[0] : i > 1 && i !== count-1 && random() < .34
      ? stars[Math.floor(random()*stars.length)] : undefined;
    let fallback: Star | undefined;
    for (let tries = 0; tries < 250; tries++) {
      const star = candidate(tries < 125 ? anchor : undefined);
      if (!valid(star)) continue;
      fallback ??= star;
      if (i === 1 && stars[0] && (distance(stars[0], star) >= CONNECTION_DISTANCE || segmentIntersectsRect(stars[0], star, protectedRect))) continue;
      if (i === count - 1 && stars.some(other => distance(other, star) < CONNECTION_DISTANCE)) continue;
      fallback = star;
      break;
    }
    if (fallback) stars.push(fallback);
  }
  const neighbors: { a: number; b: number; distance: number }[] = [];
  for (let a = 0; a < stars.length; a++) {
    for (let b = a + 1; b < stars.length; b++) {
      const d = distance(stars[a], stars[b]);
      if (d < CONNECTION_DISTANCE && !segmentIntersectsRect(stars[a], stars[b], protectedRect)) neighbors.push({a,b,distance:d});
    }
  }
  const degrees = stars.map(() => 0);
  // Avoid a mesh: short connections only, at most two per star.
  for (const {a,b} of neighbors.sort((x,y) => x.distance-y.distance)) {
    if (degrees[a] >= 2 || degrees[b] >= 2) continue;
    if (stars.length > 2 && (a === stars.length - 1 || b === stars.length - 1)) continue;
    links.push([a,b]);
    degrees[a]++;
    degrees[b]++;
  }
  return {width, height, stars, links};
}
