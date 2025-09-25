import { useState } from 'react';
import { Sparkles, Eye, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PageTransition, MagicalLoading, RunicButton } from './MagicalTransitions';
import { motion, AnimatePresence } from 'motion/react';

interface ProphecyType {
  id: 'form' | 'function' | 'soul';
  title: string;
  description: string;
  color: string;
  glowClass: string;
  icon: React.ReactNode;
}

const prophecyTypes: ProphecyType[] = [
  {
    id: 'form',
    title: 'Prophecy of Form',
    description: 'Reveals the physical essence and material truth',
    color: 'from-blue-600 to-cyan-600',
    glowClass: 'glow-blue',
    icon: <Eye className="w-5 h-5" />
  },
  {
    id: 'function',
    title: 'Prophecy of Function',
    description: 'Unveils the purpose and hidden utility',
    color: 'from-green-600 to-emerald-600', 
    glowClass: 'glow-green',
    icon: <Zap className="w-5 h-5" />
  },
  {
    id: 'soul',
    title: 'Prophecy of Soul',
    description: 'Illuminates the spiritual essence and deeper meaning',
    color: 'from-amber-600 to-yellow-600',
    glowClass: 'glow-gold',
    icon: <Sparkles className="w-5 h-5" />
  }
];

const mockProphecies = {
  form: "Behold, a vessel of sustainability forged with care, its sleek surface reflecting the wisdom of conscious choices. The ergonomic curves speak of thoughtful design, while the sturdy construction hints at countless journeys. This bottle bears the marks of adventure yet retains its purposeful grace.",
  function: "This sacred vessel serves as a guardian against waste, designed to hold not mere liquid, but the essence of environmental stewardship. Its form channels mindful living in practical patterns, amplifying the intentions of those who choose reusability over disposability.",
  soul: "Within this simple form lies the echo of countless sips, the whispered commitment to sustainability, and the dreams of a cleaner planet. It represents the eternal quest for harmony with nature, the vessel that holds not just water, but the very essence of conscious living and ecological hope."
};

