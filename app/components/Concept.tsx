import Image from "next/image";
import SectionDivider from "./SectionDivider";

export default function Concept() {
  return (
    <>
      <SectionDivider />
      <section
        id="concept"
        className="relative py-20 md:py-32 bg-kuro-light lotus-pattern-bg"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-shu text-sm tracking-[0.3em] font-oldmincho">
              01
            </span>
            <span className="block flex-1 h-px bg-gradient-to-r from-shu/30 to-transparent" />
          </div>

          <h2 className="font-oldmincho text-3xl md:text-5xl text-shiro tracking-wider mb-16">
            <span className="text-kin">蓮</span>のように、静かに
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Photo */}
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=640&h=800&fit=crop&q=80"
                alt="イメージ写真"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kuro-light/60 to-transparent" />
            </div>

            {/* Text */}
            <div className="space-y-6">
              <div className="border-l-2 border-kin/30 pl-6">
                <p className="font-oldmincho text-lg md:text-xl text-shiro/90 leading-relaxed mb-4">
                  食べログ「居酒屋EAST百名店2025」選出。
                </p>
                <p className="font-noto text-base text-shiro/60 leading-loose">
                  弘前の路地に佇む一軒。カウンター越しに交わす言葉、
                  季節の肴と厳選した日本酒が織りなす時間。
                  喧騒から離れ、ただ静かに杯を傾ける。
                  それが「はすや」の過ごし方です。
                </p>
              </div>

              <div className="border-l-2 border-shu/30 pl-6">
                <p className="font-noto text-base text-shiro/60 leading-loose">
                  カウンター・テーブル・座敷・個室を備え、
                  おひとり様から宴席まで。
                  全席禁煙で、お料理と日本酒の香りを
                  存分にお楽しみいただけます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider flip />
    </>
  );
}
