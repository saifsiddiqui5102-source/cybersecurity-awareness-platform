import React from 'react';
import { Shield, Lock, Eye, Zap, ChevronRight, Award, Brain, Target } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (section: string) => void;
  progress: {
    completedModules: number;
    totalModules: number;
    quizScore: number;
    gamesPlayed: number;
  };
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, progress }) => {
  const stats = [
    { label: 'Modules Completed', value: `${progress.completedModules}/${progress.totalModules}`, icon: Brain },
    { label: 'Quiz Score', value: `${progress.quizScore}%`, icon: Target },
    { label: 'Games Played', value: progress.gamesPlayed, icon: Award }
  ];

  const securityTopics = [
    {
      title: 'Phishing Protection',
      description: 'Learn to identify and avoid phishing attacks',
      icon: Eye,
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Password Security',
      description: 'Create strong passwords and use multi-factor authentication',
      icon: Lock,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Network Safety',
      description: 'Secure your connections and protect your data',
      icon: Shield,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Incident Response',
      description: 'Know what to do when security incidents occur',
      icon: Zap,
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-pulse mb-8">
              <Shield className="h-24 w-24 text-cyan-400 mx-auto mb-6" />
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
              Master Cybersecurity
            </h1>
            <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto animate-slide-up">
              Protect yourself and your organization with interactive learning, engaging quizzes, 
              and hands-on security games. Build your cyber defense skills today.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('education')}
                className="group px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-200"
              >
                Start Learning
                <ChevronRight className="inline ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('quiz')}
                className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400 hover:text-black transition-all duration-200"
              >
                Take Quiz
              </button>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-pink-400 rounded-full animate-bounce"></div>
        </div>
      </section>

      {/* Progress Stats */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Your Progress</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">{stat.label}</p>
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                    <Icon className="h-8 w-8 text-cyan-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Topics */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Security Topics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityTopics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-gray-700 hover:border-cyan-400/40 transform hover:scale-105 transition-all duration-200 cursor-pointer"
                  onClick={() => onNavigate('education')}
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${topic.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{topic.title}</h3>
                  <p className="text-gray-400 text-sm">{topic.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Become a Cyber Hero?</h2>
            <p className="text-gray-300 mb-8">
              Join thousands of professionals who have strengthened their cybersecurity knowledge 
              through our interactive platform.
            </p>
            <button
              onClick={() => onNavigate('games')}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-200"
            >
              Play Security Games
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;