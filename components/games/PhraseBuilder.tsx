import { useState } from "react";
import type { Entry, Level, Translate } from "@/lib/content";
import { Cat } from "../InteractiveMascot";

export function PhraseBuilder({
  target,
  options,
  guess,
  level,
  t,
}: {
  target: Entry;
  options: string[];
  guess: (s: string) => void;
  level: Level;
  t: Translate;
}) {
  const [picked, pick] = useState<number[]>([]);
  const correct = target.en.split(" ");
  const mistake = picked.findIndex((n, i) => options[n] !== correct[i]);
  function add(i: number) {
    const next = picked.concat(i);
    pick(next);
    if (next.length === options.length)
      guess(next.map((n) => options[n]).join(" "));
  }
  return (
    <>
      <h2>{target.ru}</h2>
      <div className="sentence blocks">
        {!picked.length && (
          <span>{t("Собери фразу здесь", "Build your sentence here")}</span>
        )}
        {picked.map((n, i) => (
          <button
            className={"tile " + (mistake === i ? "wrong" : "")}
            key={n}
            onClick={() => pick(picked.filter((k) => n !== k))}
          >
            {options[n]}
          </button>
        ))}
      </div>
      <div className="blocks">
        {options.map((word, i) => (
          <button
            disabled={picked.includes(i)}
            className="tile glass"
            key={i}
            onClick={() => add(i)}
          >
            {word}
          </button>
        ))}
      </div>
      <div className="hint">
        <Cat />
        {mistake !== -1
          ? level === 2
            ? t("Проверь выделенное слово", "Check the highlighted word")
            : t("Попробуй", "Try") + " «" + correct[mistake] + "»"
          : level === 0
            ? t("Дальше", "Next") + " «" + (correct[picked.length] ?? "✓") + "»"
            : t(
                "Нажми на слово, чтобы вернуть его",
                "Tap a selected word to undo",
              )}
      </div>
    </>
  );
}
