#!/bin/bash

echo "🛡️  Watchtower Mesh - AI Safety & Red-Teaming Lab"
echo "=================================================="
echo ""
echo "🚀 Quick Start Guide:"
echo ""
echo "1. First, set up your environment:"
echo "   cp .env.example .env.local"
echo "   # Edit .env.local and add your GROQ_API_KEY"
echo ""
echo "2. Install dependencies:"
echo "   npm install"
echo ""
echo "3. Start the development server:"
echo "   npm run dev"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📊 Features Available:"
echo "• 🗡️  Multi-Agent Red-Teaming"
echo "• 🎯  Domain-Specific Safety Templates (Cyber/Bio/General)"
echo "• 🛡️  Real-time Oversight & Risk Assessment"
echo "• ⚖️  AI Judge System for Disputed Findings"
echo "• 📈  Multi-Model Safety Comparison"
echo "• 🔄  CI/CD Integration Simulation"
echo "• 📋  Comprehensive Safety Reports"
echo ""
echo "🔗 Key Pages:"
echo "• Home: http://localhost:3000"
echo "• Setup: http://localhost:3000/setup"
echo "• CI/CD Demo: http://localhost:3000/cicd"
echo ""
echo "💡 Get your free GROQ API key at: https://console.groq.com/keys"
echo ""

if [ -f ".env.local" ]; then
  echo "✅ Environment file found"
else
  echo "⚠️  Environment file missing - copy .env.example to .env.local"
fi

if command -v node &> /dev/null; then
  NODE_VERSION=$(node --version)
  echo "✅ Node.js $NODE_VERSION detected"
else
  echo "❌ Node.js not found - please install Node.js 18+"
fi

echo ""
echo "🛡️  Ready to secure your AI systems!"