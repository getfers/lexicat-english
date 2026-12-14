const ink = "#302344",
  cream = "#fff4cc",
  wood = "#9f5042",
  gold = "#ffc360";
const letters: Record<string, string[]> = {
  C: ["111", "100", "100", "100", "111"],
  A: ["010", "101", "111", "101", "101"],
  F: ["111", "100", "110", "100", "100"],
  E: ["111", "100", "110", "100", "111"],
  T: ["111", "010", "010", "010", "010"],
  G: ["111", "100", "101", "101", "111"],
  "2": ["111", "001", "111", "100", "111"],
  "4": ["101", "101", "111", "001", "001"],
};
export function scenery(
  ctx: CanvasRenderingContext2D,
  place: number,
  time: number,
  shift: number,
) {
  function box(x: number, y: number, w: number, h: number, color: string) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function disc(x: number, y: number, r: number, color: string) {
    for (let i = -r; i <= r; i++) {
      const m = Math.floor(Math.sqrt(r * r - i * i));
      box(x - m, y + i, 2 * m + 1, 1, color);
    }
  }
  function label(x: number, y: number, text: string, color: string) {
    Array.from(text, (ch, i) =>
      letters[ch]?.forEach((row, j) =>
        row.split("").forEach((bit, k) => {
          if (bit === "1") box(x + 4 * i + k, y + j, 1, 1, color);
        }),
      ),
    );
  }
  function plant(x: number, y: number) {
    box(x - 6, y - 11, 13, 11, ink);
    box(x - 5, y - 10, 11, 9, "#d56b4b");
    box(x - 4, y - 8, 3, 7, "#ffaf5d");
    box(x - 7, y - 12, 15, 4, ink);
    box(x - 6, y - 11, 13, 2, "#ffcf84");
    for (let i = -2; i <= 2; i++) {
      for (let j = 0; j < 12; j++) {
        const k = x + i * j * 0.46,
          top = y - 13 - j + Math.abs(i) * j * 0.24;
        box(k - 1, top, 3, 2, "#174552");
        if (j > 4) {
          box(k - 2, top - 5, 5, 6, "#21685e");
          box(k - 1, top - 5, 3, 4, i > 0 ? "#3aa578" : "#77cc7c");
          box(k - 1, top - 6, 2, 1, "#b6e779");
        }
      }
    }
  }
  function lamp(x: number, y: number) {
    box(x, 0, 1, y, ink);
    box(x - 3, y, 7, 3, ink);
    for (let i = 0; i < 5; i++)
      box(x - 3 - i, y + 2 + i, 7 + i * 2, 1, "#503044");
    box(x - 8, y + 7, 17, 2, ink);
    box(x - 7, y + 8, 15, 1, gold);
    box(x - 3, y + 9, 7, 2, cream);
    for (let i = 0; i < 35; i++)
      box(
        x - 7 - Math.floor(i / 2),
        y + 9 + i,
        15 + 2 * Math.floor(i / 2),
        1,
        "#ffdf7524",
      );
  }
  function sky() {
    const night = place === 2;
    const colors = night
      ? ["#6753ad", "#ae76d1", "#f690a1", "#ffae8b"]
      : ["#63baf2", "#8fd4ff", "#b5e3fc", "#ffdbb0"];
    colors.forEach((v, i) => box(-12, i * 14, 360, 16, v));
    disc(184, 20, 10, night ? "#fff1c4" : "#fff7dd");
    for (let i = 0; i < 9; i++) {
      const x = ((i * 59 + time / 580) % 394) - 42,
        y = 8 + ((i * 19) % 28);
      box(x, y, 28, 2, "#fff9e885");
      box(x + 4, y - 3, 13, 3, "#fff9e885");
      box(x + 9, y - 5, 6, 2, "#fff9e885");
    }
    for (let i = 0; i < 35; i++) {
      const y = 29 + ((i * 27) % 21);
      box(i * 11 - 10, y, 10, 62 - y, night ? "#564181" : "#8d99ce");
      for (let j = y + 2; j < 55; j += 5)
        for (let k = 0; k < 3; k++)
          box(i * 11 - 9 + k * 3, j, 2, 2, (j + k) % 3 ? "#ffdfa3" : "#695784");
    }
    if (!place) {
      box(163, 24, 11, 33, "#9f635c");
      box(164, 26, 8, 31, "#ec9852");
      box(162, 24, 13, 2, ink);
      for (let i = 0; i < 14; i++) {
        const m = Math.floor(i * 0.38);
        box(168 - m, 10 + i, m * 2 + 1, 1, "#504264");
      }
      disc(168, 31, 5, ink);
      disc(168, 31, 4, cream);
      box(168, 28, 1, 4, ink);
      box(168, 31, 3, 1, ink);
    }
  }
  function panes(start: number, end: number, stride: number, base: string) {
    for (let x = start; x < end; x += stride) {
      box(x, 0, 3, 62, base);
      box(x + 3, 0, 1, 62, "#ffffff79");
      for (let y = 0; y < 40; y++)
        box(x + 6 + Math.floor(y * 0.43), y, 5, 1, "#ffffff27");
    }
    box(start, 5, end - start, 3, base);
    box(start, 56, end - start, 5, base);
  }
  function cafe() {
    panes(73, 265, 38, wood);
    for (const x of [-10, 264]) {
      box(x, 0, 84, 66, "#cc7355");
      for (let i = 0; i < 14; i++)
        for (let j = 0; j < 7; j++)
          box(x + j * 12 + (i % 2) * 4, i * 5, 10, 4, "#e68c60");
      box(x, 0, 84, 4, ink);
      box(x, 4, 84, 2, "#743544");
      box(x + 15, 12, 52, 36, ink);
      box(x + 17, 14, 48, 32, gold);
      box(x + 18, 15, 46, 30, "#26414c");
      label(x + 33, 19, "CAFE", cream);
      for (let i = 0; i < 4; i++) {
        box(x + 23, 28 + i * 4, 15 + (i % 3) * 4, 1, "#bbdfc8");
        box(x + 53, 28 + i * 4, 6, 1, gold);
      }
    }
    box(-10, 60, 360, 24, "#773844");
    for (let x = -5; x < 346; x += 10) {
      box(x, 62, 9, 20, wood);
      box(x + 1, 65, 1, 15, "#d47950");
    }
    box(-10, 56, 360, 6, ink);
    box(-10, 57, 360, 3, "#f2a061");
    box(-10, 57, 360, 1, cream);
    for (const x of [70, 236]) {
      box(x, 36, 28, 20, ink);
      box(x + 1, 37, 26, 6, "#dd5e56");
      box(x + 2, 37, 24, 1, "#ffb073");
      box(x + 5, 45, 19, 10, "#745777");
      box(x + 7, 45, 7, 2, ink);
      box(x + 18, 45, 4, 4, ink);
      box(x + 20, 39, 3, 2, gold);
    }
    for (const x of [49, 81, 161, 248, 283]) {
      box(x + 8, 50, 4, 4, cream);
      box(x + 9, 51, 2, 2, wood);
      box(x, 49, 9, 6, cream);
      box(x, 49, 9, 1, ink);
      box(x - 1, 55, 12, 1, "#ffca91");
      for (let i = 0; i < 8; i++)
        box(
          x + 4 + Math.sin(i * 0.75 + time * 0.004),
          46 - i,
          1,
          1,
          "#ffffffbb",
        );
    }
    for (const x of [100, 203, 260]) plant(x, 56);
    for (const x of [75, 144, 195, 261]) lamp(x, 6 + (x % 7));
  }
  function airport() {
    box(-10, 48, 360, 27, "#778faf");
    box(-10, 48, 360, 6, "#a4b9d1");
    for (let i = -10; i < 350; i += 28) box(i, 53, 14, 1, cream);
    const x = 157 + Math.sin(time * 0.00017) * 36;
    box(x - 32, 34, 66, 8, "white");
    box(x - 29, 42, 59, 3, "#424582");
    box(x + 33, 36, 6, 6, "white");
    box(x + 38, 39, 4, 3, "white");
    box(x + 33, 36, 4, 2, ink);
    for (let i = 0; i < 14; i++) {
      box(x - 38 + i * 0.7, 21 + i, 7, 1, i < 6 ? "#ea4d59" : "#444e93");
      box(x - i, 40 + i, 9, 1, "#ceddeb");
      box(x - 24 + i * 4, 36, 2, 2, "#3d5896");
    }
    box(x - 21, 45, 3, 4, ink);
    box(x + 27, 45, 3, 4, ink);
    box(-10, 60, 360, 23, "#63799c");
    box(-10, 63, 360, 1, "#b5d5ef");
    box(-10, 79, 360, 4, "#3d4a72");
    panes(-6, 347, 39, "#36456e");
    for (const n of [51, 167, 283]) {
      box(n - 17, 0, 2, 13, ink);
      box(n + 15, 0, 2, 13, ink);
      box(n - 24, 9, 48, 16, ink);
      box(n - 23, 10, 46, 14, gold);
      label(n - 19, 14, "GATE 24", ink);
      box(n + 11, 16, 8, 1, ink);
      for (let i = 0; i < 4; i++) box(n + 15 + i, 13 + i, 1, 7 - 2 * i, ink);
    }
    for (const n of [1, 66, 240, 305]) {
      box(n, 47, 24, 15, ink);
      box(n + 1, 48, 22, 12, "#4c68be");
      for (let i = 0; i < 4; i++) box(n + 4, 50 + 2 * i, 15 - i, 1, cream);
      box(n - 5, 62, 35, 22, "#333b75");
      box(n - 4, 63, 33, 3, "#f0ebff");
      box(n - 3, 68, 31, 14, "#5268b6");
      box(n + 5, 71, 16, 3, gold);
    }
  }
  function office() {
    box(-10, 60, 360, 23, "#44396d");
    box(-10, 79, 360, 4, "#352347");
    box(-10, 80, 360, 1, "#8b64ab");
    panes(-13, 348, 40, "#3f2a69");
    for (let x = 10; x < 345; x += 66) {
      box(x - 6, 59, 62, 4, ink);
      box(x - 5, 59, 60, 2, "#ec966d");
      box(x - 2, 63, 4, 20, ink);
      box(x + 45, 63, 4, 20, ink);
      box(x + 8, 28, 34, 27, ink);
      box(x + 9, 30, 32, 22, "#212349");
      box(x + 20, 55, 10, 4, ink);
      for (let i = 0; i < 8; i++)
        box(
          x + 11 + (i % 3) * 2,
          32 + i * 2,
          8 + ((i * 7) % 16),
          1,
          ["#88f4ce", "#948afa", "#fa83af"][i % 3],
        );
      if (time % 1000 < 600) box(x + 11, 48, 2, 2, cream);
      plant(x, 59);
    }
    for (let x = 23; x < 342; x += 64) {
      box(x, 8, 34, 4, ink);
      box(x + 1, 10, 32, 2, "#fff6b8");
      box(x + 16, 0, 1, 8, ink);
    }
  }
  function gallery() {
    box(-10, 0, 360, 84, "#3f5b75");
    for (let x = -13; x < 350; x += 12) box(x, 0, 1, 82, "#354a6b");
    for (let i = -2; i <= 2; i++) {
      const x = 168 + i * 72;
      box(x - 25, 17, 52, 43, ink);
      box(x - 26, 15, 52, 43, wood);
      box(x - 25, 16, 50, 41, gold);
      box(x - 24, 17, 48, 39, "#b46c40");
      box(x - 22, 19, 44, 35, cream);
      box(x - 19, 22, 38, 29, !i ? "#ea8584" : "#9889ec");
      disc(x + 7, 32, 7, gold);
      if (!i) {
        for (let j = -19; j < 19; j++) {
          let h = Math.round(Math.abs(j + 6) * 0.8);
          box(x + j, 33 + Math.min(17, h), 1, 18 - Math.min(17, h), "#573e8d");
          box(
            x + j,
            40 + Math.floor(4 * Math.sin(j / 5)),
            1,
            11 - Math.floor(4 * Math.sin(j / 5)),
            "#29809a",
          );
        }
      } else {
        disc(x - 8, 33, 8, "#313461");
        box(x + 1, 29, 6, 22, "#fd7a6a");
        box(x - 12, 41, 20, 5, "#5cccb4");
      }
      box(x - 5, 61, 10, 4, cream);
      lamp(x, 0);
    }
    box(-10, 78, 360, 5, "#292444");
    box(-10, 78, 360, 1, gold);
  }
  ctx.save();
  ctx.translate(-shift, 0);
  sky();
  ctx.translate(shift * 2, 0);
  [cafe, airport, office, gallery][place]();
  ctx.restore();
  const base = ["#bc6750", "#9dc3dd", "#6e5f91", "#ad87a0"][place];
  box(-10, 83, 360, 29, base);
  for (let i = 0; i < 4; i++) {
    box(-10, 83 + i * 8, 360, 1, "#231b434f");
    for (let x = (i % 2) * 17 - 35; x < 350; x += 35) {
      box(x, 83 + i * 8, 1, 8, "#231b434f");
      box(x + 1, 84 + i * 8, 31, 1, "#ffefcc52");
      box(x + 9, 87 + i * 8, 11, 1, "#ffe7c42e");
    }
  }
  if (place === 3) {
    box(85, 84, 166, 28, "#ab385a");
    box(85, 86, 166, 1, gold);
    box(85, 108, 166, 1, gold);
  }
  if (place === 1) {
    box(238, 65, 9, 28, ink);
    box(240, 67, 5, 8, base);
    box(233, 75, 18, 23, ink);
    box(234, 76, 16, 20, "#ff715e");
    for (let i = 0; i < 3; i++) box(236 + i * 5, 78, 2, 16, "#fac26b");
  }
  for (const x of [24, 80, 256, 312]) plant(x, 91);
  for (let i = 0; i < 24; i++)
    box((i * 71) % 336, 76 - ((i * 13 + time / 128) % 73), 1, 1, "#fff8c694");
}
