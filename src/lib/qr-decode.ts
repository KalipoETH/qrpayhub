/**
 * Decodes a QR code from an image file entirely in the browser.
 * Uses the native BarcodeDetector API where available and falls back to jsQR.
 * The image never leaves the device.
 */

type DetectedBarcode = { rawValue: string };
type BarcodeDetectorLike = { detect(source: ImageBitmapSource): Promise<DetectedBarcode[]> };
type BarcodeDetectorCtor = {
  new (options?: { formats?: string[] }): BarcodeDetectorLike;
  getSupportedFormats?: () => Promise<string[]>;
};

const MAX_SIDE = 1600;

async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await img.decode();
    return img;
  } finally {
    // The decoded image stays usable after revoking the object URL.
    URL.revokeObjectURL(url);
  }
}

async function tryBarcodeDetector(img: HTMLImageElement): Promise<string | null> {
  const Ctor = (globalThis as unknown as { BarcodeDetector?: BarcodeDetectorCtor }).BarcodeDetector;
  if (!Ctor) return null;
  try {
    if (Ctor.getSupportedFormats) {
      const formats = await Ctor.getSupportedFormats();
      if (!formats.includes('qr_code')) return null;
    }
    const detector = new Ctor({ formats: ['qr_code'] });
    const codes = await detector.detect(img);
    return codes[0]?.rawValue ?? null;
  } catch {
    return null;
  }
}

async function tryJsQR(img: HTMLImageElement): Promise<string | null> {
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  const { default: jsQR } = await import('jsqr');
  const result = jsQR(data, w, h, { inversionAttempts: 'attemptBoth' });
  return result?.data ?? null;
}

export async function decodeQRFromFile(file: File): Promise<string | null> {
  const img = await loadImage(file);
  return (await tryBarcodeDetector(img)) ?? (await tryJsQR(img));
}
