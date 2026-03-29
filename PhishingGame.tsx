import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle, XCircle, AlertTriangle, Award } from 'lucide-react';

interface PhishingGameProps {
  onComplete: () => void;
}

interface Email {
  id: number;
  subject: string;
  sender: string;
  content: string;
  isPhishing: boolean;
  indicators: string[];
  explanation: string;
}

const PhishingGame: React.FC<PhishingGameProps> = ({ onComplete }) => {
  const [currentEmail, setCurrentEmail] = useState(0);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const emails: Email[] = [
    {
      id: 1,
      subject: "Urgent: Your account will be suspended",
      sender: "security@paypaI-support.com",
      content: "Dear Valued Customer,\n\nWe have detected suspicious activity on your account. Click here immediately to verify your information or your account will be suspended within 24 hours.\n\nVerify Now: http://paypal-security-check.net/login\n\nPayPal Security Team",
      isPhishing: true,
      indicators: ["Generic greeting", "Urgent threat", "Suspicious URL", "Misspelled domain (paypaI vs paypal)", "Creates false urgency"],
      explanation: "This is a phishing email. The sender domain has a suspicious character (capital i instead of l), and it creates false urgency to pressure quick action."
    },
    {
      id: 2,
      subject: "Your monthly statement is ready",
      sender: "statements@bankofamerica.com",
      content: "Hello John Smith,\n\nYour monthly account statement for account ending in 4567 is now available for download.\n\nTo view your statement, please log into your online banking account.\n\nThank you,\nBank of America Customer Service",
      isPhishing: false,
      indicators: ["Personalized greeting", "Official domain", "No urgent threats", "Doesn't ask for credentials", "Professional tone"],
      explanation: "This is legitimate. It has proper personalization, official domain, and doesn't request sensitive information or create false urgency."
    },
    {
      id: 3,
      subject: "Congratulations! You've won $1,000,000!",
      sender: "winner@lottery-intl.org",
      content: "CONGRATULATIONS!!!\n\nYou have been selected as the winner of our international lottery! To claim your $1,000,000 prize, please provide:\n\n- Full name\n- Address\n- Social Security Number\n- Bank account details\n\nReply immediately as this offer expires in 48 hours!\n\nLottery Commission",
      isPhishing: true,
      indicators: ["Too good to be true offer", "Requests personal information", "Excessive punctuation", "Suspicious domain", "Time pressure"],
      explanation: "This is a classic lottery scam. No legitimate lottery asks for personal information upfront, and you can't win a lottery you didn't enter."
    },
    {
      id: 4,
      subject: "Password reset confirmation",
      sender: "no-reply@microsoft.com",
      content: "Hi,\n\nWe received a request to reset your Microsoft account password. If you didn't request this, please secure your account immediately.\n\nIf you did request this reset, click the link below:\nhttps://account.microsoft.com/resetpassword\n\nMicrosoft Account Team",
      isPhishing: false,
      indicators: ["Legitimate domain", "Proper HTTPS URL", "Acknowledges user didn't request it", "Official Microsoft URL", "No personal info requested"],
      explanation: "This appears legitimate. The domain is correct, it uses HTTPS, and acknowledges that you might not have requested the reset."
    },
    {
      id: 5,
      subject: "IT Security Alert - Action Required",
      sender: "admin@your-company.com",
      content: "All Employees,\n\nDue to a security breach, all passwords must be updated immediately. Click the link below to update your password:\n\nhttp://company-security-update.tk/login\n\nFailure to update within 2 hours will result in account suspension.\n\nIT Department",
      isPhishing: true,
      indicators: ["Suspicious domain (.tk)", "HTTP instead of HTTPS", "Creates panic", "Short time limit", "Unusual domain for company"],
      explanation: "This is phishing. The domain doesn't match your company, uses HTTP instead of HTTPS, and creates unrealistic urgency."
    }
  ];

  const handleAnswer = (answer: boolean) => {
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    const email = emails[currentEmail];
    const isCorrect = selectedAnswer === email.isPhishing;
    
    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1);
    }
    
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentEmail < emails.length - 1) {
      setCurrentEmail(currentEmail + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      const finalScore = Math.round((correctAnswers / emails.length) * 100);
      setScore(finalScore);
      setGameComplete(true);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  };

  const email = emails[currentEmail];
  const isCorrect = selectedAnswer === email.isPhishing;

  if (gameComplete) {
    return (
      <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
            <Award className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Game Complete!</h2>
            <div className="text-4xl font-bold text-cyan-400 mb-4">{score}%</div>
            <p className="text-gray-300 mb-6">
              You correctly identified {correctAnswers} out of {emails.length} emails
            </p>
            <p className="text-lg text-gray-300">
              {score >= 80 ? "Excellent work! You're great at spotting phishing attempts." : 
               score >= 60 ? "Good job! Keep practicing to improve your skills." :
               "Keep learning! Review the education modules to improve your phishing detection skills."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Mail className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Phishing Email Detective</h2>
          <div className="text-gray-400">
            Email {currentEmail + 1} of {emails.length} • Score: {correctAnswers}/{currentEmail + (showResult ? 1 : 0)}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentEmail + (showResult ? 1 : 0)) / emails.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-500/20 overflow-hidden">
          {/* Email Header */}
          <div className="bg-gray-800/50 p-6 border-b border-gray-700">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 font-medium">From:</span>
                <span className="text-white">{email.sender}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 font-medium">Subject:</span>
                <span className="text-white font-semibold">{email.subject}</span>
              </div>
            </div>
          </div>

          {/* Email Content */}
          <div className="p-6">
            <div className="bg-black/20 rounded-lg p-4 mb-6">
              <pre className="text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                {email.content}
              </pre>
            </div>

            {!showResult ? (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    Is this email legitimate or phishing?
                  </h3>
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => handleAnswer(false)}
                      className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                        selectedAnswer === false 
                          ? 'bg-green-500/20 border-2 border-green-400 text-green-400' 
                          : 'bg-white/5 border-2 border-gray-600 text-gray-300 hover:border-green-400'
                      }`}
                    >
                      <CheckCircle className="inline mr-2 h-5 w-5" />
                      Legitimate
                    </button>
                    <button
                      onClick={() => handleAnswer(true)}
                      className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                        selectedAnswer === true 
                          ? 'bg-red-500/20 border-2 border-red-400 text-red-400' 
                          : 'bg-white/5 border-2 border-gray-600 text-gray-300 hover:border-red-400'
                      }`}
                    >
                      <XCircle className="inline mr-2 h-5 w-5" />
                      Phishing
                    </button>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleSubmit}
                    disabled={selectedAnswer === null}
                    className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-200"
                  >
                    Submit Answer
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className={`text-center ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {isCorrect ? (
                    <CheckCircle className="h-16 w-16 mx-auto mb-4" />
                  ) : (
                    <XCircle className="h-16 w-16 mx-auto mb-4" />
                  )}
                  <h3 className="text-2xl font-bold mb-4">
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </h3>
                  <p className="text-white text-lg">
                    This email is {email.isPhishing ? 'phishing' : 'legitimate'}
                  </p>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <h4 className="text-white font-semibold mb-3 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                    Key Indicators:
                  </h4>
                  <ul className="space-y-2">
                    {email.indicators.map((indicator, index) => (
                      <li key={index} className="text-gray-300 flex items-center space-x-2">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                        <span>{indicator}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="text-gray-300">{email.explanation}</p>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleNext}
                    className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-200"
                  >
                    {currentEmail < emails.length - 1 ? 'Next Email' : 'Complete Game'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhishingGame;