import React, { useState, useEffect } from 'react';
import { Scan, Shield, AlertTriangle, CheckCircle, XCircle, Zap } from 'lucide-react';

interface SecurityScannerGameProps {
  onComplete: () => void;
}

interface Vulnerability {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  impact: string;
  solution: string;
}

interface NetworkNode {
  id: string;
  name: string;
  type: 'server' | 'workstation' | 'router' | 'firewall';
  vulnerabilities: Vulnerability[];
  secured: boolean;
}

const SecurityScannerGame: React.FC<SecurityScannerGameProps> = ({ onComplete }) => {
  const [currentNode, setCurrentNode] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [foundVulnerabilities, setFoundVulnerabilities] = useState<Vulnerability[]>([]);
  const [gameComplete, setGameComplete] = useState(false);
  const [totalVulnerabilities, setTotalVulnerabilities] = useState(0);
  const [foundCount, setFoundCount] = useState(0);

  const vulnerabilities: Vulnerability[] = [
    {
      id: 'outdated-os',
      name: 'Outdated Operating System',
      severity: 'high',
      description: 'System running outdated OS version with known security flaws',
      impact: 'Potential for system compromise and data theft',
      solution: 'Update operating system to latest version and enable automatic updates'
    },
    {
      id: 'weak-password',
      name: 'Weak Administrator Password',
      severity: 'critical',
      description: 'Administrator account using easily guessable password',
      impact: 'Full system access for attackers',
      solution: 'Implement strong password policy and multi-factor authentication'
    },
    {
      id: 'open-ports',
      name: 'Unnecessary Open Ports',
      severity: 'medium',
      description: 'Multiple ports open without business justification',
      impact: 'Increased attack surface for potential intrusions',
      solution: 'Close unnecessary ports and implement port-based access control'
    },
    {
      id: 'missing-patches',
      name: 'Missing Security Patches',
      severity: 'high',
      description: 'Critical security updates not installed',
      impact: 'Exploitation of known vulnerabilities',
      solution: 'Install all available security patches and enable automatic updates'
    },
    {
      id: 'no-encryption',
      name: 'Unencrypted Data Storage',
      severity: 'high',
      description: 'Sensitive data stored without encryption',
      impact: 'Data exposure in case of physical theft or unauthorized access',
      solution: 'Enable full disk encryption and encrypt sensitive databases'
    },
    {
      id: 'default-credentials',
      name: 'Default Credentials',
      severity: 'critical',
      description: 'Services running with default usernames and passwords',
      impact: 'Immediate unauthorized access to systems',
      solution: 'Change all default credentials and implement strong authentication'
    },
    {
      id: 'no-firewall',
      name: 'Firewall Disabled',
      severity: 'high',
      description: 'Network firewall is disabled or misconfigured',
      impact: 'No protection against network-based attacks',
      solution: 'Enable and properly configure firewall with restrictive rules'
    },
    {
      id: 'outdated-software',
      name: 'Outdated Application Software',
      severity: 'medium',
      description: 'Applications running vulnerable versions',
      impact: 'Application-level security breaches',
      solution: 'Update all applications and implement software lifecycle management'
    }
  ];

  const networkNodes: NetworkNode[] = [
    {
      id: 'web-server',
      name: 'Web Server',
      type: 'server',
      vulnerabilities: [vulnerabilities[0], vulnerabilities[3], vulnerabilities[7]],
      secured: false
    },
    {
      id: 'database',
      name: 'Database Server',
      type: 'server',
      vulnerabilities: [vulnerabilities[1], vulnerabilities[4], vulnerabilities[5]],
      secured: false
    },
    {
      id: 'workstation-1',
      name: 'Employee Workstation',
      type: 'workstation',
      vulnerabilities: [vulnerabilities[0], vulnerabilities[2]],
      secured: false
    },
    {
      id: 'firewall',
      name: 'Network Firewall',
      type: 'firewall',
      vulnerabilities: [vulnerabilities[6], vulnerabilities[5]],
      secured: false
    },
    {
      id: 'router',
      name: 'Main Router',
      type: 'router',
      vulnerabilities: [vulnerabilities[5], vulnerabilities[2], vulnerabilities[3]],
      secured: false
    }
  ];

  useEffect(() => {
    const total = networkNodes.reduce((sum, node) => sum + node.vulnerabilities.length, 0);
    setTotalVulnerabilities(total);
  }, []);

  const startScan = () => {
    setScanning(true);
    setScanComplete(false);
    
    // Simulate scanning delay
    setTimeout(() => {
      const node = networkNodes[currentNode];
      setFoundVulnerabilities(node.vulnerabilities);
      setFoundCount(foundCount + node.vulnerabilities.length);
      setScanning(false);
      setScanComplete(true);
    }, 3000);
  };

  const secureNode = () => {
    networkNodes[currentNode].secured = true;
    
    if (currentNode < networkNodes.length - 1) {
      setCurrentNode(currentNode + 1);
      setScanComplete(false);
      setFoundVulnerabilities([]);
    } else {
      setGameComplete(true);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'server': return '🖥️';
      case 'workstation': return '💻';
      case 'router': return '📡';
      case 'firewall': return '🛡️';
      default: return '⚙️';
    }
  };

  if (gameComplete) {
    return (
      <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
            <div className="animate-pulse mb-6">
              <Zap className="h-16 w-16 text-green-400 mx-auto" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Network Secured!</h2>
            <p className="text-xl text-gray-300 mb-6">
              You've successfully identified and secured all {totalVulnerabilities} vulnerabilities across the network!
            </p>
            <div className="bg-green-500/10 rounded-lg p-4">
              <p className="text-green-400 font-semibold">Security Assessment Complete</p>
              <p className="text-gray-300 text-sm mt-2">
                All network nodes are now properly secured against known threats.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const node = networkNodes[currentNode];

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <Scan className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Network Security Scanner</h2>
          <p className="text-gray-300">Scan network nodes and identify security vulnerabilities</p>
          <div className="mt-4 text-gray-400">
            Node {currentNode + 1} of {networkNodes.length} • 
            Vulnerabilities Found: {foundCount}/{totalVulnerabilities}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentNode / networkNodes.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Network Overview */}
        <div className="grid lg:grid-cols-5 gap-4 mb-8">
          {networkNodes.map((nodeItem, index) => (
            <div
              key={nodeItem.id}
              className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                index === currentNode
                  ? 'border-cyan-400 bg-cyan-400/10'
                  : nodeItem.secured
                  ? 'border-green-400 bg-green-400/10'
                  : 'border-gray-600 bg-white/5'
              }`}
            >
              <div className="text-3xl mb-2">{getTypeIcon(nodeItem.type)}</div>
              <div className="text-sm text-white font-medium">{nodeItem.name}</div>
              <div className="mt-2">
                {nodeItem.secured ? (
                  <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                ) : index === currentNode ? (
                  <Scan className="h-5 w-5 text-cyan-400 mx-auto" />
                ) : (
                  <XCircle className="h-5 w-5 text-gray-400 mx-auto" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white flex items-center">
              {getTypeIcon(node.type)} {node.name}
            </h3>
            <span className="text-gray-400 text-sm">
              {node.type.charAt(0).toUpperCase() + node.type.slice(1)}
            </span>
          </div>

          {!scanComplete ? (
            <div className="text-center py-12">
              {!scanning ? (
                <div>
                  <Shield className="h-20 w-20 text-cyan-400 mx-auto mb-6" />
                  <h4 className="text-xl font-semibold text-white mb-4">Ready to Scan</h4>
                  <p className="text-gray-300 mb-8">
                    Click the button below to start scanning for security vulnerabilities
                  </p>
                  <button
                    onClick={startScan}
                    className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-200"
                  >
                    Start Security Scan
                  </button>
                </div>
              ) : (
                <div>
                  <div className="animate-spin">
                    <Scan className="h-20 w-20 text-cyan-400 mx-auto mb-6" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-4">Scanning in Progress...</h4>
                  <p className="text-gray-300">
                    Analyzing system for security vulnerabilities
                  </p>
                  <div className="mt-6">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full animate-pulse w-3/4"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-semibold text-white">
                    Vulnerabilities Detected: {foundVulnerabilities.length}
                  </h4>
                  {foundVulnerabilities.length > 0 && (
                    <AlertTriangle className="h-6 w-6 text-yellow-400" />
                  )}
                </div>
              </div>

              {foundVulnerabilities.length > 0 ? (
                <div className="space-y-4 mb-8">
                  {foundVulnerabilities.map((vuln, index) => (
                    <div key={index} className="bg-black/20 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="text-white font-semibold">{vuln.name}</h5>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getSeverityColor(vuln.severity)}`}>
                          {vuln.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mb-2">{vuln.description}</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h6 className="text-red-400 font-medium text-sm mb-1">Impact:</h6>
                          <p className="text-gray-400 text-xs">{vuln.impact}</p>
                        </div>
                        <div>
                          <h6 className="text-green-400 font-medium text-sm mb-1">Solution:</h6>
                          <p className="text-gray-400 text-xs">{vuln.solution}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-green-400 mb-2">No Vulnerabilities Found</h4>
                  <p className="text-gray-300">This node appears to be secure!</p>
                </div>
              )}

              <div className="text-center">
                <button
                  onClick={secureNode}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-200"
                >
                  {foundVulnerabilities.length > 0 ? 'Secure Node' : 'Continue to Next Node'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecurityScannerGame;