"use client";
import { useEffect, useRef, useState } from "react";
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
import { Actor } from "./Actor";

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
  const stage = useRef<HTMLDivElement>(null);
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
  function listen(text = "") {
    mute(false);
    play((p) => ({ key: p.key + 1, word: text }));
  }
  function parallax(x: number, y: number) {
    const el = stage.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.setProperty("--dx", x + "px");
    el.style.setProperty("--dy", y + "px");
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
      <div
        className="stage"
        ref={stage}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          parallax(
            ((e.clientX - b.x) / b.width - 0.5) * 24,
            ((e.clientY - b.y) / b.height - 0.5) * 16,
          );
        }}
        onPointerLeave={() => parallax(0, 0)}
      >
        <Location place={stop} />
        <Actor place={stop} talking={talking && !guest} glad={final} />
        <Actor place={stop} talking={talking && guest} glad={final} right />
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
        {stop === 0 && (
          <svg className="cup" viewBox="0 0 94 99" aria-hidden>
            <path
              d="M66 54Q100 43 84 68Q78 77 63 77"
              stroke="#f8eeff"
              fill="none"
              strokeWidth="8"
            />
            <path d="M9 46H71Q73 83 54 88H28Q7 82 9 46" fill="#fffdf3" />
            <ellipse cx="40" cy="48" rx="29" ry="5" fill="#8b4e46" />
            <path d="M1 88H85L73 95H13Z" fill="#f3d9ee" />
            <path
              className="steam"
              d="M31 38C15 29 44 20 29 5M49 32C34 24 61 19 47 8"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              stroke="white"
            />
          </svg>
        )}
        <div className="stage-floor" />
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
            className="icon-btn glass"
            onClick={() => next(index - 1)}
            aria-label={t("Назад", "Back")}
          >
            <ChevronLeft />
          </button>
          {!choosing && (
            <button
              className="primary"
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
                "Нажми на любое слово в облачке, чтобы услышать его и увидеть перевод.",
                "Tap any word in the bubble to hear it and see the translation.",
              )}
        </p>
      )}
    </motion.main>
  );
}
