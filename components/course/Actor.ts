// The same grid and palette drive both the full scene and the small postcards.
const head = [
  ".....########....",
  "...##hhhhhhhh##..",
  "..#hhllllllhhhh#.",
  ".#hhlllhhhllhhhh#",
  ".#hlhhhhhhhhhdhh#",
  "#hhhhhhdhhhshdhh#",
  "#hhhhhdsdhsssshhd#",
  "#hhdhdsssssssssh#",
  "#hhdhssfffffffssf#",
  "#hdssfFFFFFFFFFFF#",
  ".#sFsfFFFFFFFFFFF#",
  ".#sFsfFFFFFFFFFFF#",
  "..#shfFrrFFFFFFrr#",
  "..#hdssFFFFFFFFF#",
  "...#ddssFFFFFFF#",
  "....############",
];
const coat = [
  "....#########....",
  "...#ccwsfswcc#...",
  "..#lccwwswccc#...",
  "..#lccdcwcccc#...",
  "..#ccdccccgyc#...",
  "..#ccdccccccc#...",
  "..#dcdccccccc#...",
  "..#ssdccccccc#...",
  "..#FFDccccccc#...",
  "...##Dddddddd#...",
  "....##########...",
];
const legs = [
  "....#bbbbPbbb#...",
  "....#bbbPPbbb#...",
  "....#bbb##bbb#...",
  "....#bbb##bbb#...",
  "...#wwww##wwww#..",
  "...#PPPP##PPPPP#.",
  "...######.######.",
];
// hair, highlights, shadows, skin, shade, outerwear, trim
const palettes = [
  ["#b54a3c", "#ed8650", "#7b3040", "#ffce9d", "#e69374", "#307d76", "#134462"],
  ["#47325b", "#70587a", "#352449", "#d88b64", "#ac554a", "#4e60ac", "#29325e"],
  ["#392947", "#624870", "#2d203a", "#9b5544", "#793748", "#f29a41", "#a44c42"],
  ["#ebaa61", "#ffe490", "#ae5851", "#ffcc9f", "#ed906e", "#9a4280", "#542c63"],
  ["#40336f", "#7255a6", "#2e2454", "#ffc08d", "#e08367", "#8168f3", "#483895"],
];
export function actor(
  ctx: CanvasRenderingContext2D,
  x: number,
  place: number,
  right: boolean,
  active: boolean,
  talking: boolean,
  glad: boolean,
  t: number,
) {
  const [h, l, d, F, s, c, D] = palettes[right ? 4 : place];
  const colors: Record<string, string> = {
    "#": "#251c37",
    h,
    l,
    d,
    F,
    s,
    c,
    D,
    f: F,
    r: "#ef766e",
    w: "#fff7da",
    b: "#464568",
    P: "#26233e",
    y: "#ffcf64",
    g: "#f7a444",
  };
  function dot(x: number, y: number, w: number, height: number, color: string) {
    ctx.fillStyle = colors[color];
    ctx.fillRect(x, y, w, height);
  }
  function sprite(rows: string[], y: number) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++)
        if (row[i] !== ".") dot(i, j + y, 1, 1, row[i]);
    });
  }
  const speaking = active && talking;
  const lift = Number(Math.sin(t * 0.003 + (right ? 1 : 0)) > 0.35);
  ctx.save();
  ctx.translate(x, 98);
  ctx.fillStyle = "#2211384d";
  ctx.fillRect(-21, -2, 42, 5);
  ctx.fillRect(-16, 3, 32, 1);
  ctx.scale(right ? -2 : 2, 2);
  ctx.translate(-9, -32);
  sprite(legs, 25);
  ctx.translate(0, -lift);
  if (!right) {
    dot(1, 9, 7, 10, "#");
    dot(2, 10, 5, 8, "d");
    if (place === 0 || place === 2) {
      dot(0, -2, 8, 7, "#");
      dot(1, -1, 6, 5, "h");
      dot(2, 0, 3, 1, "l");
      dot(2, 3, 6, 1, "y");
    }
  }
  sprite(coat, 15);
  if (!right && place === 0) {
    dot(7, 18, 6, 6, "D");
    dot(8, 21, 4, 2, "c");
    dot(8, 19, 2, 1, "y");
  }
  if (right) {
    dot(2, 16, 5, 2, "D");
    dot(1, 18, 2, 5, "#");
    dot(2, 18, 1, 4, "y");
  }
  if (speaking || glad) {
    const y = 18 + Number(Math.sin(t * 0.014) > 0);
    dot(13, y, 6, 4, "#");
    dot(14, y + 1, 4, 2, "c");
    dot(17, y - 2, 4, 5, "#");
    dot(18, y - 1, 2, 3, "F");
  } else {
    dot(13, 18, 3, 6, "#");
    dot(14, 19, 1, 3, "c");
    dot(14, 22, 1, 1, "F");
  }
  sprite(head, 0);
  if (!right) dot(3, 12, 1, 2, "y");
  if (!right && place === 1) {
    dot(2, 1, 14, 3, "D");
    dot(3, 2, 12, 1, "c");
    dot(4, 4, 14, 1, "#");
    dot(12, 2, 2, 1, "y");
  }
  if (right) {
    dot(2, 3, 3, 1, "l");
    dot(3, 2, 2, 1, "h");
    dot(4, 1, 1, 1, "#");
    dot(2, 0, 2, 2, "#");
  }
  const blink = (t + (right ? 1810 : 0)) % 3600 > 3420;
  for (const i of [9, 15]) {
    if (blink || glad) {
      dot(i, 11, 2, 1, "#");
      if (glad) dot(i + 1, 10, 1, 1, "#");
    } else {
      dot(i, 9, 2, 3, "#");
      dot(i + 1, 9, 1, 1, "w");
      dot(i, 8, 2, 1, "s");
    }
  }
  dot(12, 13, 2, 1, "#");
  if (speaking && t % 300 < 162) {
    dot(11, 13, 4, 1, "#");
    dot(12, 14, 2, 1, "r");
  } else if (glad) {
    dot(11, 12, 1, 1, "#");
    dot(14, 12, 1, 1, "#");
  }
  if (active || glad) {
    ctx.translate(5, Math.round(Math.sin(t * 0.005)) - 11);
    if (glad)
      sprite(
        [".rr.rr.", "rrrwrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."],
        0,
      );
    else
      sprite(
        [
          "#########",
          "#wwwwwww#",
          ".#yyyyy#.",
          "..#yyy#..",
          "...#y#...",
          "....#....",
        ],
        0,
      );
  }
  ctx.restore();
}
