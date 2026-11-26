export type PresetShape = "lissajous" | "star" | "cube";

export function sampleShapePoints(shape: PresetShape, count = 256): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    if (shape === "lissajous") {
      pts.push([Math.sin(t * 3), Math.sin(t * 2)]);
    } else if (shape === "star") {
      const r = i % 2 === 0 ? 0.9 : 0.4;
      pts.push([Math.cos(t) * r, Math.sin(t) * r]);
    } else {
      pts.push([Math.cos(t) * 0.7, Math.sin(t) * 0.7]);
    }
  }
  return pts;
}
