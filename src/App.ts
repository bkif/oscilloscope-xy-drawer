import { sampleShapePoints, type PresetShape } from "./audio/xySynth";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:20px;display:flex;flex-direction:column;align-items:center;gap:10px;">
      <h1 style="margin:0;font-size:18px;">Oscilloscope XY Drawer</h1>
      <select id="shape">
        <option value="lissajous">Lissajous</option>
        <option value="star">Star</option>
        <option value="cube">Circle/Cube</option>
      </select>
      <canvas id="xy-canvas" width="420" height="420" style="border:1px solid #14532d;border-radius:10px;background:#000;"></canvas>
    </div>
  `;

  const canvas = root.querySelector<HTMLCanvasElement>("#xy-canvas")!;
  const ctx = canvas.getContext("2d")!;
  const shapeSel = root.querySelector<HTMLSelectElement>("#shape")!;

  const loop = () => {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(0, 0, 420, 420);
    const pts = sampleShapePoints(shapeSel.value as PresetShape);
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach(([x, y], idx) => {
      const px = 210 + x * 160;
      const py = 210 + y * 160;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.stroke();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
