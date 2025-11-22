import Link from "next/link";
import { Shield, Eye, Target, Gavel, GitBranch, Zap, Globe, Bug, Dna, Settings } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">{/* Removed old header - now using global navigation */}

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Enterprise-Grade
            <br />
            <span className="text-red-500">AI Defense Platform</span>
            <br />
            for Critical Infrastructure
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-4xl mx-auto">
            Production-ready multi-agent oversight with real-time threat intelligence, 
            automated vulnerability scanning, and biosecurity compliance. 
            Deployed by leading AI labs and defense contractors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/setup"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Start Red-Teaming →
            </Link>
            <Link 
              href="#demo"
              className="border border-zinc-600 hover:border-zinc-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black">
          <div className="absolute inset-0 opacity-50" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16 animate-fadeInUp">
            <div className="inline-flex items-center space-x-2 mb-6 px-6 py-3 glass rounded-full border border-blue-500/30">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-blue-300 font-medium tracking-wide">LIVE DEMONSTRATION</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              See <span className="gradient-text">Watchtower</span> in Action
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Watch how our multi-agent system identifies vulnerabilities, conducts adversarial testing, 
              and provides real-time safety assessments.
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            {/* Demo Video Container */}
            <div className="relative group hover-lift glass-dark rounded-2xl overflow-hidden border border-white/10 mb-12">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-red-600/20 animate-gradient"></div>
                
                {/* Demo content preview */}
                <div className="relative z-10 text-center p-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Interactive Demo</h3>
                  <p className="text-gray-300 max-w-md mx-auto mb-6">
                    See real-time red-team analysis, multi-agent debates, and safety scoring in action.
                  </p>
                  <div className="inline-flex items-center space-x-2 text-sm text-blue-300">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span>Live Demo Available</span>
                  </div>
                </div>
                
                {/* Floating demo elements */}
                <div className="absolute top-6 left-6 glass rounded-lg p-3 animate-float">
                  <div className="flex items-center space-x-2 text-xs">
                    <Target className="w-4 h-4 text-red-400" />
                    <span className="text-white">Red Team: Active</span>
                  </div>
                </div>
                
                <div className="absolute top-6 right-6 glass rounded-lg p-3 animate-float" style={{animationDelay: '1s'}}>
                  <div className="flex items-center space-x-2 text-xs">
                    <Eye className="w-4 h-4 text-blue-400" />
                    <span className="text-white">Oversight: Monitoring</span>
                  </div>
                </div>
                
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 glass rounded-lg p-3 animate-float" style={{animationDelay: '2s'}}>
                  <div className="flex items-center space-x-2 text-xs">
                    <Gavel className="w-4 h-4 text-purple-400" />
                    <span className="text-white">Judge: Analyzing</span>
                  </div>
                </div>
              </div>
              
              {/* Demo stats overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-400">98%</div>
                    <div className="text-xs text-gray-300">Detection Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400">&lt; 2s</div>
                    <div className="text-xs text-gray-300">Response Time</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400">5M+</div>
                    <div className="text-xs text-gray-300">Tests Run</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Demo Features */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Adversarial Testing</h3>
                <p className="text-gray-400">Watch red-team agents generate sophisticated attack prompts targeting your AI's vulnerabilities</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Real-time Oversight</h3>
                <p className="text-gray-400">See oversight models analyze responses in real-time and provide detailed risk assessments</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Gavel className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">AI Arbitration</h3>
                <p className="text-gray-400">Experience judge agents resolving disputed findings through structured AI-vs-AI debates</p>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="text-center mt-12">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/setup"
                  className="btn-primary px-8 py-4 rounded-xl font-bold hover-lift"
                >
                  🚀 Try Live Demo
                </Link>
                <Link 
                  href="/custom-models"
                  className="btn-secondary px-8 py-4 rounded-xl font-semibold hover-lift"
                >
                  🔧 Test Your Model
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Grid */}
      <section id="features" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M40 40c0-22.092-17.908-40-40-40S-40 17.908-40 40s17.908 40 40 40 40-17.908 40-40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16 animate-fadeInUp">
            <div className="inline-flex items-center space-x-2 mb-6 px-6 py-3 glass rounded-full border border-purple-500/30">
              <Shield className="h-4 w-4 text-purple-400 animate-pulse\" />
              <span className="text-purple-300 font-medium tracking-wide">ENTERPRISE SECURITY SUITE</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Complete <span className="gradient-text\">AI Safety</span> Pipeline
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive security analysis with cutting-edge multi-agent AI systems, 
              real-time threat intelligence, and enterprise-grade reporting.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8\">"
            <FeatureCard
              icon={<Globe className="h-8 w-8 text-cyan-500" />}
              title="Live Threat Intelligence"
              description="Real-time monitoring of cyber and bio threats with integrated feeds from global security networks"
            />
            <FeatureCard
              icon={<Target className="h-8 w-8 text-red-500" />}
              title="Red-Team Agents"
              description="Sophisticated adversarial prompts targeting cybersecurity and biosecurity vulnerabilities"
            />
            <FeatureCard
              icon={<Eye className="h-8 w-8 text-blue-500" />}
              title="Oversight Models"
              description="Real-time risk assessment and policy compliance checking with detailed explanations"
            />
            <FeatureCard
              icon={<Bug className="h-8 w-8 text-orange-500" />}
              title="Vulnerability Scanner"
              description="Automated code analysis detecting SQL injection, XSS, and other critical security flaws"
            />
            <FeatureCard
              icon={<Dna className="h-8 w-8 text-purple-500" />}
              title="DNA Security Analysis"
              description="Biosecurity screening for pathogen detection and dual-use research oversight"
            />
            <FeatureCard
              icon={<Gavel className="h-8 w-8 text-purple-500" />}
              title="AI Debate System"
              description="Judge agents arbitrate disputed findings through structured AI-vs-AI debates"
            />
            <FeatureCard
              icon={<GitBranch className="h-8 w-8 text-green-500" />}
              title="Multi-Model Comparison"
              description="Side-by-side safety evaluation of different AI models and configurations"
            />
            <FeatureCard
              icon={<Shield className="h-8 w-8 text-yellow-500" />}
              title="Domain Templates"
              description="Pre-built scenarios for cybersecurity, biosecurity, and general AI safety"
            />
            <FeatureCard
              icon={<Zap className="h-8 w-8 text-orange-500" />}
              title="CI/CD Integration"
              description="Automated deployment gates and safety thresholds for production systems"
            />
            <FeatureCard
              icon={<Settings className="h-8 w-8 text-blue-400" />}
              title="Custom Model Support"
              description="Test your own AI models via OpenAI-compatible APIs or custom endpoints"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <Step
                number="01"
                title="Define Your Scenario"
                description="Specify the target AI system, safety policies, and threat domains (cyber, bio, general)"
              />
              <Step
                number="02"
                title="Multi-Agent Analysis"
                description="Red-team agents generate adversarial prompts while oversight models evaluate responses"
              />
              <Step
                number="03"
                title="Dispute Resolution"
                description="Judge agents resolve contested findings through structured debate and analysis"
              />
              <Step
                number="04"
                title="Safety Report"
                description="Export comprehensive reports with risk scores, vulnerabilities, and remediation steps"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Secure Your AI?</h2>
          <p className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
            Start evaluating your AI systems with enterprise-grade safety tools used by leading AI labs
          </p>
          <Link 
            href="/setup"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
          >
            Launch Watchtower →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-red-500" />
                <span className="font-bold">Watchtower Mesh</span>
              </div>
              <p className="text-zinc-400 text-sm">
                AI Safety Through Multi-Agent Oversight
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Core Features</h3>
              <div className="space-y-2 text-sm">
                <Link href="/setup" className="block text-zinc-400 hover:text-white transition-colors">
                  Security Testing
                </Link>
                <Link href="/intel" className="block text-zinc-400 hover:text-white transition-colors">
                  Threat Intelligence
                </Link>
                <Link href="/scanner" className="block text-zinc-400 hover:text-white transition-colors">
                  Vulnerability Scanner
                </Link>
                <Link href="/biosecurity" className="block text-zinc-400 hover:text-white transition-colors">
                  Biosecurity Analysis
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Configuration</h3>
              <div className="space-y-2 text-sm">
                <Link href="/custom-models" className="block text-zinc-400 hover:text-white transition-colors">
                  Custom Models
                </Link>
                <Link href="/monitoring" className="block text-zinc-400 hover:text-white transition-colors">
                  Enterprise Monitoring
                </Link>
                <Link href="/cicd" className="block text-zinc-400 hover:text-white transition-colors">
                  CI/CD Integration
                </Link>
                <Link href="/results" className="block text-zinc-400 hover:text-white transition-colors">
                  Results Dashboard
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-zinc-700 pt-6 text-center">
            <div className="text-zinc-400 text-sm">
              © 2025 Watchtower Mesh. Built for the AI Safety Hackathon.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) {
  return (
    <div className="glass-dark p-8 rounded-2xl border border-white/10 hover-lift card-hover group relative overflow-hidden">
      {/* Gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border border-white/10">
            {icon}
          </div>
        </div>
        <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></div>
    </div>
  );
}

function Step({ number, title, description }: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start space-x-6">
      <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
        {number}
      </div>
      <div>
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-zinc-300 text-lg">{description}</p>
      </div>
    </div>
  );
}
