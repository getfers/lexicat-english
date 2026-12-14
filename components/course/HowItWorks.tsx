import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Location } from "./Location";
import { Pixel } from "../Pixel";
import { Cat } from "../InteractiveMascot";
import { ArcadeArt } from "../GameHub";
import type { Translate } from "@/lib/content";

export function HowItWorks({ start, t }: { start: () => void; t: Translate }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".step-card").forEach((el, i) => {
        gsap.from(el, {
          y: 45,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          delay: innerWidth > 767 ? 0.1 * i : 0,
          scrollTrigger: { trigger: el, start: "top 97%", once: true },
        });
      });
      ScrollTrigger.refresh();
    }, ref);
    return () => ctx.revert();
  }, []);
  const steps = [
    [
      t("Как проходит урок", "Inside a lesson"),
      t(
        "Зайди в лондонскую кофейню, аэропорт, офис или галерею. Послушай разговор и нажми на любое слово, чтобы узнать перевод и услышать произношение.",
        "Visit a London café, airport, office or gallery. Listen to the conversation and tap any word for its translation and pronunciation.",
      ),
      t(
        "Выбери, что ответить собеседнику. Сначала ты узнаёшь фразу в контексте, и только потом она появляется в заданиях.",
        "Choose your reply to finish the scene. You’ll always meet a phrase in context before you practise it.",
      ),
    ],
    [
      t("Три мини-игры", "Three mini-games"),
      t(
        "В играх встретятся только слова и фразы из твоего диалога, включая выбранный ответ.",
        "Practise only the words and lines from your dialogue, including the reply you chose.",
      ),
      <span className="drills" key="games">
        <span>
          <b>Phrase Builder</b>{" "}
          {t("— собери реплику из слов.", "— rebuild a line word by word.")}
        </span>
        <span>
          <b>Audio Rush</b>{" "}
          {t("— узнай фразу на слух.", "— match the line you hear.")}
        </span>
        <span>
          <b>Word Slash</b>{" "}
          {t("— поймай нужное слово.", "— catch the right word.")}
        </span>
      </span>,
    ],
    [
      t("Лекси рядом", "Meet Lexi"),
      t(
        "Лекси объяснит сложную фразу простыми словами, прочтёт её с британским акцентом и подскажет порядок слов, если ты ошибёшься.",
        "Lexi explains tricky phrases in plain language, reads them in British English and helps you put words in order if you get stuck.",
      ),
      t(
        "Выбери, с чего начать. Лекси отмечает пройденные уроки и считает твои XP на пути от новичка (A1–A2) через средний уровень (B1–B2) до профи (C1–C2).",
        "Choose where to start. Lexi tracks completed lessons and XP from Beginner (A1–A2) through Intermediate (B1–B2) to Pro (C1–C2).",
      ),
    ],
  ];
  return (
    <section ref={ref} id="how">
      <div className="section-title">
        <h2>{t("Как всё устроено", "How it works")}</h2>
        <button className="text-link" onClick={start}>
          {t("К урокам", "Lessons")} <ArrowRight size={19} />
        </button>
      </div>
      <div className="step-grid">
        {steps.map(([title, text, more], i) => (
          <motion.article
            key={i}
            className={"step-card glass step-" + i}
            whileHover={{ y: -7 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="step-image">
              <span className="step-no">0{i + 1}</span>
              {i === 0 ? (
                <Location place={0} guest={false} paused />
              ) : i === 2 ? (
                <div className="conversation">
                  <span>Hello!</span>
                  <Cat />
                  <Pixel name="heart" />
                </div>
              ) : (
                <>
                  <ArcadeArt id="phrase" />
                  <ArcadeArt id="audio" />
                </>
              )}
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <p>{more}</p>
          </motion.article>
        ))}
      </div>
      <button className="primary" onClick={start}>
        {t("Начать урок", "Start a lesson")}
        <ArrowRight />
      </button>
    </section>
  );
}
