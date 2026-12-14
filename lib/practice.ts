import type { Game, Entry } from "./content";
import type { Story } from "./stories";
import { glossary } from "./glossary";

function shuffle<T>(input: T[]) {
  const list = input.slice();
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function round(game: Game, story: Story, reply: number) {
  // Both correct answers and distractors come exclusively from the six heard turns.
  const heard = [...story.lines, story.answers[reply]];
  const keyWords = new Set(heard.map((line) => line.focus));
  const words = Array.from(keyWords, (en) => ({ en, ru: glossary[en].ru }));
  const phrases = heard.map(({ en, ru }) => ({
    en: en.replace(/[.,!?]/g, ""),
    ru,
  }));
  const source = game === "slash" ? words : phrases;
  return shuffle(source)
    .slice(0, 3)
    .map((target: Entry) => {
      let options: string[];
      if (game === "phrase") {
        options = shuffle(target.en.split(" "));
        if (options.join(" ") === target.en) options.reverse();
      } else {
        const rest = shuffle(source.filter((item) => item !== target)).slice(
          0,
          3,
        );
        options = shuffle([target, ...rest]).map((item) => item.en);
      }
      return { target, options };
    });
}
