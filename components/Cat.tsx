import { useId } from "react";
import { mascotSrc } from "@/lib/paths";

// Portraits in the lessons show only the head, following the original jaw line.
export function Cat() {
  const id = useId().replace(/\W/g, "");
  return (
    <svg viewBox="192 232 600 480" className="cat" aria-hidden>
      <clipPath id={id}>
        <path d="M192 232H792V669L651 677C583 711 410 709 330 677L192 669Z" />
      </clipPath>
      <image
        href={mascotSrc}
        x={192}
        y={232}
        width="600"
        height="700"
        clipPath={`url(#${id})`}
      />
    </svg>
  );
}

const eyes = [
  {
    x: 376,
    opening:
      "M316 458C316 419 341 389 374 389C411 389 439 418 438 460Q437 517 403 517L346 517Q317 516 316 458Z",
    iris: "M334 453C334 419 356 392 382 392C415 391 437 424 437 458C437 490 420 511 391 511Q336 509 334 453Z",
  },
  {
    x: 603,
    opening:
      "M537 460C537 419 567 389 603 389C644 389 666 421 665 462Q664 516 630 517L575 517Q537 517 537 460Z",
    iris: "M538 460C538 422 565 392 594 392C620 392 641 415 641 448C641 485 618 511 590 511C559 511 538 493 538 460Z",
  },
];

export function SeatedCat() {
  const id = "lexi" + useId().replace(/\W/g, "");
  return (
    <svg className="seated-cat" viewBox="192 232 600 700" aria-hidden>
      <defs>
        <image
          id={id}
          x="192"
          y="232"
          href={mascotSrc}
          width="600"
          height="700"
        />
        <radialGradient id={id + "white"} cy=".62" r=".61">
          <stop stopColor="#fffafd" />
          <stop offset=".76" stopColor="#fbf1fc" />
          <stop offset="1" stopColor="#c2aecb" />
        </radialGradient>
        <linearGradient id={id + "skin"} x2="0" y2="1">
          <stop stopColor="#a1a5cb" />
          <stop offset=".62" stopColor="#a4a4c7" />
          <stop offset="1" stopColor="#e4a5b3" />
        </linearGradient>
      </defs>
      <use href={"#" + id} />
      {eyes.map(({ x, opening, iris }, i) => (
        <g key={x}>
          <clipPath id={id + "socket" + i}>
            <path d={opening} />
          </clipPath>
          <clipPath id={id + "iris" + i}>
            <path d={iris} />
          </clipPath>
          <g clipPath={`url(#${id}socket${i})`}>
            <path d={opening} fill={`url(#${id}white)`} />
            <g className="pupil">
              <use href={"#" + id} clipPath={`url(#${id}iris${i})`} />
            </g>
          </g>
          <g className="blink" opacity={0}>
            <rect
              x={x - 70}
              y={378}
              width="141"
              height="144"
              rx="58"
              fill={`url(#${id}skin)`}
            />
            <path
              d={`M${x - 49} 461 q49 43 98 0`}
              stroke="#302341"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
