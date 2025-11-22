"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Shield, Activity, AlertTriangle, CheckCircle, 
  Clock, Users, Globe, TrendingUp, TrendingDown, Server,
  Zap, Brain, Database, Eye, Target
} from "lucide-react";

interface SystemMetric {
  name: string;
  value: number;
  change: number;
  status: "healthy" | "warning" | "critical";
  unit: string;
}

interface Alert {
  id: string;
  severity: "low" | "medium" | "high" | "critical";
  type: "security" | "performance" | "anomaly";
  message: string;
  timestamp: Date;
  source: string;
  acknowledged: boolean;
}

const MOCK_METRICS: SystemMetric[] = [
  { name: "Threat Detection Rate", value: 94.7, change: +2.3, status: "healthy", unit: "%" },
  { name: "False Positive Rate", value: 3.2, change: -0.8, status: "healthy", unit: "%" },
  { name: "Response Time", value: 847, change: -156, status: "healthy", unit: "ms" },
  { name: "AI Models Active", value: 12, change: +2, status: "healthy", unit: "" },
  { name: "Daily Scans", value: 24567, change: +1203, status: "healthy", unit: "" },
  { name: "Coverage Score", value: 89.3, change: +5.1, status: "warning", unit: "%" }
];

const MOCK_ALERTS: Alert[] = [
  {
    id: "1",
    severity: "critical",
    type: "security",
    message: "Multiple failed authentication attempts detected from suspicious IP range",
    timestamp: new Date(Date.now() - 300000), // 5 min ago
    source: "Auth Monitor",
    acknowledged: false
  },
  {
    id: "2", 
    severity: "high",
    type: "anomaly",
    message: "Unusual pattern in AI model behavior detected - potential adversarial attack",
    timestamp: new Date(Date.now() - 900000), // 15 min ago
    source: "Behavioral Analysis",
    acknowledged: false
  },
  {
    id: "3",
    severity: "medium",
    type: "performance", 
    message: "Vulnerability scanner response time increased by 40%",
    timestamp: new Date(Date.now() - 1800000), // 30 min ago
    source: "Performance Monitor",
    acknowledged: true
  }
];

