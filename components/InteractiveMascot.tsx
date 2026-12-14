"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { Pixel } from "./Pixel";

import { Lexi } from "./Lexi";
export { Cat } from "./Cat";

function UnionJack() {
  return (
    <svg viewBox="0 0 600 355" className="flag" aria-hidden>
      <defs>
        <clipPath id="cloth">
          <path d="M17 55H55V69H147V55H206V39H260V21H330V9H446V16H512V30H582V65H601V286H575V316H538V299H425V310H354V322H282V339H190V352H84V335H27V310H9V80H17Z" />
        </clipPath>
        <linearGradient id="silk">
          <stop stopColor="#fdf2ff" stopOpacity=".55" />
          <stop offset=".19" stopColor="#310a82" stopOpacity=".35" />
          <stop offset=".48" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".75" stopColor="#29086d" stopOpacity=".15" />
          <stop offset=".92" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#51229f" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <g clipPath="url(#cloth)">
        <path fill="#444be7" d="M0 0h600v355H0z" />
        <path
          id="cross"
          d="M0 29C204 211 398 133 600 310M0 307C188 289 392 52 600 33"
          fill="none"
          stroke="white"
          strokeWidth="60"
        />
        <path
          d="M0 24C204 206 398 128 600 305M0 315C188 297 392 60 600 41"
          fill="none"
          stroke="#ff345a"
          strokeWidth="22"
        />
        <path
          d="M0 166C194 258 402 70 600 176M300 0v355"
          fill="none"
          stroke="white"
          strokeWidth="99"
        />
        <path
          d="M0 166C194 258 402 70 600 176M300 0v355"
          fill="none"
          stroke="#fa3154"
          strokeWidth="59"
        />
        <path fill="url(#silk)" d="M0 0h600v355H0z" />
      </g>
    </svg>
  );
}

export function InteractiveMascot({
  label,
  onPet,
}: {
  label: string;
  onPet: () => void;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState(0);
  useEffect(() => {
    const root = scene.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = root.getBoundingClientRect();
      const dx = e.clientX - rect.x - rect.width * 0.5;
      const dy = e.clientY - rect.y - rect.height * 0.52;
      const distance = Math.max(130, Math.hypot(dx, dy));
      const x = dx / distance,
        y = dy / distance;
      const opts = {
        overwrite: "auto" as const,
        duration: 0.48,
        ease: "power3.out",
      };
      if (reduce) return;
      gsap.to(root.querySelector(".flag-wrap"), {
        x: -x * 14,
        y: -y * 10,
        ...opts,
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  function pet() {
    setMood((m) => m + 1);
    onPet();
  }
  return (
    <div ref={scene} className="scene">
      <div className="flag-wrap">
        <UnionJack />
      </div>
      <div className="cat-shadow" />
      <button className="cat-action" aria-label={label} onClick={pet}>
        <Lexi pet={mood} />
      </button>
      <div className="bubble">
        <span key={mood}>{["Hello!", "Meow!", "Hi!", "Purr!"][mood % 4]}</span>
      </div>
      <Pixel name="heart" className="bonus heart" />
      <Pixel name="star" className="bonus star" />
      <Pixel name="star" className="bonus tiny-star" />
      <Pixel name="alien" className="bonus alien" />
      <Pixel name="plus" className="bonus plus" />
      <i className="cube cube-one" />
      <i className="cube cube-two" />
      <i className="cube cube-three" />
    </div>
  );
}
