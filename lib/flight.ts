// Axis-aligned extent of a rotated sprite, including room for subpixel rounding.
export function flightBounds(
  x: number,
  y: number,
  width: number,
  height: number,
  spriteWidth: number,
  spriteHeight: number,
  angle: number,
) {
  const cos = Math.abs(Math.cos(angle)),
    sin = Math.abs(Math.sin(angle));
  const clamp = (n: number, size: number, extent: number) => {
    const margin = Math.min(size / 2, extent / 2 + 3);
    return Math.max(margin, Math.min(size - margin, n));
  };
  return [
    clamp(x, width, spriteWidth * cos + spriteHeight * sin),
    clamp(y, height, spriteHeight * cos + spriteWidth * sin),
  ] as const;
}
