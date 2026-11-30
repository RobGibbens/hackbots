/** Alt text keyed by hero image filename (e.g. `plaque.png`). */
export const heroImageAlts: Record<string, string> = {
  "plaque.png": "Hackbots Students with a REBUILT Uncover the Future award plaque at a competition",
  "robocamp.png": "A Student at RoboCamp smiling at a table with teammates",
  "2026-0328-dg-hackbots0152.jpg": "The Hackbots at the 2026 Livonia district event",
  "2026-0404-dg-hackbots2472.jpg": "The Hackbots on the competition field, April 4, 2026",
  "2026-0404-dg-hackbots2504.jpg": "Hackbots Students in the pit area, April 4, 2026",
  "2026-0418-dg-hackbots3063.jpg": "The Hackbots at an FRC event, April 18, 2026",
  "2026-0418-dg-hackbots3111.jpg": "Hackbots Students working on the robot, April 18, 2026",
  "2026-0418-dg-hackbots3154.jpg": "The Hackbots team at an FRC competition, April 18, 2026",
};

/** Glob import path or basename → accessible alt text for that hero slide. */
export function heroPhotoAlt(assetPath: string, index: number, total: number): string {
  const file = assetPath.split("/").pop() ?? assetPath;
  const mapped = heroImageAlts[file];
  if (mapped) return mapped;
  return `The Hackbots, photo ${index + 1} of ${total}`;
}

/** Seconds each photo stays fully visible, including the crossfade into the next one. */
const HOLD_SECONDS = 7;
/** Crossfade length. Matches the original three-photo hero. */
const FADE_SECONDS = 1.4;

export type HeroTiming = {
  animate: boolean;
  duration: number;
  delays: number[];
  fade: number;
  hold: number;
  out: number;
};

function roundTo(value: number, places: number): number {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

/** Crossfade timing for `count` hero photos. One or none stays on a still frame. */
export function heroTiming(count: number): HeroTiming {
  if (count < 2) {
    return { animate: false, duration: 0, delays: [], fade: 0, hold: 0, out: 0 };
  }

  const duration = count * HOLD_SECONDS;
  return {
    animate: true,
    duration,
    delays: Array.from({ length: count }, (_, index) =>
      roundTo(index * HOLD_SECONDS - FADE_SECONDS, 1),
    ),
    fade: roundTo((FADE_SECONDS / duration) * 100, 3),
    hold: roundTo((HOLD_SECONDS / duration) * 100, 3),
    out: roundTo(((HOLD_SECONDS + FADE_SECONDS) / duration) * 100, 3),
  };
}
