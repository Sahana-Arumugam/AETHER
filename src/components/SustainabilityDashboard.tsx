import { useState } from 'react';
import { User, Award, Leaf, Globe, RotateCcw, Star, TrendingUp, Calendar, Target } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';

interface UserStats {
  objectsResurrected: number;
  totalWasteSaved: number;
  totalCarbonOffset: number;
  badgesEarned: number;
  ecoRating: number;
  joinedDate: string;
  currentStreak: number;
  longestStreak: number;
}

interface Badge {
  id: string;
  name: string;
  icon: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  unlockedAt: string;
  description: string;
}

export function SustainabilityDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'year' | 'all'>('month');

  const userStats: UserStats = {
    objectsResurrected: 142,
    totalWasteSaved: 28.7, // kg
    totalCarbonOffset: 156.4, // kg CO2
    badgesEarned: 12,
    ecoRating: 94,
    joinedDate: '3 months ago',
    currentStreak: 7,
    longestStreak: 23
  };

  const recentBadges: Badge[] = [
    {
      id: '1',
      name: 'Guardian of Earth',
      icon: '🌍',
      rarity: 'Legendary',
      unlockedAt: '2 weeks ago',
      description: 'Saved over 50kg of waste from landfills'
    },
    {
      id: '2',
      name: 'Keeper of Echoes',
      icon: '📜',
      rarity: 'Epic',
      unlockedAt: '1 month ago',
      description: 'Documented 100 object resurrections'
    },
    {
      id: '3',
      name: 'Nature\'s Alchemist',
      icon: '🌿',
      rarity: 'Rare',
      unlockedAt: '3 weeks ago',
      description: 'Created 25 resurrections using only natural materials'
    },
    {
      id: '4',
      name: 'Community Champion',
      icon: '🤝',
      rarity: 'Rare',
      unlockedAt: '1 week ago',
      description: 'Helped 50 fellow eco-warriors'
    }
  ];

  const monthlyProgress = [
    { month: 'Jan', resurrections: 32, wasteSaved: 6.2, carbonOffset: 34.1 },
    { month: 'Feb', resurrections: 28, wasteSaved: 5.8, carbonOffset: 31.7 },
    { month: 'Mar', resurrections: 45, wasteSaved: 9.1, carbonOffset: 48.3 },
    { month: 'Apr', resurrections: 37, wasteSaved: 7.6, carbonOffset: 42.3 }
  ];

  const currentGoals = [
    {
      id: '1',
      title: 'Monthly Resurrection Target',
      progress: 37,
      target: 50,
      icon: '⚡',
      color: 'purple'
    },
    {
      id: '2',
      title: 'Zero Waste Week Challenge',
      progress: 5,
      target: 7,
      icon: '♻️',
      color: 'green'
    },
    {
      id: '3',
      title: 'Community Helper',
      progress: 12,
      target: 20,
      icon: '🤝',
      color: 'blue'
    }
  ];

  const rarityColors = {
    'Common': 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    'Rare': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Epic': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    'Legendary': 'bg-amber-500/20 text-amber-300 border-amber-500/30'
  };

  const goalColors = {
    purple: 'from-purple-600 to-purple-400',
    green: 'from-green-600 to-green-400',
    blue: 'from-blue-600 to-blue-400'
  };

  return (
    <div className="min-h-screen mystical-bg">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center glow-green">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1>Sustainability Dashboard</h1>
                <p className="text-sm opacity-70 font-spectral">Your Eco-Mystical Journey</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              {(['week', 'month', 'year', 'all'] as const).map((timeframe) => (
                <Button
                  key={timeframe}
                  variant={selectedTimeframe === timeframe ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTimeframe(timeframe)}
                  className={selectedTimeframe === timeframe 
                    ? "bg-green-600 hover:bg-green-700 text-white glow-green" 
                    : "border-green-500/30 hover:bg-green-500/10"
                  }
                >
                  {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="constellation-bg p-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Hero Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="mystical-card glow-purple/30 bg-card/80 backdrop-blur-md mystical-border">
              <div className="p-4 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Star className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl mb-1 text-foreground">{userStats.objectsResurrected}</h3>
                <p className="text-sm opacity-70 font-spectral">Objects Resurrected</p>
              </div>
            </Card>

            <Card className="mystical-card glow-green/30 bg-card/80 backdrop-blur-md mystical-border">
              <div className="p-4 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500/20 flex items-center justify-center">
                  <RotateCcw className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-2xl mb-1 text-foreground">{userStats.totalWasteSaved}kg</h3>
                <p className="text-sm opacity-70 font-spectral">Waste Diverted</p>
              </div>
            </Card>

            <Card className="mystical-card glow-blue/30 bg-card/80 backdrop-blur-md mystical-border">
              <div className="p-4 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl mb-1 text-foreground">{userStats.totalCarbonOffset}kg</h3>
                <p className="text-sm opacity-70 font-spectral">CO₂ Offset</p>
              </div>
            </Card>

            <Card className="mystical-card glow-gold/30 bg-card/80 backdrop-blur-md mystical-border">
              <div className="p-4 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-2xl mb-1 text-foreground">{userStats.badgesEarned}</h3>
                <p className="text-sm opacity-70 font-spectral">Badges Earned</p>
              </div>
            </Card>
          </div>

          {/* Eco Rating & Streak */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="mystical-card bg-card/80 backdrop-blur-md mystical-border">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Leaf className="w-6 h-6 text-green-400" />
                  <h2>Eco-Rating Constellation</h2>
                </div>
                
                <div className="text-center mb-6">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="rgba(139, 92, 246, 0.2)"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="url(#ecoGradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${(userStats.ecoRating / 100) * 251.2} 251.2`}
                        strokeLinecap="round"
                        className="animate-pulse-glow"
                      />
                      <defs>
                        <linearGradient id="ecoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-green-400">{userStats.ecoRating}</span>
                    </div>
                  </div>
                  <p className="text-sm opacity-70 font-spectral">Master Eco-Alchemist Level</p>
                </div>
              </div>
            </Card>

            <Card className="mystical-card bg-card/80 backdrop-blur-md mystical-border">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-amber-400" />
                  <h2>Mystical Streaks</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-spectral">Current Streak</p>
                      <p className="text-xs opacity-70">Days of continuous eco-magic</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl text-amber-400">{userStats.currentStreak}</p>
                      <p className="text-xs opacity-70">days</p>
                    </div>
                  </div>
                  
                  <div className="mystical-divider my-3"></div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-spectral">Longest Streak</p>
                      <p className="text-xs opacity-70">Personal record achieved</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl text-purple-400">{userStats.longestStreak}</p>
                      <p className="text-xs opacity-70">days</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-xs opacity-70 mb-2">Streak Progress to Next Badge</p>
                    <Progress value={(userStats.currentStreak / 30) * 100} className="h-2" />
                    <p className="text-xs opacity-50 mt-1">{30 - userStats.currentStreak} days to "Month-long Guardian"</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Current Goals */}
          <Card className="mystical-card bg-card/80 backdrop-blur-md mystical-border">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-purple-400" />
                <h2>Current Mystical Goals</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {currentGoals.map((goal) => (
                  <div key={goal.id} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{goal.icon}</div>
                      <div>
                        <h3 className="text-sm text-foreground">{goal.title}</h3>
                        <p className="text-xs opacity-70">{goal.progress}/{goal.target}</p>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <Progress value={(goal.progress / goal.target) * 100} className="h-3" />
                      <div className={`absolute inset-0 bg-gradient-to-r ${goalColors[goal.color as keyof typeof goalColors]} opacity-20 rounded-full`}></div>
                    </div>
                    
                    <p className="text-xs text-center opacity-70">
                      {Math.round((goal.progress / goal.target) * 100)}% Complete
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Recent Achievements */}
          <Card className="mystical-card bg-card/80 backdrop-blur-md mystical-border">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-amber-400" />
                <h2>Recent Mystical Achievements</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentBadges.map((badge) => (
                  <div 
                    key={badge.id} 
                    className="mystical-card animate-card-hover p-4 text-center border border-purple-500/20 rounded-lg glow-gold/30"
                  >
                    <div className="text-3xl mb-2 animate-pulse-glow">{badge.icon}</div>
                    <h3 className="text-sm mb-1 text-foreground">{badge.name}</h3>
                    <Badge className={`${rarityColors[badge.rarity]} border text-xs mb-2`}>
                      {badge.rarity}
                    </Badge>
                    <p className="text-xs opacity-70 font-spectral mb-2">{badge.description}</p>
                    <p className="text-xs text-amber-400">Unlocked {badge.unlockedAt}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Monthly Progress Chart */}
          <Card className="mystical-card bg-card/80 backdrop-blur-md mystical-border">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-blue-400" />
                <h2>Monthly Progress Constellations</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {monthlyProgress.map((month) => (
                  <div key={month.month} className="text-center space-y-3">
                    <h3 className="text-foreground">{month.month}</h3>
                    <div className="space-y-2">
                      <div>
                        <p className="text-2xl text-purple-400">{month.resurrections}</p>
                        <p className="text-xs opacity-70">Resurrections</p>
                      </div>
                      <div>
                        <p className="text-lg text-green-400">{month.wasteSaved}kg</p>
                        <p className="text-xs opacity-70">Waste Saved</p>
                      </div>
                      <div>
                        <p className="text-lg text-blue-400">{month.carbonOffset}kg</p>
                        <p className="text-xs opacity-70">CO₂ Offset</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}