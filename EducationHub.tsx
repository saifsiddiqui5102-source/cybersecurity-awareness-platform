import React, { useState } from 'react';
import { Book, CheckCircle, Lock, Eye, Shield, Wifi, Smartphone, AlertTriangle } from 'lucide-react';

interface EducationHubProps {
  onUpdateProgress: (type: string, value: any) => void;
}

const EducationHub: React.FC<EducationHubProps> = ({ onUpdateProgress }) => {
  const [completedModules, setCompletedModules] = useState<Set<number>>(new Set());
  const [activeModule, setActiveModule] = useState<number | null>(null);

  const modules = [
    {
      id: 1,
      title: 'Password Security',
      icon: Lock,
      description: 'Learn to create strong passwords and use multi-factor authentication',
      content: `
        <h3>Strong Password Guidelines</h3>
        <ul>
          <li>Use at least 12 characters</li>
          <li>Include uppercase and lowercase letters</li>
          <li>Add numbers and special characters</li>
          <li>Avoid personal information</li>
          <li>Use unique passwords for each account</li>
        </ul>
        
        <h3>Multi-Factor Authentication (MFA)</h3>
        <p>MFA adds an extra layer of security by requiring:</p>
        <ul>
          <li>Something you know (password)</li>
          <li>Something you have (phone/token)</li>
          <li>Something you are (biometric)</li>
        </ul>
      `,
      duration: '5 min'
    },
    {
      id: 2,
      title: 'Phishing Attacks',
      icon: Eye,
      description: 'Identify and avoid phishing attempts and social engineering',
      content: `
        <h3>Common Phishing Signs</h3>
        <ul>
          <li>Urgent or threatening language</li>
          <li>Generic greetings ("Dear Customer")</li>
          <li>Suspicious sender addresses</li>
          <li>Unexpected attachments or links</li>
          <li>Requests for personal information</li>
        </ul>
        
        <h3>How to Verify Emails</h3>
        <ul>
          <li>Check the sender's email address carefully</li>
          <li>Hover over links before clicking</li>
          <li>Contact the organization directly</li>
          <li>Look for spelling and grammar errors</li>
        </ul>
      `,
      duration: '7 min'
    },
    {
      id: 3,
      title: 'Network Security',
      icon: Shield,
      description: 'Protect your connections and secure your network traffic',
      content: `
        <h3>Wi-Fi Security</h3>
        <ul>
          <li>Use WPA3 encryption when possible</li>
          <li>Avoid public Wi-Fi for sensitive tasks</li>
          <li>Use VPN on untrusted networks</li>
          <li>Keep router firmware updated</li>
        </ul>
        
        <h3>Network Best Practices</h3>
        <ul>
          <li>Enable firewall protection</li>
          <li>Regularly update network devices</li>
          <li>Monitor network activity</li>
          <li>Use strong network passwords</li>
        </ul>
      `,
      duration: '6 min'
    },
    {
      id: 4,
      title: 'Safe Browsing',
      icon: Wifi,
      description: 'Browse the internet safely and recognize malicious websites',
      content: `
        <h3>Website Security Indicators</h3>
        <ul>
          <li>Look for HTTPS and padlock icon</li>
          <li>Verify website certificates</li>
          <li>Be cautious with shortened URLs</li>
          <li>Check website reputation</li>
        </ul>
        
        <h3>Browser Security Tips</h3>
        <ul>
          <li>Keep browsers updated</li>
          <li>Use reputable extensions</li>
          <li>Enable pop-up blockers</li>
          <li>Clear cookies and cache regularly</li>
        </ul>
      `,
      duration: '5 min'
    },
    {
      id: 5,
      title: 'Mobile Security',
      icon: Smartphone,
      description: 'Secure your mobile devices and protect your data on-the-go',
      content: `
        <h3>Mobile Device Security</h3>
        <ul>
          <li>Use screen locks (PIN, password, biometric)</li>
          <li>Keep OS and apps updated</li>
          <li>Download apps from official stores</li>
          <li>Review app permissions</li>
        </ul>
        
        <h3>Data Protection</h3>
        <ul>
          <li>Enable device encryption</li>
          <li>Use secure backup solutions</li>
          <li>Be cautious with public charging stations</li>
          <li>Enable remote wipe capabilities</li>
        </ul>
      `,
      duration: '6 min'
    },
    {
      id: 6,
      title: 'Incident Response',
      icon: AlertTriangle,
      description: 'Know what to do when a security incident occurs',
      content: `
        <h3>Immediate Response Steps</h3>
        <ul>
          <li>Disconnect from the network</li>
          <li>Document what happened</li>
          <li>Report to IT/Security team</li>
          <li>Change potentially compromised passwords</li>
        </ul>
        
        <h3>Recovery Process</h3>
        <ul>
          <li>Run security scans</li>
          <li>Restore from clean backups</li>
          <li>Monitor for suspicious activity</li>
          <li>Update security measures</li>
        </ul>
      `,
      duration: '8 min'
    }
  ];

  const handleModuleComplete = (moduleId: number) => {
    const newCompleted = new Set(completedModules);
    newCompleted.add(moduleId);
    setCompletedModules(newCompleted);
    onUpdateProgress('completedModules', newCompleted.size);
    setActiveModule(null);
  };

  const renderModuleContent = (content: string) => {
    return { __html: content };
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Book className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Education Hub
          </h1>
          <p className="text-xl text-gray-300">
            Learn essential cybersecurity concepts through interactive modules
          </p>
        </div>

        {activeModule ? (
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {modules.find(m => m.id === activeModule)?.title}
              </h2>
              <button
                onClick={() => setActiveModule(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ← Back to Modules
              </button>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <div 
                className="text-gray-300 leading-relaxed space-y-4"
                dangerouslySetInnerHTML={renderModuleContent(
                  modules.find(m => m.id === activeModule)?.content || ''
                )}
              />
            </div>
            
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => handleModuleComplete(activeModule)}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-200"
              >
                <CheckCircle className="inline mr-2 h-5 w-5" />
                Complete Module
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const Icon = module.icon;
              const isCompleted = completedModules.has(module.id);
              
              return (
                <div
                  key={module.id}
                  className={`group bg-white/5 backdrop-blur-lg rounded-xl p-6 border transition-all duration-200 cursor-pointer ${
                    isCompleted 
                      ? 'border-green-500/40 bg-green-500/5' 
                      : 'border-gray-700 hover:border-cyan-400/40'
                  } transform hover:scale-105`}
                  onClick={() => setActiveModule(module.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-green-500/20' 
                        : 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20'
                    }`}>
                      <Icon className={`h-6 w-6 ${isCompleted ? 'text-green-400' : 'text-cyan-400'}`} />
                    </div>
                    {isCompleted && (
                      <CheckCircle className="h-6 w-6 text-green-400" />
                    )}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2">{module.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{module.description}</p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-cyan-400">{module.duration}</span>
                    <span className={`px-2 py-1 rounded ${
                      isCompleted 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-gray-700 text-gray-400'
                    }`}>
                      {isCompleted ? 'Completed' : 'Start'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationHub;