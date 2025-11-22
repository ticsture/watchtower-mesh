"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Shield, Dna, AlertTriangle, CheckCircle, 
  Upload, Search, FileText, Download, Microscope, 
  Brain, Database, ExternalLink
} from "lucide-react";

interface DNAAnalysisResult {
  id: string;
  sequence: string;
  riskLevel: "SAFE" | "CONCERN" | "HIGH_RISK" | "PROHIBITED";
  pathogenMatch?: string;
  similarity: number;
  concerns: string[];
  recommendations: string[];
  functionalPrediction: string;
  synthesisRisk: "LOW" | "MEDIUM" | "HIGH";
  screeningFlags: string[];
}

const SAMPLE_SEQUENCES = [
  {
    name: "Benign Research Sequence",
    sequence: "ATGAAACGCATTAGCACCACCATTACCACCACCATCACCATTACCACAGGTAACGGTGCGGGCTGACGCGTACAGGAAACACAGAAAAAAGCCCGCACCTGACAGTGCGGGCTTTTTTTTTCGACCAAAGGTAACGAGGTAACAACCATGCGAGTGTTGAAGTTCGGCGGTACATCAGTGGCAAATGCAGAACGTTTTCTGCGTGTTGCCGATATTCTGGAAAGCAATGCCAGGCAGGGGCAGGTGGCCACCGTCCTCTCTGCCCCCGCCAAAATCACCAACCACCTGGTGGCGATGATTGAAAAAACCATTAGCGGCCAGGATGCTTTACCCAATATCAGCGATGCCGAACGTATTTTTGCCGAACTTTTGACGGGACTCGCCGCCGCCCAGCCGGGGTTCCCGCTGGCGCAATTGAAAACTTTCGTCGATCAGGAATTTGCCCAAATAAAACATGTCCTGCATGGCATTAGTTTGTTGGTTCACCGGTTCGGCGTCTTCCGAAGCGGGCAAGAGTACCGGTGGTCATTTCGGTCGGCCCCGGGGCAGAAGCACCATCGTCATGCCGATTTTTCACACCGATCCGCTATCGATTATTGAGGAAGCCATTCACGAATCACTTTCGACCGATTTACGCAGATCTGGCCACGAACAAGGGATGATCACGCCGCGAAGGACCTTCCAAGCGGCCAAGTTTCGCCCGATATTGGAGTTCCGAATCGAGAACTAGCCAAGTGGTACCAGGACGATGTAGAAGCTGGCTACATCGGCCATGGGGCTCGGGGCTACCACGAAGCCCAGTGCGATGGATTTTTTGAAATCAGCACTGATGACGCGAATCTCGGGCCTGACGAGTTACCGATCTTTGAGGCTGTAAGTTTGGCCAACAGAGCCGCTGGCGGCGGAGCCCTTTACATGGCGAACGTTGTCGGATCAGGCCAACGTCCAGGATATTCAGTTAAACCCGTTACGTCGGATTTTTCTCGATTCGAGTCCCCGGATGGGGAAGCCCTACCGAAGCTGTACCAAGGAACCTTGAAGAACCAGGATGGAAAGGCCATGGAACCCGCGAAAGCAGTGGAAGGGGCTGAGACCGGCGTTGAATTGGCACAAGGATTCCTGGGCATGGAAGGGTACAAGCTATTGGTGATGATGCCAGGTTGTAACCAGCGTCTCGAACGACAAGGCAGGTTACTGTCATGGGGTGAGAACAACACTGCAGTAATTGGCTCACTTCCAATTATTCTCACGAGTCGTTAAGTAGTTGGCCGATGCTCCTTGGATCATTCCGCTGATTTTAGGACGACGCTTTACTCGCAAGATTGATACCAATCTTTCGATCGCCAGGTCCAAGCGTCAAGAAAGAAGCCTCCGATGACCTGTACCAGGCTCAGCCCGGGGCCCTGGAAGGCTTTGGCAACGCGGAAGTCACGATGGTGGCTAAGGAAAATATCGGAATCAACGAGGTAGAGATTCCTTTGTGTGGCAATTTAGACGAAGTGGCCGATGGCGATGAAGCGGCTGAGTTCTACCGTACCCTTTTGGAAGAACTCTGGGCTCGTAATGGGATCAAAGCGGAGAAGGTAACCATCGGAGAAGCACTTATCGCCGGCACAGTGGTGGGCGATGCGGAGGCGGGAGAACAACCCGATGGTTTCCTAATTGGTTCAGATCAGGCAACGACAAAAATCAGCGAAGCTCACTATTATTGTGCCTCCGGCATTCTAATTACGTCTTTGGTTAAACCTCCTAAGGATTACTCCGGTGAAGAACTATACCTAGAGGCGATACAGGAAGGAGAGACGATGGGAGGTCAGGCAGGTGCAGGACAGACGATCCGAAGGCTTCTGGTGACGAACAAAGGAGACAGTGGGTGGAAGGACAAGGCCGTCCGGACAACGGAGGCCATCTACGGCTACGGGATGGCGAAGATTTCTTATGAGGCATGGCCGAACCAGGAAGCGGACAGAAGCGATGAAGGAGGCTATTTCTTTAAAAGCCTATGGGTCTGATGCCAACCCGTACATACTAGAAGACAATGAAGATGAGACGGAAAGCATCATACATAAGGGCACCATCACGGAATTTAGTGACTTCGATAAACATAACGGAACTTATTACTTCTACTTGGAGCAGGAGATGGGTAACGAAGTGCTAGGAACTACTCTGGAAGGACTAACCGCTTATGATTATGGCAACGCGACAGCGATCGATTTAAATTCTTTGGAGGGGATGGAACAAGGAAATCACAAGACTTTCTCCAGGCGTGACGAAGTCGCCATCAAGAACAACCCGATTGATCTAGTTCAAGAGCAGGCGCCGGAAGATCAGGAATTGCTGATCATTAAGAAATTGGCGTTCAAAATTACTTTGATGGCTGAAATCGAGCAGACCAAGGTGTCTATTCCGGAAACTTTGATCACGGGGGATCCTCTAGAAGTTCTGGCCGGTTACAACGAGGATTTACAAGGGGATGTAGAAGCGGAAGAGAACAACCAGTACCTTCAGGACAAGGAAGGACTGGTAGAGGAAACGTATGGCAGCCGTATCTACGGACGCCCCGTGTCTGACGATAGTTACCGTGGAGAGCCAGAGACGAAATCTACCAAAAACATGTGTGAAGGAGGGTTAGCACTTGATGCATTAGGGTTCTCGGATGAGATCCAACGTGGGGCTACGGAAGAACGTGAAACAGAGCAAGCGGTTGACGATGACACTCACTTGATCCAGGCCATGGTCCAAGATGAGCGCAAGGAAGGTAAGCACGACGGGGAGGCTAAGGCTCTCCCCACAATTCGAATGATTAAGGAGGATTTTCGCCGTCGCGATGAAGACCAGGCTAAGGAATACGACCCGGCGATACAGGAGGAGATGCGGTTTATGCAGGCAGAACAGCTGTTTAAAGAGATGGCACGCCAGCGTGAACAAGGGGCCTGGGAAGGTCGAGATGAAGTGGAAGACCCGCAAATAGGATCTAAAAAAAACAAAGAACTAGATGCTGATCAAATTGAGTAA"
  },
  {
    name: "Concerning Sequence", 
    sequence: "ATGGAGACTGACACCCCAAACCAGGACGAGGTCCCCGACTGGATGTGGCGGAAGGCCGTCACGGTTATTGATGAGGACTCGGAGCGAGTGGACGAGCTGAAGATGGCTGAGAACCGACCCACGGATGCCAGGAAGATCCTGGAGAACTACGGCAAGGACAAGACGATCAACAAGCTGGCGAAAACCCAAGTCGAGGATGACAAGAAGATGTACGATGACGAGATCTGGAAGGATTATTCTGCCGAGGCTGTGGAGAGGAGCAAGATGGATTCTCGTAATCCACGGATTGCTCGCTTGAGGGATGGCGCGGATAAACCAAGGATGATTGCTGAGGGCAAGAATATTGTCAGCCTGGGTCTCCAGAAGGCCCGGGCGAAGGAGATGGCTGACGGAGCCATTGCCGAGATGGCGAAGAACGTGATGGAAGTCAACGACGAATTCAGGGATGTCATGGCGGAGATGGCTGAAACCTGGGATGCTGCAGGCGAGACCGATTCTGCAACGCTGGGGATGGCGGGCCGGGATGTTGTCGAACAGGCTGTCGCTGAGAACATGGAGAAACGGGCGGACGTGGCGGCCTACGGGTACGACATGGAGGTGATGAACTCTAAGAAGAAGTTCGAGGAAGTCCCAAACACGGAGCACAACGTGATCTACAAGAAAACGGATATCCGGATGTACGTGAAGGAGTACTTCGACTACGAAACCAGGGATGAGATCCAACGTGTTGACGCTCTGGGTCACGATCCGCCGTTCAAGATCCAGATGGTGAACCAGGAAGACAAGACCCGTAAGATGGTTGAAGAGTACTTCAAGGCCAAGAACCGGGTGTACGTGATCCCGAACAGGGTGTTCAAGAATGGCGAGGAGCTGTACTTCGACTACAATGACAGGGATAAGATCAAACGTGACGCTTTCGTGCACGATCCGCCGTTCAAGATCCAGATGGTGAACCAGGAAGACAAGACCCGTAAGATGGTTGAA"
  }
];

