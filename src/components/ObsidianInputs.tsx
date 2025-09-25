import { useState, forwardRef } from 'react';
import { motion } from 'motion/react';

export const ObsidianInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    runicIcon?: string;
  }
>(({ label, runicIcon = '✦', className = '', ...props }, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      {label && (
        <label className="flex items-center gap-2 mb-3 font-cinzel text-aged-parchment">
          <span className="text-amber-400 animate-rune-glow">{runicIcon}</span>
          {label}
        </label>
      )}
      
      <div className="relative">
        {/* Obsidian base */}
        <motion.div
          className="absolute inset-0 rounded-xl"
          style={{
            background: `
              linear-gradient(135deg, 
                rgba(30, 30, 50, 0.95) 0%, 
                rgba(40, 40, 70, 0.9) 50%, 
                rgba(30, 30, 50, 0.95) 100%
              )
            `,
            boxShadow: `
              inset 0 2px 10px rgba(0, 0, 0, 0.3),
              inset 0 -2px 10px rgba(255, 215, 0, 0.1),
              0 0 20px rgba(255, 215, 0, ${isFocused ? '0.4' : '0.2'})
            `,
          }}
          animate={{
            boxShadow: `
              inset 0 2px 10px rgba(0, 0, 0, 0.3),
              inset 0 -2px 10px rgba(255, 215, 0, 0.1),
              0 0 ${isFocused ? '30px' : '20px'} rgba(255, 215, 0, ${isFocused ? '0.6' : '0.2'})
            `
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Crystal overlay effect */}
        <div 
          className={`
            absolute inset-0 rounded-xl opacity-30 pointer-events-none
            transition-opacity duration-300
            ${isFocused ? 'opacity-50' : 'opacity-30'}
          `}
          style={{
            background: `
              radial-gradient(circle at 30% 30%, rgba(255, 215, 0, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 70% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
            `
          }}
        />

        {/* Input field */}
        <input
          ref={ref}
          className={`
            relative z-10 w-full px-6 py-4 bg-transparent rounded-xl
            text-aged-parchment placeholder:text-aged-parchment/50
            font-spectral text-base
            border-2 border-transparent
            focus:border-amber-400/50 focus:outline-none
            transition-all duration-300
            ${className}
          `}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Runic corner decorations */}
        <div className={`
          absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />
        <div className={`
          absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />
        <div className={`
          absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />
        <div className={`
          absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />

        {/* Focused particle effects */}
        {isFocused && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-amber-400/60 rounded-full"
                style={{
                  left: `${20 + i * 12}%`,
                  top: '10%',
                }}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

ObsidianInput.displayName = 'ObsidianInput';

export const ObsidianTextarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    runicIcon?: string;
  }
>(({ label, runicIcon = '✧', className = '', ...props }, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      {label && (
        <label className="flex items-center gap-2 mb-3 font-cinzel text-aged-parchment">
          <span className="text-amber-400 animate-rune-glow">{runicIcon}</span>
          {label}
        </label>
      )}
      
      <div className="relative">
        {/* Obsidian base */}
        <motion.div
          className="absolute inset-0 rounded-xl"
          style={{
            background: `
              linear-gradient(135deg, 
                rgba(30, 30, 50, 0.95) 0%, 
                rgba(40, 40, 70, 0.9) 50%, 
                rgba(30, 30, 50, 0.95) 100%
              )
            `,
            boxShadow: `
              inset 0 2px 10px rgba(0, 0, 0, 0.3),
              inset 0 -2px 10px rgba(255, 215, 0, 0.1),
              0 0 20px rgba(255, 215, 0, ${isFocused ? '0.4' : '0.2'})
            `,
          }}
          animate={{
            boxShadow: `
              inset 0 2px 10px rgba(0, 0, 0, 0.3),
              inset 0 -2px 10px rgba(255, 215, 0, 0.1),
              0 0 ${isFocused ? '30px' : '20px'} rgba(255, 215, 0, ${isFocused ? '0.6' : '0.2'})
            `
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Crystal overlay effect */}
        <div 
          className={`
            absolute inset-0 rounded-xl opacity-30 pointer-events-none
            transition-opacity duration-300
            ${isFocused ? 'opacity-50' : 'opacity-30'}
          `}
          style={{
            background: `
              radial-gradient(circle at 30% 30%, rgba(255, 215, 0, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 70% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
            `
          }}
        />

        {/* Textarea field */}
        <textarea
          ref={ref}
          className={`
            relative z-10 w-full px-6 py-4 bg-transparent rounded-xl
            text-aged-parchment placeholder:text-aged-parchment/50
            font-spectral text-base resize-none
            border-2 border-transparent
            focus:border-amber-400/50 focus:outline-none
            transition-all duration-300
            ${className}
          `}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Runic corner decorations */}
        <div className={`
          absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />
        <div className={`
          absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />
        <div className={`
          absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />
        <div className={`
          absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-amber-400/40
          transition-all duration-300
          ${isFocused ? 'border-amber-400/70 scale-110' : ''}
        `} />

        {/* Parchment texture overlay for textarea */}
        <div 
          className="absolute inset-2 pointer-events-none opacity-20 rounded-xl"
          style={{
            background: `
              radial-gradient(circle at 25% 25%, rgba(245, 238, 218, 0.05) 2px, transparent 3px),
              radial-gradient(circle at 75% 75%, rgba(255, 215, 0, 0.03) 1px, transparent 2px)
            `,
            backgroundSize: '20px 20px, 15px 15px'
          }}
        />
      </div>
    </div>
  );
});

ObsidianTextarea.displayName = 'ObsidianTextarea';