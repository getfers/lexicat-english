"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock3,
  Flame,
  RotateCcw,
  Pause,
  Play,
  Check,
  X,
} from "lucide-react";
import {
  levels,
  games,
  type Language,
  type Level,
  type Game,
  type Translate,
} from "@/lib/content";
import { tone } from "@/lib/sound";
import { LevelButton } from "../LevelSelector";
import { Cat } from "../InteractiveMascot";
import { WordSlash } from "./WordSlash";
import { AudioRush } from "./AudioRush";
import { PhraseBuilder } from "./PhraseBuilder";

import { round } from "@/lib/practice";
import { type Story } from "@/lib/stories";

type Props = {
  story: Story;
  reply: number;
  onPass: () => void;
  proceed: () => void;
  nextName: string;
  t: Translate;
  game: Game;
  level: Level;
  lang: Language;
  paused: boolean;
  sound: boolean;
  back: () => void;
  open: () => void;
  score: (xp: number, combo: number) => void;
};
export function GameSession({
  game,
  story,
  reply,
  onPass,
  proceed,
  nextName,
  level,
  lang,
  t,
  paused,
  sound,
  back,
  open,
  score,
}: Props) {
  const [deck, deal] = useState(() => round(game, story, reply));
  const length = deck.length;
  const [index, advance] = useState(0);
  const [combo, streak] = useState(0);
  const [total, earn] = useState(0);
  const [hits, hit] = useState(0);
  const [result, mark] = useState<{ points: number; choice: string } | null>(
    null,
  );
  const [stop, pause] = useState(false);
  const [audible, listening] = useState(false);
  const lock = useRef(false);
  const position = games.findIndex((g) => g.id === game);
  const info = games[position];
  const duration = levels[level].pace[position];
  const [left, time] = useState<number>(duration);
  const done = index === length;
  const frozen = paused || stop;
  const running = !done && !frozen && !result && (game !== "audio" || audible);
  const question = deck[index];
  function guess(choice: string) {
    if (lock.current || !running) return;
    lock.current = true;
    const ok = choice === question.target.en;
    const points = ok ? 10 + level * 5 + combo * 2 : 0;
    if (sound) tone(ok);
    if (ok) {
      score(points, combo + 1);
      earn(total + points);
      hit(hits + 1);
    }
    streak(ok ? combo + 1 : 0);
    if (index === length - 1 && hits + Number(ok) >= 2) onPass();
    mark({ points, choice });
  }
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const interval = setInterval(() => {
      const now = performance.now();
      const elapsed = (now - last) / 1000;
      time((old) => Math.max(0, old - elapsed));
      last = now;
    }, 50);
    return () => clearInterval(interval);
  }, [running, index]);
  useEffect(() => {
    if (left <= 0 && running) guess("");
  });
  useEffect(() => {
    const hide = () => {
      if (document.hidden) pause(true);
    };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);
  useEffect(() => {
    if (!result || frozen) return;
    const timer = setTimeout(
      () => {
        advance((n) => n + 1);
        listening(false);
        time(duration);
        mark(null);
        lock.current = false;
      },
      result.points ? 1050 : 2600,
    );
    return () => clearTimeout(timer);
  }, [result, frozen, duration]);
  function restart() {
    deal(round(game, story, reply));
    advance(0);
    earn(0);
    hit(0);
    streak(0);
    pause(false);
    time(duration);
    listening(false);
    lock.current = false;
  }
  const props = { ...question, t, level, guess };
  return (
    <motion.main
      className="session"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.22 }}
    >
      <div className="flex items-center justify-between mb-5">
        <button className="back" onClick={back}>
          <ArrowLeft size={18} />
          {t("К урокам", "Lessons")}
        </button>
        <LevelButton {...{ lang, level, open }} />
      </div>
      <p className="practice-title">
        {story[lang]} · {t("Закрепление", "Practice")} ·{" "}
        {game === "phrase" ? 1 : game === "audio" ? 2 : 3} / 3
      </p>
      <section className={"board glass " + game}>
        <div className="scoreboard">
          <h1>{info.title}</h1>
          <span>
            {Math.min(index + 1, length)} / {length}
          </span>
          <span>
            <Flame size={18} color="#fc673a" /> ×{combo}
          </span>
          <span>{total} XP</span>
          {!done && (
            <>
              <span>
                <Clock3 size={16} /> {Math.ceil(left)}
              </span>
              <button
                className="icon-btn glass"
                aria-label={
                  stop ? t("Продолжить", "Resume") : t("Пауза", "Pause")
                }
                onClick={() => pause(!stop)}
              >
                {stop ? <Play size={18} /> : <Pause size={18} />}
              </button>
            </>
          )}
        </div>
        <div className="time">
          <div
            style={{
              transform: "scaleX(" + (done ? 1 : left / duration) + ")",
            }}
          />
        </div>
        {done ? (
          <div className="results">
            <Cat />
            <h2>
              {hits >= 2
                ? t("Отличная работа!", "Well done!")
                : t("Давай ещё раз", "Try again")}
            </h2>
            <p>
              {t("Верных ответов", "Correct answers")} {hits} / {length} · +
              {total} XP
            </p>
            {hits >= 2 ? (
              <button className="primary" onClick={proceed}>
                {nextName} →
              </button>
            ) : (
              <p>
                {t(
                  "Нужно хотя бы два верных ответа из трёх.",
                  "Get at least two out of three correct.",
                )}
              </p>
            )}
            <button
              className={hits >= 2 ? "back" : "primary"}
              onClick={restart}
            >
              <RotateCcw size={20} />
              {t("Ещё раз", "Play again")}
            </button>
            <button className="back" onClick={back}>
              {t("Вернуться к карте", "Return to map")}
            </button>
          </div>
        ) : (
          <>
            <div
              className="challenge"
              key={index}
              style={{ visibility: stop ? "hidden" : "visible" }}
              inert={stop || !!result}
            >
              <p>
                {game === "slash"
                  ? t("Поймай перевод", "Catch the translation")
                  : game === "phrase"
                    ? t(
                        "Собери фразу по-английски",
                        "Build the English sentence",
                      )
                    : t("Что говорит Лекси?", "What does Lexi say?")}
              </p>
              {game === "slash" ? (
                <WordSlash {...props} duration={duration} paused={!running} />
              ) : game === "phrase" ? (
                <PhraseBuilder {...props} />
              ) : (
                <AudioRush
                  {...props}
                  listening={listening}
                  paused={frozen || !!result}
                />
              )}
            </div>
            {stop ? (
              <div className="overlay">
                <button className="primary" onClick={() => pause(false)}>
                  <Play size={18} />
                  {t("Продолжить", "Resume")}
                </button>
              </div>
            ) : (
              result && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="overlay"
                >
                  {game === "slash" && result.choice && (
                    <span className="slash-flash" aria-hidden />
                  )}
                  <strong className={result.points ? "success" : "failure"}>
                    {result.points ? (
                      <>
                        <Check />+{result.points} XP
                      </>
                    ) : (
                      <>
                        <X />
                        {result.choice
                          ? t("Ошибка", "Incorrect")
                          : t("Время вышло", "Time’s up")}
                      </>
                    )}
                  </strong>
                  <h2>{question.target.en}</h2>
                  <p>{question.target.ru}</p>
                </motion.div>
              )
            )}
          </>
        )}
      </section>
    </motion.main>
  );
}
