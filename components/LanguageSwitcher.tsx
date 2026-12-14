import { motion } from "framer-motion";
import type { Language } from "@/lib/content";

export function LanguageSwitcher({
  lang,
  change,
}: {
  lang: Language;
  change: (l: Language) => void;
}) {
  return (
    <div className="switch flex">
      {(["ru", "en"] as const).map((l) => (
        <button key={l} aria-pressed={lang === l} onClick={() => change(l)}>
          {lang === l && (
            <motion.span
              layoutId="language"
              transition={{ type: "spring", stiffness: 440, damping: 30 }}
            />
          )}
          <b>{l.toUpperCase()}</b>
        </button>
      ))}
    </div>
  );
}
