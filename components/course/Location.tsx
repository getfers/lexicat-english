"use client";
import { useEffect, useRef } from "react";
import { actor } from "./Actor";
import { scenery } from "./scenery";

type Props = {
  place: number;
  guest?: boolean;
  talking?: boolean;
  glad?: boolean;
  paused?: boolean;
};

export function Location({
  place,
  guest,
  talking = false,
  glad = false,
  paused = false,
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d", { alpha: false });
    if (!ctx) return;
    const still =
      guest === undefined ||
      paused ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0,
      last = -Infinity,
      shift = 0,
      target = 0;
    function draw(t: number) {
      if (!ctx) return;
      ctx.save();
      // Center the same 336×112 world on every screen. Never stretch its pixels.
      ctx.translate(
        Math.round((el.width - 336) / 2),
        Math.round((el.height - 112) / 2),
      );
      scenery(ctx, place, t, Math.round(shift));
      if (guest !== undefined) {
        const gap = Math.min(43, Math.round(el.width * 0.225));
        actor(ctx, 168 - gap, place, false, !guest, talking, glad, t);
        actor(ctx, 168 + gap, place, true, guest, talking, glad, t);
      }
      ctx.restore();
    }
    function fit() {
      const ratio = el.clientWidth / Math.max(1, el.clientHeight);
      el.width = Math.max(1, Math.min(336, Math.round(112 * ratio)));
      el.height = Math.min(112, Math.max(102, Math.round(336 / ratio)));
      draw(still ? 0 : performance.now());
    }
    function tick(t: number) {
      if (t - last > 65) {
        shift += (target - shift) * 0.32;
        draw(t);
        last = t;
      }
      frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      target = (e.offsetX / el.clientWidth - 0.5) * 8;
    }
    function leave() {
      target = 0;
    }
    const resize = new ResizeObserver(fit);
    resize.observe(el);
    fit();
    if (!still) {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      frame = requestAnimationFrame(tick);
    }
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [place, guest, talking, glad, paused]);
  return <canvas aria-hidden ref={canvas} className="location" />;
}
