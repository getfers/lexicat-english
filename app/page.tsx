"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowRight, Play, Volume2, VolumeX, X, Menu } from "lucide-react";
import {
  games,
  type Game,
  type Language,
  type Level,
  type Translate,
} from "@/lib/content";
import { tone } from "@/lib/sound";
import { Brand, Pixel } from "@/components/Pixel";
import { Preloader } from "@/components/Preloader";
import { CursorTrail } from "@/components/CursorTrail";
import { InteractiveMascot } from "@/components/InteractiveMascot";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LevelSelector } from "@/components/LevelSelector";
import { PixelCatRibbon } from "@/components/PixelCatRibbon";
import { HowItWorks } from "@/components/course/HowItWorks";
import { LessonMap } from "@/components/course/LessonMap";
import { DialogueScene } from "@/components/course/DialogueScene";
import {
  stories,
  places,
  keyFor,
  completed,
  type Journal,
} from "@/lib/stories";
import { GameSession } from "@/components/games/GameSession";

type Panel = "levels" | "progress" | "menu";
const initial = {
  lang: "ru" as Language,
  level: null as Level | null,
  sound: true,
  journal: {} as Journal,
  xp: 0,
  best: 0,
  slash: 0,
  phrase: 0,
  audio: 0,
};

function Modal({
  title,
  close,
  children,
  label,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      aria-labelledby="modal-title"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="modal"
      >
        <div className="flex justify-between items-center gap-2 mb-6">
          <h2 id="modal-title">{title}</h2>
          <button className="icon-btn glass" onClick={close} aria-label={label}>
            <X size={20} />
          </button>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}

export default function Home() {
  const [profile, set] = useState(initial);
  const [hydrated, ready] = useState(false);
  const [panel, show] = useState<Panel | null>(null);
  const [view, change] = useState<"home" | "map" | "story" | Game>("home");
  const [stop, visit] = useState(0);
  const { lang, level, sound, xp, journal } = profile;
  const t: Translate = (ru, en) => (lang === "ru" ? ru : en);
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem("lexicat-v1") || "null");
      if (
        p &&
        ["ru", "en"].includes(p.lang) &&
        [null, 0, 1, 2].includes(p.level)
      )
        set({ ...initial, ...p });
    } catch {}
    ready(true);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lexicat-v1", JSON.stringify(profile));
    } catch {}
  }, [hydrated, lang, profile]);
  const currentLevel = level ?? 0;
  const key = keyFor(currentLevel, stop);
  const record = journal[key];
  const game =
    view === "phrase" || view === "audio" || view === "slash" ? view : null;
  function navigate(target: typeof view, n = stop) {
    show(null);
    visit(n);
    change(target);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function map() {
    if (level === null) {
      show("levels");
      return;
    }
    navigate("map");
  }
  function choose(l: Level) {
    set((p) => ({ ...p, level: l }));
    navigate("map", 0);
  }
  function finish(reply: number) {
    set((p) => ({
      ...p,
      journal: {
        ...p.journal,
        [key]: { reply, passed: p.journal[key]?.passed ?? [] },
      },
    }));
    navigate("phrase");
  }
  function pass(id: Game) {
    set((p) => {
      const prev = p.journal[key];
      if (prev.passed.includes(id)) return p;
      return {
        ...p,
        journal: {
          ...p.journal,
          [key]: { ...prev, passed: [...prev.passed, id] },
        },
      };
    });
  }
  function nextGame() {
    if (view === "phrase") navigate("audio");
    else if (view === "audio") navigate("slash");
    else if (completed(record) && stop + 1 < places.length)
      navigate("story", stop + 1);
    else map();
  }
  const titles = {
    levels: t("Выбери уровень", "Choose your level"),

    progress: t("Мой прогресс", "My progress"),
    menu: t("Меню", "Menu"),
  };
  const nav = (
    <>
      <button
        className={view === "home" ? "active" : ""}
        onClick={() => navigate("home")}
      >
        {t("Главная", "Home")}
      </button>
      <button className={view !== "home" ? "active" : ""} onClick={map}>
        {t("Уроки", "Lessons")}
      </button>
      <button onClick={() => show("progress")}>
        {t("Прогресс", "Progress")}
      </button>
    </>
  );
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CursorTrail />
      <div className="shell">
        <header className="flex justify-between items-center">
          <button onClick={() => navigate("home")} className="logo">
            <Brand />
          </button>
          <nav className="desktop-nav">{nav}</nav>
          <div className="tools flex items-center">
            <button
              className="icon-btn glass"
              aria-label={t("Звуковые эффекты", "Sound effects")}
              aria-pressed={sound}
              onClick={() => {
                if (!sound) tone();
                set({ ...profile, sound: !sound });
              }}
            >
              {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
            <LanguageSwitcher
              lang={lang}
              change={(lang) => set({ ...profile, lang })}
            />
            <button
              className="xp flex items-center"
              aria-label={titles.progress}
              onClick={() => show("progress")}
            >
              <Pixel name="bolt" />
              {xp} XP
            </button>
            <button
              className="menu icon-btn glass"
              aria-label={titles.menu}
              onClick={() => show("menu")}
            >
              <Menu size={19} />
            </button>
          </div>
        </header>
        <AnimatePresence mode="wait" initial={false}>
          {view === "map" ? (
            <LessonMap
              key={"map-" + currentLevel}
              t={t}
              lang={lang}
              level={currentLevel}
              journal={journal}
              last={stop}
              open={() => show("levels")}
              start={(n) => navigate("story", n)}
              play={(n, id) => navigate(id, n)}
              back={() => navigate("home")}
            />
          ) : view === "story" ? (
            <DialogueScene
              key={key}
              t={t}
              lang={lang}
              level={currentLevel}
              stop={stop}
              paused={!!panel}
              back={map}
              finish={finish}
            />
          ) : game && record ? (
            <GameSession
              key={game + key}
              {...{ game, t, lang, sound }}
              level={currentLevel}
              story={stories[currentLevel][stop]}
              reply={record.reply}
              onPass={() => pass(game)}
              proceed={nextGame}
              nextName={
                game === "phrase"
                  ? "Audio Rush"
                  : game === "audio"
                    ? "Word Slash"
                    : completed(record) && stop + 1 < places.length
                      ? t("Следующий урок", "Next lesson")
                      : t("Карта уроков", "Lesson map")
              }
              paused={!!panel}
              back={map}
              open={() => show("levels")}
              score={(points, combo) =>
                set((p) => ({
                  ...p,
                  xp: p.xp + points,
                  best: Math.max(p.best, combo),
                  [game]: p[game] + 1,
                }))
              }
            />
          ) : (
            <motion.main
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.23 }}
            >
              <section className="hero">
                <div className="hero-copy">
                  <div className="eyebrow">
                    <Pixel name="gamepad" /> English Arcade · A1–C2
                  </div>
                  <h1 className={lang} key={lang}>
                    {t("Английский", "English")}
                    <br />
                    <span>
                      {t("играючи", "at Play")}
                      <Pixel name="star" className="title-star" />
                    </span>
                  </h1>
                  <p>
                    {t(
                      "Слушай истории, выбирай реплики",
                      "Listen to stories, choose your lines",
                    )}
                    <br className="desktop-br" />{" "}
                    {t(
                      "и закрепляй английский в играх с Лекси.",
                      "and practise English in games with Lexi.",
                    )}
                  </p>
                  <div className="actions flex items-center">
                    <button className="primary" onClick={map}>
                      {level === null
                        ? t("Начать учиться", "Start learning")
                        : t("К урокам", "Lessons")}{" "}
                      <ArrowRight />
                    </button>
                    <button
                      className="watch flex items-center"
                      onClick={() =>
                        document
                          .getElementById("how")
                          ?.scrollIntoView({
                            behavior: matchMedia(
                              "(prefers-reduced-motion: reduce)",
                            ).matches
                              ? "instant"
                              : "smooth",
                          })
                      }
                    >
                      <span className="glass">
                        <Play size={16} fill="currentColor" />
                      </span>
                      {t("Как это работает", "How it works")}
                    </button>
                  </div>
                </div>
                <InteractiveMascot
                  label={t("Погладить Лекси", "Pet Lexi")}
                  onPet={() => {
                    if (sound) tone();
                  }}
                />
              </section>
              <PixelCatRibbon />
              <HowItWorks t={t} start={map} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
      {panel && (
        <Modal
          title={titles[panel]}
          close={() => show(null)}
          label={t("Закрыть", "Close")}
        >
          {panel === "levels" && (
            <>
              {game && (
                <p className="mb-4">
                  {t(
                    "Откроется карта выбранного уровня. XP сохранятся.",
                    "This opens the lesson map. Your XP is safe.",
                  )}
                </p>
              )}
              <LevelSelector {...{ lang, t, level, choose }} />
            </>
          )}
          {panel === "menu" && <nav className="mobile-nav">{nav}</nav>}
          {panel === "progress" && (
            <>
              <div className="stats">
                <strong>{xp} XP</strong>
                <span>
                  {t("Лучшее комбо", "Best combo")} ×{profile.best}
                </span>
              </div>
              <div className="stat-row">
                <b>{t("Уроки", "Lessons")}</b>
                <b>{Object.values(journal).filter(completed).length} / 12</b>
              </div>
              <h3 className="mb-3 mt-6 font-bold">
                {t("Верные ответы", "Correct answers")}
              </h3>
              {games.map((g) => (
                <div key={g.id} className="stat-row">
                  <span>{g.title}</span>
                  <b>{profile[g.id]}</b>
                </div>
              ))}
              <p className="mt-5">
                {t(
                  "Прогресс сохраняется в этом браузере.",
                  "Progress is saved in this browser.",
                )}
              </p>
            </>
          )}
        </Modal>
      )}
    </MotionConfig>
  );
}