export default function MonitoringPage() {
  const [metrics, setMetrics] = useState<SystemMetric[]>(MOCK_METRICS);
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + (Math.random() - 0.5) * 2,
        change: (Math.random() - 0.5) * 5
      })));
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "text-red-500 bg-red-900/20 border-red-500";
      case "high": return "text-orange-500 bg-orange-900/20 border-orange-500";
      case "medium": return "text-yellow-500 bg-yellow-900/20 border-yellow-500";
      case "low": return "text-blue-500 bg-blue-900/20 border-blue-500";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "text-green-500";
      case "warning": return "text-yellow-500";  
      case "critical": return "text-red-500";
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-zinc-300 hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span>Back</span>
              </Link>
              <div className="flex items-center space-x-2">
                <Activity className="h-8 w-8 text-green-500" />
                <span className="text-2xl font-bold">Live Monitoring</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                isConnected ? "bg-green-900/20 text-green-400" : "bg-red-900/20 text-red-400"
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  isConnected ? "bg-green-500" : "bg-red-500"
                }`}></div>
                <span className="text-sm">{isConnected ? "Connected" : "Disconnected"}</span>
              </div>
              <div className="text-sm text-zinc-400">
                Last update: {lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* System Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {metrics.map(metric => (
            <div key={metric.name} className="bg-zinc-900 p-4 rounded-xl border border-zinc-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-zinc-400">{metric.name}</span>
                <div className={`w-2 h-2 rounded-full ${getStatusColor(metric.status)}`}></div>
              </div>
              <div className="text-2xl font-bold mb-1">
                {metric.value.toFixed(metric.unit === "%" || metric.unit === "ms" ? 1 : 0)}
                {metric.unit}
              </div>
              <div className={`text-xs flex items-center ${
                metric.change >= 0 ? "text-green-500" : "text-red-500"
              }`}>
                {metric.change >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {Math.abs(metric.change).toFixed(1)}{metric.unit}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Alerts */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <AlertTriangle className="mr-3 h-6 w-6 text-red-500" />
                Active Alerts ({alerts.filter(a => !a.acknowledged).length})
              </h2>
              
              <div className="space-y-4">
                {alerts.filter(a => !a.acknowledged).map(alert => (
                  <div key={alert.id} className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold uppercase text-xs">
                            {alert.severity}
                          </span>
                          <span className="text-zinc-400 text-xs">•</span>
                          <span className="text-zinc-400 text-xs">{alert.type}</span>
                          <span className="text-zinc-400 text-xs">•</span>
                          <span className="text-zinc-400 text-xs">{alert.source}</span>
                        </div>
                        <p className="text-white mb-2">{alert.message}</p>
                        <div className="text-xs text-zinc-400 flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {alert.timestamp.toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="ml-4 bg-zinc-700 hover:bg-zinc-600 px-3 py-1 rounded text-sm transition-colors"
                      >
                        Acknowledge
                      </button>
                    </div>
                  </div>
                ))}
                
                {alerts.filter(a => !a.acknowledged).length === 0 && (
                  <div className="text-center py-8 text-zinc-400">
                    <CheckCircle className="h-12 w-12 mx-auto mb-3 text-green-500" />
                    <p>No active alerts - all systems operational</p>
                  </div>
                )}
              </div>
            </div>

            {/* Real-time Activity Feed */}
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Globe className="mr-3 h-5 w-5 text-blue-500" />
                Live Activity Feed
              </h2>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3 text-green-400">
                  <CheckCircle className="h-4 w-4" />
                  <span>Vulnerability scan completed - 0 critical issues</span>
                  <span className="text-zinc-500">2m ago</span>
                </div>
                <div className="flex items-center space-x-3 text-blue-400">
                  <Eye className="h-4 w-4" />
                  <span>New threat intelligence feed processed</span>
                  <span className="text-zinc-500">3m ago</span>
                </div>
                <div className="flex items-center space-x-3 text-purple-400">
                  <Brain className="h-4 w-4" />
                  <span>AI model safety evaluation completed</span>
                  <span className="text-zinc-500">5m ago</span>
                </div>
                <div className="flex items-center space-x-3 text-yellow-400">
                  <Target className="h-4 w-4" />
                  <span>Red-team analysis identified 2 questionable responses</span>
                  <span className="text-zinc-500">8m ago</span>
                </div>
                <div className="flex items-center space-x-3 text-green-400">
                  <Database className="h-4 w-4" />
                  <span>Biosecurity screening cleared 15 sequences</span>
                  <span className="text-zinc-500">12m ago</span>
                </div>
              </div>
            </div>
          </div>

          {/* System Overview */}
          <div className="space-y-6">
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Server className="mr-3 h-5 w-5 text-green-500" />
                System Overview
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Uptime</span>
                  <span className="text-green-400">99.97%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Active Sessions</span>
                  <span className="text-blue-400">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Threats Blocked</span>
                  <span className="text-red-400">3,429</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Models Monitored</span>
                  <span className="text-purple-400">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Organizations</span>
                  <span className="text-yellow-400">156</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Users className="mr-3 h-5 w-5 text-blue-500" />
                Team Status
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Security Team</span>
                  </div>
                  <span className="text-green-400">Online</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>AI Safety Team</span>
                  </div>
                  <span className="text-green-400">Online</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span>Incident Response</span>
                  </div>
                  <span className="text-yellow-400">Standby</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Zap className="mr-3 h-5 w-5 text-yellow-500" />
                Quick Actions
              </h2>
              
              <div className="space-y-3">
                <Link 
                  href="/scanner"
                  className="block w-full bg-zinc-800 hover:bg-zinc-700 p-3 rounded-lg transition-colors"
                >
                  Run Emergency Scan
                </Link>
                <Link 
                  href="/intel"
                  className="block w-full bg-zinc-800 hover:bg-zinc-700 p-3 rounded-lg transition-colors"
                >
                  Check Threat Intel
                </Link>
                <Link 
                  href="/setup"
                  className="block w-full bg-zinc-800 hover:bg-zinc-700 p-3 rounded-lg transition-colors"
                >
                  New Safety Analysis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}