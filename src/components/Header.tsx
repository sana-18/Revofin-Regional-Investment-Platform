
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Home,
  BarChart3,
  Target,
  Settings,
  Bot,
  Mic,
  Upload,
  TrendingUp
} from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Header({ activeSection, onSectionChange }: HeaderProps) {
  const navigationItems = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'analysis', label: 'Analyse Combinée', icon: BarChart3 },
    { id: 'preferences', label: 'Préférences d\'Investissement', icon: Settings },
    { id: 'recommendations', label: 'Recommandations', icon: Target },
  ];

  return (
    <header className="w-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                MIC
              </h1>
              <p className="text-xs text-slate-400">Investment Platform</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                  onClick={() => onSectionChange(item.id)}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Button>
              );
            })}
          </nav>

          {/* AI Assistant Section */}
          <div className="flex items-center space-x-3">
            <div className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <Bot className="w-4 h-4 text-green-400" />
              <span className="text-sm text-slate-300">Assistant IA</span>
              <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
                ML
              </Badge>
            </div>
            
            {/* AI Tools */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500"
                onClick={() => onSectionChange('ai-assistant')}
              >
                <Mic className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500"
                onClick={() => onSectionChange('ai-assistant')}
              >
                <Upload className="w-4 h-4" />
              </Button>
              <Button
                variant="default"
                size="sm"
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                onClick={() => onSectionChange('ai-assistant')}
              >
                <Bot className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Assistant</span>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-slate-300"
            onClick={() => {
              // Toggle mobile menu logic can be added here
            }}
          >
            <BarChart3 className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-slate-700/50">
          <div className="flex overflow-x-auto py-3 space-x-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400'
                      : 'text-slate-300'
                  }`}
                  onClick={() => onSectionChange(item.id)}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
