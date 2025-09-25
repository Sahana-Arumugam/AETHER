import { useState } from 'react';
import { QrCode, Download, Share2, Sparkles, Shield, Leaf, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function GenesisPage() {
  const [curatorStory, setCuratorStory] = useState('');
  const [showQR, setShowQR] = useState(false);

  // Mock artifact data
  const mockArtifact = {
    originalImage: 'https://images.unsplash.com/photo-1652118845245-257fc38d80ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0aWNhbCUyMGNyeXN0YWwlMjB2ZXNzZWx8ZW58MXx8fHwxNzU4Nzc5NzgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    resurrectedImage: 'https://images.unsplash.com/photo-1664860861673-d7381a62e6cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwYXJ0aWZhY3R8ZW58MXx8fHwxNzU4Nzc5Nzg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    whisper: 'A vessel of liquid moonlight, discovered in the depths of the Whispering Caves, humming with ancient energy.',
    chosenProphecy: 'This sacred vessel serves as a conduit between realms, designed to hold not mere liquid, but the essence of transformation. Its form channels energy in ancient patterns, amplifying the intentions of those who dare to drink from its depths.',
    prophecyType: 'Prophecy of Function'
  };

  const generateGenesisTag = () => {
    setShowQR(true);
    // Simulate QR code generation
  };

  return (
    <div className="min-h-screen mystical-bg">
      <div className="max-w-6xl mx-auto p-4 pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="mb-2">Genesis Archive</h1>
          <p className="opacity-80">Where echoes transform into eternal artifacts</p>
        </div>

        {/* Split Layout: Original vs Resurrected */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Original Photo */}
          <Card className="overflow-hidden glow-purple border-purple-500/30 bg-card/80 backdrop-blur-md">
            <div className="p-6">
              <h3 className="mb-4 text-center text-purple-200">Original Echo</h3>
              <div className="relative group">
                <ImageWithFallback
                  src={mockArtifact.originalImage}
                  alt="Original artifact"
                  className="w-full h-80 object-cover rounded-lg glow-purple"
                />
                <div className="absolute inset-0 bg-purple-900/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-2">👁️</div>
                    <p className="text-sm">As first witnessed</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Resurrected Photo */}
          <Card className="overflow-hidden glow-gold border-amber-500/30 bg-card/80 backdrop-blur-md">
            <div className="p-6">
              <h3 className="mb-4 text-center text-amber-200">Resurrected Vision</h3>
              <div className="relative group">
                <ImageWithFallback
                  src={mockArtifact.resurrectedImage}
                  alt="Resurrected artifact"
                  className="w-full h-80 object-cover rounded-lg glow-gold animate-float"
                />
                <div className="absolute inset-0 bg-amber-900/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-2">✨</div>
                    <p className="text-sm">Through mystical transformation</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Central Whisper & Prophecy */}
        <Card className="mb-8 parchment-texture border-amber-500/30 bg-card/90 backdrop-blur-md glow-gold">
          <div className="p-8">
            {/* Whisper Section */}
            <div className="text-center mb-8">
              <h3 className="mb-4 text-amber-200">The Original Whisper</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4"></div>
              <p className="text-amber-100 leading-relaxed max-w-2xl mx-auto">
                {mockArtifact.whisper}
              </p>
            </div>

            {/* Prophecy Section */}
            <div className="text-center">
              <h3 className="mb-2 text-amber-200">{mockArtifact.prophecyType}</h3>
              <div className="w-16 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4"></div>
              <p className="text-amber-100 leading-relaxed max-w-3xl mx-auto text-lg">
                {mockArtifact.chosenProphecy}
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="flex justify-center mt-6 space-x-8">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse delay-100"></div>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse delay-200"></div>
            </div>
          </div>
        </Card>

        {/* Curator's Story Section */}
        <Card className="mb-8 border-blue-500/30 bg-card/80 backdrop-blur-md glow-blue">
          <div className="p-6">
            <h3 className="mb-4 text-blue-200">Curator's Chronicle</h3>
            <Textarea
              value={curatorStory}
              onChange={(e) => setCuratorStory(e.target.value)}
              placeholder="Add your interpretation, insights, or the story of how this artifact came to be preserved in the Genesis Archive..."
              className="bg-blue-50/10 border-blue-500/30 placeholder:text-blue-300/50 min-h-[120px] resize-none"
              rows={5}
            />
          </div>
        </Card>

        {/* Sustainability Certification Section */}
        <Card className="mb-8 border-green-500/30 bg-gradient-to-br from-green-900/30 to-emerald-900/30 backdrop-blur-md glow-green/50">
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center glow-green">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-green-200">Sustainability Certification</h3>
              <p className="text-sm opacity-80">Mystical Seal of Eco-Approval</p>
            </div>
            
            {/* Partner Organizations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="w-12 h-12 mx-auto mb-2 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="text-sm text-green-300 mb-1">EcoMystic Alliance</h4>
                <p className="text-xs opacity-70">Certified Partner</p>
              </div>
              
              <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="w-12 h-12 mx-auto mb-2 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="text-sm text-green-300 mb-1">Green Artisan Guild</h4>
                <p className="text-xs opacity-70">Verified Member</p>
              </div>
              
              <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="w-12 h-12 mx-auto mb-2 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="text-sm text-green-300 mb-1">Sustainability Circle</h4>
                <p className="text-xs opacity-70">Endorsed Creator</p>
              </div>
            </div>
            
            {/* Environmental Impact Summary */}
            <div className="bg-green-500/10 rounded-lg p-4 mb-4 border border-green-500/20">
              <h4 className="text-green-300 mb-3 text-center">Environmental Impact Validation</h4>
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <p className="text-green-400 font-medium">4.1kg</p>
                  <p className="text-green-400/70 text-xs">CO₂ Offset</p>
                </div>
                <div>
                  <p className="text-green-400 font-medium">1.2kg</p>
                  <p className="text-green-400/70 text-xs">Waste Diverted</p>
                </div>
                <div>
                  <p className="text-green-400 font-medium">95</p>
                  <p className="text-green-400/70 text-xs">Eco Score</p>
                </div>
              </div>
            </div>
            
            {/* Certification QR */}
            <div className="text-center">
              <p className="text-xs opacity-70 mb-3">Scan for complete sustainability report</p>
              <div className="w-20 h-20 mx-auto bg-white rounded-lg p-1 glow-green/50">
                <div className="w-full h-full bg-green-500 rounded grid grid-cols-6 gap-px">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`${Math.random() > 0.6 ? 'bg-white' : 'bg-green-500'} rounded-sm`}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Genesis Tag Generation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Generate Button */}
          <Card className="p-6 text-center bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-purple-500/30 glow-purple">
            <div className="mb-4">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center glow-purple">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h4 className="mb-2">Genesis Tag</h4>
              <p className="text-sm opacity-80 mb-4">
                Create an eternal seal for this artifact
              </p>
            </div>
            
            <Button 
              onClick={generateGenesisTag}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 glow-purple animate-pulse-glow"
            >
              <QrCode className="w-4 h-4 mr-2" />
              Generate Genesis Tag
            </Button>
          </Card>

          {/* QR Code Preview */}
          <Card className="p-6 border-amber-500/30 bg-card/80 backdrop-blur-md">
            {showQR ? (
              <div className="text-center">
                <h4 className="mb-4 text-amber-200">Genesis Seal</h4>
                <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-lg p-2 glow-gold">
                  {/* Mock QR Code */}
                  <div className="w-full h-full bg-black rounded grid grid-cols-8 gap-1">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`${Math.random() > 0.5 ? 'bg-white' : 'bg-black'} rounded-sm`}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="border-amber-500/30 hover:bg-amber-500/10">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" className="border-amber-500/30 hover:bg-amber-500/10 ml-2">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 opacity-60">
                <QrCode className="w-16 h-16 mx-auto mb-4 text-amber-400/50" />
                <p>Genesis tag will appear here</p>
              </div>
            )}
          </Card>
        </div>

        {/* Mystical Circuit Lines */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent animate-shimmer"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent animate-shimmer delay-1000"></div>
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500/30 to-transparent animate-shimmer delay-500"></div>
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-green-500/30 to-transparent animate-shimmer delay-1500"></div>
        </div>
      </div>
    </div>
  );
}