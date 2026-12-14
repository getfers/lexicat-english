"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { mascotSrc } from "@/lib/paths";
import { Brand } from "./Pixel";

export function Preloader() {
  const cover = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const asset = new Image();
    asset.src = mascotSrc;
    let disposed = false;
    const ctx = gsap.context(() => {
      const value = { progress: 0 };
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const update = () => {
        if (counter.current)
          counter.current.textContent = Math.round(value.progress) + "%";
      };
      const timeline = gsap
        .timeline()
        .to(value, {
          progress: 92,
          duration: reduce ? 0.1 : 0.72,
          ease: "power2.inOut",
          onUpdate: update,
        })
        .to(value, {
          progress: 100,
          duration: reduce ? 0.05 : 0.2,
          onUpdate: update,
        })
        .to(cover.current, {
          autoAlpha: 0,
          filter: "blur(18px)",
          duration: reduce ? 0.1 : 0.45,
        })
        .from(
          ".hero-copy, .scene",
          {
            opacity: 0,
            y: reduce ? 0 : 24,
            duration: reduce ? 0.1 : 0.72,
            stagger: 0.06,
            ease: "power3.out",
          },
          "<",
        );
      const loaded = Promise.allSettled([document.fonts.ready, asset.decode()]);
      // Release the last part of the reveal once the artwork and type are ready.
      const resume = () => {
        if (!disposed) timeline.play();
      };
      timeline.addPause(reduce ? 0.1 : 0.72, () => {
        void Promise.race([
          loaded,
          new Promise((resolve) => setTimeout(resolve, 1100)),
        ]).then(resume);
      });
    });
    return () => {
      disposed = true;
      ctx.revert();
    };
  }, []);
  return (
    <div ref={cover} className="loader" aria-hidden>
      <Brand />
      <span ref={counter}>0%</span>
    </div>
  );
}
