export default function Footer() {
  return (
    <footer className="bg-[#05050A] py-12 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="font-oldmincho text-2xl text-shiro/60 tracking-wider mb-2">
          はすや
        </p>
        <p className="font-noto text-xs text-shiro/30 mb-8">
          居酒屋・日本酒バー — 弘前
        </p>

        <div className="font-noto text-xs text-shiro/25 space-y-1 mb-10">
          <p>青森県弘前市上瓦ケ町1-1</p>
          <p>TEL 0172-33-6981</p>
          <p>月〜土 18:00〜24:00 / 日曜定休</p>
        </div>

        <p className="font-noto text-[10px] text-shiro/20 mb-4">
          ※掲載写真はイメージです。実際の料理・店内とは異なります。
        </p>

        <div className="pt-8 border-t border-white/5">
          <p className="font-noto text-[10px] text-shiro/20">
            &copy; はすや All rights reserved.
          </p>
          <p className="font-noto text-[10px] text-shiro/15 mt-2">
            本サイトは
            <a
              href="https://ezoai.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-shiro/25 hover:text-kin/50 transition-colors"
            >
              EZOAI
            </a>
            によるデモ制作です
          </p>
        </div>
      </div>
    </footer>
  );
}
