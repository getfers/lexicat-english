const sprites = {
  star: [
    "....a....",
    "...aaa...",
    "...aba...",
    ".aaabaaa.",
    "aabbbbbaa",
    ".aaabaaa.",
    "...aba...",
    "...aaa...",
    "....a....",
  ],
  heart: [
    ".aaa...aaa.",
    "abbbbabbbba",
    "abccbbbbbba",
    "abccbbbbbba",
    "abbbbbbbbba",
    ".abbbbbbba.",
    "..abbbbba..",
    "...abbba...",
    "....aba....",
    ".....a.....",
  ],
  alien: [
    "..a.....a..",
    "...a...a...",
    "..aaaaaaa..",
    ".aabbbbbaa.",
    "aaa.a.a.aaa",
    "aaaaaaaaaaa",
    "a.aaaaaaa.a",
    "a.a.....a.a",
    "...aa.aa...",
  ],
  gamepad: [
    "..aaaaaaaaa..",
    ".aaaaaaaaaaa.",
    ".aabaaaaabaa.",
    "abbbbbaabaaaa",
    "aaabaaaaaabaa",
    "aaaaa...aaaaa",
    "aaa.......aaa",
  ],
  bolt: [
    "....aaaa",
    "...abba.",
    "..abba..",
    ".abba...",
    "abbbbbba",
    "aaaabba.",
    "...aba..",
    "..aba...",
    "..aa....",
    ".a......",
  ],
  plus: ["..aa..", "..aa..", "aaaaaa", "aaaaaa", "..aa..", "..aa.."],
};
const colors = {
  star: ["#ffad17", "#ffe048"],
  heart: ["#ed3167", "#ff527b", "#fff2ee"],
  alien: ["#24d568", "#70ff84"],
  gamepad: ["#7745fe", "#fff"],
  bolt: ["#ffab0c", "#ffde29"],
  plus: ["currentColor"],
};

export function Pixel({
  name,
  className = "",
}: {
  name: keyof typeof sprites;
  className?: string;
}) {
  const sprite = sprites[name];
  return (
    <svg
      aria-hidden
      className={className}
      viewBox={`0 0 ${sprite[0].length} ${sprite.length}`}
      shapeRendering="crispEdges"
    >
      {colors[name].map((fill, i) => (
        <path
          key={fill}
          fill={fill}
          d={sprite
            .map((row, y) =>
              Array.from(row, (v, x) =>
                v === "abc"[i] ? `M${x} ${y}h1v1h-1z` : "",
              ).join(""),
            )
            .join("")}
        />
      ))}
    </svg>
  );
}

export function Brand() {
  return (
    <span className="brand inline-flex items-center">
      <svg viewBox="0 0 32 32" aria-hidden>
        <path
          fill="#7241fc"
          d="M2 3h6v3h4v3h8V6h4V3h6v12h2v10h-3v3h-4v2H7v-2H3v-3H0V15h2z"
        />
        <path fill="white" d="M7 14h4v7H7zm14 0h4v7h-4zM13 22h6v3h-6z" />
      </svg>
      LexiCat
    </span>
  );
}
