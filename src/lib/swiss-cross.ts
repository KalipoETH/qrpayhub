/**
 * Swiss cross overlay for Swiss QR-bill codes.
 * SIX: 7 × 7 mm cross on a 46 × 46 mm code (≈ 15.2 % of the symbol width),
 * error correction level M. The graphic is a black square with a white cross,
 * surrounded by a thin white border.
 *
 * Proportions of the cross follow the Swiss flag: in a 32-unit square the cross
 * is 20 units long and 6 units thick.
 */

export type Rect = { x: number; y: number; w: number; h: number; color: '#FFFFFF' | '#000000' };

export const SWISS_CROSS_RATIO = 7 / 46;

/** Rectangles to draw, in pixel coordinates, for a symbol at (offset, offset) of size `symbolPx`. */
export function swissCrossRects(symbolPx: number, offset: number): Rect[] {
  const size = symbolPx * SWISS_CROSS_RATIO;          // outer (white border included)
  const x0 = offset + (symbolPx - size) / 2;
  const border = size * (0.5 / 7);                     // ≈ 0.5 mm white border
  const black = size - 2 * border;
  const bx = x0 + border;
  const len = black * (20 / 32);
  const thick = black * (6 / 32);
  const c = bx + black / 2;
  return [
    { x: x0, y: x0, w: size, h: size, color: '#FFFFFF' },
    { x: bx, y: bx, w: black, h: black, color: '#000000' },
    { x: c - thick / 2, y: c - len / 2, w: thick, h: len, color: '#FFFFFF' },
    { x: c - len / 2, y: c - thick / 2, w: len, h: thick, color: '#FFFFFF' },
  ];
}

/** Draws the cross onto a canvas that holds a QR code rendered with `margin` quiet-zone modules. */
export function drawSwissCross(canvas: HTMLCanvasElement, moduleCount: number, margin: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const modulePx = canvas.width / (moduleCount + 2 * margin);
  const symbolPx = moduleCount * modulePx;
  for (const r of swissCrossRects(symbolPx, margin * modulePx)) {
    ctx.fillStyle = r.color;
    ctx.fillRect(r.x, r.y, r.w, r.h);
  }
}
