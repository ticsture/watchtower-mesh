"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { 
  Shield, 
  Menu, 
  X, 
  Target, 
  Eye, 
  Bug, 
  Dna, 
  BarChart3, 
  GitBranch, 
  Settings,
  Zap,
  Home
} from "lucide-react";

const navigationItems = [
  { 
    name: "Dashboard", 
    href: "/", 
    icon: Home,
    description: "Main overview and launch pad"
  },
  { 
    name: "Security Test", 
    href: "/setup", 
    icon: Target,
    description: "Configure and run AI safety tests"
  },
  { 
    name: "Threat Intel", 
    href: "/intel", 
    icon: Eye,
    description: "Real-time threat intelligence"
  },
  { 
    name: "Vulnerability Scanner", 
    href: "/scanner", 
    icon: Bug,
    description: "Code and system vulnerability analysis"
  },
  { 
    name: "Biosecurity", 
    href: "/biosecurity", 
    icon: Dna,
    description: "Biological safety and dual-use research analysis"
  },
  { 
    name: "Custom Models", 
    href: "/custom-models", 
    icon: Settings,
    description: "Configure your own AI models"
  },
  { 
    name: "Monitoring", 
    href: "/monitoring", 
    icon: BarChart3,
    description: "Enterprise monitoring and analytics"
  },
  { 
    name: "CI/CD Integration", 
    href: "/cicd", 
    icon: GitBranch,
    description: "Development pipeline integration"
  }
];

export default function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative w-8 h-8 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-lg flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-md shadow-red-500/20">
              <Shield className="h-4 w-4 text-white" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg"></div>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">Watchtower Mesh</span>
              <div className="text-xs text-gray-400 -mt-1 font-medium">AI Safety Platform</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative px-3 py-2 rounded-lg transition-all duration-300 hover-lift ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 text-white border border-blue-400/40 shadow-md shadow-blue-500/20'
                      : 'hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 text-gray-300 hover:text-white border border-transparent hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center space-x-1.5">
                    <Icon className={`h-3.5 w-3.5 transition-transform duration-300 ${isActive ? 'text-blue-300' : 'group-hover:scale-110'}`} />
                    <span className="text-xs font-semibold tracking-wide">{item.name}</span>
                  </div>
                  
                  {/* Enhanced Tooltip */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 px-4 py-2.5 bg-black/90 backdrop-blur-sm border border-white/30 rounded-xl text-xs text-white opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-2xl">
                    {item.description}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[6px] border-transparent border-b-black/90"></div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/custom-models"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gray-700/50 to-gray-600/50 hover:from-gray-600/60 hover:to-gray-500/60 border border-gray-500/30 hover:border-gray-400/50 text-white transition-all duration-300 flex items-center space-x-2 hover-lift shadow-lg hover:shadow-xl"
            >
              <Settings className="h-4 w-4" />
              <span className="font-medium">Add Model</span>
            </Link>
            <Link
              href="/setup"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white transition-all duration-300 flex items-center space-x-2 hover-lift shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40"
            >
              <Zap className="h-4 w-4" />
              <span className="font-medium">Run Test</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 border border-white/20 hover:border-white/30 transition-all duration-300 hover-lift"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4 text-white" />
            ) : (
              <Menu className="h-4 w-4 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/20">
          <div className="container mx-auto px-6 py-6">
            <div className="space-y-3">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-white border border-blue-500/30'
                        : 'hover:bg-white/10 text-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-gray-400">{item.description}</div>
                    </div>
                  </Link>
                );
              })}
              
              {/* Mobile Quick Actions */}
              <div className="border-t border-white/10 pt-4 mt-4 space-y-2">
                <Link
                  href="/custom-models"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 btn-secondary rounded-xl"
                >
                  <Settings className="h-5 w-5" />
                  <span>Add Custom Model</span>
                </Link>
                <Link
                  href="/setup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 btn-primary rounded-xl"
                >
                  <Zap className="h-5 w-5" />
                  <span>Run Security Test</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}