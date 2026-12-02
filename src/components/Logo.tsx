interface Props {
  size?: 'sm' | 'md' | 'lg'
  tagline?: boolean
  className?: string
}

const SIZES = {
  sm: { text: 'text-[28px]', lift: '-translate-y-[5px] text-[34px]', tag: 'text-[6px]', oval: 'w-[22px] h-[4px]' },
  md: { text: 'text-[44px]', lift: '-translate-y-2 text-[54px]', tag: 'text-[8px]', oval: 'w-9 h-[6px]' },
  lg: { text: 'text-[72px]', lift: '-translate-y-3 text-[88px]', tag: 'text-[12px]', oval: 'w-14 h-2' },
}

/** HTML/SVG recreation of the LEAP wordmark: emerald letters, raised A over a gold oval. */
export default function Logo({ size = 'md', tagline = true, className = '' }: Props) {
  const s = SIZES[size]
  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`} role="img" aria-label="LEAP English — Keep moving and leap forward">
      <div className={`flex items-end font-sans font-extrabold leading-[0.8] tracking-tight text-brand ${s.text}`}>
        <span>L</span>
        <span>E</span>
        <span className="relative flex flex-col items-center">
          <span className={`${s.lift} leading-[0.8] inline-block`}>
            <svg viewBox="0 0 40 40" className="h-[0.78em] w-[0.78em]" aria-hidden="true">
              <path d="M20 2 L38 38 H28.5 L25.8 31.5 H14.2 L11.5 38 H2 Z M20 14.5 L16.6 24 H23.4 Z" fill="currentColor" fillRule="evenodd" />
            </svg>
          </span>
          <span className={`absolute -bottom-[0.06em] rounded-[50%] bg-gold ${s.oval}`} />
        </span>
        <span>P</span>
      </div>
      {tagline && (
        <span className={`mt-2 font-bold tracking-[0.12em] text-gold ${s.tag}`}>KEEP MOVING AND LEAP FORWARD</span>
      )}
    </div>
  )
}
