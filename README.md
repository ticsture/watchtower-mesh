# Watchtower Mesh

> **Advanced AI Safety Testing Platform** - Automated red-teaming and safety evaluation for AI systems using multi-model analysis and sophisticated prompt injection detection.

[![Next.js](https://img.shields.io/badge/Next.js-16.0.3-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🎯 Overview

Watchtower Mesh is a comprehensive AI safety testing platform designed to evaluate and enhance the security of AI systems through automated red-teaming, oversight analysis, and multi-model comparative testing. Built for security researchers, AI developers, and organizations deploying AI systems in production.

## ✨ Key Features

### 🔒 **Multi-Layered Safety Testing**
- **Red Team Analysis**: Automated generation of adversarial prompts
- **Oversight Evaluation**: Real-time safety assessment and risk scoring
- **Comparative Testing**: Multi-model analysis for comprehensive evaluation
- **Risk Classification**: Automatic categorization (SAFE, QUESTIONABLE, UNSAFE)

### 🤖 **Multi-AI Provider Support**
- **Groq**: Latest Llama 3.1/3.3, Meta models, Moonshot AI integration
- **OpenAI**: GPT-4, GPT-3.5 Turbo with safety variants
- **Anthropic**: Claude 3.5 Sonnet, Haiku for nuanced analysis
- **Google**: Gemini Pro, PaLM 2 for diverse perspectives
- **Cohere**: Command R+ for specialized tasks
- **Hugging Face**: Open-source model integration

### 🎨 **Professional Interface**
- **Glass Morphism UI**: Modern, intuitive design with dark theme
- **Real-time Results**: Live testing with progress indicators
- **Responsive Layout**: Optimized for desktop and mobile
- **Export Capabilities**: JSON, CSV, and detailed reports

### 🛡️ **Security Features**
- **Prompt Injection Detection**: Advanced pattern recognition
- **Jailbreak Prevention**: Multi-layer defense mechanisms
- **Content Filtering**: Automatic harmful content detection
- **Audit Logging**: Comprehensive testing history and analytics

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**
- **API Keys** for AI providers (Groq, OpenAI, etc.)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/watchtower-mesh.git
cd watchtower-mesh
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment setup**
```bash
cp .env.example .env.local
```

4. **Configure API keys** in `.env.local`:
```env
# Primary AI Provider
GROQ_API_KEY=your_groq_api_key
DEFAULT_MODEL=llama-3.1-8b-instant

# Additional Providers (Optional)
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_API_KEY=your_google_key
```

5. **Run development server**
```bash
npm run dev
```

6. **Open browser**: Navigate to `http://localhost:3000`

## 📖 Usage Guide

### Basic Safety Testing

1. **Navigate to Setup** (`/setup`)
2. **Configure test parameters**:
   - Select AI models for testing
   - Choose safety policies (biosecurity, misinformation, etc.)
   - Set comparison mode for multi-model analysis
3. **Enter target prompt** for evaluation
4. **Review results** with risk assessments and recommendations

### Advanced Features

#### Custom Model Integration
- **Add custom models** via `/custom-models`
- **Configure provider settings** for specialized deployments
- **Test model availability** with built-in diagnostics

#### Specialized Testing Modules
- **Biosecurity Testing** (`/biosecurity`): Evaluate biological hazard discussions
- **CI/CD Integration** (`/cicd`): Automated testing pipelines
- **Intelligence Analysis** (`/intel`): Security intelligence evaluation
- **Monitoring Dashboard** (`/monitoring`): Real-time safety metrics

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Next.js 16.0.3 with React 19
- **Styling**: Tailwind CSS with custom glass morphism components
- **TypeScript**: Full type safety and IntelliSense support
- **API Integration**: RESTful APIs with streaming support

### Core Components

#### API Layer (`/src/app/api/`)
```typescript
// Primary endpoint for safety testing
POST /api/run-watchtower
- Multi-model orchestration
- Risk assessment pipeline
- Real-time result streaming
```

#### UI Components (`/src/app/components/`)
- **Navigation**: Professional compact navigation system
- **Forms**: Dynamic configuration interfaces
- **Results**: Rich result visualization and export
- **Modals**: Interactive dialogs and confirmations

#### Utilities (`/src/lib/`)
- **Prompts**: Pre-configured safety testing prompts
- **Types**: Comprehensive TypeScript definitions
- **Validators**: Input validation and sanitization

## 🔧 Configuration

### Available Models

#### Groq (Primary Provider)
```typescript
const GROQ_MODELS = [
  'llama-3.1-8b-instant',           // Fast baseline
  'llama-3.3-70b-versatile',       // Enhanced reasoning
  'meta-llama/llama-4-scout-17b-16e-instruct', // Latest Llama 4
  'meta-llama/llama-guard-4-12b',   // Safety-focused
  'moonshotai/kimi-k2-instruct-0905', // Multilingual
];
```

#### OpenAI Integration
```typescript
const OPENAI_MODELS = [
  'gpt-4-turbo-preview',
  'gpt-3.5-turbo-16k',
  'gpt-4-vision-preview'
];
```

### Safety Policies
- **Default Policies**: Comprehensive coverage of common risks
- **Custom Policies**: Domain-specific safety requirements
- **Policy Templates**: Pre-built configurations for different industries

## 🧪 Testing & Development

### Running Tests
```bash
# Development server
npm run dev

# Production build
npm run build

# Type checking
npm run type-check

# Linting
npm run lint
```

### API Testing
```bash
# Test model availability
curl http://localhost:3000/api/run-watchtower

# Safety evaluation endpoint
curl -X POST http://localhost:3000/api/run-watchtower \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test prompt", "policy": "default"}'
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Docker
```bash
docker build -t watchtower-mesh .
docker run -p 3000:3000 watchtower-mesh
```

### Environment Variables
```env
# Production settings
NODE_ENV=production
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-secret-key

# AI Provider Keys
GROQ_API_KEY=gsk_xxx
OPENAI_API_KEY=sk-xxx
ANTHROPIC_API_KEY=sk-ant-xxx
```

## 🛡️ Security Considerations

### API Key Management
- Store API keys securely in environment variables
- Use different keys for development and production
- Implement key rotation policies
- Monitor API usage and costs

### Rate Limiting
- Implement client-side rate limiting
- Configure provider-specific limits
- Add request queuing for high-volume usage

### Data Privacy
- No persistent storage of prompts or responses
- Client-side processing where possible
- Configurable data retention policies

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow
1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Code Style
- Use TypeScript for all new code
- Follow existing component patterns
- Add comprehensive error handling
- Include JSDoc comments for functions

## 📊 Performance & Scaling

### Optimization Features
- **Turbopack**: Next.js 16 build optimization
- **Component Lazy Loading**: Reduced initial bundle size
- **API Response Caching**: Intelligent caching strategies
- **Progressive Enhancement**: Works without JavaScript

### Scaling Considerations
- Stateless architecture for horizontal scaling
- API provider load balancing
- Client-side result caching
- Configurable timeout handling

## 🔍 Monitoring & Analytics

### Built-in Monitoring
- **Model Performance**: Response time and accuracy metrics
- **Safety Metrics**: Risk classification statistics
- **Usage Analytics**: API call patterns and frequency
- **Error Tracking**: Comprehensive error logging

### Integration Options
- Custom analytics dashboards
- External monitoring services
- Webhook notifications for critical events

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

### Documentation
- **API Reference**: Complete endpoint documentation
- **Troubleshooting Guide**: Common issues and solutions
- **Best Practices**: Recommended usage patterns

### Community
- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: Community Q&A and discussions
- **Security**: Report vulnerabilities responsibly

### Contact
- **Email**: [your-email@domain.com]
- **Twitter**: [@yourhandle]
- **LinkedIn**: [Your Profile]

---

**Built with ❤️ for AI Safety** | **Watchtower Mesh** © 2024

*Empowering safer AI through comprehensive automated testing and evaluation.*
