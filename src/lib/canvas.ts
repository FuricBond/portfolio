/**
 * A canvas context that uses the screen's full colour range. `rich` says whether that is Display P3, so the
 * caller can pick its stronger colours; elsewhere it is an ordinary context.
 */
export function openCanvas(canvas: HTMLCanvasElement): { ctx: CanvasRenderingContext2D; rich: boolean } | null {
  const wide = window.matchMedia('(color-gamut: p3)').matches;
  const ctx = canvas.getContext('2d', wide ? { colorSpace: 'display-p3' } : undefined);
  return ctx && { ctx, rich: wide && ctx.getContextAttributes?.().colorSpace === 'display-p3' };
}
