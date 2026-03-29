import React, { useState, useEffect } from 'react';
import { Target, CheckCircle, XCircle, RotateCcw, Award } from 'lucide-react';

interface QuizSectionProps {
  onUpdateProgress: (type: string, value: any) => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

const QuizSection: React.FC<QuizSectionProps> = ({ onUpdateProgress }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the minimum recommended length for a strong password?",
      options: ["6 characters", "8 characters", "12 characters", "16 characters"],
      correctAnswer: 2,
      explanation: "Security experts recommend at least 12 characters for strong passwords, with longer being even better.",
      category: "Password Security"
    },
    {
      id: 2,
      question: "Which of these is a common sign of a phishing email?",
      options: [
        "Professional formatting",
        "Urgent requests for personal information",
        "Correct company logos",
        "Personalized greeting"
      ],
      correctAnswer: 1,
      explanation: "Phishing emails often create false urgency to pressure victims into acting quickly without thinking.",
      category: "Phishing"
    },
    {
      id: 3,
      question: "What does HTTPS indicate about a website?",
      options: [
        "The website loads faster",
        "The website is free to use",
        "Data is encrypted between browser and server",
        "The website has no ads"
      ],
      correctAnswer: 2,
      explanation: "HTTPS encrypts data transmission between your browser and the server, protecting it from interception.",
      category: "Web Security"
    },
    {
      id: 4,
      question: "What should you do if you receive a suspicious email attachment?",
      options: [
        "Open it to see what it contains",
        "Forward it to friends for their opinion",
        "Delete it without opening",
        "Reply asking if it's legitimate"
      ],
      correctAnswer: 2,
      explanation: "Never open suspicious attachments. Delete them immediately to prevent potential malware infection.",
      category: "Email Security"
    },
    {
      id: 5,
      question: "Which authentication method is most secure?",
      options: [
        "Password only",
        "Security questions",
        "Multi-factor authentication (MFA)",
        "PIN codes"
      ],
      correctAnswer: 2,
      explanation: "MFA combines multiple authentication factors, making it much harder for attackers to gain access.",
      category: "Authentication"
    },
    {
      id: 6,
      question: "When is it safe to use public Wi-Fi for sensitive activities?",
      options: [
        "When the network has a password",
        "When using a VPN",
        "During off-peak hours",
        "It's never completely safe"
      ],
      correctAnswer: 1,
      explanation: "A VPN encrypts your internet traffic, making it safe to use public Wi-Fi for sensitive activities.",
      category: "Network Security"
    },
    {
      id: 7,
      question: "How often should you update your software?",
      options: [
        "Once a year",
        "When you remember",
        "As soon as updates are available",
        "Only when something breaks"
      ],
      correctAnswer: 2,
      explanation: "Software updates often include critical security patches. Install them promptly to stay protected.",
      category: "Software Security"
    },
    {
      id: 8,
      question: "What is social engineering in cybersecurity?",
      options: [
        "Building social media networks",
        "Manipulating people to reveal information",
        "Creating user-friendly interfaces",
        "Connecting different systems"
      ],
      correctAnswer: 1,
      explanation: "Social engineering exploits human psychology to trick people into revealing confidential information.",
      category: "Social Engineering"
    }
  ];

  useEffect(() => {
    setAnswers(new Array(questions.length).fill(null));
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setShowResult(true);
  };

  const handleContinue = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
      const finalScore = Math.round((score / questions.length) * 100);
      onUpdateProgress('quizScore', finalScore);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
    setAnswers(new Array(questions.length).fill(null));
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreMessage = (percentage: number) => {
    if (percentage >= 90) return 'Outstanding! You\'re a cybersecurity expert!';
    if (percentage >= 80) return 'Excellent work! You have strong security knowledge.';
    if (percentage >= 70) return 'Good job! Keep learning to improve further.';
    if (percentage >= 60) return 'Not bad, but there\'s room for improvement.';
    return 'Consider reviewing the education modules to strengthen your knowledge.';
  };

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
            <Award className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Quiz Complete!</h2>
            
            <div className="mb-6">
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(percentage)}`}>
                {percentage}%
              </div>
              <p className="text-gray-400">
                {score} out of {questions.length} questions correct
              </p>
            </div>
            
            <p className="text-xl text-gray-300 mb-8">
              {getScoreMessage(percentage)}
            </p>
            
            <button
              onClick={resetQuiz}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-200"
            >
              <RotateCcw className="inline mr-2 h-5 w-5" />
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Target className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Cybersecurity Quiz
          </h1>
          <div className="flex items-center justify-center space-x-4 text-gray-400">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>•</span>
            <span>Score: {score}/{currentQuestion + (showResult ? 1 : 0)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm rounded-full mb-4">
              {question.category}
            </span>
            <h2 className="text-2xl font-semibold text-white mb-6">
              {question.question}
            </h2>
          </div>

          {!showResult ? (
            <>
              <div className="space-y-4 mb-8">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-4 text-left rounded-lg border transition-all duration-200 ${
                      selectedAnswer === index
                        ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400'
                        : 'border-gray-600 hover:border-gray-500 text-gray-300 hover:bg-white/5'
                    }`}
                  >
                    <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                  </button>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={handleNextQuestion}
                  disabled={selectedAnswer === null}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-200"
                >
                  Submit Answer
                </button>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className={`mb-6 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {isCorrect ? (
                  <CheckCircle className="h-16 w-16 mx-auto mb-4" />
                ) : (
                  <XCircle className="h-16 w-16 mx-auto mb-4" />
                )}
                <h3 className="text-2xl font-bold mb-4">
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </h3>
                {!isCorrect && (
                  <p className="text-gray-300 mb-2">
                    The correct answer was: <span className="text-green-400 font-semibold">
                      {question.options[question.correctAnswer]}
                    </span>
                  </p>
                )}
              </div>

              <div className="bg-white/5 rounded-lg p-4 mb-8">
                <h4 className="text-white font-semibold mb-2">Explanation:</h4>
                <p className="text-gray-300">{question.explanation}</p>
              </div>

              <button
                onClick={handleContinue}
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-200"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Quiz'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizSection;