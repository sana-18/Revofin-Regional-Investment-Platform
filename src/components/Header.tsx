
import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  BarChart3, 
  Target, 
  Bot, 
  Mic,
  Upload,
  Volume2
} from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navItems = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'analysis', label: 'Analyse Combinée', icon: BarChart3 },
  { id: 'preferences', label: 'Préférences d\'Investissement', icon: Target },
  { id: 'recommendations', label: 'Recommandations', icon: Target },
];

export function Header({ activeSection, onSectionChange }: HeaderProps) {
  return (
    <header className="w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">MIC</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Morocco Investment Center</h1>
              <p className="text-xs text-slate-400">Système de Recommandation IA</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "ghost"}
                  className={`
                    px-4 py-2 text-sm font-medium transition-all duration-200
                    ${activeSection === item.id 
                      ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg" 
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    }
                  `}
                  onClick={() => onSectionChange(item.id)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* AI Assistant Section */}
          <div className="flex items-center space-x-3">
            {/* AI Assistant with Audio & Upload */}
            <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/30">
              <Button
                variant="ghost"
                size="sm"
                className="text-green-400 hover:text-green-300 hover:bg-green-500/20 p-2"
                onClick={() => onSectionChange('ai-assistant')}
              >
                <Bot className="w-4 h-4" />
              </Button>
              <div className="w-px h-6 bg-green-500/30"></div>
              <Button
                variant="ghost"
                size="sm"
                className="text-green-400 hover:text-green-300 hover:bg-green-500/20 p-2"
                title="Assistant Audio"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-green-400 hover:text-green-300 hover:bg-green-500/20 p-2"
                title="Upload Documents"
              >
                <Upload className="w-4 h-4" />
              </Button>
            </div>

            {/* User Avatar */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-morocco-red to-morocco-green rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">A</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex flex-wrap gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                size="sm"
                className={`
                  ${activeSection === item.id 
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white" 
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }
                `}
                onClick={() => onSectionChange(item.id)}
              >
                <Icon className="w-4 h-4 mr-2" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
