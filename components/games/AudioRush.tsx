import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { levels, type Entry, type Level, type Translate } from "@/lib/content";
import { voiceLine } from "@/lib/speech";
import { Cat } from "../InteractiveMascot";

export function AudioRush({
  target,
  options,
  guess,
  level,
  t,
  listening,
  paused,
}: {
  target: Entry;
  options: string[];
  guess: (s: string) => void;
  level: Level;
  t: Translate;
  listening: (b: boolean) => void;
  paused: boolean;
}) {
  const [status, set] = useState<"waiting" | "ready" | "error">("waiting");
  const [reading, read] = useState(false);
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const timeout = useRef<number>(0);
  const speak = useCallback(() => {
    const synth = window.speechSynthesis;
    const fail = () => {
      set("error");
      listening(false);
    };
    if (!synth || !window.SpeechSynthesisUtterance) return fail();
    current.current = null;
    synth.cancel();
    clearTimeout(timeout.current);
    const line = voiceLine(target.en, levels[level].rate);
    if (!line) return fail();
    current.current = line;
    line.onstart = () => {
      if (current.current !== line) return;
      clearTimeout(timeout.current);
      set("ready");
      listening(true);
    };
    line.onerror = () => {
      if (current.current !== line) return;
      clearTimeout(timeout.current);
      fail();
    };
    set((prev) => (prev === "error" ? "waiting" : prev));
    timeout.current = window.setTimeout(() => {
      if (current.current === line) fail();
    }, 4200);
    synth.speak(line);
  }, [level, target, listening]);
  useEffect(() => {
    if (!paused && !reading) speak();
    return () => {
      current.current = null;
      window.clearTimeout(timeout.current);
      window.speechSynthesis?.cancel();
    };
  }, [paused, speak, reading]);
  return (
    <>
      <div className="speaker">
        <Cat />
        {reading ? (
          <strong>{target.ru}</strong>
        ) : (
          <button className="tile glass" onClick={speak}>
            <Volume2 />
            {status === "error"
              ? t("Повторить", "Retry")
              : t("Прослушать ещё раз", "Listen again")}
          </button>
        )}
      </div>
      {status === "error" ? (
        <div>
          <p role="alert">
            {t(
              "Браузер не смог озвучить задание. Проверь доступность английского голоса на устройстве или открой игру в другом браузере.",
              "Speech is unavailable. Check your device for an English voice or try another browser.",
            )}
          </p>
          <button
            className="tile glass mx-auto mt-3"
            onClick={() => {
              read(true);
              set("ready");
              listening(true);
            }}
          >
            {t("Продолжить по переводу", "Use a translation instead")}
          </button>
        </div>
      ) : (
        <div className="answers">
          {options.map((word) => (
            <button
              key={word}
              disabled={status !== "ready"}
              className="tile glass"
              onClick={() => guess(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
