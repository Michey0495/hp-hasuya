import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hp-hasuya.vercel.app"),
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
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "はすや",
              description:
                "食べログ居酒屋EAST百名店2025選出。厳選した日本酒と季節の料理で、津軽の夜をゆっくりと。",
              image: "https://hp-hasuya.vercel.app/opengraph-image",
              telephone: "0172-33-6981",
              address: {
                "@type": "PostalAddress",
                streetAddress: "上瓦ケ町1-1",
                addressLocality: "弘前市",
                addressRegion: "青森県",
                addressCountry: "JP",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "18:00",
                  closes: "24:00",
                },
              ],
              priceRange: "¥6,000〜¥8,000",
              servesCuisine: ["居酒屋", "日本酒バー", "和食"],
              url: "https://hp-hasuya.vercel.app",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
