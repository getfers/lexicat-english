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
import { GameHub } from "@/components/GameHub";
import { GameSession } from "@/components/games/GameSession";

type Panel = "levels" | "help" | "progress" | "menu";
const initial = {
  lang: "ru" as Language,
  level: null as Level | null,
  sound: true,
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
  const [game, launch] = useState<Game | null>(null);
  const [pending, queue] = useState<Game | null>(null);
  const [atHub, highlight] = useState(false);
  const { lang, level, sound, xp } = profile;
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
  useEffect(() => {
    const scroll = () =>
      highlight(
        scrollY > 90 &&
          (document.getElementById("games")?.getBoundingClientRect().top ??
            Infinity) <
            innerHeight * 0.72,
      );
    window.addEventListener("scroll", scroll);
    scroll();
    return () => window.removeEventListener("scroll", scroll);
  }, [game]);
  function navigate(hub = false) {
    show(null);
    launch(null);
    const scroll = () => {
      const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth";
      if (!hub) return window.scrollTo({ top: 0, behavior });
      const section = document.getElementById("games");
      section?.scrollIntoView({ behavior });
      if (behavior === "smooth")
        section
          ?.querySelectorAll(".game-card")
          .forEach((el, i) =>
            el.animate(
              [
                { translate: "0 0" },
                { translate: "0 -7px" },
                { translate: "0 0" },
              ],
              { delay: 240 + i * 75, duration: 480, easing: "ease-in-out" },
            ),
          );
    };
    if (game) setTimeout(scroll, 320);
    else scroll();
  }
  function select(id: Game | null = null) {
    queue(id);
    show("levels");
  }
  function play(id: Game) {
    if (level === null) return select(id);
    launch(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function choose(l: Level) {
    set({ ...profile, level: l });
    show(null);
    if (pending) {
      launch(pending);
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (!game) navigate(true);
    queue(null);
  }
  const titles = {
    levels: t("Выбери уровень", "Choose your level"),
    help: t("Как играть", "How to play"),
    progress: t("Мой прогресс", "My progress"),
    menu: t("Меню", "Menu"),
  };
  const nav = (
    <>
      <button
        className={!game && !atHub ? "active" : ""}
        onClick={() => navigate()}
      >
        {t("Главная", "Home")}
      </button>
      <button
        className={game || atHub ? "active" : ""}
        onClick={() => navigate(true)}
      >
        {t("Игры", "Games")}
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
          <button onClick={() => navigate()} className="logo">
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
          {game && level !== null ? (
            <GameSession
              key={game + level}
              {...{ game, level, t, lang, sound }}
              paused={!!panel}
              back={() => navigate(true)}
              open={() => select()}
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
                    <Pixel name="gamepad" /> English Arcade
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
                      "Учи слова, собирай фразы и тренируй слух",
                      "Learn words, build phrases and train your ear",
                    )}
                    <br className="desktop-br" />{" "}
                    {t(
                      "в мини-играх вместе с Лекси.",
                      "with Lexi’s mini-games.",
                    )}
                  </p>
                  <div className="actions flex items-center">
                    <button
                      className="primary"
                      onClick={() =>
                        level === null ? select() : navigate(true)
                      }
                    >
                      {t("Начать игру", "Start playing")} <ArrowRight />
                    </button>
                    <button
                      className="watch flex items-center"
                      onClick={() => show("help")}
                    >
                      <span className="glass">
                        <Play size={16} fill="currentColor" />
                      </span>
                      {titles.help}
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
              <GameHub {...{ t, lang, level, play }} open={() => select()} />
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
                    "При смене уровня начнётся новый раунд. XP сохранятся.",
                    "Changing level starts a new round. Your XP is safe.",
                  )}
                </p>
              )}
              <LevelSelector {...{ lang, t, level, choose }} />
            </>
          )}
          {panel === "menu" && <nav className="mobile-nav">{nav}</nav>}
          {panel === "help" && (
            <>
              {games.map((g) => (
                <div key={g.id} className="instructions">
                  <strong>{g.title}</strong>
                  <p>{t(g.help[0], g.help[1])}</p>
                </div>
              ))}
              <p>
                {t(
                  "В раунде 8 заданий. Каждый верный ответ приносит от 10 XP. Чем длиннее серия, тем больше очков!",
                  "Each round has 8 challenges. Earn at least 10 XP per correct answer. Longer streaks earn more!",
                )}
              </p>
              <button
                className="primary mt-6"
                onClick={() => (level === null ? select() : navigate(true))}
              >
                {t("Начать игру", "Start playing")}
                <ArrowRight />
              </button>
            </>
          )}
          {panel === "progress" && (
            <>
              <div className="stats">
                <strong>{xp} XP</strong>
                <span>
                  {t("Лучшее комбо", "Best combo")} ×{profile.best}
                </span>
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
