"use client"

export function RoseBouquet({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg width="120" height="140" viewBox="0 0 120 140" fill="none">
        {/* Stems */}
        <path d="M60 140 L55 80" stroke="#4ade80" strokeWidth="3" />
        <path d="M60 140 L40 85" stroke="#4ade80" strokeWidth="3" />
        <path d="M60 140 L75 82" stroke="#4ade80" strokeWidth="3" />
        
        {/* Leaves */}
        <ellipse cx="45" cy="110" rx="10" ry="5" fill="#4ade80" transform="rotate(-30 45 110)" opacity="0.8" />
        <ellipse cx="72" cy="105" rx="10" ry="5" fill="#4ade80" transform="rotate(25 72 105)" opacity="0.8" />
        
        {/* Rose 1 - center */}
        <circle cx="55" cy="72" r="16" fill="#f472b6" />
        <circle cx="55" cy="72" r="11" fill="#ec4899" />
        <circle cx="55" cy="72" r="6" fill="#db2777" />
        <circle cx="55" cy="72" r="3" fill="#be185d" />
        
        {/* Rose 2 - left */}
        <circle cx="36" cy="78" r="14" fill="#fb7185" />
        <circle cx="36" cy="78" r="9" fill="#f43f5e" />
        <circle cx="36" cy="78" r="5" fill="#e11d48" />
        <circle cx="36" cy="78" r="2.5" fill="#be123c" />
        
        {/* Rose 3 - right */}
        <circle cx="75" cy="74" r="15" fill="#fda4af" />
        <circle cx="75" cy="74" r="10" fill="#fb7185" />
        <circle cx="75" cy="74" r="6" fill="#f43f5e" />
        <circle cx="75" cy="74" r="3" fill="#e11d48" />
        
        {/* Small buds */}
        <circle cx="48" cy="60" r="8" fill="#f9a8d4" />
        <circle cx="48" cy="60" r="5" fill="#f472b6" />
        <circle cx="68" cy="62" r="7" fill="#fecdd3" />
        <circle cx="68" cy="62" r="4" fill="#fda4af" />
      </svg>
    </div>
  )
}
