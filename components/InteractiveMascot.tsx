"use client";

import { useId, useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { mascotSrc } from "@/lib/paths";
import { Pixel } from "./Pixel";

const head =
  "M236 407 C212 307 231 231 291 240 Q325 242 408 282 Q502 255 593 280 Q690 221 733 245 Q774 273 753 408 Q799 481 806 589 Q848 583 850 600 Q850 611 836 606 Q826 603 808 604 L807 621 Q852 628 849 645 Q847 655 834 647 Q824 641 799 637 C749 871 235 858 180 637 Q154 638 136 648 Q120 656 123 641 Q127 626 174 621 L173 604 Q152 601 129 607 Q120 609 123 597 Q127 584 172 589 Q175 495 233 407Z";

// Reuse the original iris pixels and highlights inside separate moving SVG layers.
export function Cat({ interactive = false }: { interactive?: boolean }) {
  const id = "cat" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const eyes = [
    {
      x: 354,
      y: 489,
      path: "M271 503Q272 413 346 413C439 417 440 569 379 570L308 570Q273 566 271 503Z",
    },
    {
      x: 605,
      y: 488,
      path: "M699 503Q699 413 621 411C524 409 519 570 581 570L659 570Q697 565 699 503Z",
    },
  ];
  return (
    <svg viewBox="114 231 744 590" className="cat" aria-hidden>
      <defs>
        <clipPath id={id}>
          <path d={head} />
        </clipPath>
        <radialGradient id={id + "white"}>
          <stop stopColor="#fff" />
          <stop offset=".78" stopColor="#f9eefb" />
          <stop offset="1" stopColor="#e4d7ed" />
        </radialGradient>
        <image id={id + "src"} href={mascotSrc} width="1000" height="1000" />
      </defs>
      <g clipPath={`url(#${id})`}>
        <use href={"#" + id + "src"} />
        {interactive &&
          eyes.map(({ x, y, path }, i) => (
            <g key={x}>
              <defs>
                <clipPath id={id + "eye" + i}>
                  <path d={path} />
                </clipPath>
                <clipPath id={id + "pupil" + i}>
                  <ellipse
                    cx={x}
                    cy={y}
                    rx="63"
                    ry="75"
                    transform={`rotate(${i ? 13 : -10} ${x} ${y})`}
                  />
                </clipPath>
              </defs>
              <g clipPath={`url(#${id}eye${i})`}>
                <path d={path} fill={`url(#${id}white)`} />
                <g className="pupil">
                  <use
                    href={"#" + id + "src"}
                    clipPath={`url(#${id}pupil${i})`}
                  />
                </g>
              </g>
              <g className="lid" opacity="0">
                <ellipse
                  cx={x + (i ? 14 : -14)}
                  cy="489"
                  rx="90"
                  ry="91"
                  fill="#a0a4ca"
                />
                <path
                  d={`M${x - (i ? 43 : 68)} 502q54 47 110 0`}
                  fill="none"
                  stroke="#241934"
                  strokeWidth="13"
                  strokeLinecap="round"
                />
              </g>
            </g>
          ))}
      </g>
    </svg>
  );
}

function UnionJack() {
  return (
    <svg viewBox="0 0 600 355" className="flag" aria-hidden>
      <defs>
        <clipPath id="cloth">
          <path d="M9 34C198 122 355 -54 591 35L580 308C387 219 207 403 20 307Z" />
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
      gsap.to(root.querySelectorAll(".pupil"), {
        x: x * 14,
        y: y * 8,
        ...opts,
      });
      if (reduce) return;
      gsap.to(root.querySelector(".tilt"), {
        rotateY: x * 10,
        rotateX: -y * 9,
        ...opts,
      });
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
    const root = scene.current!;
    setMood((m) => (m + 1) % 4);
    onPet();
    gsap.fromTo(
      root.querySelector(".jump"),
      { y: 0 },
      {
        y: -32,
        duration: 0.23,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
        overwrite: true,
      },
    );
    gsap.fromTo(
      root.querySelectorAll(".lid"),
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.08,
        repeat: 1,
        repeatDelay: 0.14,
        yoyo: true,
        overwrite: true,
      },
    );
  }
  return (
    <div ref={scene} className="scene">
      <div className="flag-wrap">
        <UnionJack />
      </div>
      <div className="cat-shadow" />
      <button className="cat-action" aria-label={label} onClick={pet}>
        <span className="jump">
          <span className="tilt">
            <Cat interactive />
          </span>
        </span>
      </button>
      <div className="bubble">
        <span key={mood}>{["Hello!", "Meow!", "Hi!", "Purr!"][mood]}</span>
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
