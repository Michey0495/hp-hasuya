import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "はすや | 弘前 居酒屋・日本酒バー",
  description:
    "青森県弘前市の居酒屋「はすや」。食べログ居酒屋EAST百名店2025選出。厳選した日本酒と季節の料理で、津軽の夜をゆっくりと。中央弘前駅から徒歩4分。",
  keywords: [
    "はすや",
    "弘前",
    "居酒屋",
    "日本酒バー",
    "日本酒",
    "青森",
    "百名店",
    "津軽",
    "季節料理",
  ],
  openGraph: {
    title: "はすや | 弘前 居酒屋・日本酒バー",
    description:
      "食べログ居酒屋EAST百名店選出。厳選した日本酒と季節の料理で、津軽の夜をゆっくりと。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@400;700&family=Noto+Sans+JP:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