export function OracleChamberScreen() {
  const [selectedProphecy, setSelectedProphecy] = useState<string | null>(null);
  const [prophecyText, setProphecyText] = useState('');
  const [isRevealing, setIsRevealing] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  // Mock object data
  const mockObject = {
    image: 'https://images.unsplash.com/photo-1624520629915-b0e93365c56f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXVzYWJsZSUyMHdhdGVyJTIwYm90dGxlfGVufDF8fHx8MTc1ODc4MjM3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    whisper: 'A vessel of pure intention, discovered in the realm of sustainable living, humming with eco-conscious energy.'
  };

  const handleProphecySelect = (prophecyId: string) => {
    setSelectedProphecy(prophecyId);
    setIsRevealing(true);
    
    // Reset state
    setProphecyText('');
    setDisplayText('');
    setCurrentCharIndex(0);
    
    // Simulate mystical revelation with enhanced typing effect
    const text = mockProphecies[prophecyId as keyof typeof mockProphecies];
    
    // First show swirling energy for 2 seconds
    setTimeout(() => {
      setProphecyText(text);
      
      // Start the character-by-character reveal
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          setCurrentCharIndex(i);
          i++;
        } else {
          clearInterval(interval);
          setIsRevealing(false);
        }
      }, 40); // Slightly faster for better experience
    }, 2000); // 2 second delay for swirling energy
  };

  return (
    <>
      {isRevealing && !displayText && (
        <MagicalLoading message="The Oracle consults the ancient wisdom..." />
      )}
      
      <PageTransition isVisible={true}>
        <div className="min-h-screen mystical-bg">
          {/* Majestic background with throne room aesthetic */}
          <div 
            className="absolute inset-0 opacity-40"
            style={{
              background: `
                radial-gradient(ellipse at top, rgba(255, 215, 0, 0.1) 0%, transparent 70%),
                radial-gradient(ellipse at 20% 80%, rgba(76, 42, 106, 0.3) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 80%, rgba(139, 92, 246, 0.2) 0%, transparent 60%),
                linear-gradient(180deg, rgba(43, 15, 62, 0.9) 0%, rgba(26, 10, 46, 1) 100%)
              `
            }}
          />
          
          <div className="relative max-w-5xl mx-auto p-6 pt-12">
            {/* Throne Room Header */}
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <h1 className="mb-4 text-amber-200">Oracle Chamber</h1>
                <p className="opacity-80 text-amber-400/70 font-spectral text-lg">The Wizard's Throne Room</p>
                <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-6"></div>
              </motion.div>
            </div>

            {/* Ornate Golden Frame Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="mb-12"
            >
              <Card className="overflow-hidden border-none bg-transparent relative">
                {/* Ornate Golden Frame */}
                <div className="relative p-8">
                  <div 
                    className="absolute inset-4 rounded-2xl"
                    style={{
                      background: `
                        linear-gradient(45deg, 
                          rgba(255, 215, 0, 0.8) 0%, 
                          rgba(218, 165, 32, 0.9) 25%, 
                          rgba(255, 215, 0, 0.8) 50%, 
                          rgba(218, 165, 32, 0.9) 75%, 
                          rgba(255, 215, 0, 0.8) 100%
                        )
                      `,
                      boxShadow: `
                        0 0 40px rgba(255, 215, 0, 0.6),
                        inset 0 0 20px rgba(218, 165, 32, 0.3),
                        0 0 80px rgba(255, 215, 0, 0.3)
                      `,
                      borderRadius: '1.5rem',
                      padding: '6px'
                    }}
                  >
                    <div 
                      className="w-full h-full rounded-2xl relative overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(43, 15, 62, 0.95), rgba(76, 42, 106, 0.9))'
                      }}
                    >
                      {/* Inner ornate details */}
                      <div className="absolute inset-2 border border-amber-400/30 rounded-xl"></div>
                      
                      <div className="p-8">
                        <div className="relative max-w-sm mx-auto">
                          <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <ImageWithFallback
                              src={mockObject.image}
                              alt="Mystical artifact"
                              className="w-full h-80 object-cover rounded-xl shadow-2xl"
                              style={{
                                filter: 'sepia(5%) saturate(120%) brightness(110%) contrast(105%)'
                              }}
                            />
                          </motion.div>
                          
                          {/* Magical aura around image */}
                          <div 
                            className="absolute -inset-2 rounded-xl opacity-60"
                            style={{
                              background: `radial-gradient(ellipse at center, rgba(255, 215, 0, 0.2) 0%, transparent 70%)`,
                              animation: 'pulse 3s ease-in-out infinite'
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Ornate corner decorations */}
                  <div className="absolute top-2 left-2 w-8 h-8 text-amber-400 text-2xl">◆</div>
                  <div className="absolute top-2 right-2 w-8 h-8 text-amber-400 text-2xl">◆</div>
                  <div className="absolute bottom-2 left-2 w-8 h-8 text-amber-400 text-2xl">◆</div>
                  <div className="absolute bottom-2 right-2 w-8 h-8 text-amber-400 text-2xl">◆</div>
                </div>
                
                {/* Whisper Banner */}
                <div 
                  className="mx-8 mb-8 p-6 rounded-xl border border-amber-400/30"
                  style={{
                    background: `
                      linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(218, 165, 32, 0.05) 100%)
                    `,
                    boxShadow: `
                      inset 0 1px 0 rgba(255, 255, 255, 0.1),
                      0 0 20px rgba(255, 215, 0, 0.2)
                    `
                  }}
                >
                  <div className="text-center">
                    <p className="text-amber-100 leading-relaxed font-spectral text-lg">
                      {mockObject.whisper}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Runic Prophecy Stones */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {prophecyTypes.map((prophecy, index) => (
                <motion.div
                  key={prophecy.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                >
                  <motion.button
                    onClick={() => handleProphecySelect(prophecy.id)}
                    disabled={isRevealing}
                    className={`
                      w-full h-32 rounded-2xl p-6 relative overflow-hidden
                      transition-all duration-500 transform
                      ${selectedProphecy === prophecy.id ? 'scale-105' : 'hover:scale-105'}
                      ${isRevealing ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
                    `}
                    style={{
                      background: `
                        radial-gradient(circle at center, 
                          rgba(255, 215, 0, 0.15) 0%, 
                          rgba(76, 42, 106, 0.8) 100%
                        )
                      `,
                      border: `2px solid ${selectedProphecy === prophecy.id ? 'rgba(255, 215, 0, 0.8)' : 'rgba(255, 215, 0, 0.3)'}`,
                      boxShadow: `
                        0 0 30px ${selectedProphecy === prophecy.id ? 'rgba(255, 215, 0, 0.5)' : 'rgba(255, 215, 0, 0.2)'},
                        inset 0 1px 0 rgba(255, 255, 255, 0.1)
                      `
                    }}
                    whileHover={{ 
                      y: -5,
                      boxShadow: "0 15px 40px rgba(255, 215, 0, 0.4)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Runic stone texture */}
                    <div 
                      className="absolute inset-0 opacity-20"
                      style={{
                        background: `
                          radial-gradient(circle at 30% 30%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 70% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
                        `
                      }}
                    />
                    
                    <div className="relative z-10 text-center space-y-3 h-full flex flex-col justify-center">
                      <div className="text-amber-300 mb-2">
                        {prophecy.icon}
                      </div>
                      <div>
                        <div className="font-cinzel font-medium text-amber-200 text-lg mb-1">
                          {prophecy.title}
                        </div>
                        <div className="text-amber-400/80 text-sm font-spectral">
                          {prophecy.description}
                        </div>
                      </div>
                    </div>
                    
                    {/* Runic corner symbols */}
                    <div className="absolute top-2 left-2 text-amber-400/60 text-sm">◆</div>
                    <div className="absolute top-2 right-2 text-amber-400/60 text-sm">◆</div>
                    <div className="absolute bottom-2 left-2 text-amber-400/60 text-sm">◆</div>
                    <div className="absolute bottom-2 right-2 text-amber-400/60 text-sm">◆</div>
                    
                    {/* Selection glow */}
                    {selectedProphecy === prophecy.id && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(255, 215, 0, 0.2) 0%, transparent 70%)'
                        }}
                        animate={{
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    )}
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* The Grand Revelation */}
            <AnimatePresence mode="wait">
              {selectedProphecy && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.8 }}
                >
                  <Card 
                    className="border-none bg-transparent relative overflow-hidden"
                    style={{
                      background: `
                        linear-gradient(135deg, 
                          rgba(255, 215, 0, 0.1) 0%, 
                          rgba(76, 42, 106, 0.8) 50%, 
                          rgba(255, 215, 0, 0.1) 100%
                        )
                      `,
                      border: '2px solid rgba(255, 215, 0, 0.4)',
                      borderRadius: '1.5rem',
                      boxShadow: `
                        0 0 50px rgba(255, 215, 0, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1)
                      `
                    }}
                  >
                    <div className="p-10">
                      <div className="text-center mb-8">
                        <motion.h3 
                          className="text-amber-200 text-2xl font-cinzel-decorative mb-4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          {prophecyTypes.find(p => p.id === selectedProphecy)?.title}
                        </motion.h3>
                        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto"></div>
                      </div>
                      
                      <div className="relative">
                        {/* Parchment texture background */}
                        <div 
                          className="absolute inset-0 opacity-10 rounded-xl"
                          style={{
                            background: `
                              radial-gradient(circle at 25% 25%, rgba(245, 238, 218, 0.1) 2px, transparent 3px),
                              radial-gradient(circle at 75% 75%, rgba(255, 215, 0, 0.05) 1px, transparent 2px)
                            `,
                            backgroundSize: '30px 30px, 20px 20px'
                          }}
                        />
                        
                        <div className="relative p-8 min-h-[300px] flex items-center justify-center">
                          {/* Swirling energy before text appears */}
                          {isRevealing && !displayText && (
                            <motion.div
                              className="text-center"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                            >
                              <motion.div
                                className="w-16 h-16 mx-auto mb-4"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              >
                                <div 
                                  className="w-full h-full rounded-full border-4 border-amber-400/30"
                                  style={{
                                    background: `conic-gradient(from 0deg, rgba(255, 215, 0, 0.8), rgba(255, 215, 0, 0.2), rgba(255, 215, 0, 0.8))`
                                  }}
                                />
                              </motion.div>
                              <p className="text-amber-300 font-spectral animate-pulse">
                                Channeling ancient wisdom...
                              </p>
                            </motion.div>
                          )}
                          
                          {/* Revealed text with particle effects */}
                          {displayText && (
                            <div className="text-center max-w-3xl mx-auto relative">
                              <motion.p 
                                className="text-amber-100 leading-relaxed text-lg font-spectral"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                              >
                                {displayText.split('').map((char, index) => (
                                  <motion.span
                                    key={index}
                                    className={index === currentCharIndex ? 'animate-decipher' : ''}
                                    style={{
                                      textShadow: index <= currentCharIndex 
                                        ? '0 0 8px rgba(255, 215, 0, 0.6)' 
                                        : 'none'
                                    }}
                                  >
                                    {char}
                                  </motion.span>
                                ))}
                                {isRevealing && (
                                  <motion.span 
                                    className="inline-block w-1 h-6 bg-amber-400 ml-1"
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                  />
                                )}
                              </motion.p>
                              
                              {/* Particle effects during revelation */}
                              {isRevealing && (
                                <div className="absolute inset-0 pointer-events-none">
                                  {Array.from({ length: 8 }).map((_, i) => (
                                    <motion.div
                                      key={i}
                                      className="absolute w-1 h-1 bg-amber-400/60 rounded-full"
                                      style={{
                                        left: `${20 + i * 10}%`,
                                        top: `${30 + (i % 3) * 20}%`,
                                      }}
                                      animate={{
                                        y: [0, -20, 0],
                                        opacity: [0.3, 1, 0.3],
                                        scale: [0.5, 1, 0.5],
                                      }}
                                      transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: i * 0.3,
                                        ease: "easeInOut"
                                      }}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        
                        {/* Ornate corner decorations */}
                        <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-amber-400/50"></div>
                        <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-amber-400/50"></div>
                        <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-amber-400/50"></div>
                        <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-amber-400/50"></div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {!selectedProphecy && (
              <motion.div 
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <motion.div 
                  className="text-7xl mb-6"
                  animate={{ 
                    textShadow: [
                      "0 0 20px rgba(255, 215, 0, 0.5)",
                      "0 0 40px rgba(255, 215, 0, 0.8)",
                      "0 0 20px rgba(255, 215, 0, 0.5)"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🔮
                </motion.div>
                <p className="text-amber-300 font-spectral text-lg opacity-80">
                  Choose a prophecy stone to unveil the ancient mysteries...
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </PageTransition>
    </>
  );
}