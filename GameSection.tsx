import React, { useState } from 'react';
import { Gamepad2, Shield, Eye, Zap, Target } from 'lucide-react';
import PasswordGame from './games/PasswordGame';
import PhishingGame from './games/PhishingGame';
import SecurityScannerGame from './games/SecurityScannerGame';

interface GameSectionProps {
  onUpdateProgress: (type: string, value: any) => void;
}

type GameType = 'password' | 'phishing' | 'scanner' | null;

const GameSection: React.FC<GameSectionProps> = ({ onUpdateProgress }) => {
  const [activeGame, setActiveGame] = useState<GameType>(null);
  const [gamesPlayed, setGamesPlayed] = useState(0);

  const games = [
    {
      id: 'password',
      title: 'Password Strength Analyzer',
      description: 'Test and improve password security with real-time feedback',
      icon: Shield,
      color: 'from-blue-500 to-cyan-500',
      difficulty: 'Beginner'
    },
    {
      id: 'phishing',
      title: 'Phishing Email Detector',
      description: 'Identify legitimate vs phishing emails in this interactive challenge',
      icon: Eye,
      color: 'from-red-500 to-pink-500',
      difficulty: 'Intermediate'
    },
    {
      id: 'scanner',
      title: 'Network Security Scanner',
      description: 'Scan virtual networks and identify security vulnerabilities',
      icon: Zap,
      color: 'from-purple-500 to-violet-500',
      difficulty: 'Advanced'
    }
  ];

  const handleGameComplete = (gameId: string) => {
    const newGamesPlayed = gamesPlayed + 1;
    setGamesPlayed(newGamesPlayed);
    onUpdateProgress('gamesPlayed', newGamesPlayed);
    setActiveGame(null);
  };

  const renderGame = () => {
    switch (activeGame) {
      case 'password':
        return <PasswordGame onComplete={() => handleGameComplete('password')} />;
      case 'phishing':
        return <PhishingGame onComplete={() => handleGameComplete('phishing')} />;
      case 'scanner':
        return <SecurityScannerGame onComplete={() => handleGameComplete('scanner')} />;
      default:
        return null;
    }
  };

  if (activeGame) {
    return (
      <div className="min-h-screen">
        <div className="p-4">
          <button
            onClick={() => setActiveGame(null)}
            className="text-cyan-400 hover:text-cyan-300 transition-colors mb-4"
          >
            ← Back to Games
          </button>
        </div>
        {renderGame()}
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Gamepad2 className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Security Games
          </h1>
          <p className="text-xl text-gray-300">
            Learn cybersecurity through hands-on interactive games and simulations
          </p>
          <div className="mt-4 text-gray-400">
            Games Played: <span className="text-cyan-400 font-semibold">{gamesPlayed}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                className="group bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-gray-700 hover:border-cyan-400/40 transform hover:scale-105 transition-all duration-200 cursor-pointer"
                onClick={() => setActiveGame(game.id as GameType)}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${game.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{game.title}</h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{game.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    game.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                    game.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {game.difficulty}
                  </span>
                  <Target className="h-5 w-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Gaming Tips */}
        <div className="mt-16 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Gaming Tips</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Practice Regularly</h3>
              <p className="text-gray-400 text-sm">Regular practice helps reinforce cybersecurity concepts</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Apply Knowledge</h3>
              <p className="text-gray-400 text-sm">Use what you learn in these games in real-world scenarios</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Challenge Yourself</h3>
              <p className="text-gray-400 text-sm">Try harder difficulty levels as you improve</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameSection;