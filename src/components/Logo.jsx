/** KrishnaNilay monogram + wordmark. inverted=true for dark/transparent navbars. */
export default function Logo({ inverted = false, className = '' }) {
  const stroke = inverted ? '#FAFAF8' : '#2D4874'
  const accent = inverted ? '#DAB9B1' : '#406E81'
  const ink = inverted ? '#FAFAF8' : '#2D4874'
  const sub = inverted ? 'rgba(250,250,248,0.65)' : 'rgba(64,110,129,0.85)'

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={stroke} />
            <stop offset="1" stopColor={accent} />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" fill="none" stroke="url(#logoGrad)" strokeWidth="1.25" opacity="0.85" />
        <path
          d="M11 28 V12 M11 12 L23 28 M23 12 V28"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="13.5" r="1.3" fill={accent} />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className="font-heading text-[20px] tracking-tight"
          style={{ color: ink }}
        >
          KrishnaNilay
        </span>
        <span
          className="text-[9px] uppercase tracking-[0.32em] mt-0.5"
          style={{ color: sub }}
        >
          Villa · Konkan
        </span>
      </div>
    </div>
  )
}
