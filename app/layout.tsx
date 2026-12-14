import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/ruslan-display/cyrillic.css";
import "@fontsource/unifrakturmaguntia/latin.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LexiCat — English Arcade",
  description:
    "Учи английский играючи с LexiCat. Три мини-игры на лексику, грамматику и слух от A1 до C2.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
