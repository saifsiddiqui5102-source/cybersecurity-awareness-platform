import React from 'react';
import { Award, TrendingUp, Target, Brain, Shield, Star } from 'lucide-react';

interface ProgressDashboardProps {
  progress: {
    completedModules: number;
    totalModules: number;
    quizScore: number;
    gamesPlayed: number;
    achievements: string[];
  };
}

const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ progress }) => {
  const achievements = [
    {
      id: 'first-quiz',
      title: 'First Quiz Completed',
      description: 'Successfully completed your first cybersecurity quiz',
      icon: Target,
      unlocked: progress.quizScore > 0,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'quiz-master',
      title: 'Quiz Master',
      description: 'Scored 90% or higher on a cybersecurity quiz',
      icon: Star,
      unlocked: progress.quizScore >= 90,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'module-learner',
      title: 'Dedicated Learner',
      description: 'Completed at least 3 education modules',
      icon: Brain,
      unlocked: progress.completedModules >= 3,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'security-expert',
      title: 'Security Expert',
      description: 'Completed all education modules',
      icon: Shield,
      unlocked: progress.completedModules >= progress.totalModules,
      color: 'from-purple-500 to-violet-500'
    },
    {
      id: 'game-player',
      title: 'Security Gamer',
      description: 'Played at least 2 security games',
      icon: Award,
      unlocked: progress.gamesPlayed >= 2,
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const overallProgress = Math.round(
    ((progress.completedModules / progress.totalModules) * 40) +
    (Math.min(progress.quizScore, 100) * 0.3) +
    (Math.min(progress.gamesPlayed * 10, 30))
  );

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'from-green-400 to-emerald-500';
    if (percentage >= 60) return 'from-blue-400 to-cyan-500';
    if (percentage >= 40) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  const stats = [
    {
      label: 'Overall Progress',
      value: `${overallProgress}%`,
      icon: TrendingUp,
      color: 'text-cyan-400',
      description: 'Your cybersecurity learning journey'
    },
    {
      label: 'Modules Completed',
      value: `${progress.completedModules}/${progress.totalModules}`,
      icon: Brain,
      color: 'text-green-400',
      description: 'Educational modules finished'
    },
    {
      label: 'Quiz Score',
      value: `${progress.quizScore}%`,
      icon: Target,
      color: 'text-purple-400',
      description: 'Latest quiz performance'
    },
    {
      label: 'Games Played',
      value: progress.gamesPlayed,
      icon: Award,
      color: 'text-pink-400',
      description: 'Security games completed'
    }
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked);

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Award className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Your Progress
          </h1>
          <p className="text-xl text-gray-300">
            Track your cybersecurity learning achievements and milestones
          </p>
        </div>

        {/* Overall Progress */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20 mb-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">Overall Progress</h2>
            <div className="text-6xl font-bold mb-4">
              <span className={`bg-gradient-to-r ${getProgressColor(overallProgress)} bg-clip-text text-transparent`}>
                {overallProgress}%
              </span>
            </div>
            <p className="text-gray-300">
              {overallProgress >= 80 ? 'Excellent! You\'re a cybersecurity expert!' :
               overallProgress >= 60 ? 'Great progress! Keep up the good work!' :
               overallProgress >= 40 ? 'Good start! Continue learning to improve!' :
               'Just getting started! Lots of learning opportunities ahead!'}
            </p>
          </div>
          
          <div className="w-full bg-gray-700 rounded-full h-4">
            <div
              className={`h-4 rounded-full bg-gradient-to-r ${getProgressColor(overallProgress)} transition-all duration-1000 ease-out`}
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-gray-700 hover:border-cyan-400/40 transition-all duration-200">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                  <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                </div>
                <h3 className="text-white font-semibold mb-2">{stat.label}</h3>
                <p className="text-gray-400 text-sm">{stat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Achievements */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Achievements</h2>
          
          {unlockedAchievements.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-green-400 mb-4 flex items-center">
                <Star className="h-5 w-5 mr-2" />
                Unlocked ({unlockedAchievements.length}/{achievements.length})
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {unlockedAchievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={achievement.id} className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-4 border border-green-500/20">
                      <div className={`w-12 h-12 bg-gradient-to-r ${achievement.color} rounded-lg flex items-center justify-center mb-3`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="text-white font-semibold mb-1">{achievement.title}</h4>
                      <p className="text-gray-300 text-sm">{achievement.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {achievements.filter(a => !a.unlocked).length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-400 mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Locked ({achievements.filter(a => !a.unlocked).length})
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.filter(a => !a.unlocked).map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={achievement.id} className="bg-gray-800/30 rounded-lg p-4 border border-gray-700">
                      <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center mb-3">
                        <Icon className="h-6 w-6 text-gray-500" />
                      </div>
                      <h4 className="text-gray-400 font-semibold mb-1">{achievement.title}</h4>
                      <p className="text-gray-500 text-sm">{achievement.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Next Goals */}
        <div className="mt-8 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Recommended Next Steps</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {progress.completedModules < progress.totalModules && (
              <div className="text-center">
                <Brain className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Continue Learning</h3>
                <p className="text-gray-300 text-sm">
                  Complete {progress.totalModules - progress.completedModules} more education modules
                </p>
              </div>
            )}
            
            {progress.quizScore < 90 && (
              <div className="text-center">
                <Target className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Improve Quiz Score</h3>
                <p className="text-gray-300 text-sm">
                  Retake the quiz to achieve a 90% score
                </p>
              </div>
            )}
            
            {progress.gamesPlayed < 3 && (
              <div className="text-center">
                <Award className="h-12 w-12 text-pink-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Play More Games</h3>
                <p className="text-gray-300 text-sm">
                  Try {3 - progress.gamesPlayed} more security games
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;