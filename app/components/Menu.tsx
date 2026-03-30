"use client";

import { useState } from "react";
import Image from "next/image";

const MENU_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=640&h=640&fit=crop&q=80",
    alt: "イメージ写真",
  },
  {
    src: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=640&h=640&fit=crop&q=80",
    alt: "イメージ写真",
  },
  {
    src: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=640&h=640&fit=crop&q=80",
    alt: "イメージ写真",
  },
];

const categories = [
  {
    id: "seasonal",
    label: "季節の肴",
    items: [
      { name: "本日のお造り", desc: "季節の鮮魚を盛り合わせで" },
      { name: "旬の焼き物", desc: "素材の味を活かした炭火焼き" },
      { name: "季節の煮物", desc: "出汁にこだわった一品" },
      { name: "酒肴三種盛り", desc: "日本酒に合う小皿を三種" },
      { name: "〆の一品", desc: "季節により内容が変わります" },
    ],
  },
  {
    id: "sashimi",
    label: "お造り",
    items: [
      { name: "刺身盛り合わせ", desc: "その日の仕入れから厳選" },
      { name: "本日の白身", desc: "淡白ながら深い味わい" },
      { name: "〆さば", desc: "丁寧に仕込んだ一品" },
      { name: "いか刺し", desc: "青森ならではの鮮度" },
    ],
  },
  {
    id: "yakimono",
    label: "焼き物",
    items: [
      { name: "焼き魚", desc: "日替わりの旬魚を炭火で" },
      { name: "串焼き盛り合わせ", desc: "素材厳選の五本盛り" },
      { name: "焼きおにぎり", desc: "香ばしい醤油の香り" },
      { name: "季節の野菜焼き", desc: "塩と素材の甘みで" },
    ],
  },
  {
    id: "nihonshu",
    label: "日本酒",
    items: [
      { name: "田酒", desc: "青森を代表する銘酒" },
      { name: "豊盃", desc: "弘前の地酒、華やかな香り" },
      { name: "陸奥八仙", desc: "八戸の名蔵が醸す逸品" },
      { name: "鳩正宗", desc: "十和田の清冽な一杯" },
      { name: "じょっぱり", desc: "津軽の辛口、キレのある味" },
      { name: "季節の限定酒", desc: "入荷により随時ご案内" },
    ],
  },
  {
    id: "drink",
    label: "その他",
    items: [
      { name: "生ビール", desc: "よく冷えた一杯" },
      { name: "焼酎各種", desc: "芋・麦・米をご用意" },
      { name: "ハイボール", desc: "すっきりとした味わい" },
      { name: "ソフトドリンク", desc: "ウーロン茶・ジュース等" },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState("seasonal");
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="relative py-20 md:py-32 bg-kuro">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-shu text-sm tracking-[0.3em] font-oldmincho">
            02
          </span>
          <span className="block flex-1 h-px bg-gradient-to-r from-shu/30 to-transparent" />
        </div>

        <h2 className="font-oldmincho text-3xl md:text-5xl text-shiro tracking-wider mb-4">
          お品書き
        </h2>
        <p className="font-noto text-sm text-shiro/40 mb-12">
          季節や仕入れにより内容が変わります
        </p>

        {/* Photo gallery */}
        <div className="grid grid-cols-3 gap-3 mb-12">
          {MENU_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-square rounded-lg overflow-hidden"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 250px"
              />
            </div>
          ))}
        </div>

        {/* Category tabs */}
        <div className="flex gap-1 mb-12 overflow-x-auto pb-2 scroll-snap-x -mx-2 px-2">
          {categories.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`scroll-snap-center flex-shrink-0 px-5 py-3 rounded-xl transition-all duration-300 min-w-[80px] ${
                  isActive
                    ? "bg-shu/10 text-shu tab-active"
                    : "text-shiro/40 hover:text-shiro/70 hover:bg-white/5"
                }`}
              >
                <span className="text-xs font-noto tracking-wider whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {current.items.map((item, i) => (
            <div
              key={item.name}
              className="group flex items-baseline gap-3 py-3 border-b border-white/5"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className="font-oldmincho text-lg md:text-xl text-shiro group-hover:text-kin transition-colors">
                {item.name}
              </span>
              <span className="flex-1 border-b border-dotted border-shiro/10" />
              <span className="text-xs text-shiro/40 font-noto">
                {item.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Price range note */}
        <p className="text-center text-shiro/30 text-xs font-noto mt-12">
          おひとり様 ¥6,000〜¥8,000 程度（お酒含む）
        </p>

        {/* Steam decoration */}
        <div className="flex justify-center mt-12 gap-6 opacity-20">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="steam w-1 h-8 bg-gradient-to-t from-shiro/30 to-transparent rounded-full"
              style={{ animationDelay: `${i * 1.2}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
