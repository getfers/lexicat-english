import { flightBounds } from "../lib/flight";
import assert from "node:assert/strict";
import { test } from "node:test";
import { stories, places, route, completed } from "../lib/stories";
import { clean, glossary } from "../lib/glossary";
import { round } from "../lib/practice";
import { levels } from "../lib/content";

test("Each level visits every location and requires all three games", () => {
  assert.equal(stories.length, levels.length);
  stories.forEach((level) => assert.equal(level.length, places.length));
  assert.equal(
    completed({ reply: 0, passed: ["phrase", "phrase", "audio"] }),
    false,
  );
  assert.equal(completed({ reply: 1, passed: [...route] }), true);
});

for (const [level, course] of stories.entries()) {
  for (const [stop, story] of course.entries()) {
    test(levels[level].code + " / " + places[stop].en, () => {
      assert.equal(story.lines.length, 5);
      assert.equal(story.answers.length, 2);
      for (const line of [...story.lines, ...story.answers]) {
        const words = line.en.split(" ").map(clean);
        assert.ok(words.includes(line.focus), line.en);
        assert.ok(line.ru && line.note && line.tip);
        for (const token of words) {
          assert.ok(
            glossary[token]?.ipa && glossary[token]?.ru,
            "Missing " + token,
          );
        }
      }
      for (const [reply, answer] of story.answers.entries()) {
        const heard = [...story.lines, answer];
        const phrases = heard.map((l) => l.en.replace(/[.,!?]/g, ""));
        const words = heard.map((l) => l.focus);
        for (const id of route) {
          const pool = id === "slash" ? words : phrases;
          for (let repeat = 0; repeat < 12; repeat++) {
            const deck = round(id, story, reply);
            assert.equal(deck.length, 3);
            assert.equal(new Set(deck.map((q) => q.target.en)).size, 3);
            for (const { target, options } of deck) {
              assert.ok(pool.includes(target.en));
              assert.ok(target.ru);
              if (id === "phrase") {
                assert.deepEqual(
                  options.slice().sort(),
                  target.en.split(" ").sort(),
                );
                assert.notEqual(options.join(" "), target.en);
              } else {
                assert.equal(new Set(options).size, 4);
                assert.ok(options.includes(target.en));
                assert.ok(options.every((x) => pool.includes(x)));
              }
            }
          }
        }
      }
    });
  }
}
test("The entire flying sprite stays inside the ribbon even at the four corners", () => {
  for (const [w, h] of [
    [320, 112],
    [1024, 112],
    [1920, 168],
  ]) {
    const sh = h * 0.61,
      sw = (sh * 13) / 6;
    for (const a of [-0.215, 0, 0.215])
      for (const x of [-500, w + 500])
        for (const y of [-500, h + 500]) {
          const [cx, cy] = flightBounds(x, y, w, h, sw, sh, a);
          for (const dx of [-sw / 2, sw / 2])
            for (const dy of [-sh / 2, sh / 2]) {
              const px = cx + dx * Math.cos(a) - dy * Math.sin(a),
                py = cy + dx * Math.sin(a) + dy * Math.cos(a);
              assert.ok(px >= 2 && px <= w - 2 && py >= 2 && py <= h - 2);
            }
        }
  }
});
