import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/ruslan-display/cyrillic.css";
import "@fontsource/unifrakturmaguntia/latin.css";
import "@fontsource/press-start-2p";
import "./globals.css";
import "./course.css";

export const metadata: Metadata = {
  title: "LexiCat — English Arcade",
  description:
    "Учи английский с Лекси от A1 до C2. Пройди 12 разговорных уроков в Лондоне и закрепи знакомые фразы в трёх мини-играх.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
