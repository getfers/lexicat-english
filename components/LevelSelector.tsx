import { Check, ChevronDown } from "lucide-react";
import {
  levels,
  type Language,
  type Level,
  type Translate,
} from "@/lib/content";

function Bars({ level }: { level: Level }) {
  return (
    <span aria-hidden className={"bars bars-" + level}>
      <i />
      <i />
      <i />
    </span>
  );
}

export function LevelButton({
  level,
  lang,
  open,
}: {
  level: Level | null;
  lang: Language;
  open: () => void;
}) {
  return (
    <button className="level-button glass" onClick={open}>
      <Bars level={level ?? 0} />
      {levels[level ?? 0][lang]}
      <ChevronDown size={16} />
    </button>
  );
}

export function LevelSelector({
  lang,
  t,
  level,
  choose,
}: {
  lang: Language;
  t: Translate;
  level: Level | null;
  choose: (l: Level) => void;
}) {
  const hints = [
    t("Почти с нуля", "From scratch"),
    t("Уверенный старт", "A confident start"),
    t("Профи", "Expert"),
  ];
  const info = [
    t(
      "Повседневные слова, подсказки и спокойный темп",
      "Everyday words, hints and a gentle pace",
    ),
    t(
      "Фразовые глаголы и разговорные фразы на время",
      "Phrasal verbs and timed conversations",
    ),
    t(
      "Идиомы, сложные фразы и быстрые раунды",
      "Idioms, complex sentences and fast rounds",
    ),
  ];
  return (
    <div className="grid gap-3">
      {levels.map((item, i) => (
        <button
          key={item.code}
          className="level-option glass"
          aria-pressed={level === i}
          onClick={() => choose(i as Level)}
        >
          <Bars level={i as Level} />
          <span className="flex-1">
            <strong>
              {item[lang]} <em>{item.code}</em>
            </strong>
            <span>{hints[i]}</span>
            <small>{info[i]}</small>
          </span>
          {level === i && <Check size={20} />}
        </button>
      ))}
    </div>
  );
}
