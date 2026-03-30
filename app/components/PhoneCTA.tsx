export default function PhoneCTA() {
  return (
    <section className="relative py-24 md:py-32 bg-kuro overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[400px] h-[400px] bg-shu/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Decorative */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="block w-8 h-px bg-kin/30" />
          <span className="font-oldmincho text-sm text-kin/60 tracking-[0.3em]">
            ご予約
          </span>
          <span className="block w-8 h-px bg-kin/30" />
        </div>

        <h2 className="font-oldmincho text-2xl md:text-4xl text-shiro tracking-wider mb-4">
          ご予約はお電話で
        </h2>
        <p className="font-noto text-sm text-shiro/50 mb-10 leading-relaxed">
          お席に限りがございます。
          <br className="md:hidden" />
          ご来店前にお電話いただけますと幸いです。
        </p>

        {/* Phone button */}
        <a
          href="tel:0172336981"
          className="cta-pulse inline-flex items-center gap-4 bg-gradient-to-r from-shu to-shu-light text-white font-noto text-lg md:text-xl px-10 py-5 rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg shadow-shu/20"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
          </svg>
          <span className="font-oldmincho tracking-wider">0172-33-6981</span>
        </a>

        <p className="font-noto text-xs text-shiro/30 mt-6">
          営業時間 月〜土 18:00〜24:00
        </p>
      </div>
    </section>
  );
}
