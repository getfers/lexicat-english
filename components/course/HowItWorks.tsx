import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
      t("Выбери свой старт", "Find your level"),
      t(
        "От первых слов на A1 до дискуссий на C2. Выбери уровень и открой карту Лондона.",
        "From your first words at A1 to debates at C2. Pick a level and explore London.",
      ),
    ],
    [
      t("Войди в историю", "Join the story"),
      t(
        "Слушай героев, нажимай на слова и выбирай ответ. Лекси подскажет перевод и произношение.",
        "Listen, tap a word and choose your reply. Lexi will help with meaning and pronunciation.",
      ),
    ],
    [
      t("Закрепи в игре", "Practise through play"),
      t(
        "Собирай фразы, узнавай их на слух и лови слова. В трёх играх встретится только то, что звучало в сцене.",
        "Build sentences, listen and catch words in three games. Practise only the lines from your scene.",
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
        {steps.map(([title, text], i) => (
          <motion.article
            key={i}
            className={"step-card glass step-" + i}
            whileHover={{ y: -7 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="step-image">
              <span className="step-no">0{i + 1}</span>
              {i === 0 ? (
                <div className="stairs">
                  <span>A1</span>
                  <span>B1</span>
                  <span>C1</span>
                  <Pixel name="star" />
                </div>
              ) : i === 1 ? (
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
