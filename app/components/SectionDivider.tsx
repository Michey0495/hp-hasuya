export default function SectionDivider({
  flip = false,
  color = "#14141E",
}: {
  flip?: boolean;
  color?: string;
}) {
  return (
    <div
      className={`w-full h-[50px] md:h-[80px] ${flip ? "rotate-180" : ""}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          d="M0,40 C240,65 480,15 720,40 C960,65 1200,15 1440,40 L1440,80 L0,80 Z"
          fill={color}
          opacity="0.6"
        />
        <path
          d="M0,50 C360,70 720,20 1080,50 C1260,62 1350,45 1440,50 L1440,80 L0,80 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
