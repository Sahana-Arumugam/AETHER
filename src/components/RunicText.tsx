import { useEffect, useState } from 'react';

interface RunicTextProps {
  children: string;
  className?: string;
  animated?: boolean;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function RunicText({ 
  children, 
  className = '', 
  animated = false, 
  delay = 0,
  as: Component = 'span'
}: RunicTextProps) {
  const [isVisible, setIsVisible] = useState(!animated);
  const [displayText, setDisplayText] = useState(animated ? '' : children);

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        
        // Decipher effect - reveal text character by character
        let currentIndex = 0;
        const decipherInterval = setInterval(() => {
          if (currentIndex <= children.length) {
            setDisplayText(children.slice(0, currentIndex));
            currentIndex++;
          } else {
            clearInterval(decipherInterval);
          }
        }, 80); // Adjust speed of text revelation

        return () => clearInterval(decipherInterval);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [children, animated, delay]);

  const baseClasses = "runic-text relative";
  const animatedClasses = animated && isVisible ? "animate-decipher" : "";
  const combinedClasses = `${baseClasses} ${animatedClasses} ${className}`.trim();

  return (
    <Component className={combinedClasses}>
      {displayText}
      {animated && !isVisible && (
        <span className="opacity-0">
          {children}
        </span>
      )}
    </Component>
  );
}

// Specialized components for common use cases
export function RunicHeading({ children, level = 1, animated = true, delay = 0, className = '' }: {
  children: string;
  level?: 1 | 2 | 3 | 4;
  animated?: boolean;
  delay?: number;
  className?: string;
}) {
  const Component = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4';
  
  return (
    <RunicText 
      as={Component}
      animated={animated}
      delay={delay}
      className={`animate-runic-glow ${className}`}
    >
      {children}
    </RunicText>
  );
}

export function ProphecyText({ children, delay = 0, className = '' }: {
  children: string;
  delay?: number;
  className?: string;
}) {
  return (
    <RunicText 
      animated={true}
      delay={delay}
      className={`text-liquid-gold text-lg font-ancient runic-imperfect ${className}`}
    >
      {children}
    </RunicText>
  );
}