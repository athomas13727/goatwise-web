/** Port of SoundEffectsPlayer tone sequences (Web Audio API). */

export type SoundEffect =
  | "quizStart"
  | "correct"
  | "incorrect"
  | "next"
  | "toggleOn";

const TONES: Record<
  SoundEffect,
  { frequency: number; duration: number; volume: number }[]
> = {
  quizStart: [
    { frequency: 392, duration: 0.06, volume: 0.16 },
    { frequency: 523, duration: 0.07, volume: 0.18 },
    { frequency: 659, duration: 0.08, volume: 0.16 },
  ],
  correct: [
    { frequency: 587, duration: 0.06, volume: 0.18 },
    { frequency: 784, duration: 0.09, volume: 0.18 },
  ],
  incorrect: [
    { frequency: 294, duration: 0.08, volume: 0.12 },
    { frequency: 220, duration: 0.09, volume: 0.1 },
  ],
  next: [{ frequency: 494, duration: 0.05, volume: 0.12 }],
  toggleOn: [
    { frequency: 659, duration: 0.05, volume: 0.12 },
    { frequency: 880, duration: 0.06, volume: 0.12 },
  ],
};

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AC) return null;
  if (!sharedCtx) sharedCtx = new AC();
  return sharedCtx;
}

export async function playSound(
  effect: SoundEffect,
  enabled: boolean,
): Promise<void> {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      return;
    }
  }

  let t = ctx.currentTime;
  for (const tone of TONES[effect]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = tone.frequency;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(tone.volume, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + tone.duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + tone.duration + 0.02);
    t += tone.duration * 0.85;
  }
}
