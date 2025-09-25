import { useState } from 'react';
import { Trophy, Target, Clock, Users, Star, Leaf, Crown, Shield, Sparkles, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Legendary';
  reward: string;
  progress: number;
  maxProgress: number;
  timeLeft: string;
  participants: number;
  status: 'active' | 'completed' | 'locked';
  icon: string;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  unlockedAt: string | null;
  icon: string;
  glowColor: string;
}

export function EcoQuestsScreen() {
  const [activeTab, setActiveTab] = useState<'quests' | 'achievements'>('quests');

  const quests: Quest[] = [
    {
      id: '1',
      title: 'Resurrect the Forgotten',
      description: 'Transform 3 abandoned objects into treasured artifacts this week',
      difficulty: 'Easy',
      reward: '50 Eco-Coins + Apprentice Badge',
      progress: 2,
      maxProgress: 3,
      timeLeft: '4 days left',
      participants: 1247,
      status: 'active',
      icon: '⚡'
    },
    {
      id: '2',
      title: 'Natural Alchemist',
      description: 'Create resurrected items using only natural materials and ancient techniques',
      difficulty: 'Medium',
      reward: '100 Eco-Coins + Nature\'s Friend Badge',
      progress: 1,
      maxProgress: 5,
      timeLeft: '2 weeks left',
      participants: 823,
      status: 'active',
      icon: '🌿'
    },
    {
      id: '3',
      title: 'Master of Echoes',
      description: 'Complete 10 resurrections with perfect eco-impact scores (95+)',
      difficulty: 'Hard',
      reward: '200 Eco-Coins + Echo Master Badge',
      progress: 7,
      maxProgress: 10,
      timeLeft: '1 month left',
      participants: 342,
      status: 'active',
      icon: '🔮'
    },
    {
      id: '4',
      title: 'Guardian of Earth',
      description: 'Achieve 50kg of total waste diverted across all your resurrections',
      difficulty: 'Legendary',
      reward: '500 Eco-Coins + Guardian of Earth Badge',
      progress: 34,
      maxProgress: 50,
      timeLeft: 'No time limit',
      participants: 89,
      status: 'active',
      icon: '🌍'
    },
    {
      id: '5',
      title: 'Community Builder',
      description: 'Help 20 other eco-warriors by trading or sharing resources',
      difficulty: 'Medium',
      reward: '150 Eco-Coins + Community Spirit Badge',
      progress: 0,
      maxProgress: 20,
      timeLeft: '3 weeks left',
      participants: 1156,
      status: 'active',
      icon: '🤝'
    },
    {
      id: '6',
      title: 'Zero Waste Mystic',
      description: 'Complete a week creating only zero-waste resurrections',
      difficulty: 'Hard',
      reward: '250 Eco-Coins + Zero Waste Mystic Badge',
      progress: 0,
      maxProgress: 7,
      timeLeft: 'Not started',
      participants: 234,
      status: 'locked',
      icon: '♻️'
    }
  ];

  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'Guardian of Earth',
      description: 'Saved over 50kg of waste from landfills',
      rarity: 'Legendary',
      unlockedAt: '2 weeks ago',
      icon: '🌍',
      glowColor: 'glow-gold'
    },
    {
      id: '2',
      name: 'Keeper of Echoes',
      description: 'Documented 100 object resurrections',
      rarity: 'Epic',
      unlockedAt: '1 month ago',
      icon: '📜',
      glowColor: 'glow-purple'
    },
    {
      id: '3',
      name: 'Nature\'s Alchemist',
      description: 'Created 25 resurrections using only natural materials',
      rarity: 'Rare',
      unlockedAt: '3 weeks ago',
      icon: '🌿',
      glowColor: 'glow-green'
    },
    {
      id: '4',
      name: 'Community Champion',
      description: 'Helped 50 fellow eco-warriors',
      rarity: 'Rare',
      unlockedAt: '1 week ago',
      icon: '🤝',
      glowColor: 'glow-blue'
    },
    {
      id: '5',
      name: 'First Steps',
      description: 'Completed your first object resurrection',
      rarity: 'Common',
      unlockedAt: '2 months ago',
      icon: '✨',
      glowColor: 'glow-blue'
    },
    {
      id: '6',
      name: 'Artifact Sage',
      description: 'Achieve 95+ eco-impact score 50 times',
      rarity: 'Epic',
      unlockedAt: null,
      icon: '🔮',
      glowColor: 'glow-purple'
    },
    {
      id: '7',
      name: 'Master Craftsperson',
      description: 'Create 500 resurrected objects',
      rarity: 'Legendary',
      unlockedAt: null,
      icon: '⚒️',
      glowColor: 'glow-gold'
    },
    {
      id: '8',
      name: 'Zero Waste Legend',
      description: 'Complete 100 zero-waste resurrections',
      rarity: 'Legendary',
      unlockedAt: null,
      icon: '♻️',
      glowColor: 'glow-gold'
    }
  ];

  const difficultyColors = {
    'Easy': 'bg-green-500/20 text-green-300 border-green-500/30',
    'Medium': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    'Hard': 'bg-red-500/20 text-red-300 border-red-500/30',
    'Legendary': 'bg-purple-500/20 text-purple-300 border-purple-500/30'
  };

  const rarityColors = {
    'Common': 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    'Rare': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Epic': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    'Legendary': 'bg-amber-500/20 text-amber-300 border-amber-500/30'
  };

  return (
    <div className="min-h-screen mystical-bg">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 flex items-center justify-center glow-gold">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1>Eco-Quests</h1>
                <p className="text-sm opacity-70 font-spectral">Mystical Challenges & Achievements</p>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={activeTab === 'quests' ? "default" : "outline"}
              onClick={() => setActiveTab('quests')}
              className={activeTab === 'quests' 
                ? "bg-amber-600 hover:bg-amber-700 text-white glow-gold" 
                : "border-amber-500/30 hover:bg-amber-500/10"
              }
            >
              <Target className="w-4 h-4 mr-2" />
              Active Quests
            </Button>
            <Button
              variant={activeTab === 'achievements' ? "default" : "outline"}
              onClick={() => setActiveTab('achievements')}
              className={activeTab === 'achievements' 
                ? "bg-amber-600 hover:bg-amber-700 text-white glow-gold" 
                : "border-amber-500/30 hover:bg-amber-500/10"
              }
            >
              <Crown className="w-4 h-4 mr-2" />
              Achievements
            </Button>
          </div>
        </div>
      </div>

      <div className="constellation-bg p-4">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'quests' && (
            <div className="space-y-6">
              {/* Weekly Challenge Spotlight */}
              <Card className="mystical-border bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30 glow-gold/50">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-6 h-6 text-amber-400" />
                    <h2 className="text-amber-300">Weekly Challenge Spotlight</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="mb-2 text-foreground">Resurrect the Forgotten</h3>
                      <p className="text-sm opacity-80 mb-4 font-spectral">
                        Join 1,247 eco-warriors in breathing new life into abandoned objects. 
                        Each resurrection saves precious resources and earns mystical rewards.
                      </p>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          4 days left
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          1,247 participants
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-spectral">Progress: 2/3</span>
                        <span className="text-sm text-amber-400">67%</span>
                      </div>
                      <Progress value={67} className="mb-4" />
                      <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white glow-gold">
                        Continue Quest
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* All Quests */}
              <div className="grid gap-4">
                {quests.map((quest) => (
                  <Card 
                    key={quest.id} 
                    className={`mystical-card animate-card-hover ${quest.status === 'locked' ? 'opacity-60' : ''} bg-card/80 backdrop-blur-md mystical-border`}
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{quest.icon}</div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-foreground">{quest.title}</h3>
                              <Badge className={`${difficultyColors[quest.difficulty]} border text-xs`}>
                                {quest.difficulty}
                              </Badge>
                              {quest.status === 'completed' && (
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              )}
                            </div>
                            <p className="text-sm opacity-80 font-spectral">{quest.description}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <div className="flex items-center justify-between mb-2 text-sm">
                            <span className="font-spectral">Progress</span>
                            <span>{quest.progress}/{quest.maxProgress}</span>
                          </div>
                          <Progress value={(quest.progress / quest.maxProgress) * 100} className="mb-3" />
                          
                          <div className="flex items-center gap-4 text-xs opacity-70">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {quest.timeLeft}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {quest.participants.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col justify-between">
                          <div className="mb-3">
                            <p className="text-xs opacity-70 mb-1">Reward:</p>
                            <p className="text-sm text-amber-300 font-spectral">{quest.reward}</p>
                          </div>
                          
                          <Button 
                            className={`w-full ${
                              quest.status === 'locked' 
                                ? 'opacity-50 cursor-not-allowed' 
                                : quest.status === 'completed'
                                ? 'bg-green-600 hover:bg-green-700 text-white'
                                : 'bg-purple-600 hover:bg-purple-700 text-white glow-purple'
                            }`}
                            disabled={quest.status === 'locked'}
                          >
                            {quest.status === 'completed' ? (
                              <>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Completed
                              </>
                            ) : quest.status === 'locked' ? (
                              <>
                                <Shield className="w-4 h-4 mr-2" />
                                Locked
                              </>
                            ) : (
                              <>
                                <Target className="w-4 h-4 mr-2" />
                                Join Quest
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="mb-2">Book of Accomplishments</h2>
                <p className="opacity-70 font-spectral">Your mystical journey through sustainable magic</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {achievements.map((achievement) => (
                  <Card 
                    key={achievement.id} 
                    className={`mystical-card animate-card-hover relative overflow-hidden ${
                      achievement.unlockedAt 
                        ? `${achievement.glowColor}/50 bg-card/90` 
                        : 'opacity-60 bg-card/60'
                    } backdrop-blur-md mystical-border`}
                  >
                    {achievement.unlockedAt && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-400"></div>
                    )}
                    
                    <div className="p-4 text-center">
                      <div className={`text-4xl mb-3 ${achievement.unlockedAt ? 'animate-pulse-glow' : ''}`}>
                        {achievement.icon}
                      </div>
                      
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <h3 className={`text-foreground ${achievement.unlockedAt ? '' : 'opacity-60'}`}>
                          {achievement.name}
                        </h3>
                        <Badge className={`${rarityColors[achievement.rarity]} border text-xs`}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                      
                      <p className={`text-sm font-spectral mb-4 ${achievement.unlockedAt ? 'opacity-80' : 'opacity-50'}`}>
                        {achievement.description}
                      </p>
                      
                      {achievement.unlockedAt ? (
                        <div className="flex items-center justify-center gap-2 text-xs text-amber-400">
                          <Star className="w-3 h-3" />
                          <span>Unlocked {achievement.unlockedAt}</span>
                        </div>
                      ) : (
                        <div className="text-xs opacity-50 font-spectral italic">
                          Locked - Continue your journey to unlock
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}