import React, { useState, useEffect } from 'react';
import { Shield, Check, X, Eye, EyeOff, Zap } from 'lucide-react';

interface PasswordGameProps {
  onComplete: () => void;
}

const PasswordGame: React.FC<PasswordGameProps> = ({ onComplete }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [gameComplete, setGameComplete] = useState(false);

  const criteria = [
    { id: 'length', label: 'At least 12 characters', test: (pwd: string) => pwd.length >= 12, points: 20 },
    { id: 'lowercase', label: 'Contains lowercase letters', test: (pwd: string) => /[a-z]/.test(pwd), points: 10 },
    { id: 'uppercase', label: 'Contains uppercase letters', test: (pwd: string) => /[A-Z]/.test(pwd), points: 10 },
    { id: 'numbers', label: 'Contains numbers', test: (pwd: string) => /\d/.test(pwd), points: 15 },
    { id: 'special', label: 'Contains special characters', test: (pwd: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd), points: 15 },
    { id: 'noCommon', label: 'Not a common password', test: (pwd: string) => !isCommonPassword(pwd), points: 20 },
    { id: 'noPersonal', label: 'No obvious personal info', test: (pwd: string) => !hasPersonalInfo(pwd), points: 10 }
  ];

  const commonPasswords = [
    'password', '123456', 'password123', 'admin', 'qwerty', 'letmein', 
    'welcome', 'monkey', '1234567890', 'abc123', 'password1', 'iloveyou'
  ];

  const personalInfoPatterns = [
    /john|jane|smith|admin|user|test/i,
    /2024|2023|2022|2021|2020/,
    /birthday|anniversary|wedding/i
  ];

  function isCommonPassword(pwd: string): boolean {
    return commonPasswords.some(common => pwd.toLowerCase().includes(common.toLowerCase()));
  }

  function hasPersonalInfo(pwd: string): boolean {
    return personalInfoPatterns.some(pattern => pattern.test(pwd));
  }

  useEffect(() => {
    let currentScore = 0;
    const currentFeedback: string[] = [];

    criteria.forEach(criterion => {
      if (criterion.test(password)) {
        currentScore += criterion.points;
      } else {
        currentFeedback.push(`Add ${criterion.label.toLowerCase()}`);
      }
    });

    setScore(currentScore);
    setFeedback(currentFeedback);

    if (currentScore === 100 && !gameComplete) {
      setGameComplete(true);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  }, [password, gameComplete, onComplete]);

  const getScoreColor = () => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    if (score >= 50) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreMessage = () => {
    if (score === 100) return 'Perfect! This is an excellent password!';
    if (score >= 90) return 'Very Strong - Great password security!';
    if (score >= 70) return 'Strong - Good password with room for improvement';
    if (score >= 50) return 'Moderate - Consider strengthening your password';
    return 'Weak - This password needs significant improvement';
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Shield className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Password Strength Analyzer</h2>
          <p className="text-gray-300">Create the strongest password possible to complete the challenge</p>
        </div>

        {gameComplete ? (
          <div className="bg-green-500/10 backdrop-blur-lg rounded-2xl p-8 border border-green-500/20 text-center">
            <div className="animate-bounce mb-4">
              <Zap className="h-16 w-16 text-green-400 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">Challenge Complete!</h3>
            <p className="text-white text-lg mb-6">You've created a perfect password!</p>
            <div className="bg-black/20 rounded-lg p-4">
              <p className="text-gray-300 text-sm">Remember: Use unique passwords for each account and consider using a password manager!</p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Password Input */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
              <label className="block text-white font-semibold mb-4">Enter your password:</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 bg-black/20 border border-gray-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none pr-12"
                  placeholder="Create a strong password..."
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Score Display */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Password Strength</h3>
                <div className={`text-3xl font-bold ${getScoreColor()}`}>{score}/100</div>
              </div>
              
              <div className="mb-4">
                <div className="w-full bg-gray-700 rounded-full h-4">
                  <div
                    className={`h-4 rounded-full transition-all duration-300 ${
                      score >= 90 ? 'bg-gradient-to-r from-green-400 to-green-500' :
                      score >= 70 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                      score >= 50 ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                      'bg-gradient-to-r from-red-400 to-red-500'
                    }`}
                    style={{ width: `${score}%` }}
                  ></div>
                </div>
              </div>
              
              <p className={`text-center font-semibold ${getScoreColor()}`}>
                {getScoreMessage()}
              </p>
            </div>

            {/* Criteria Checklist */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
              <h3 className="text-xl font-bold text-white mb-6">Security Criteria</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {criteria.map((criterion) => {
                  const isValid = criterion.test(password);
                  return (
                    <div key={criterion.id} className="flex items-center space-x-3">
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        isValid ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                      }`}>
                        {isValid ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      </div>
                      <span className={`text-sm ${isValid ? 'text-green-400' : 'text-gray-400'}`}>
                        {criterion.label} ({criterion.points} pts)
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Feedback */}
            {feedback.length > 0 && (
              <div className="bg-orange-500/10 backdrop-blur-lg rounded-2xl p-6 border border-orange-500/20">
                <h4 className="text-lg font-semibold text-orange-400 mb-4">Suggestions for improvement:</h4>
                <ul className="space-y-2">
                  {feedback.map((item, index) => (
                    <li key={index} className="text-gray-300 flex items-center space-x-2">
                      <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tips */}
            <div className="bg-cyan-500/10 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/20">
              <h4 className="text-lg font-semibold text-cyan-400 mb-4">Password Tips:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
                <div>• Use a passphrase with random words</div>
                <div>• Include numbers and symbols</div>
                <div>• Avoid dictionary words</div>
                <div>• Don't use personal information</div>
                <div>• Make it at least 12 characters long</div>
                <div>• Consider using a password manager</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PasswordGame;