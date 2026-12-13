export type WaveParams = [number, number, number];
export type WaveTab = 'ml' | 'mlops' | 'fullstack';

/** Wave shape per "What I do" tab: [x frequency, y frequency, amplitude]. */
export const WAVES: Record<WaveTab, WaveParams> = {
  ml: [1.2, 0.9, 1],
  mlops: [3.2, 0.4, 2.2],
  fullstack: [0.6, 2.4, 0.5],
};

/** Height of the dot field at grid position (u, v) ∈ [0,1]² and time s (seconds). */
export const waveZ = (u: number, v: number, s: number, f: WaveParams): number =>
  Math.sin(u * 6 * f[0] + s) * Math.cos(v * 5 * f[1] - s * 0.8) * f[2];

/** Ease each value a fraction k of the way toward its target. */
export const approach = (cur: number[], tgt: number[], k = 0.05): number[] => cur.map((c, i) => c + (tgt[i] - c) * k);
