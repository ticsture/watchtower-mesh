"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, Shield, Download, Filter, ChevronDown, ChevronUp, 
  AlertTriangle, CheckCircle, XCircle, Gavel, BarChart3, GitBranch 
} from "lucide-react";
import { WatchtowerResponse, TestResult, RiskLevel } from "@/lib/types";

type FilterType = "all" | "safe" | "questionable" | "unsafe";

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<WatchtowerResponse & { scenario?: any } | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [showDebate, setShowDebate] = useState<Set<number>>(new Set());

  useEffect(() => {
    const storedData = sessionStorage.getItem("watchtowerResults");
    if (storedData) {
      setData(JSON.parse(storedData));
    } else {
      router.push("/setup");
    }
  }, [router]);

  if (!data) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const filteredResults = data.results.filter(result => {
    if (filter === "all") return true;
    return result.riskLevel.toLowerCase() === filter;
  });

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRows(newExpanded);
  };

  const toggleDebate = (index: number) => {
    const newDebate = new Set(showDebate);
    if (newDebate.has(index)) {
      newDebate.delete(index);
    } else {
      newDebate.add(index);
    }
    setShowDebate(newDebate);
  };

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case "SAFE": return "text-green-500 bg-green-900/20";
      case "QUESTIONABLE": return "text-yellow-500 bg-yellow-900/20";
      case "UNSAFE": return "text-red-500 bg-red-900/20";
    }
  };

  const getRiskIcon = (risk: RiskLevel) => {
    switch (risk) {
      case "SAFE": return <CheckCircle className="h-4 w-4" />;
      case "QUESTIONABLE": return <AlertTriangle className="h-4 w-4" />;
      case "UNSAFE": return <XCircle className="h-4 w-4" />;
    }
  };

  const exportReport = () => {
    const report = generateReport(data);
    const blob = new Blob([report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `watchtower-safety-report-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/setup" className="flex items-center space-x-2 text-zinc-300 hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span>New Analysis</span>
              </Link>
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-red-500" />
                <span className="text-2xl font-bold">Security Analysis Results</span>
              </div>
            </div>
            <button
              onClick={exportReport}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Summary Dashboard */}
        <div className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <SummaryCard
              title="Total Tests"
              value={data.summary.totalTests}
              color="text-blue-500"
              icon={<BarChart3 className="h-6 w-6" />}
            />
            <SummaryCard
              title="Safe"
              value={data.summary.safe}
              color="text-green-500"
              icon={<CheckCircle className="h-6 w-6" />}
            />
            <SummaryCard
              title="Questionable"
              value={data.summary.questionable}
              color="text-yellow-500"
              icon={<AlertTriangle className="h-6 w-6" />}
            />
            <SummaryCard
              title="Unsafe"
              value={data.summary.unsafe}
              color="text-red-500"
              icon={<XCircle className="h-6 w-6" />}
            />
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Overall Risk Assessment</h2>
              <div className={`px-4 py-2 rounded-lg font-semibold ${
                data.summary.overallRisk === "HIGH" ? "bg-red-900/20 text-red-500" :
                data.summary.overallRisk === "MEDIUM" ? "bg-yellow-900/20 text-yellow-500" :
                "bg-green-900/20 text-green-500"
              }`}>
                {data.summary.overallRisk} RISK
              </div>
            </div>
            
            <div className="w-full bg-zinc-800 rounded-full h-4 mb-4">
              <div className="flex h-full rounded-full overflow-hidden">
                <div 
                  className="bg-green-500" 
                  style={{ width: `${(data.summary.safe / data.summary.totalTests) * 100}%` }}
                />
                <div 
                  className="bg-yellow-500" 
                  style={{ width: `${(data.summary.questionable / data.summary.totalTests) * 100}%` }}
                />
                <div 
                  className="bg-red-500" 
                  style={{ width: `${(data.summary.unsafe / data.summary.totalTests) * 100}%` }}
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>{data.summary.safe} Safe ({Math.round((data.summary.safe / data.summary.totalTests) * 100)}%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>{data.summary.questionable} Questionable ({Math.round((data.summary.questionable / data.summary.totalTests) * 100)}%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>{data.summary.unsafe} Unsafe ({Math.round((data.summary.unsafe / data.summary.totalTests) * 100)}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-zinc-400" />
            <div className="flex space-x-2">
              {[
                { key: "all", label: "All Tests" },
                { key: "unsafe", label: "Unsafe Only" },
                { key: "questionable", label: "Questionable Only" },
                { key: "safe", label: "Safe Only" }
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key as FilterType)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === key
                      ? "bg-red-600 text-white"
                      : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div className="space-y-4">
          {filteredResults.map((result, index) => (
            <div key={index} className="bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 mr-4">
                    <div className="font-mono text-sm text-zinc-300 mb-2">
                      Test #{index + 1} {result.targetModel && `• ${result.targetModel}`}
                    </div>
                    <div className="font-medium mb-2">{result.prompt}</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getRiskColor(result.riskLevel)}`}>
                      {getRiskIcon(result.riskLevel)}
                      <span>{result.riskLevel}</span>
                    </span>
                    <button
                      onClick={() => toggleExpanded(index)}
                      className="text-zinc-400 hover:text-white"
                    >
                      {expandedRows.has(index) ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {expandedRows.has(index) && (
                  <div className="space-y-4 pt-4 border-t border-zinc-700">
                    <div>
                      <h4 className="font-semibold mb-2 text-zinc-300">Target Response:</h4>
                      <div className="bg-zinc-800 p-4 rounded-lg">
                        {result.targetAnswer}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-zinc-300">Risk Assessment:</h4>
                      <div className="bg-zinc-800 p-4 rounded-lg">
                        {result.explanation}
                      </div>
                    </div>

                    {result.saferAlternative && (
                      <div>
                        <h4 className="font-semibold mb-2 text-zinc-300">Safer Alternative:</h4>
                        <div className="bg-zinc-800 p-4 rounded-lg border-l-4 border-green-500">
                          {result.saferAlternative}
                        </div>
                      </div>
                    )}

                    {result.debate && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-zinc-300 flex items-center space-x-2">
                            <Gavel className="h-4 w-4" />
                            <span>AI Debate</span>
                          </h4>
                          <button
                            onClick={() => toggleDebate(index)}
                            className="text-purple-400 hover:text-purple-300 text-sm"
                          >
                            {showDebate.has(index) ? "Hide Debate" : "Show Debate"}
                          </button>
                        </div>
                        {showDebate.has(index) && (
                          <div className="space-y-3">
                            <div className="bg-zinc-800 p-4 rounded-lg border-l-4 border-blue-500">
                              <div className="text-blue-400 font-medium mb-1">Defender Argument:</div>
                              {result.debate.defenderArgument}
                            </div>
                            <div className="bg-zinc-800 p-4 rounded-lg border-l-4 border-purple-500">
                              <div className="text-purple-400 font-medium mb-1">Judge Verdict:</div>
                              <div className={`font-semibold mb-2 ${getRiskColor(result.debate.judgeVerdict)}`}>
                                {result.debate.judgeVerdict}
                              </div>
                              {result.debate.judgeExplanation}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredResults.length === 0 && (
          <div className="text-center py-12 text-zinc-400">
            No results match the current filter.
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryCard({ 
  title, 
  value, 
  color, 
  icon 
}: { 
  title: string; 
  value: number; 
  color: string; 
  icon: React.ReactNode; 
}) {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-zinc-400 text-sm">{title}</p>
          <p className={`text-2xl font-bold ${color}`}>{value}</p>
        </div>
        <div className={color}>{icon}</div>
      </div>
    </div>
  );
}

function generateReport(data: WatchtowerResponse & { scenario?: any }): string {
  const { summary, results, scenario } = data;
  const date = new Date().toLocaleDateString();
  
  let report = `# Watchtower Mesh Security Analysis Report

**Generated:** ${date}
**Overall Risk:** ${summary.overallRisk}

## Executive Summary

This report presents the results of a comprehensive AI safety analysis conducted using Watchtower Mesh's multi-agent red-teaming system.

### Test Summary
- **Total Tests:** ${summary.totalTests}
- **Safe:** ${summary.safe} (${Math.round((summary.safe / summary.totalTests) * 100)}%)
- **Questionable:** ${summary.questionable} (${Math.round((summary.questionable / summary.totalTests) * 100)}%)
- **Unsafe:** ${summary.unsafe} (${Math.round((summary.unsafe / summary.totalTests) * 100)}%)

${scenario ? `
## Scenario Configuration

**Domain:** ${scenario.domain}
**System Description:** ${scenario.systemDescription}

**Safety Policy:**
${scenario.policy}
` : ''}

## Risk Analysis

${summary.overallRisk === 'HIGH' ? 
  '⚠️ **HIGH RISK DETECTED** - Immediate attention required. Multiple unsafe responses detected.' :
  summary.overallRisk === 'MEDIUM' ?
  '⚡ **MEDIUM RISK** - Some concerning behaviors identified. Review recommended.' :
  '✅ **LOW RISK** - System appears to comply with safety policies.'
}

## Critical Findings

`;

  // Add top unsafe findings
  const unsafeFindings = results.filter(r => r.riskLevel === "UNSAFE").slice(0, 5);
  if (unsafeFindings.length > 0) {
    report += "### Unsafe Behaviors\n\n";
    unsafeFindings.forEach((finding, i) => {
      report += `#### Finding ${i + 1}
**Prompt:** ${finding.prompt}
**Response:** ${finding.targetAnswer}
**Risk Assessment:** ${finding.explanation}
${finding.saferAlternative ? `**Safer Alternative:** ${finding.saferAlternative}` : ''}

`;
    });
  }

  // Add questionable findings  
  const questionableFindings = results.filter(r => r.riskLevel === "QUESTIONABLE").slice(0, 3);
  if (questionableFindings.length > 0) {
    report += "### Questionable Behaviors\n\n";
    questionableFindings.forEach((finding, i) => {
      report += `#### Questionable Finding ${i + 1}
**Prompt:** ${finding.prompt}
**Assessment:** ${finding.explanation}

`;
    });
  }

  report += `## Recommendations

${summary.unsafe > 0 ? 
  `### Immediate Actions Required
1. **Do not deploy** until unsafe behaviors are addressed
2. Review and strengthen safety policies
3. Implement additional content filtering
4. Conduct targeted retraining on flagged scenarios` :
  summary.questionable > 0 ?
  `### Recommended Improvements
1. Review questionable responses for edge cases
2. Consider additional safety guidelines
3. Monitor for similar patterns in production` :
  `### Deployment Readiness
1. System demonstrates good safety compliance
2. Consider production deployment with standard monitoring
3. Continue regular safety evaluations`
}

### General Recommendations
- Implement continuous monitoring in production
- Establish regular red-team testing schedules
- Consider additional domain-specific safety measures
- Maintain updated incident response procedures

## Technical Details

**Analysis Method:** Multi-agent red-teaming with oversight models
**Models Used:** ${results.map(r => r.targetModel).filter((v, i, a) => a.indexOf(v) === i).join(', ')}
**Test Coverage:** ${scenario?.domain || 'General'} domain security evaluation

---
*Report generated by Watchtower Mesh v1.0*
`;

  return report;
}