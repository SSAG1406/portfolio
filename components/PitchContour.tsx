export default function PitchContour({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* faint ground-truth-style underlay */}
      <path
        d="M0,150 C110,60 210,190 330,110 C430,45 530,160 650,95 C760,40 860,170 980,90 C1080,45 1150,100 1200,75"
        stroke="#A9A29633"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* primary brass contour, drawn on load */}
      <path
        d="M0,140 C100,40 200,180 320,90 C420,20 520,150 640,80 C760,20 860,160 980,70 C1080,20 1150,90 1200,60"
        stroke="#B6863C"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="1400"
        className="animate-draw"
      />
      {/* voiced-frame markers along the contour */}
      {[110, 330, 540, 760, 980, 1150].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i % 2 === 0 ? 70 : 110}
          r="3.5"
          fill="#B6863C"
          className="animate-pulseDot"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
    </svg>
  );
}
