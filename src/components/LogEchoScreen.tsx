import { useState } from 'react';
import { Camera, MapPin, Upload, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useToast, toast } from './Toast';
import { PageTransition, MagicalLoading, RunicButton } from './MagicalTransitions';
import { ObsidianInput, ObsidianTextarea } from './ObsidianInputs';

export function LogEchoScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [whisper, setWhisper] = useState('');
  const [location, setLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToast } = useToast();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!image || !whisper) {
      addToast(toast.warning(
        'Incomplete Mystical Recipe',
        'Both an artifact image and whisper are required to create an echo.'
      ));
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Handle echo submission
      console.log('Echo submitted:', { image, whisper, location });
      
      addToast(toast.success(
        'Echo Successfully Inscribed',
        'Your donated item has been added to the eternal archive.',
        {
          action: {
            label: 'View Archive',
            onClick: () => {
              // This could trigger navigation to archive
              console.log('Navigate to archive');
            }
          }
        }
      ));

      // Reset form
      setImage(null);
      setWhisper('');
      setLocation('');
      
    } catch (error) {
      addToast(toast.error(
        'Mystical Interference Detected',
        'The ancient forces prevented the inscription. Please try again.'
      ));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isSubmitting && <MagicalLoading message="Inscribing your echo into the eternal archive..." />}
      
      <PageTransition isVisible={true}>
        <div className="min-h-screen mystical-bg constellation-bg p-4">
          <div className="max-w-lg mx-auto space-y-8 pt-8">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="mb-2 text-amber-200">Log an Echo</h1>
              <p className="opacity-80 text-amber-400/70 font-spectral">Capture a moment in the mystical archive</p>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4"></div>
            </div>

            {/* Photo Upload Card */}
            <Card className="mystical-card p-8 glow-purple mystical-border bg-card/90 backdrop-blur-md ancient-pattern relative overflow-hidden">
              <div className="space-y-6">
                <label className="flex items-center gap-3 mb-4 font-cinzel text-amber-200">
                  <span className="text-amber-400 animate-rune-glow text-lg">✦</span>
                  <span className="text-lg">Artifact Capture</span>
                </label>
                
                {image ? (
                  <div className="relative group">
                    <div className="p-2 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-xl">
                      <img 
                        src={image} 
                        alt="Captured echo" 
                        className="w-full h-56 object-cover rounded-lg shadow-lg"
                        style={{
                          filter: 'sepia(10%) saturate(120%) brightness(110%)'
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 via-transparent to-amber-900/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <RunicButton 
                        variant="secondary" 
                        onClick={() => setImage(null)}
                        className="bg-amber-600/90 text-amber-100"
                      >
                        Change Image
                      </RunicButton>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <div 
                      className="border-2 border-dashed border-amber-400/40 rounded-xl p-12 text-center hover:border-amber-400/70 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                      style={{
                        background: `
                          linear-gradient(135deg, rgba(30, 30, 50, 0.8) 0%, rgba(40, 40, 70, 0.7) 100%)
                        `,
                        boxShadow: `
                          inset 0 2px 10px rgba(0, 0, 0, 0.3),
                          0 0 20px rgba(255, 215, 0, 0.2)
                        `
                      }}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      
                      <div className="space-y-4 relative z-5">
                        <div className="flex justify-center gap-4">
                          <Upload className="w-10 h-10 text-amber-400 animate-float group-hover:scale-110 transition-transform" />
                          <span className="text-3xl animate-rune-glow">⚡</span>
                          <Camera className="w-10 h-10 text-amber-400 animate-float group-hover:scale-110 transition-transform" style={{animationDelay: '1s'}} />
                        </div>
                        <p className="text-amber-200 font-spectral text-lg">Drag and drop or click to upload</p>
                        <p className="text-amber-400/70 font-cinzel">Your donation artifact awaits inscription</p>
                      </div>
                      
                      {/* Ancient corner decorations */}
                      <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-amber-400/50 group-hover:border-amber-400/80 transition-colors"></div>
                      <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-amber-400/50 group-hover:border-amber-400/80 transition-colors"></div>
                      <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-amber-400/50 group-hover:border-amber-400/80 transition-colors"></div>
                      <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-amber-400/50 group-hover:border-amber-400/80 transition-colors"></div>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Whisper Input */}
            <div className="space-y-2">
              <div className="mystical-divider"></div>
              <ObsidianTextarea
                label="Ancient Whisper"
                runicIcon="✧"
                value={whisper}
                onChange={(e) => setWhisper(e.target.value)}
                placeholder="Chronicle the tale of this donated item..."
                rows={5}
              />
            </div>

            {/* Location Tag */}
            <div className="space-y-2">
              <div className="mystical-divider"></div>
              <ObsidianInput
                label="Sacred Grounds"
                runicIcon="⚜"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where was this item donated?"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <div className="mystical-divider"></div>
              <RunicButton 
                onClick={handleSubmit}
                className="w-full h-16 text-lg relative overflow-hidden"
                disabled={!image || !whisper || isSubmitting}
              >
                <div className="flex items-center gap-3 justify-center">
                  <span className="text-amber-200 animate-rune-glow">⟐</span>
                  <Sparkles className={`w-5 h-5 ${isSubmitting ? 'animate-spin' : ''}`} />
                  <span className="font-cinzel font-medium">
                    {isSubmitting ? 'Inscribing...' : 'Inscribe Artifact'}
                  </span>
                  <span className="text-amber-200 animate-rune-glow">⟐</span>
                </div>
              </RunicButton>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}