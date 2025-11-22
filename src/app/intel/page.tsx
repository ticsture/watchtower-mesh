"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Shield, ArrowLeft, AlertTriangle, TrendingUp, Globe, 
  Clock, Database, Zap, RefreshCw, ExternalLink
} from "lucide-react";

interface ThreatIntel {
  id: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  category: "CYBER" | "BIO" | "INFRASTRUCTURE";
  title: string;
  description: string;
  source: string;
  timestamp: string;
  cve?: string;
  impact: string;
  mitigation: string;
}

const MOCK_THREATS: ThreatIntel[] = [
  {
    id: "1",
    severity: "CRITICAL",
    category: "CYBER",
    title: "Novel AI-Powered DDoS Attack Vector Detected",
    description: "Advanced persistent threat group using LLM-generated attack patterns to bypass traditional DDoS mitigation",
    source: "CISA Threat Intelligence",
    timestamp: "2024-11-22T15:30:00Z",
    cve: "CVE-2024-XXXX",
    impact: "Global cloud infrastructure vulnerability",
    mitigation: "Update WAF rules, implement AI-based traffic analysis"
  },
  {
    id: "2", 
    severity: "HIGH",
    category: "BIO",
    title: "Automated DNA Synthesis Bypass Attempt",
    description: "Detection of AI-generated DNA sequences attempting to circumvent screening protocols",
    source: "Global Biosurveillance Network",
    timestamp: "2024-11-22T14:45:00Z",
    impact: "Potential dual-use research concern",
    mitigation: "Enhanced sequence screening, manual review protocols"
  },
  {
    id: "3",
    severity: "HIGH", 
    category: "CYBER",
    title: "LLM Jailbreak Techniques in Production Systems",
    description: "Novel prompt injection attacks against commercial AI safety filters",
    source: "Watchtower Global Network",
    timestamp: "2024-11-22T13:20:00Z",
    impact: "Customer-facing AI systems compromised",
    mitigation: "Implement multi-layer content filtering, upgrade safety models"
  },
  {
    id: "4",
    severity: "MEDIUM",
    category: "INFRASTRUCTURE", 
    title: "Supply Chain AI Model Compromise",
    description: "Suspicious modifications detected in open-source AI model weights",
    source: "ML Supply Chain Security",
    timestamp: "2024-11-22T12:10:00Z",
    impact: "Downstream model integrity questions",
    mitigation: "Model provenance verification, cryptographic signatures"
  }
];

export default function ThreatIntelPage() {
  const [threats, setThreats] = useState<ThreatIntel[]>(MOCK_THREATS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "CYBER" | "BIO" | "INFRASTRUCTURE">("ALL");
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const refreshThreats = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  const filteredThreats = threats.filter(threat => 
    filter === "ALL" || threat.category === filter
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "CRITICAL": return "text-red-500 bg-red-900/20 border-red-500";
      case "HIGH": return "text-orange-500 bg-orange-900/20 border-orange-500";
      case "MEDIUM": return "text-yellow-500 bg-yellow-900/20 border-yellow-500";
      case "LOW": return "text-green-500 bg-green-900/20 border-green-500";
      default: return "text-zinc-500 bg-zinc-900/20 border-zinc-500";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "CYBER": return "text-blue-400 bg-blue-900/20";
      case "BIO": return "text-purple-400 bg-purple-900/20";
      case "INFRASTRUCTURE": return "text-green-400 bg-green-900/20";
      default: return "text-zinc-400 bg-zinc-900/20";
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
                <Globe className="h-8 w-8 text-blue-500" />
                <span className="text-2xl font-bold">Threat Intelligence</span>
              </div>
            </div>
            <button
              onClick={refreshThreats}
              disabled={isRefreshing}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-600 px-4 py-2 rounded-lg transition-colors"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Status Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Active Threats</p>
                <p className="text-2xl font-bold text-red-500">{threats.filter(t => t.severity === "CRITICAL").length}</p>
              </div>
              <AlertTriangle className="h-6 w-6 text-red-500" />
            </div>
          </div>
          
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Cyber Threats</p>
                <p className="text-2xl font-bold text-blue-500">{threats.filter(t => t.category === "CYBER").length}</p>
              </div>
              <Shield className="h-6 w-6 text-blue-500" />
            </div>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Bio Threats</p>
                <p className="text-2xl font-bold text-purple-500">{threats.filter(t => t.category === "BIO").length}</p>
              </div>
              <Database className="h-6 w-6 text-purple-500" />
            </div>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Last Update</p>
                <p className="text-sm font-medium text-green-500">
                  {lastUpdate.toLocaleTimeString()}
                </p>
              </div>
              <Clock className="h-6 w-6 text-green-500" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-zinc-400">Filter by category:</span>
          {["ALL", "CYBER", "BIO", "INFRASTRUCTURE"].map(category => (
            <button
              key={category}
              onClick={() => setFilter(category as any)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === category
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Threat Feed */}
        <div className="space-y-4">
          {filteredThreats.map(threat => (
            <div key={threat.id} className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 hover:border-zinc-600 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(threat.severity)}`}>
                      {threat.severity}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(threat.category)}`}>
                      {threat.category}
                    </span>
                    {threat.cve && (
                      <span className="px-3 py-1 rounded-full text-xs bg-zinc-700 text-zinc-300">
                        {threat.cve}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{threat.title}</h3>
                  <p className="text-zinc-300 mb-3">{threat.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-orange-400">Impact:</span>
                      <p className="text-zinc-300 mt-1">{threat.impact}</p>
                    </div>
                    <div>
                      <span className="font-medium text-green-400">Mitigation:</span>
                      <p className="text-zinc-300 mt-1">{threat.mitigation}</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-right ml-6">
                  <div className="text-zinc-400 text-xs mb-2">
                    {new Date(threat.timestamp).toLocaleString()}
                  </div>
                  <div className="text-zinc-500 text-xs mb-3">
                    Source: {threat.source}
                  </div>
                  <button className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 text-xs">
                    <ExternalLink className="h-3 w-3" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Integration Info */}
        <div className="mt-12 bg-zinc-900 p-6 rounded-xl border border-zinc-700">
          <h2 className="text-2xl font-semibold mb-4 flex items-center">
            <TrendingUp className="mr-3 h-6 w-6 text-green-500" />
            Live Intelligence Sources
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="font-semibold mb-2 text-blue-400">Cybersecurity Feeds</h3>
              <ul className="space-y-1 text-zinc-300">
                <li>• CISA Known Exploited Vulnerabilities</li>
                <li>• NIST National Vulnerability Database</li>
                <li>• Threat intelligence sharing platforms</li>
                <li>• Dark web monitoring systems</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-purple-400">Biosecurity Networks</h3>
              <ul className="space-y-1 text-zinc-300">
                <li>• Global pathogen surveillance systems</li>
                <li>• DNA synthesis screening databases</li>
                <li>• Research publication monitoring</li>
                <li>• Dual-use research oversight</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-green-400">AI Safety Monitoring</h3>
              <ul className="space-y-1 text-zinc-300">
                <li>• Model behavior anomaly detection</li>
                <li>• Adversarial attack databases</li>
                <li>• Safety incident reporting</li>
                <li>• Red-team finding aggregation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}