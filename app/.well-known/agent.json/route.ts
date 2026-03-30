export function GET() {
  const agentCard = {
    name: "はすや HP",
    description:
      "青森県弘前市の居酒屋「はすや」の公式ホームページ。店舗情報・メニュー・予約案内を提供。",
    url: "https://hp-hasuya.vercel.app",
    provider: {
      organization: "EZOAI",
      url: "https://ezoai.jp",
    },
    capabilities: {
      streaming: false,
      pushNotifications: false,
    },
    skills: [
      {
        id: "shop-info",
        name: "店舗情報",
        description: "はすやの住所・電話番号・営業時間・アクセス情報を返します",
      },
      {
        id: "menu-info",
        name: "メニュー情報",
        description: "はすやのメニュー・価格帯情報を返します",
      },
    ],
  };

  return Response.json(agentCard);
}
