import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Play, RotateCcw } from "lucide-react";
import { Location } from "./Location";
import { GameHub } from "../GameHub";
import { LevelButton } from "../LevelSelector";
import type { Game, Level, Language, Translate } from "@/lib/content";
import {
  type Journal,
  stories,
  places,
  keyFor,
  completed,
  route,
} from "@/lib/stories";

type Props = {
  level: Level;
  lang: Language;
  t: Translate;
  journal: Journal;
  last: number;
  open: () => void;
  start: (n: number) => void;
  play: (stop: number, id: Game) => void;
  back: () => void;
};
export function LessonMap({
  level,
  lang,
  t,
  journal,
  last,
  open,
  start,
  play,
  back,
}: Props) {
  const history = places.map((_, n) => journal[keyFor(level, n)]);
  const count = history.filter(completed).length;
  const active = history.findIndex((record) => !completed(record));
  const [practice, select] = useState(
    history[last] ? last : history.findIndex(Boolean),
  );
  const record = history[practice];
  return (
    <motion.main
      className="map-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="section-title">
        <button className="back" onClick={back}>
          <ArrowLeft size={18} />
          {t("Главная", "Home")}
        </button>
        <LevelButton {...{ level, lang, open }} />
      </div>
      <div className="map-title">
        <div>
          <p className="eyebrow">
            London · {["A1 – A2", "B1 – B2", "C1 – C2"][level]}
          </p>
          <h1>{t("Карта уроков", "Lesson map")}</h1>
        </div>
        <div className="route-progress">
          <b>
            {t("Пройдено", "Completed")} {count} / 4
          </b>
          <div>
            <span style={{ width: count * 25 + "%" }} />
          </div>
        </div>
      </div>
      <div className="trail">
        <svg
          className="rail"
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M75 132C200 256 260 -36 377 53S528 259 650 137S798 -21 934 61"
            stroke="#9971f1"
            strokeWidth="5"
            strokeDasharray="9 12"
            fill="none"
          />
        </svg>
        {places.map((place, i) => {
          const learned = history[i],
            done = completed(learned),
            next = route.find((id) => !learned?.passed.includes(id));
          return (
            <motion.div
              key={place.en}
              className={
                "stop " +
                (i === active ? "current " : "") +
                (done ? "complete" : "")
              }
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <button className="destination" onClick={() => start(i)}>
                <span className="postcard">
                  <Location place={i} />
                  <span className="pin">
                    {done ? <Check size={22} /> : i + 1}
                  </span>
                </span>
                <span className="stop-label">
                  <small>{place.district}</small>
                  <b>{place[lang]}</b>
                  <span>{stories[level][i][lang]}</span>
                  <em>
                    {learned ? (
                      <RotateCcw size={14} />
                    ) : (
                      <Play size={14} fill="currentColor" />
                    )}
                    {learned
                      ? t("Повторить сцену", "Replay scene")
                      : t("Начать сцену", "Start scene")}
                  </em>
                </span>
              </button>
              {learned && next && (
                <button className="resume" onClick={() => play(i, next)}>
                  {t("Продолжить", "Continue")} · {learned.passed.length}/3 →
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
      {count === 4 && (
        <div className="finished">
          <h2>{t("Весь маршрут пройден!", "Route complete!")}</h2>
          <button className="primary" onClick={open}>
            {t("Сменить уровень", "Change level")}
          </button>
        </div>
      )}
      {record && (
        <div className="review">
          <div className="review-tabs">
            {places.map(
              (p, i) =>
                history[i] && (
                  <button
                    className="glass"
                    key={p.en}
                    aria-pressed={i === practice}
                    onClick={() => select(i)}
                  >
                    {p[lang]} · {history[i].passed.length}/3
                  </button>
                ),
            )}
          </div>
          <GameHub
            t={t}
            lang={lang}
            level={level}
            open={open}
            play={(id) => play(practice, id)}
          />
        </div>
      )}
    </motion.main>
  );
}
