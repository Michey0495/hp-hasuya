import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background photo */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=1280&h=960&fit=crop&q=80"
          alt="イメージ写真"
          fill
          className="object-cover opacity-25"
          priority
        />
      </div>

      {/* Dark overlay with warm tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-kuro/85 via-kuro/75 to-kuro/90" />

      {/* Lantern glow at top */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-shu/15 rounded-full blur-[100px] lantern-glow" />

      {/* Sake ripple circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[300px] h-[300px] rounded-full border border-kin/10 sake-ripple" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div
          className="w-[300px] h-[300px] rounded-full border border-kin/10 sake-ripple"
          style={{ animationDelay: "1s" }}
        />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div
          className="w-[300px] h-[300px] rounded-full border border-kin/10 sake-ripple"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <p className="animate-fade-in-up text-kin/80 text-sm md:text-base tracking-[0.3em] mb-6 font-oldmincho">
          居酒屋・日本酒バー
        </p>

        <h1 className="animate-fade-in-up animation-delay-200">
          <span className="block font-oldmincho text-7xl md:text-8xl lg:text-9xl text-shiro tracking-wider leading-tight">
            はすや
          </span>
        </h1>

        {/* Decorative line */}
        <div className="animate-fade-in-up animation-delay-400 flex items-center justify-center gap-4 my-8">
          <span className="block w-16 h-px bg-gradient-to-r from-transparent to-kin/50" />
          <span className="block w-1.5 h-1.5 rounded-full bg-shu/80" />
          <span className="block w-16 h-px bg-gradient-to-l from-transparent to-kin/50" />
        </div>

        <p className="animate-fade-in-up animation-delay-600 font-oldmincho text-lg md:text-2xl text-shiro/85 tracking-wider">
          一献の静寂、津軽の夜。
        </p>

        <p className="animate-fade-in-up animation-delay-800 text-kin/50 text-xs md:text-sm mt-6 tracking-widest">
          青森県弘前市上瓦ケ町
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in-up animation-delay-800">
        <div className="flex flex-col items-center gap-2">
          <span className="text-kin/40 text-[10px] tracking-[0.3em] font-noto">
            SCROLL
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-kin/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
