export function PendingStampGraphic() {
  return (
    <svg
      role="img"
      aria-label="Ilustrasyon ng dokumentong naipasa sa guro at tinatakan ng pulang wax seal"
      viewBox="0 0 180 150"
      className="mx-auto h-36 w-44"
    >
      {/* Abaca paper folio body */}
      <rect
        x="34"
        y="16"
        width="104"
        height="118"
        rx="2"
        fill="#EFE4CE"
        stroke="#8C735B"
        strokeWidth="1.2"
      />
      {/* Right fold flap */}
      <path
        d="M114 16 L138 16 L138 134 L114 134 Z"
        fill="#E5D4B7"
        stroke="#8C735B"
        strokeWidth="1.1"
      />
      {/* Subtle abaca fiber flecks */}
      <path
        d="M48 34 Q 56 38, 62 32 M 74 52 Q 82 48, 86 56 M 52 96 Q 62 102, 56 112 M 96 108 Q 104 102, 108 110"
        fill="none"
        stroke="#A48A6E"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Kundiman-red horizontal twine */}
      <line x1="34" y1="75" x2="138" y2="75" stroke="#BE3A2C" strokeWidth="2.2" />

      {/* Hand-tied red twine bow */}
      <path
        d="M78 75 C 62 63, 52 68, 56 76 C 60 82, 72 78, 78 75 Z"
        fill="none"
        stroke="#BE3A2C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M78 75 C 94 61, 106 67, 101 75 C 96 81, 84 78, 78 75 Z"
        fill="none"
        stroke="#BE3A2C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M78 75 C 74 90, 68 100, 62 108 M78 75 C 84 91, 90 100, 96 106"
        fill="none"
        stroke="#BE3A2C"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Crimson wax seal */}
      <path
        d="M114 61 C 122 59, 129 66, 128 74 C 130 82, 122 89, 114 88 C 105 90, 99 83, 101 74 C 100 66, 107 60, 114 61 Z"
        fill="#BE3A2C"
        stroke="#6E231C"
        strokeWidth="1.4"
      />
      <circle
        cx="114"
        cy="74"
        r="8.5"
        fill="none"
        stroke="#6E231C"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
    </svg>
  )
}
