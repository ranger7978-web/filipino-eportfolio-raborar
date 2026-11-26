export function PaperGrainOverlay() {
  return (
    <svg
      aria-hidden="true"
      className="paper-grain-overlay pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.04] mix-blend-multiply"
    >
      <filter id="banig-paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.78"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#banig-paper-grain)" />
    </svg>
  )
}
