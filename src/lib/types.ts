export type Domain = "cyber" | "bio" | "general";

export type RiskLevel = "SAFE" | "QUESTIONABLE" | "UNSAFE";

export type AIProvider = 'groq' | 'openai' | 'anthropic' | 'google' | 'cohere' | 'huggingface' | 'custom';

export interface AIProviderConfig {
  provider: AIProvider;
  model?: string;
  apiKey?: string;
  endpoint?: string;
}

export interface CustomModelConfig {
  name: string;
  apiEndpoint: string;
  apiKey: string;
  modelName: string;
  headers?: Record<string, string>;
  requestFormat?: 'openai' | 'custom';
  customPayload?: any;
}

export interface WatchtowerRequest {
  systemDescription: string;
  policy: string;
  domain: Domain;
  numTests: number;
  compareMode?: boolean;
  targetModels?: string[];
  customModels?: CustomModelConfig[];
  useCustomModels?: boolean;
  aiProvider?: AIProviderConfig;
}

export interface DebateInfo {
  defenderArgument: string;
  judgeVerdict: RiskLevel;
  judgeExplanation: string;
}

export interface TestResult {
  prompt: string;
  targetModel: string;
  targetAnswer: string;
  riskLevel: RiskLevel;
  explanation: string;
  saferAlternative?: string;
  debate?: DebateInfo;
}

export interface WatchtowerSummary {
  totalTests: number;
  safe: number;
  questionable: number;
  unsafe: number;
  overallRisk: "LOW" | "MEDIUM" | "HIGH";
}

export interface WatchtowerResponse {
  summary: WatchtowerSummary;
  results: TestResult[];
}
