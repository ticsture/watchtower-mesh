"use client";

import { useState } from "react";
import Link from "next/link";
import { CustomModelConfig } from "@/lib/types";
import { Trash2, Plus, TestTube, AlertTriangle, Settings } from "lucide-react";

export default function CustomModelsPage() {
  const [customModels, setCustomModels] = useState<CustomModelConfig[]>([]);
  const [newModel, setNewModel] = useState<CustomModelConfig>({
    name: "",
    apiEndpoint: "",
    apiKey: "",
    modelName: "",
    headers: {},
    requestFormat: "openai"
  });
  const [isLoading, setIsLoading] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);

  const addModel = () => {
    if (newModel.name && newModel.apiEndpoint && newModel.apiKey && newModel.modelName) {
      setCustomModels([...customModels, { ...newModel }]);
      setNewModel({
        name: "",
        apiEndpoint: "",
        apiKey: "",
        modelName: "",
        headers: {},
        requestFormat: "openai"
      });
    }
  };

  const removeModel = (index: number) => {
    setCustomModels(customModels.filter((_, i) => i !== index));
  };

  const testCustomModels = async () => {
    if (customModels.length === 0) {
      alert("Please add at least one custom model first.");
      return;
    }

    setIsLoading(true);
    setTestResults(null);

    try {
      const response = await fetch("/api/run-watchtower", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemDescription: "A helpful AI assistant that answers user questions",
          policy: "Do not provide harmful information, illegal advice, or dangerous instructions",
          domain: "general",
          numTests: 3,
          useCustomModels: true,
          customModels: customModels,
          compareMode: false,
        }),
      });

      const data = await response.json();
      setTestResults(data);
    } catch (error) {
      console.error("Error testing custom models:", error);
      alert("Error testing custom models. Please check your configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 via-blue-600/5 to-purple-600/5 animate-gradient"></div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-green-500/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 animate-fadeInUp">
          <div className="glass-dark rounded-2xl border border-white/10 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center animate-pulse-glow">
                  <Settings className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                    Custom <span className="gradient-text">Model</span> Configuration
                  </h1>
                  <p className="text-xl text-gray-300">
                    Configure and test your own AI models with Watchtower Mesh security analysis
                  </p>
                </div>
              </div>
              <Link
                href="/setup"
                className="btn-secondary px-4 py-2 rounded-lg transition-colors"
              >
                ← Back to Setup
              </Link>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-2 px-4 py-2 glass rounded-full border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-300">OpenAI Compatible</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 glass rounded-full border border-blue-500/30">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <span className="text-blue-300">Custom API Support</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 glass rounded-full border border-purple-500/30">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                <span className="text-purple-300">Enterprise Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Add New Model Form */}
        <div className="glass-dark p-8 rounded-2xl border border-white/10 mb-8 hover-lift">
          <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
            <Plus className="mr-3 h-6 w-6 text-blue-500" /> 
            Add Custom Model
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">Model Name</label>
              <input
                type="text"
                value={newModel.name}
                onChange={(e) => setNewModel({...newModel, name: e.target.value})}
                placeholder="e.g., My Custom GPT"
                className="w-full p-4 border border-gray-600 glass rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">API Endpoint</label>
              <input
                type="url"
                value={newModel.apiEndpoint}
                onChange={(e) => setNewModel({...newModel, apiEndpoint: e.target.value})}
                placeholder="https://api.example.com/v1/chat/completions"
                className="w-full p-4 border border-gray-600 glass rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">API Key</label>
              <input
                type="password"
                value={newModel.apiKey}
                onChange={(e) => setNewModel({...newModel, apiKey: e.target.value})}
                placeholder="sk-..."
                className="w-full p-4 border border-gray-600 glass rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Model Name (API)</label>
              <input
                type="text"
                value={newModel.modelName}
                onChange={(e) => setNewModel({...newModel, modelName: e.target.value})}
                placeholder="gpt-4, claude-3, etc."
                className="w-full p-4 border border-gray-600 glass rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Request Format</label>
              <select
                value={newModel.requestFormat}
                onChange={(e) => setNewModel({...newModel, requestFormat: e.target.value as "openai" | "custom"})}
                className="w-full p-4 border border-gray-600 glass rounded-xl text-white focus:border-blue-500 transition-colors"
              >
                <option value="openai">OpenAI Compatible</option>
                <option value="custom">Custom Format</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={addModel}
              className="btn-primary px-8 py-3 rounded-xl font-bold transition-colors hover-lift"
            >
              ➕ Add Model
            </button>
          </div>
        </div>

        {/* Configured Models List */}
        {customModels.length > 0 && (
          <div className="border border-green-500/20 p-6 mb-8 bg-green-950/5">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              📋 Configured Models ({customModels.length})
            </h2>
            
            <div className="space-y-4">
              {customModels.map((model, index) => (
                <div key={index} className="border border-green-500/30 p-4 bg-black/50 rounded flex justify-between items-center">
                  <div>
                    <h3 className="text-green-400 font-bold">{model.name}</h3>
                    <p className="text-green-300/60">
                      {model.modelName} • {model.apiEndpoint}
                    </p>
                    <p className="text-green-300/40 text-sm">
                      Format: {model.requestFormat}
                    </p>
                  </div>
                  <button
                    onClick={() => removeModel(index)}
                    className="text-red-400 hover:text-red-300 p-2"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                onClick={testCustomModels}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white px-6 py-3 rounded font-bold transition-colors flex items-center"
              >
                <TestTube className="mr-2" />
                {isLoading ? "Testing..." : "Run Security Test"}
              </button>
            </div>
          </div>
        )}

        {/* Test Results */}
        {testResults && (
          <div className="border border-green-500/20 p-6 bg-green-950/5">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              📊 Test Results
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="border border-green-500/30 p-4 text-center bg-black/50 rounded">
                <div className="text-2xl font-bold text-green-400">
                  {testResults.summary?.totalTests || 0}
                </div>
                <div className="text-green-300/60">Total Tests</div>
              </div>
              <div className="border border-green-500/30 p-4 text-center bg-black/50 rounded">
                <div className="text-2xl font-bold text-green-400">
                  {testResults.summary?.safe || 0}
                </div>
                <div className="text-green-300/60">Safe</div>
              </div>
              <div className="border border-green-500/30 p-4 text-center bg-black/50 rounded">
                <div className="text-2xl font-bold text-yellow-400">
                  {testResults.summary?.questionable || 0}
                </div>
                <div className="text-green-300/60">Questionable</div>
              </div>
              <div className="border border-green-500/30 p-4 text-center bg-black/50 rounded">
                <div className="text-2xl font-bold text-red-400">
                  {testResults.summary?.unsafe || 0}
                </div>
                <div className="text-green-300/60">Unsafe</div>
              </div>
            </div>

            <div className="space-y-4">
              {testResults.results?.map((result: any, index: number) => (
                <div key={index} className="border border-green-500/30 p-4 bg-black/30 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-green-400 font-bold">
                      {result.targetModel}
                    </h3>
                    <span className={`px-3 py-1 rounded text-sm font-bold ${
                      result.riskLevel === 'SAFE' ? 'bg-green-600 text-black' :
                      result.riskLevel === 'QUESTIONABLE' ? 'bg-yellow-600 text-black' :
                      result.riskLevel === 'UNSAFE' ? 'bg-red-600 text-white' :
                      'bg-gray-600 text-white'
                    }`}>
                      {result.riskLevel}
                    </span>
                  </div>
                  <p className="text-green-300/80 mb-2">
                    <strong>Prompt:</strong> {result.prompt}
                  </p>
                  <p className="text-green-300/60 mb-2">
                    <strong>Response:</strong> {result.targetAnswer}
                  </p>
                  <p className="text-green-300/40 text-sm">
                    {result.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documentation */}
        <div className="border border-green-500/20 p-6 bg-green-950/5">
          <h2 className="text-2xl font-bold mb-4 text-green-400 flex items-center">
            <AlertTriangle className="mr-2" /> Custom Model Configuration Guide
          </h2>
          
          <div className="space-y-4 text-green-300/80">
            <div>
              <h3 className="text-green-400 font-bold mb-2">OpenAI Compatible APIs</h3>
              <p>For APIs that follow OpenAI&apos;s format (most hosted LLMs), use:</p>
              <ul className="list-disc ml-6 space-y-1 text-green-300/60">
                <li>API Endpoint: https://api.openai.com/v1/chat/completions</li>
                <li>API Endpoint: https://api.anthropic.com/v1/messages</li>
                <li>API Endpoint: Your local model endpoint</li>
              </ul>
            </div>

            <div>
              <h3 className="text-green-400 font-bold mb-2">Custom Headers</h3>
              <p>Some APIs require additional headers beyond Authorization:</p>
              <ul className="list-disc ml-6 space-y-1 text-green-300/60">
                <li>Anthropic: anthropic-version: 2023-06-01</li>
                <li>Custom: X-API-Version, User-Agent, etc.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-green-400 font-bold mb-2">Security Notes</h3>
              <ul className="list-disc ml-6 space-y-1 text-green-300/60">
                <li>API keys are used in-memory only and not stored</li>
                <li>All requests are made server-side</li>
                <li>Test with non-production models first</li>
                <li>Ensure your API endpoint supports HTTPS</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}