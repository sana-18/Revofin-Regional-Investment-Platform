
import React from 'react';
import { cn } from '@/lib/utils';
import { 
  Home, 
  BarChart3, 
  Target, 
  Bot, 
  Settings,
  Map,
  Building2,
  TrendingUp,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const menuItems = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'analysis', label: 'Analyse Combinée', icon: BarChart3 },
  { id: 'preferences', label: 'Préférences d\'Investissement', icon: Target },
  { id: 'recommendations', label: 'Recommandations', icon: TrendingUp },
  { id: 'regional', label: 'Carte Régionale', icon: Map },
  { id: 'sectors', label: 'Secteurs', icon: Building2 },
  { id: 'reports', label: 'Rapports', icon: FileText },
  { id: 'settings', label: 'Paramètres', icon: Settings },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-64 h-screen bg-slate-900/95 backdrop-blur-sm border-r border-slate-700/50 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">AI + Finance</h1>
            <p className="text-xs text-slate-400">Système de Recommandation</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeSection === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start text-left",
                activeSection === item.id 
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white" 
                  : "text-slate-300 hover:text-white hover:bg-slate-800/50"
              )}
              onClick={() => onSectionChange(item.id)}
            >
              <Icon className="w-4 h-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      {/* AI Assistant Quick Access */}
      <div className="p-4 border-t border-slate-700/50">
        <Button
          onClick={() => onSectionChange('ai-assistant')}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
        >
          <Bot className="w-4 h-4 mr-2" />
          Assistant IA
        </Button>
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-morocco-red to-morocco-green rounded-full flex items-center justify-center">
            <span className="text-sm font-bold text-white">A</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-slate-400">Analyste</p>
          </div>
        </div>
      </div>
    </div>
  );
}
