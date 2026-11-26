export function PendingStampGraphic() {
  return (
    <svg
      role="img"
      aria-label="Ilustrasyon ng dokumentong naipasa sa guro at hinihintay ang digital na scan"
      viewBox="0 0 180 130"
      className="mx-auto h-28 w-40"
    >
      {/* Folded Manila folio */}
      <path
        d="M20 26 L70 26 L82 38 L160 38 L160 112 L20 112 Z"
        fill="#E8B53E"
        fillOpacity="0.45"
        stroke="#26211E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect
        x="32"
        y="34"
        width="116"
        height="68"
        fill="#FBF7EE"
        stroke="#26211E"
        strokeWidth="1.2"
      />
      <line x1="46" y1="50" x2="108" y2="50" stroke="#655A50" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="46" y1="62" x2="130" y2="62" stroke="#26211E" strokeOpacity="0.2" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="46" y1="74" x2="114" y2="74" stroke="#26211E" strokeOpacity="0.2" strokeWidth="1.5" strokeLinecap="round" />

      {/* Front pocket */}
      <path
        d="M20 58 L160 58 L154 112 L26 112 Z"
        fill="#E3EAE0"
        stroke="#26211E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Minimalist double-border stamp */}
      <g transform="rotate(-5 90 85)">
        <rect
          x="36"
          y="71"
          width="108"
          height="28"
          fill="#FBF7EE"
          stroke="#165344"
          strokeWidth="1.8"
        />
        <rect
          x="40"
          y="75"
          width="100"
          height="20"
          fill="none"
          stroke="#165344"
          strokeWidth="0.9"
        />
        <text
          x="90"
          y="88.5"
          textAnchor="middle"
          fill="#165344"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.2"
        >
          NAIPASA SA GURO
        </text>
      </g>
    </svg>
  )
}
