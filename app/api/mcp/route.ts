import { NextRequest } from "next/server";

const SHOP_INFO = {
  name: "はすや",
  genre: "居酒屋・日本酒バー",
  address: "青森県弘前市上瓦ケ町1-1",
  phone: "0172-33-6981",
  hours: "月〜土 18:00〜24:00",
  closedDays: "日曜日",
  access: "中央弘前駅から徒歩4分（258m）",
  seating: "カウンター・テーブル・座敷・個室あり",
  smoking: "全席禁煙",
  parking: "なし",
  priceRange: "¥6,000〜¥8,000",
  features: ["食べログ居酒屋EAST百名店2025選出", "厳選日本酒", "季節の料理"],
  reservation: "電話予約: 0172-33-6981",
};

const TOOLS = [
  {
    name: "get_shop_info",
    description: "はすやの店舗情報を取得します",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_menu_info",
    description: "はすやのメニュー・価格帯情報を取得します",
    inputSchema: { type: "object", properties: {} },
  },
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { method, params } = body;

  if (method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        protocolVersion: "2024-11-05",
        serverInfo: { name: "hasuya-mcp", version: "1.0.0" },
        capabilities: { tools: {} },
      },
    });
  }

  if (method === "tools/list") {
    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: { tools: TOOLS },
    });
  }

  if (method === "tools/call") {
    const toolName = params?.name;

    if (toolName === "get_shop_info") {
      return Response.json({
        jsonrpc: "2.0",
        id: body.id,
        result: {
          content: [{ type: "text", text: JSON.stringify(SHOP_INFO, null, 2) }],
        },
      });
    }

    if (toolName === "get_menu_info") {
      return Response.json({
        jsonrpc: "2.0",
        id: body.id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  categories: [
                    "季節の肴",
                    "お造り",
                    "焼き物",
                    "日本酒",
                    "その他ドリンク",
                  ],
                  priceRange: "¥6,000〜¥8,000（お酒含む）",
                  highlights: [
                    "田酒、豊盃、陸奥八仙など青森の地酒",
                    "季節の鮮魚を使った刺身",
                    "素材を活かした炭火焼き",
                  ],
                },
                null,
                2
              ),
            },
          ],
        },
      });
    }

    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      error: { code: -32601, message: "Tool not found" },
    });
  }

  return Response.json({
    jsonrpc: "2.0",
    id: body.id,
    error: { code: -32601, message: "Method not found" },
  });
}
