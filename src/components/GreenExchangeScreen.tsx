import { useState, useEffect } from 'react';
import { Search, Filter, Star, ShoppingBag, Heart, Tag, Leaf, Globe, RotateCcw } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MarketplaceListing {
  id: string;
  image: string;
  title: string;
  whisper: string;
  prophecy: string;
  price: string;
  seller: string;
  ecoValue: 'Reused' | 'Recycled' | 'Low-Impact' | 'Zero-Waste';
  ecoImpact: {
    co2Saved: number;
    wasteDiverted: number;
    reuseScore: number;
  };
  location: string;
  timePosted: string;
  liked: boolean;
}

export function GreenExchangeScreen() {
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const mockListings: Omit<MarketplaceListing, 'image'>[] = [
    {
      id: '1',
      title: 'Cozy Winter Sweater',
      whisper: 'A warm embrace woven from the finest threads, this garment has comforted souls through countless winter nights and autumn days.',
      prophecy: 'This mantle shall wrap its wearer in warmth and memories, bringing comfort to cold days.',
      price: '45 Eco-Coins',
      seller: 'WarmHearted',
      ecoValue: 'Reused',
      ecoImpact: { co2Saved: 3.2, wasteDiverted: 0.8, reuseScore: 94 },
      location: 'Community Center',
      timePosted: '2 hours ago',
      liked: false
    },
    {
      id: '2',
      title: 'Collection of Beloved Books',
      whisper: 'These tomes hold worlds within their pages, carrying stories that have inspired countless minds and hearts across the realms.',
      prophecy: 'Knowledge flows like rivers through these pages, bringing wisdom to all who seek it.',
      price: '78 Eco-Coins',
      seller: 'BookKeeper',
      ecoValue: 'Recycled',
      ecoImpact: { co2Saved: 5.1, wasteDiverted: 1.5, reuseScore: 97 },
      location: 'Local Library',
      timePosted: '5 hours ago',
      liked: true
    },
    {
      id: '3',
      title: 'Sacred Kitchen Tools',
      whisper: 'These faithful culinary companions have crafted countless meals with love, their worn surfaces speaking of nourishment shared.',
      prophecy: 'Meals prepared with these tools shall bring families together in harmony and joy.',
      price: '32 Eco-Coins',
      seller: 'HomeCook',
      ecoValue: 'Low-Impact',
      ecoImpact: { co2Saved: 2.8, wasteDiverted: 0.6, reuseScore: 88 },
      location: 'Neighborhood Kitchen',
      timePosted: '1 day ago',
      liked: false
    },
    {
      id: '4',
      title: 'School Supplies Bundle',
      whisper: 'A collection of learning tools that have journeyed through academic quests, their purpose to enlighten young minds.',
      prophecy: 'Knowledge shall flourish wherever these tools are wielded by eager learners.',
      price: '125 Eco-Coins',
      seller: 'EduSupporter',
      ecoValue: 'Zero-Waste',
      ecoImpact: { co2Saved: 7.3, wasteDiverted: 2.2, reuseScore: 99 },
      location: 'Education Hub',
      timePosted: '3 days ago',
      liked: true
    },
    {
      id: '5',
      title: 'Journey-Worn Sneakers',
      whisper: 'These faithful companions have walked countless miles, their soles carrying the imprints of adventures and daily quests.',
      prophecy: 'These shoes shall carry their next wearer to new destinations and wonderful discoveries.',
      price: '89 Eco-Coins',
      seller: 'PathWalker',
      ecoValue: 'Reused',
      ecoImpact: { co2Saved: 12.1, wasteDiverted: 3.8, reuseScore: 96 },
      location: 'Community Exchange',
      timePosted: '1 week ago',
      liked: false
    },
    {
      id: '6',
      title: 'Household Helper Set',
      whisper: 'These domestic guardians have maintained harmony in the home realm, their service bringing order from chaos.',
      prophecy: 'Organization and peace shall reign wherever these helpers find their calling.',
      price: '56 Eco-Coins',
      seller: 'HomeKeeper',
      ecoValue: 'Recycled',
      ecoImpact: { co2Saved: 4.7, wasteDiverted: 1.1, reuseScore: 91 },
      location: 'Household Hub',
      timePosted: '2 weeks ago',
      liked: true
    }
  ];

  useEffect(() => {
    const loadListings = async () => {
      setLoading(true);
      try {
        const imageUrls = [
          'https://images.unsplash.com/photo-1631541909061-71e349d1f203?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb25hdGVkJTIwY2xvdGhpbmclMjBzd2VhdGVyfGVufDF8fHx8MTc1ODc4MjM2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1663230596855-cbf814695c18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VkJTIwYm9va3MlMjBkb25hdGlvbnxlbnwxfHx8fDE3NTg3ODIzNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1535449975615-18b00a0019ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwdXRlbnNpbHMlMjBkb25hdGlvbnxlbnwxfHx8fDE3NTg3ODIzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1726726192148-af52008ff663?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzdXBwbGllcyUyMGJhY2twYWNrfGVufDF8fHx8MTc1ODc4MjQ1MXww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1719523677291-a395426c1a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NTg3NDY5OTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1740803292374-1b167c1558b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZWhvbGQlMjBpdGVtcyUyMGtpdGNoZW58ZW58MXx8fHwxNzU4NzgyNDU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
        ];
        
        const listingsWithImages = mockListings.map((listing, index) => ({
          ...listing,
          image: imageUrls[index % imageUrls.length]
        }));
        
        setListings(listingsWithImages);
      } catch (error) {
        console.error('Error loading listings:', error);
        setListings(mockListings.map(listing => ({ 
          ...listing, 
          image: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&sig=${listing.id}` 
        })));
      } finally {
        setLoading(false);
      }
    };

    loadListings();
  }, []);

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.whisper.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.seller.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || listing.ecoValue.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const toggleLike = (id: string) => {
    setListings(prev => prev.map(listing => 
      listing.id === id ? { ...listing, liked: !listing.liked } : listing
    ));
  };

  const ecoValueColors = {
    'Reused': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Recycled': 'bg-green-500/20 text-green-300 border-green-500/30',
    'Low-Impact': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    'Zero-Waste': 'bg-purple-500/20 text-purple-300 border-purple-500/30'
  };

  return (
    <div className="min-h-screen mystical-bg">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center glow-green">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1>Green Exchange</h1>
                <p className="text-sm opacity-70 font-spectral">Sustainable Mystical Marketplace</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="border-green-500/30 hover:bg-green-500/10">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-400" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search the green marketplace..."
                className="pl-10 enchanted-input placeholder:text-green-300/60"
              />
            </div>
            
            <div className="flex gap-2">
              {['all', 'reused', 'recycled', 'low-impact', 'zero-waste'].map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category 
                    ? "bg-green-600 hover:bg-green-700 text-white glow-green" 
                    : "border-green-500/30 hover:bg-green-500/10"
                  }
                >
                  {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Marketplace Grid */}
      <div className="constellation-bg p-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-purple-900/20 rounded-t-lg"></div>
                  <div className="p-4 space-y-2">
                    <div className="h-6 bg-purple-900/20 rounded"></div>
                    <div className="h-4 bg-purple-900/20 rounded w-2/3"></div>
                    <div className="h-4 bg-purple-900/20 rounded w-1/2"></div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredListings.map((listing) => (
                <Card 
                  key={listing.id} 
                  className="mystical-card overflow-hidden glow-green/30 animate-card-hover cursor-pointer group bg-card/80 backdrop-blur-md mystical-border"
                >
                  <div className="relative">
                    <ImageWithFallback
                      src={listing.image}
                      alt={listing.title}
                      className="w-full h-48 object-cover animate-hover-tilt"
                    />
                    
                    {/* Eco Value Badge */}
                    <Badge 
                      className={`absolute top-2 left-2 ${ecoValueColors[listing.ecoValue]} border`}
                    >
                      <Leaf className="w-3 h-3 mr-1" />
                      {listing.ecoValue}
                    </Badge>
                    
                    {/* Like Button */}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/40"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(listing.id);
                      }}
                    >
                      <Heart 
                        className={`w-4 h-4 ${listing.liked ? 'fill-red-500 text-red-500' : 'text-white'}`} 
                      />
                    </Button>
                    
                    {/* Price Tag */}
                    <div className="absolute bottom-2 right-2 bg-amber-500/90 text-black px-2 py-1 rounded-full text-xs font-spectral font-medium">
                      <Tag className="w-3 h-3 inline mr-1" />
                      {listing.price}
                    </div>
                  </div>
                  
                  <div className="p-4 relative ancient-pattern">
                    <div className="absolute inset-0 parchment-texture opacity-20"></div>
                    <div className="relative z-10">
                      <h3 className="mb-2 text-foreground">{listing.title}</h3>
                      <p className="text-sm opacity-80 mb-3 line-clamp-2 font-spectral">{listing.whisper}</p>
                      
                      {/* Prophecy */}
                      <div className="bg-purple-500/10 rounded-lg p-2 mb-3 border border-purple-500/20">
                        <div className="flex items-center gap-2 mb-1">
                          <Star className="w-3 h-3 text-amber-400" />
                          <span className="text-amber-300 text-xs font-spectral font-medium">Oracle's Prophecy</span>
                        </div>
                        <p className="text-xs text-purple-200 font-spectral italic">{listing.prophecy}</p>
                      </div>
                      
                      {/* Eco Impact */}
                      <div className="bg-green-500/10 rounded-lg p-2 mb-3 border border-green-500/20">
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                              <Globe className="w-2 h-2 text-green-400 mr-1" />
                              <span className="text-green-300 font-medium text-xs">{listing.ecoImpact.co2Saved}kg</span>
                            </div>
                            <div className="text-green-400/70 text-xs">CO₂</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                              <RotateCcw className="w-2 h-2 text-green-400 mr-1" />
                              <span className="text-green-300 font-medium text-xs">{listing.ecoImpact.wasteDiverted}kg</span>
                            </div>
                            <div className="text-green-400/70 text-xs">Waste</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                              <Star className="w-2 h-2 text-green-400 mr-1" />
                              <span className="text-green-300 font-medium text-xs">{listing.ecoImpact.reuseScore}</span>
                            </div>
                            <div className="text-green-400/70 text-xs">Score</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Seller & Location */}
                      <div className="flex items-center justify-between text-xs opacity-70">
                        <span className="font-ancient">@{listing.seller}</span>
                        <span className="font-spectral italic">{listing.timePosted}</span>
                      </div>
                      
                      <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white glow-green">
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Trade Now
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          
          {!loading && filteredListings.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="mb-2">No listings found</h3>
              <p className="opacity-70">The marketplace awaits new treasures...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}