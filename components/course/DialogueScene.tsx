"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Languages,
} from "lucide-react";
import {
  levels,
  type Language,
  type Level,
  type Translate,
} from "@/lib/content";
import { stories, places } from "@/lib/stories";
import { clean, glossary } from "@/lib/glossary";
import { voiceLine } from "@/lib/speech";
import { Lexi } from "../Lexi";
import { Location } from "./Location";

type Props = {
  level: Level;
  stop: number;
  lang: Language;
  t: Translate;
  paused: boolean;
  back: () => void;
  finish: (reply: number) => void;
};

export function DialogueScene({
  level,
  stop,
  lang,
  t,
  paused,
  back,
  finish,
}: Props) {
  const story = stories[level][stop],
    place = places[stop];
  const [index, go] = useState(0),
    [reply, choose] = useState(0);
  const [selected, inspect] = useState("");
  const [talking, say] = useState(false),
    [unavailable, warn] = useState(false);
  const [translation, toggle] = useState(true);
  const [request, play] = useState({ key: 0, word: "" });
  const [muted, mute] = useState(false);
  const final = index === story.lines.length,
    guest = !!(index % 2);
  const line = final ? story.answers[reply] : story.lines[index];
  const choosing = index === story.lines.length - 1;
  const word = selected || line.focus;
  const gloss = glossary[clean(word)];
  function next(n: number, answer?: number) {
    if (answer !== undefined) choose(answer);
    go(n);
    inspect("");
    play((p) => ({ key: p.key + 1, word: "" }));
  }
  useEffect(() => {
    if (paused) return;
    const text = request.word || line.en;
    let live = true;
    warn(false);
    const length = 500 + text.split(" ").length * 355;
    const utterance = muted ? null : voiceLine(text, levels[level].rate, guest);
    let timer: number;
    function stop() {
      if (live) say(false);
    }
    function fallback() {
      if (!live) return;
      warn(!muted);
      say(true);
      timer = window.setTimeout(stop, length);
    }
    if (utterance) {
      utterance.onstart = () => {
        if (live) {
          clearTimeout(timer);
          say(true);
          warn(false);
        }
      };
      utterance.onend = () => {
        clearTimeout(timer);
        stop();
      };
      utterance.onerror = () => {
        clearTimeout(timer);
        fallback();
      };
      timer = window.setTimeout(fallback, 3200);
      window.speechSynthesis.speak(utterance);
    } else fallback();
    return () => {
      live = false;
      clearTimeout(timer);
      say(false);
      window.speechSynthesis?.cancel();
    };
  }, [guest, level, line, request, muted, paused]);
  useEffect(() => {
    if (paused) return;
    const onKey = (event: KeyboardEvent) => {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.repeat
      )
        return;
      if (event.key === "ArrowLeft" && index > 0) next(index - 1);
      else if (event.key === "ArrowRight" && !choosing && !final)
        next(index + 1);
      else if (choosing && (event.key === "1" || event.key === "2"))
        next(index + 1, Number(event.key) - 1);
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paused, choosing, final, index]);
  function listen(text = "") {
    mute(false);
    play((p) => ({ key: p.key + 1, word: text }));
  }
  return (
    <motion.main
      className="dialogue"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="scene-bar">
        <button className="back" onClick={back}>
          <ArrowLeft size={18} />
          {t("Уроки", "Lessons")}
        </button>
        <div>
          <h1>{place[lang]}</h1>
          <p>{story[lang]}</p>
        </div>
        <div className="flex gap-2">
          <button
            className="glass icon-btn"
            aria-label={t("Перевод", "Translation")}
            aria-pressed={translation}
            onClick={() => toggle(!translation)}
          >
            <Languages size={18} />
          </button>
          <button
            className="glass icon-btn"
            aria-label={t("Речь", "Speech")}
            aria-pressed={!muted}
            onClick={() => mute(!muted)}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
      <div className="turns">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i} className={index >= i ? "reached" : ""} />
        ))}
      </div>
      <div className="stage">
        <Location
          place={stop}
          guest={guest}
          talking={talking}
          glad={final}
          paused={paused}
        />
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 7, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className={"speech " + (guest ? "from-right" : "")}
          aria-live="polite"
        >
          <div className="speaker-name">
            <b>{guest ? t("Ты", "You") : place.name}</b>{" "}
            <button
              onClick={() => listen()}
              aria-label={t("Повторить реплику", "Replay line")}
            >
              <Volume2 size={18} />
            </button>
          </div>
          <p lang="en">
            {line.en.split(" ").map((token, i) => (
              <span key={i}>
                <button
                  className={clean(token) === clean(word) ? "chosen" : ""}
                  onClick={() => {
                    inspect(token.replace(/[^a-z]/gi, ""));
                    listen(token.replace(/[^a-z]/gi, ""));
                  }}
                >
                  {token}
                </button>{" "}
              </span>
            ))}
          </p>
          {translation && <small lang="ru">{line.ru}</small>}
        </motion.div>
      </div>
      <div className="study glass">
        <div className="guide">
          <Lexi small />
        </div>
        <div className="meaning" aria-live="polite">
          <button onClick={() => listen(word)}>
            <Volume2 size={17} /> {word} <span>/{gloss.ipa}/</span>
          </button>{" "}
          <strong>— {gloss.ru}</strong>
          <p>
            <b>{t("Лекси", "Lexi")}</b> · {t(line.note, line.tip)}
          </p>
          {unavailable && (
            <small>
              {t(
                "Озвучка недоступна. Можно читать субтитры.",
                "Voice unavailable. Follow the subtitles.",
              )}
            </small>
          )}
        </div>
        <div className="turn-actions">
          <button
            disabled={!index}
            aria-keyshortcuts="ArrowLeft"
            className="icon-btn glass"
            onClick={() => next(index - 1)}
            aria-label={t("Назад", "Back")}
          >
            <ChevronLeft />
          </button>
          {!choosing && (
            <button
              className="primary"
              aria-keyshortcuts={final ? undefined : "ArrowRight"}
              onClick={() => (final ? finish(reply) : next(index + 1))}
            >
              {final ? t("К играм", "Practise") : t("Далее", "Next")}
              <ArrowRight size={19} />
            </button>
          )}
        </div>
      </div>
      {choosing ? (
        <div className="decision">
          <h2>{t("Как ответишь?", "How will you reply?")}</h2>
          <div>
            {story.answers.map((answer, i) => (
              <button
                key={answer.en}
                className="reply glass"
                data-key={i + 1}
                aria-keyshortcuts={String(i + 1)}
                onClick={() => next(index + 1, i)}
              >
                <b>{answer.en}</b>
                <span>{answer.ru}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <p className="tap-note">
          {final
            ? t(
                "Теперь закрепим слова из этой сцены в трёх играх.",
                "Now practise this scene in three games.",
              )
            : t(
                "Нажми на любое слово в реплике, чтобы услышать его и увидеть перевод.",
                "Tap any word in the dialogue to hear it and see the translation.",
              )}
        </p>
      )}
    </motion.main>
  );
}
