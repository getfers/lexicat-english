import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  games,
  type Game,
  type Language,
  type Level,
  type Translate,
} from "@/lib/content";
import { LevelButton } from "./LevelSelector";

export function ArcadeArt({ id }: { id: Game }) {
  return (
    <div className={"art art-" + id} aria-hidden>
      {id === "slash" ? (
        <svg viewBox="0 0 100 100">
          <path d="M47 29V10h7v19M55 17V9h9V3h18v12h-9v7H55" fill="#27c973" />
          <path
            d="M16 36h9V25h18v5h17v-6h17v9h9v12h6v24h-8v13h-9v9H58v-5H44v5H27V80H17V68H9V46h7"
            fill="#d82464"
          />
          <path
            d="M16 36h9V25h18v5h17v-6h17v9h9v29h-9v11h-9v8H33v-7H22V61h-6"
            fill="#ff5175"
          />
          <path d="M24 39h7v-6h11v7h-9v9h-9" fill="#fff1df" />
          <path
            d="M1 82L97 12 4 91"
            stroke="#7431ee"
            strokeWidth="5"
            fill="#fff"
          />
          <path d="M1 82L97 12 4 91" fill="white" />
        </svg>
      ) : id === "phrase" ? (
        <>
          <b>A</b>
          <b>B</b>
          <b>C</b>
        </>
      ) : (
        <svg viewBox="0 0 100 100">
          <path
            d="M9 65V35h7V23h8V13h13V7h26v6h13v10h8v12h7v30H80V39h-7V28H61v-7H39v7H27v11h-7v26"
            fill="#442389"
          />
          <path
            d="M9 58V32h7V20h8V10h13V4h26v6h13v10h8v12h7v26h-6V34h-7V22h-7v-6H60v-5H40v5H29v6h-7v12h-7v24"
            fill="#9863ff"
          />
          {[0, 1].map((n) => (
            <g key={n} transform={n ? "translate(100) scale(-1 1)" : ""}>
              <path d="M4 54h9v-8h14v-5h10v49H23v-5H12v-8H4" fill="#5521b3" />
              <path d="M5 53h9v-7h10v33H13v-6H5" fill="#8850ff" />
              <path d="M13 53h6v13h-6" fill="#e1caff" />
              <path d="M28 42h7v42h-7" fill="#302359" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

export function GameHub({
  t,
  lang,
  level,
  open,
  play,
}: {
  t: Translate;
  lang: Language;
  level: Level | null;
  open: () => void;
  play: (id: Game) => void;
}) {
  return (
    <section id="games" className="hub">
      <div className="hub-head flex items-center justify-between">
        <h2>{t("Мини-игры", "Mini-games")}</h2>
        <div className="flex items-center gap-3">
          <span className="level-label">{t("Уровень", "Level")}</span>
          <LevelButton {...{ lang, level, open }} />
        </div>
      </div>
      <div className="game-grid grid md:grid-cols-3">
        {games.map((game, i) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 * i }}
          >
            <button
              onClick={() => play(game.id)}
              className={"game-card glass " + game.id}
            >
              <span className="card-tag">{game[lang]}</span>
              <strong>{game.title}</strong>
              <span className="circle">
                <ArrowUpRight />
              </span>
              <ArcadeArt id={game.id} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
