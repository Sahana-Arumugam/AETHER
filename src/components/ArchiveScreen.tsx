import { useState, useEffect } from 'react';
import { Search, Filter, Star, Leaf, RotateCcw, Globe, Grid, Map } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ConstellationMap } from './ConstellationMap';
import { PageTransition } from './MagicalTransitions';
import { ObsidianInput } from './ObsidianInputs';

interface Echo {
  id: string;
  image: string;
  whisper: string;
  location: string;
  timestamp: string;
  ecoImpact: {
    co2Saved: number; // in kg
    wasteDiverted: number; // in kg
    reuseScore: number; // 1-100
  };
}

export function ArchiveScreen() {
  const [echoes, setEchoes] = useState<Echo[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'constellation' | 'grid'>('constellation');

  // Mock data for the archive with everyday donation items and eco-impact
  const mockEchoes: Omit<Echo, 'image'>[] = [
    {
      id: '1',
      whisper: 'A cozy sweater that has embraced countless souls through winter\'s chill, its soft fibers woven with memories of warmth and comfort shared.',
      location: 'Community Center',
      timestamp: '2 hours ago',
      ecoImpact: { co2Saved: 2.3, wasteDiverted: 0.5, reuseScore: 92 }
    },
    {
      id: '2', 
      whisper: 'These cherished tomes have guided minds through worlds of imagination and knowledge. Each page turned with care, each story a doorway to new realms.',
      location: 'Local Library',
      timestamp: '1 day ago',
      ecoImpact: { co2Saved: 1.8, wasteDiverted: 0.3, reuseScore: 87 }
    },
    {
      id: '3',
      whisper: 'Sacred kitchen tools that have crafted countless meals with love, their well-worn handles testament to the magic of nourishing others.',
      location: 'Neighborhood Kitchen',
      timestamp: '3 days ago',
      ecoImpact: { co2Saved: 4.1, wasteDiverted: 1.2, reuseScore: 95 }
    },
    {
      id: '4',
      whisper: 'These mystical sound vessels once delivered music and voices across realms, their cushioned embrace bringing harmony to weary ears.',
      location: 'Electronics Center',
      timestamp: '1 week ago',
      ecoImpact: { co2Saved: 3.2, wasteDiverted: 0.7, reuseScore: 89 }
    },
    {
      id: '5',
      whisper: 'A vessel of life\'s essence, this guardian has prevented countless plastic spirits from entering the sacred waters, its purpose pure and noble.',
      location: 'Sustainability Hub',
      timestamp: '2 weeks ago',
      ecoImpact: { co2Saved: 8.7, wasteDiverted: 2.1, reuseScore: 98 }
    },
    {
      id: '6',
      whisper: 'A cherished companion of childhood adventures, this loyal friend has sparked imagination and brought joy to countless young hearts.',
      location: 'Children\'s Haven',
      timestamp: '1 month ago',
      ecoImpact: { co2Saved: 1.4, wasteDiverted: 0.4, reuseScore: 83 }
    }
  ];

  useEffect(() => {
    const loadEchoes = async () => {
      setLoading(true);
      try {
        // Everyday donation item image URLs for the archive
        const imageUrls = [
          'https://images.unsplash.com/photo-1631541909061-71e349d1f203?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb25hdGVkJTIwY2xvdGhpbmclMjBzd2VhdGVyfGVufDF8fHx8MTc1ODc4MjM2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1663230596855-cbf814695c18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VkJTIwYm9va3MlMjBkb25hdGlvbnxlbnwxfHx8fDE3NTg3ODIzNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1535449975615-18b00a0019ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwdXRlbnNpbHMlMjBkb25hdGlvbnxlbnwxfHx8fDE3NTg3ODIzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1592375601764-5dd6be536f99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzU4NzgyMzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1624520629915-b0e93365c56f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXVzYWJsZSUyMHdhdGVyJTIwYm90dGxlfGVufDF8fHx8MTc1ODc4MjM3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1565425518476-3229123699c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3klMjBkb25hdGlvbiUyMGNoaWxkcmVufGVufDF8fHx8MTc1ODc4MjM4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ];
        
        const echoesWithImages = mockEchoes.map((echo, index) => ({
          ...echo,
          image: imageUrls[index % imageUrls.length]
        }));
        
        setEchoes(echoesWithImages);
      } catch (error) {
        console.error('Error loading echoes:', error);
        // Fallback with placeholder images
        setEchoes(mockEchoes.map(echo => ({ 
          ...echo, 
          image: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&sig=${echo.id}` 
        })));
      } finally {
        setLoading(false);
      }
    };

    loadEchoes();
  }, []);

  const filteredEchoes = echoes.filter(echo =>
    echo.whisper.toLowerCase().includes(searchTerm.toLowerCase()) ||
    echo.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageTransition isVisible={true}>
      <div className="min-h-screen mystical-bg">
        {/* Floating Header */}
        <div className="absolute top-4 left-4 right-4 z-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card/90 backdrop-blur-lg rounded-2xl border border-amber-400/30 p-6 shadow-2xl glow-purple">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg">
                    <Star className="w-5 h-5 text-amber-100" />
                  </div>
                  <div>
                    <h1 className="text-xl font-cinzel-decorative text-amber-200">Archive of Echoes</h1>
                    <p className="text-amber-400/70 text-sm font-spectral">Emerald City of Memories</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant={viewMode === 'constellation' ? 'default' : 'outline'}
                    size="sm" 
                    onClick={() => setViewMode('constellation')}
                    className="border-amber-400/30 hover:bg-amber-500/20"
                  >
                    <Map className="w-4 h-4 mr-2" />
                    Constellation
                  </Button>
                  <Button 
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm" 
                    onClick={() => setViewMode('grid')}
                    className="border-amber-400/30 hover:bg-amber-500/20"
                  >
                    <Grid className="w-4 h-4 mr-2" />
                    Grid
                  </Button>
                </div>
              </div>
              
              <ObsidianInput
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search the ancient archives..."
                runicIcon="🔍"
                className="text-aged-parchment"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="pt-32">
          {loading ? (
            <div className="flex items-center justify-center min-h-screen">
              <div className="text-center">
                <div className="text-6xl mb-4 animate-pulse">✦</div>
                <p className="text-amber-400 font-spectral">Consulting the celestial archives...</p>
              </div>
            </div>
          ) : viewMode === 'constellation' ? (
            <ConstellationMap 
              echoes={filteredEchoes}
              onEchoSelect={(echo) => {
                console.log('Selected echo:', echo);
                // Could open detailed view
              }}
            />
          ) : (
            <div className="p-4">
              <div className="max-w-6xl mx-auto">
                <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                  {filteredEchoes.map((echo) => (
                    <Card 
                      key={echo.id} 
                      className="mystical-card break-inside-avoid mb-4 overflow-hidden glow-purple/50 animate-card-hover cursor-pointer group bg-card/80 backdrop-blur-md mystical-border"
                    >
                      <div className="relative">
                        <ImageWithFallback
                          src={echo.image}
                          alt={echo.location}
                          className="w-full h-auto object-cover animate-hover-tilt"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Mystical frame overlay */}
                        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      
                      <div className="p-4 relative ancient-pattern">
                        <div className="absolute inset-0 parchment-texture opacity-20"></div>
                        <div className="relative z-10">
                          <p className="mb-4 leading-relaxed text-sm font-spectral">{echo.whisper}</p>
                          
                          {/* Eco-Impact Widget */}
                          <div className="bg-green-500/10 rounded-lg p-3 my-3 border border-green-500/20 glow-green/30">
                            <div className="flex items-center gap-2 mb-2">
                              <Leaf className="w-4 h-4 text-green-400" />
                              <span className="text-green-300 text-xs font-spectral font-medium">Eco-Impact Oracle</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              <div className="text-center">
                                <div className="flex items-center justify-center mb-1">
                                  <Globe className="w-3 h-3 text-green-400 mr-1" />
                                  <span className="text-green-300 font-medium">{echo.ecoImpact.co2Saved}kg</span>
                                </div>
                                <div className="text-green-400/70 text-xs">CO₂ Saved</div>
                              </div>
                              <div className="text-center">
                                <div className="flex items-center justify-center mb-1">
                                  <RotateCcw className="w-3 h-3 text-green-400 mr-1" />
                                  <span className="text-green-300 font-medium">{echo.ecoImpact.wasteDiverted}kg</span>
                                </div>
                                <div className="text-green-400/70 text-xs">Waste Saved</div>
                              </div>
                              <div className="text-center">
                                <div className="flex items-center justify-center mb-1">
                                  <Star className="w-3 h-3 text-green-400 mr-1" />
                                  <span className="text-green-300 font-medium">{echo.ecoImpact.reuseScore}</span>
                                </div>
                                <div className="text-green-400/70 text-xs">Reuse Score</div>
                              </div>
                            </div>
                          </div>

                          {/* Mystical divider */}
                          <div className="mystical-divider my-3"></div>
                          
                          <div className="flex items-center justify-between text-xs opacity-70">
                            <span className="flex items-center gap-2 font-ancient">
                              <span className="text-amber-400 animate-rune-glow">⚜</span>
                              {echo.location}
                            </span>
                            <span className="font-spectral italic">{echo.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {!loading && filteredEchoes.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔮</div>
              <h3 className="mb-2 text-amber-200">No echoes found</h3>
              <p className="opacity-70 text-amber-400/70 font-spectral">The archive whispers of different tales...</p>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}