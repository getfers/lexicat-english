"use client";
import { useEffect, useRef } from "react";

export function CursorTrail() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (
      !matchMedia(
        "(any-pointer:fine) and (prefers-reduced-motion:no-preference)",
      ).matches
    )
      return;
    const el = canvas.current!,
      ctx = el.getContext("2d")!;
    let frame = 0,
      lastX = 0,
      lastY = 0,
      last = 0;
    const particles: {
      x: number;
      y: number;
      size: number;
      born: number;
      color: string;
      dot: boolean;
    }[] = [];
    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      el.width = innerWidth * ratio;
      el.height = innerHeight * ratio;
      ctx.scale(ratio, ratio);
    }
    function draw(now: number) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      while (particles.length && now - particles[0].born > 440)
        particles.shift();
      for (const p of particles) {
        const age = Math.max(0, (now - p.born) / 440),
          s = p.size * (1 - age);
        ctx.fillStyle = ctx.shadowColor = p.color;
        ctx.globalAlpha = 0.68 * (1 - age);
        ctx.shadowBlur = p.dot ? 8 : 0;
        if (p.dot) {
          ctx.beginPath();
          ctx.arc(p.x, p.y + age * 12, s * 0.4, 0, 2 * Math.PI);
          ctx.fill();
        } else ctx.fillRect(p.x, p.y + age * 18, s, s);
      }
      frame = particles.length ? requestAnimationFrame(draw) : 0;
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const now = performance.now(),
        x = e.clientX,
        y = e.clientY;
      const d = Math.hypot(x - lastX, y - lastY);
      if (d < 9) return;
      const speed = Math.min(3, d / Math.max(1, now - last));
      particles.push({
        x: x + Math.random() * 12 - 6,
        y: y + Math.random() * 12 - 6,
        size: 3 + speed * 2,
        born: now,
        color: ["#7343ff", "#ff6196", "#489fff", "#46e680"][
          Math.floor(Math.random() * 4)
        ],
        dot: Math.random() > 0.5,
      });
      lastX = x;
      lastY = y;
      last = now;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <canvas
      aria-hidden
      ref={canvas}
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
