import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { levels, type Entry, type Level, type Translate } from "@/lib/content";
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
    const line = new SpeechSynthesisUtterance(target.en);
    current.current = line;
    line.lang = "en-GB";
    const voices = synth.getVoices();
    const voice =
      voices.find((v) => /^en[-_]GB/i.test(v.lang)) ??
      voices.find((v) => /^en[-_]/i.test(v.lang));
    if (voice) line.voice = voice;
    line.rate = levels[level].rate;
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
    if (!paused) speak();
    return () => {
      current.current = null;
      window.clearTimeout(timeout.current);
      window.speechSynthesis?.cancel();
    };
  }, [paused, speak]);
  return (
    <>
      <div className="speaker">
        <Cat />
        <button className="tile glass" onClick={speak}>
          <Volume2 />
          {status === "error"
            ? t("Повторить", "Retry")
            : t("Прослушать ещё раз", "Listen again")}
        </button>
      </div>
      {status === "error" ? (
        <p role="alert">
          {t(
            "Браузер не смог озвучить задание. Проверь доступность английского голоса на устройстве или открой игру в другом браузере.",
            "Speech is unavailable. Check your device for an English voice or try another browser.",
          )}
        </p>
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
