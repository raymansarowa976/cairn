type RidgePanelProps = {
  id: string
  variant?: 'dusk' | 'forest'
  className?: string
}

/**
 * Decorative layered ridge landscape that stands in for the warm, earthy
 * photographs in the reference design.
 */
export function RidgePanel({ id, variant = 'dusk', className = '' }: RidgePanelProps) {
  const sky =
    variant === 'dusk'
      ? ['#f3e6c8', '#dcc19a', '#b08f66']
      : ['#e9e6d3', '#bcc4a6', '#7f8d70']
  const sun = variant === 'dusk' ? '#e7b66a' : '#efd58f'
  const far = variant === 'dusk' ? '#9b8a66' : '#7b8a6f'
  const mid = variant === 'dusk' ? '#5e6a4a' : '#4a5c47'
  const near = variant === 'dusk' ? '#2b4638' : '#173d31'
  const nearDeep = variant === 'dusk' ? '#0b3328' : '#082a20'

  return (
    <svg
      viewBox="0 0 320 380"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="55%" stopColor={sky[1]} />
          <stop offset="100%" stopColor={sky[2]} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={sun} stopOpacity="0.95" />
          <stop offset="70%" stopColor={sun} stopOpacity="0.5" />
          <stop offset="100%" stopColor={sun} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sky */}
      <rect width="320" height="380" fill={`url(#${id}-sky)`} />

      {/* sun glow */}
      <circle cx={variant === 'dusk' ? 228 : 96} cy={variant === 'dusk' ? 92 : 84} r="74" fill={`url(#${id}-sun)`} />
      <circle cx={variant === 'dusk' ? 228 : 96} cy={variant === 'dusk' ? 92 : 84} r="24" fill={sun} opacity="0.85" />

      {/* far ridge */}
      <path
        d="M0 188L38 158L74 176L112 142L150 170L192 146L236 174L276 152L320 172V380H0Z"
        fill={far}
        opacity="0.72"
      />

      {/* mid ridge */}
      <path
        d="M0 228L46 200L94 224L142 186L196 220L246 198L320 232V380H0Z"
        fill={mid}
        opacity="0.9"
      />

      {/* near ridge */}
      <path
        d="M0 284L58 260L112 280L168 250L226 276L278 258L320 272V380H0Z"
        fill={near}
      />

      {/* conifer silhouettes */}
      <g fill={nearDeep}>
        <path d="M22 292l12-38 12 38h-7v10H29v-10z" />
        <path d="M52 300l10-31 10 31h-6v9H58v-9z" />
        <path d="M96 294l13-42 13 42h-8v11h-10v-11z" />
        <path d="M150 302l10-32 10 32h-6v9h-8v-9z" />
        <path d="M196 296l12-39 12 39h-7v10h-10v-10z" />
        <path d="M244 302l10-30 10 30h-6v9h-8v-9z" />
        <path d="M282 294l12-38 12 38h-7v10h-10v-10z" />
      </g>

      {/* foreground ground */}
      <path d="M0 342C60 330 120 346 180 336C238 326 280 340 320 334V380H0Z" fill={nearDeep} />
    </svg>
  )
}
