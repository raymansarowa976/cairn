type BotanicalSprigProps = {
  className?: string
  strokeWidth?: number
}

/**
 * Delicate gold line-art sprig (botanical motif from the reference design).
 */
export function BotanicalSprig({ className = '', strokeWidth = 1.15 }: BotanicalSprigProps) {
  return (
    <svg
      viewBox="0 0 140 290"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        {/* main stem */}
        <path
          vectorEffect="non-scaling-stroke"
          d="M66 284C61 244 57 206 59 168C61 130 70 96 88 62C95 49 103 39 112 30"
        />

        {/* alternating leaves */}
        <path vectorEffect="non-scaling-stroke" transform="translate(64 250) scale(1.02)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(62 228) scale(-0.98 0.98)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(60 206) scale(1)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(59 184) scale(-0.96 0.96)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(60 162) scale(0.95)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(63 140) scale(-0.9 0.9)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(68 118) scale(0.86)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(75 98) scale(-0.78 0.78)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(84 79) scale(0.7)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(94 62) scale(-0.58 0.58)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />
        <path vectorEffect="non-scaling-stroke" transform="translate(103 47) scale(0.48)" d="M0 0C10-2 24-12 30-28C16-24 5-12 0 0Z" />

        {/* tip bud */}
        <path vectorEffect="non-scaling-stroke" d="M112 30C115 22 120 16 127 12C124 20 119 27 112 30Z" />

        {/* seed / pollen dots */}
        <circle vectorEffect="non-scaling-stroke" cx="46" cy="206" r="1.4" />
        <circle vectorEffect="non-scaling-stroke" cx="82" cy="140" r="1.4" />
        <circle vectorEffect="non-scaling-stroke" cx="48" cy="142" r="1.2" />
        <circle vectorEffect="non-scaling-stroke" cx="98" cy="88" r="1.2" />
      </g>
    </svg>
  )
}
