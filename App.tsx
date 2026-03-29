import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Award, Brain, Target, Lock } from 'lucide-react';
import LandingPage from './components/LandingPage';
import EducationHub from './components/EducationHub';
import QuizSection from './components/QuizSection';
import GameSection from './components/GameSection';
import ProgressDashboard from './components/ProgressDashboard';

type Section = 'home' | 'education' | 'quiz' | 'games' | 'progress';

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userProgress, setUserProgress] = useState({
    completedModules: 0,
    totalModules: 6,
    quizScore: 0,
    gamesPlayed: 0,
    achievements: [] as string[]
  });

  const navigation = [
    { id: 'home', label: 'Home', icon: Shield },
    { id: 'education', label: 'Learn', icon: Brain },
    { id: 'quiz', label: 'Quiz', icon: Target },
    { id: 'games', label: 'Games', icon: Lock },
    { id: 'progress', label: 'Progress', icon: Award }
  ];

  const updateProgress = (type: string, value: any) => {
    setUserProgress(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <LandingPage onNavigate={setCurrentSection} progress={userProgress} />;
      case 'education':
        return <EducationHub onUpdateProgress={updateProgress} />;
      case 'quiz':
        return <QuizSection onUpdateProgress={updateProgress} />;
      case 'games':
        return <GameSection onUpdateProgress={updateProgress} />;
      case 'progress':
        return <ProgressDashboard progress={userProgress} />;
      default:
        return <LandingPage onNavigate={setCurrentSection} progress={userProgress} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-cyan-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                CyberShield Academy
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSection(item.id as Section)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      currentSection === item.id
                        ? 'text-cyan-400 bg-cyan-400/10'
                        : 'text-gray-300 hover:text-cyan-300 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-300 hover:text-cyan-300"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/30 backdrop-blur-lg border-t border-cyan-500/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentSection(item.id as Section);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      currentSection === item.id
                        ? 'text-cyan-400 bg-cyan-400/10'
                        : 'text-gray-300 hover:text-cyan-300 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;