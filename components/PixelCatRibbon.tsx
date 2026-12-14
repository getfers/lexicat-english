"use client";
import { useEffect, useRef } from "react";
import { Lexi } from "./Lexi";

export function PixelCatRibbon() {
  const canvas = useRef<HTMLCanvasElement>(null),
    cat = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")!,
      fly = cat.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = [
      "#54ef86",
      "#aa73ff",
      "#62b4ff",
      "#ff7186",
      "#6538ff",
      "#77eddb",
    ];
    const cells = new Map<
      number,
      { x: number; y: number; born: number; shade: number }
    >();
    let x = 0,
      y = 0,
      gx = 0,
      gy = 0,
      inside = false,
      frame = 0,
      last = 0,
      visible = false,
      w = 0,
      h = 0,
      unit = 0;
    function fit() {
      w = el.clientWidth;
      h = el.clientHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.scale(dpr, dpr);
      unit = h / 8;
      cells.clear();
      x = w * 0.64;
      y = h * 0.5;
      fly.style.transform = `translate3d(${x}px,${y}px,0)`;
    }
    function move(e: PointerEvent) {
      const b = el.getBoundingClientRect();
      inside = true;
      gx = Math.max(25, Math.min(w - 25, e.clientX - b.left));
      gy = Math.max(26, Math.min(h - 26, e.clientY - b.top));
      if (reduce) {
        x = gx;
        y = gy;
        fly.style.transform = `translate3d(${x}px,${y}px,0)`;
      }
    }
    const leave = () => {
      inside = false;
    };
    function render(now: number) {
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      const tx = inside ? gx : w * (0.56 + 0.21 * Math.sin(now * 0.00054));
      const ty = inside ? gy : h * (0.5 + 0.13 * Math.cos(now * 0.0016));
      const dx = tx - x,
        k = 1 - Math.exp(-dt * 9);
      x += dx * k;
      y += (ty - y) * k;
      fly.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.tanh(dx / 140) * 21}deg)`;
      const col = Math.floor(x / unit),
        row = Math.floor(y / unit);
      for (let i = col - 4; i <= col + 4; i++)
        for (let j = 0; j < 8; j++) {
          const d = Math.hypot((col - i) * 0.8, row - j);
          if (d < 1.6 || Math.random() < dt * 0.92 * (3.65 - d)) {
            const key = i * 8 + j;
            if (!cells.has(key) || now - cells.get(key)!.born > 460)
              cells.set(key, {
                x: i * unit,
                y: j * unit,
                born: now,
                shade: Math.floor(Math.random() * colors.length),
              });
          }
        }
      ctx.clearRect(0, 0, w, h);
      for (const [key, c] of cells) {
        const age = (now - c.born) / 1150;
        if (age >= 1) {
          cells.delete(key);
          continue;
        }
        const grad = ctx.createLinearGradient(c.x, c.y, c.x + unit, c.y + unit);
        grad.addColorStop(0, colors[c.shade]);
        grad.addColorStop(1, colors[(c.shade + 1) % colors.length]);
        ctx.fillStyle = key % 4 ? colors[c.shade] : grad;
        ctx.globalAlpha = (1 - age) ** 1.4;
        ctx.fillRect(c.x + 1, c.y + 1, unit - 2, unit - 2);
      }
      if (visible && !reduce) frame = requestAnimationFrame(render);
    }
    const resize = new ResizeObserver(fit);
    resize.observe(el);
    fit();
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(render);
    });
    view.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerup", leave);
    return () => {
      view.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerup", leave);
    };
  }, []);
  return (
    <div className="ribbon" aria-hidden>
      <canvas ref={canvas} />
      <div ref={cat} className="ribbon-fly">
        <Lexi small />
      </div>
    </div>
  );
}
