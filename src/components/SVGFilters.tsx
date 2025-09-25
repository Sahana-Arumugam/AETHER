export function SVGFilters() {
  return (
    <svg className="roughen-filter">
      <defs>
        {/* Roughen filter for imperfect text edges */}
        <filter id="roughen" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence 
            baseFrequency="0.04" 
            numOctaves="3" 
            result="noise"
          />
          <feDisplacementMap 
            in="SourceGraphic" 
            in2="noise" 
            scale="2"
          />
        </filter>
        
        {/* Enhanced glow filter for mystical elements */}
        <filter id="mystical-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>

        {/* Liquid gold shimmer effect */}
        <linearGradient id="liquid-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8">
            <animate attributeName="stop-opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
          </stop>
          <stop offset="50%" stopColor="#FFA500" stopOpacity="0.9">
            <animate attributeName="stop-opacity" values="0.9;0.7;0.9" dur="2s" repeatCount="indefinite"/>
          </stop>
          <stop offset="100%" stopColor="#DAA520" stopOpacity="0.8">
            <animate attributeName="stop-opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
          </stop>
        </linearGradient>

        {/* Royal purple gradient */}
        <linearGradient id="royal-purple-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C2A6A" stopOpacity="0.9"/>
          <stop offset="50%" stopColor="#2B0F3E" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#4C2A6A" stopOpacity="0.9"/>
        </linearGradient>

        {/* Particle sparkle pattern */}
        <pattern id="sparkle-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1" fill="#FFD700" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="30" cy="20" r="0.5" fill="#FFD700" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" begin="1s"/>
          </circle>
          <circle cx="20" cy="30" r="1.5" fill="#FFD700" opacity="0.3">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4s" repeatCount="indefinite" begin="0.5s"/>
          </circle>
        </pattern>
      </defs>
    </svg>
  );
}