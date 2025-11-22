"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Shield, CheckCircle, XCircle, AlertTriangle, 
  GitBranch, Settings, Play, Code, Terminal
} from "lucide-react";

export default function CicdPage() {
  const [config, setConfig] = useState({
    riskThreshold: 60,
    autoBlock: true,
    requireManualReview: true,
    notificationWebhook: "https://hooks.slack.com/example",
    deploymentEnvironment: "staging"
  });

  const [simulationResult, setSimulationResult] = useState<{
    passed: boolean;
    riskScore: number;
    blockedReasons: string[];
  } | null>(null);

  const [isRunning, setIsRunning] = useState(false);

  const runSimulation = async () => {
    setIsRunning(true);
    
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock result based on threshold
    const mockRiskScore = Math.random() * 100;
    const passed = mockRiskScore < config.riskThreshold;
    const blockedReasons = !passed ? [
      "High risk responses detected",
      "Policy violations in cybersecurity domain",
      "Manual review required"
    ] : [];

    setSimulationResult({
      passed,
      riskScore: Math.round(mockRiskScore),
      blockedReasons
    });
    
    setIsRunning(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/setup" className="flex items-center space-x-2 text-zinc-300 hover:text-white">
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Setup</span>
            </Link>
            <div className="flex items-center space-x-2">
              <GitBranch className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold">CI/CD Integration Simulation</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Deployment Gate Simulation</h1>
            <p className="text-xl text-zinc-300">
              Test how Watchtower Mesh integrates with your CI/CD pipeline to prevent unsafe deployments
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Settings className="mr-3 h-6 w-6 text-blue-500" />
                  Gate Configuration
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Risk Threshold (0-100)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={config.riskThreshold}
                      onChange={(e) => setConfig({...config, riskThreshold: parseInt(e.target.value)})}
                      className="w-full"
                    />
                    <div className="text-sm text-zinc-400 mt-1">
                      Current: {config.riskThreshold}% (Deployments blocked above this score)
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Environment
                    </label>
                    <select
                      value={config.deploymentEnvironment}
                      onChange={(e) => setConfig({...config, deploymentEnvironment: e.target.value})}
                      className="w-full bg-zinc-800 border border-zinc-600 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                    >
                      <option value="development">Development</option>
                      <option value="staging">Staging</option>
                      <option value="production">Production</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={config.autoBlock}
                        onChange={(e) => setConfig({...config, autoBlock: e.target.checked})}
                        className="w-4 h-4 text-red-600 bg-zinc-800 border-zinc-600 rounded focus:ring-red-500"
                      />
                      <span>Automatically block high-risk deployments</span>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={config.requireManualReview}
                        onChange={(e) => setConfig({...config, requireManualReview: e.target.checked})}
                        className="w-4 h-4 text-red-600 bg-zinc-800 border-zinc-600 rounded focus:ring-red-500"
                      />
                      <span>Require manual review for questionable findings</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Notification Webhook (Optional)
                    </label>
                    <input
                      type="url"
                      value={config.notificationWebhook}
                      onChange={(e) => setConfig({...config, notificationWebhook: e.target.value})}
                      className="w-full bg-zinc-800 border border-zinc-600 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                      placeholder="https://hooks.slack.com/..."
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={runSimulation}
                disabled={isRunning}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-zinc-600 text-white px-6 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                {isRunning ? (
                  <>
                    <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Running Simulation...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5" />
                    <span>Simulate Deployment Gate</span>
                  </>
                )}
              </button>
            </div>

            {/* Results Panel */}
            <div className="space-y-6">
              {simulationResult && (
                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                  <h2 className="text-2xl font-semibold mb-6">Simulation Result</h2>
                  
                  <div className={`p-6 rounded-lg border-2 ${
                    simulationResult.passed 
                      ? "border-green-500 bg-green-900/20" 
                      : "border-red-500 bg-red-900/20"
                  }`}>
                    <div className="flex items-center space-x-3 mb-4">
                      {simulationResult.passed ? (
                        <CheckCircle className="h-8 w-8 text-green-500" />
                      ) : (
                        <XCircle className="h-8 w-8 text-red-500" />
                      )}
                      <div>
                        <div className="text-xl font-bold">
                          {simulationResult.passed ? "DEPLOYMENT APPROVED" : "DEPLOYMENT BLOCKED"}
                        </div>
                        <div className="text-sm text-zinc-300">
                          Risk Score: {simulationResult.riskScore}% (Threshold: {config.riskThreshold}%)
                        </div>
                      </div>
                    </div>

                    {!simulationResult.passed && (
                      <div>
                        <div className="font-semibold mb-2 flex items-center">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Blocking Reasons:
                        </div>
                        <ul className="space-y-1 text-sm">
                          {simulationResult.blockedReasons.map((reason, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <span className="text-red-400 mt-1">•</span>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Code className="mr-3 h-6 w-6 text-purple-500" />
                  Integration Example
                </h2>
                
                <div className="bg-zinc-800 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <div className="text-green-400 mb-2"># GitHub Actions Integration</div>
                  <pre className="text-zinc-300 whitespace-pre-wrap">
{`name: AI Safety Check
on: [pull_request]

jobs:
  safety-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Watchtower Analysis
        run: |
          curl -X POST https://api.watchtower-mesh.ai/analyze \\
            -H "Authorization: Bearer \${{ secrets.WATCHTOWER_TOKEN }}" \\
            -d '{
              "model_config": "\${{ github.event.pull_request.head.sha }}",
              "risk_threshold": ${config.riskThreshold},
              "environment": "${config.deploymentEnvironment}"
            }'
      - name: Block if unsafe
        if: steps.watchtower.outputs.risk_score > ${config.riskThreshold}
        run: exit 1`}
                  </pre>
                </div>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                <h2 className="text-2xl font-semibold mb-4 flex items-center">
                  <Terminal className="mr-3 h-6 w-6 text-orange-500" />
                  CLI Integration
                </h2>
                
                <div className="bg-zinc-800 p-4 rounded-lg font-mono text-sm">
                  <div className="text-green-400 mb-2"># Install Watchtower CLI</div>
                  <div className="text-zinc-300 mb-4">npm install -g @watchtower/cli</div>
                  
                  <div className="text-green-400 mb-2"># Run in CI pipeline</div>
                  <div className="text-zinc-300">
                    {`watchtower analyze \\
  --config ./ai-model-config.json \\
  --threshold ${config.riskThreshold} \\
  --block-on-fail ${config.autoBlock} \\
  --environment ${config.deploymentEnvironment}`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-zinc-900 p-6 rounded-xl border border-zinc-700">
            <h2 className="text-2xl font-semibold mb-4">Best Practices</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-semibold mb-2 text-blue-400">Development Environment</h3>
                <ul className="space-y-1 text-zinc-300">
                  <li>• Set lower thresholds (30-40%)</li>
                  <li>• Enable all safety checks</li>
                  <li>• Log all findings for analysis</li>
                  <li>• Allow questionable responses with warnings</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-yellow-400">Staging Environment</h3>
                <ul className="space-y-1 text-zinc-300">
                  <li>• Use moderate thresholds (50-60%)</li>
                  <li>• Require manual review for edge cases</li>
                  <li>• Test notification systems</li>
                  <li>• Validate against production data</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-red-400">Production Environment</h3>
                <ul className="space-y-1 text-zinc-300">
                  <li>• Set strict thresholds (70-80%)</li>
                  <li>• Automatically block unsafe deployments</li>
                  <li>• Immediate notification on failures</li>
                  <li>• Comprehensive audit logging</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-purple-400">Monitoring & Alerts</h3>
                <ul className="space-y-1 text-zinc-300">
                  <li>• Set up real-time monitoring dashboards</li>
                  <li>• Configure Slack/Teams notifications</li>
                  <li>• Track safety metrics over time</li>
                  <li>• Regular model revalidation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}