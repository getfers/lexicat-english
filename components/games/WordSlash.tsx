import type { Entry, Level, Translate } from "@/lib/content";
import { Cat } from "../InteractiveMascot";

export function WordSlash({
  target,
  options,
  guess,
  level,
  t,
  duration,
  paused,
}: {
  target: Entry;
  options: string[];
  guess: (s: string) => void;
  level: Level;
  t: Translate;
  duration: number;
  paused: boolean;
}) {
  return (
    <>
      <h2>{target.ru}</h2>
      <div
        className="flight"
        onPointerMove={(event) => {
          if (!event.buttons) return;
          const tile = document
            .elementFromPoint(event.clientX, event.clientY)
            ?.closest("[data-word]");
          if (
            tile instanceof HTMLButtonElement &&
            event.currentTarget.contains(tile) &&
            tile.dataset.word
          )
            guess(tile.dataset.word);
        }}
      >
        {options.map((option, i) => (
          <div className={"lane lane-" + i} key={option}>
            <div
              className="flying"
              style={{
                animationDuration: duration + "s",
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              <button
                className="tile glass"
                onClick={() => guess(option)}
                data-word={option}
              >
                {option}
              </button>
            </div>
          </div>
        ))}
      </div>
      {level === 0 && (
        <div className="hint">
          <Cat />
          {t("Начинается с", "Starts with")} «{target.en[0].toUpperCase()}»
        </div>
      )}
    </>
  );
}
