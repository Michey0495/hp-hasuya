import SectionDivider from "./SectionDivider";

export default function ShopInfo() {
  return (
    <>
      <SectionDivider color="#14141E" />
      <section
        id="info"
        className="relative bg-kuro-light py-20 md:py-32 lotus-pattern-bg"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-shu text-sm tracking-[0.3em] font-oldmincho">
              03
            </span>
            <span className="block flex-1 h-px bg-gradient-to-r from-shu/30 to-transparent" />
          </div>

          <h2 className="font-oldmincho text-3xl md:text-5xl text-shiro tracking-wider mb-16">
            店舗情報
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Info table */}
            <div className="space-y-6">
              {[
                { label: "店名", value: "はすや" },
                {
                  label: "住所",
                  value: (
                    <>
                      青森県弘前市上瓦ケ町1-1
                    </>
                  ),
                },
                {
                  label: "電話",
                  value: (
                    <a
                      href="tel:0172336981"
                      className="text-kin hover:text-shu transition-colors"
                    >
                      0172-33-6981
                    </a>
                  ),
                },
                {
                  label: "営業時間",
                  value: (
                    <>
                      月〜土 18:00〜24:00
                    </>
                  ),
                },
                { label: "定休日", value: "日曜日" },
                { label: "席数", value: "カウンター・テーブル・座敷・個室あり" },
                { label: "喫煙", value: "全席禁煙" },
                { label: "駐車場", value: "なし" },
                {
                  label: "アクセス",
                  value: "中央弘前駅から徒歩4分（258m）",
                },
              ].map((row) => (
                <div
                  key={typeof row.label === "string" ? row.label : "item"}
                  className="flex gap-6 items-baseline border-b border-white/5 pb-4"
                >
                  <span className="font-oldmincho text-sm text-shu/80 w-20 flex-shrink-0 tracking-wider">
                    {row.label}
                  </span>
                  <span className="font-noto text-shiro/80 text-base leading-relaxed">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Google Map */}
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden border border-white/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d140.4632!3d40.6022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5f9b9c0e0e0e0e0f%3A0x0!2z44Gv44GZ44KE!5e0!3m2!1sja!2sjp!4v1"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="はすや 地図"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
              </div>
              <p className="text-xs text-shiro/30 font-noto">
                中央弘前駅から徒歩約4分
              </p>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider flip color="#14141E" />
    </>
  );
}