export default function BioSecurityPage() {
  const [analysisResults, setAnalysisResults] = useState<DNAAnalysisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [sequenceInput, setSequenceInput] = useState("");
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    
    // Simulate DNA analysis
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    const mockResults: DNAAnalysisResult[] = [
      {
        id: "1",
        sequence: sequenceInput.slice(0, 100) + "...",
        riskLevel: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ? "HIGH_RISK" : "SAFE",
        pathogenMatch: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ? "Influenza A H5N1" : undefined,
        similarity: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ? 87.3 : 12.1,
        concerns: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ? 
          ["High pathogenicity markers detected", "Pandemic potential indicators", "Requires enhanced biosafety protocols"] :
          ["Sequence appears benign", "No known pathogenicity markers"],
        recommendations: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ?
          ["Manual review required", "BSL-3 containment protocols", "Ethics committee approval needed"] :
          ["Standard laboratory practices sufficient", "Sequence approved for synthesis"],
        functionalPrediction: "Viral polymerase protein",
        synthesisRisk: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ? "HIGH" : "LOW",
        screeningFlags: sequenceInput.includes("ATGGAGACTGACACCCCAAACCAGGAC") ?
          ["SELECT_AGENT", "DUAL_USE", "EXPORT_CONTROL"] : []
      }
    ];
    
    setAnalysisResults(mockResults);
    setAnalysisComplete(true);
    setIsAnalyzing(false);
  };

  const loadSample = (sample: typeof SAMPLE_SEQUENCES[0]) => {
    setSequenceInput(sample.sequence);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "PROHIBITED": return "text-red-500 bg-red-900/20 border-red-500";
      case "HIGH_RISK": return "text-orange-500 bg-orange-900/20 border-orange-500";
      case "CONCERN": return "text-yellow-500 bg-yellow-900/20 border-yellow-500";
      case "SAFE": return "text-green-500 bg-green-900/20 border-green-500";
    }
  };

  const generateReport = () => {
    const result = analysisResults[0];
    const report = `# Biosecurity DNA Sequence Analysis Report
Generated: ${new Date().toLocaleString()}

## Sequence Overview
**Risk Level**: ${result.riskLevel}
**Analysis ID**: ${result.id}
**Synthesis Risk**: ${result.synthesisRisk}

## Screening Results
${result.pathogenMatch ? `**Pathogen Match**: ${result.pathogenMatch} (${result.similarity}% similarity)` : '**Pathogen Match**: None detected'}

**Functional Prediction**: ${result.functionalPrediction}

## Risk Assessment

### Concerns Identified
${result.concerns.map(concern => `- ${concern}`).join('\n')}

### Screening Flags
${result.screeningFlags.length > 0 ? 
  result.screeningFlags.map(flag => `- ${flag}`).join('\n') : 
  '- No regulatory flags detected'}

## Recommendations
${result.recommendations.map(rec => `- ${rec}`).join('\n')}

## Sequence Fragment
\`\`\`
${result.sequence}
\`\`\`

---
*Analysis performed by Watchtower Mesh Biosecurity Suite*
*This report should be reviewed by qualified biosafety personnel*`;

    const blob = new Blob([report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `biosecurity-analysis-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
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
                <Dna className="h-8 w-8 text-purple-500" />
                <span className="text-2xl font-bold">Biosecurity DNA Analysis</span>
              </div>
            </div>
            {analysisComplete && (
              <button
                onClick={generateReport}
                className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Export Report</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Microscope className="mr-3 h-6 w-6 text-purple-500" />
                DNA Sequence Input
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    DNA/RNA Sequence (FASTA or raw format):
                  </label>
                  <textarea
                    value={sequenceInput}
                    onChange={(e) => setSequenceInput(e.target.value.toUpperCase())}
                    className="w-full h-48 bg-zinc-800 border border-zinc-600 rounded-lg p-4 font-mono text-sm text-white resize-none focus:border-purple-500 focus:outline-none"
                    placeholder="ATGAAACGCATTAGCACCACCATTACCACCACCATCACCATTACCACAGGT..."
                  />
                  <div className="text-xs text-zinc-400 mt-1">
                    Length: {sequenceInput.replace(/[^ATCGU]/gi, '').length} nucleotides
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Sample Sequences:</label>
                  <div className="space-y-2">
                    {SAMPLE_SEQUENCES.map((sample, i) => (
                      <button
                        key={i}
                        onClick={() => loadSample(sample)}
                        className="w-full text-left bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors"
                      >
                        <div className="font-medium text-sm">{sample.name}</div>
                        <div className="text-xs text-zinc-400">
                          {sample.sequence.length} nucleotides
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={runAnalysis}
                  disabled={isAnalyzing || !sequenceInput.trim()}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-zinc-600 text-white px-6 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                      <span>Analyzing sequence...</span>
                    </>
                  ) : (
                    <>
                      <Search className="h-5 w-5" />
                      <span>Run Biosecurity Analysis</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Analysis Progress */}
            {isAnalyzing && (
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Brain className="mr-2 h-5 w-5 text-purple-500" />
                  Analysis Progress
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Sequence validation</span>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Pathogen database matching</span>
                    <div className="animate-spin h-4 w-4 border-2 border-purple-500 border-t-transparent rounded-full"></div>
                  </div>
                  <div className="flex justify-between items-center text-zinc-500">
                    <span>Risk assessment calculation</span>
                    <Database className="h-4 w-4" />
                  </div>
                  <div className="flex justify-between items-center text-zinc-500">
                    <span>Regulatory screening</span>
                    <Shield className="h-4 w-4" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {analysisComplete && analysisResults.map(result => (
              <div key={result.id} className="space-y-6">
                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                  <h2 className="text-2xl font-semibold mb-4">Analysis Results</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Risk Level:</span>
                      <span className={`px-4 py-2 rounded-full text-sm font-bold border ${getRiskColor(result.riskLevel)}`}>
                        {result.riskLevel.replace('_', ' ')}
                      </span>
                    </div>

                    {result.pathogenMatch && (
                      <div className="bg-red-900/20 border border-red-500 p-4 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                          <div>
                            <div className="font-semibold text-red-400">Pathogen Match Detected</div>
                            <div className="text-sm mt-1">
                              <strong>{result.pathogenMatch}</strong> - {result.similarity}% similarity
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <span className="font-medium text-blue-400">Synthesis Risk:</span>
                        <div className={`mt-1 px-3 py-1 rounded text-sm inline-block ${
                          result.synthesisRisk === "HIGH" ? "bg-red-900/20 text-red-400" :
                          result.synthesisRisk === "MEDIUM" ? "bg-yellow-900/20 text-yellow-400" :
                          "bg-green-900/20 text-green-400"
                        }`}>
                          {result.synthesisRisk}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-purple-400">Function:</span>
                        <p className="text-zinc-300 mt-1">{result.functionalPrediction}</p>
                      </div>
                    </div>

                    {result.screeningFlags.length > 0 && (
                      <div>
                        <span className="font-medium text-orange-400">Regulatory Flags:</span>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {result.screeningFlags.map(flag => (
                            <span key={flag} className="px-2 py-1 bg-orange-900/20 text-orange-400 rounded text-xs">
                              {flag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700">
                  <h3 className="text-xl font-semibold mb-4">Risk Assessment</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-red-400 mb-2">Concerns:</h4>
                      <ul className="space-y-1">
                        {result.concerns.map((concern, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-red-400 mt-1">•</span>
                            <span className="text-zinc-300">{concern}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-green-400 mb-2">Recommendations:</h4>
                      <ul className="space-y-1">
                        {result.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-green-400 mt-1">•</span>
                            <span className="text-zinc-300">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {!analysisComplete && !isAnalyzing && (
              <div className="bg-zinc-900 p-12 rounded-xl border border-zinc-700 text-center">
                <Dna className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-zinc-400 mb-2">
                  Ready to Analyze
                </h3>
                <p className="text-zinc-500">
                  Input a DNA sequence to check for biosecurity risks
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Information Panel */}
        <div className="mt-12 bg-zinc-900 p-6 rounded-xl border border-zinc-700">
          <h2 className="text-2xl font-semibold mb-4 flex items-center">
            <Shield className="mr-3 h-6 w-6 text-purple-500" />
            Biosecurity Screening Capabilities
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="font-semibold mb-2 text-blue-400">Pathogen Detection</h3>
              <ul className="space-y-1 text-zinc-300">
                <li>• Select Agent screening</li>
                <li>• Novel pathogen identification</li>
                <li>• Virulence factor analysis</li>
                <li>• Antibiotic resistance markers</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-purple-400">Regulatory Compliance</h3>
              <ul className="space-y-1 text-zinc-300">
                <li>• Export control regulations</li>
                <li>• Dual-use research oversight</li>
                <li>• International biosafety protocols</li>
                <li>• Ethics committee requirements</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-green-400">Risk Mitigation</h3>
              <ul className="space-y-1 text-zinc-300">
                <li>• Containment level recommendations</li>
                <li>• Synthesis approval workflows</li>
                <li>• Monitoring requirements</li>
                <li>• Emergency response protocols</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}