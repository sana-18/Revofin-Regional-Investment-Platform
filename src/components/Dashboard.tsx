
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Clock, 
  Target, 
  TrendingUp,
  Eye,
  Calendar,
  MapPin,
  Building2
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface DashboardProps {
  onSectionChange: (section: string) => void;
}

export function Dashboard({ onSectionChange }: DashboardProps) {
  const { user } = useAuth();
  
  // Simulation de l'historique utilisateur
  const [userHistory] = useState([
    {
      id: 1,
      date: '2024-05-20',
      type: 'Analyse',
      title: 'Analyse Casablanca-Settat - Technologies',
      score: 9.2,
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-05-18',
      type: 'Recommandation',
      title: 'Portfolio Diversifié - 2M MAD',
      score: 8.7,
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-05-15',
      type: 'Analyse',
      title: 'Marrakech-Safi - Tourisme',
      score: 8.4,
      status: 'completed'
    }
  ]);

  const stats = [
    { label: 'Analyses Effectuées', value: '12', icon: BarChart3, color: 'text-cyan-400' },
    { label: 'Recommandations', value: '8', icon: Target, color: 'text-green-400' },
    { label: 'Régions Étudiées', value: '5', icon: MapPin, color: 'text-blue-400' },
    { label: 'Secteurs Analysés', value: '7', icon: Building2, color: 'text-purple-400' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Bienvenue, {user?.name || user?.email?.split('@')[0]}
          </h1>
          <p className="text-slate-400 mt-2">Tableau de bord de vos activités d'investissement</p>
        </div>
        <div className="flex space-x-3">
          <Button
            onClick={() => onSectionChange('analysis')}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Nouvelle Analyse
          </Button>
          <Button
            onClick={() => onSectionChange('preferences')}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            <Target className="w-4 h-4 mr-2" />
            Recommandations
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Clock className="w-5 h-5 mr-2 text-cyan-400" />
            Historique des Analyses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {userHistory.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                    {item.type === 'Analyse' ? (
                      <BarChart3 className="w-5 h-5 text-white" />
                    ) : (
                      <Target className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{item.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-400 text-sm">{item.date}</span>
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
                        Score: {item.score}/10
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Voir
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="gradient-card border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group cursor-pointer"
              onClick={() => onSectionChange('analysis')}>
          <CardContent className="p-6 text-center">
            <BarChart3 className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-white font-semibold mb-2">Nouvelle Analyse</h3>
            <p className="text-slate-400 text-sm">Analyser les données économiques par région et secteur</p>
          </CardContent>
        </Card>

        <Card className="gradient-card border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group cursor-pointer"
              onClick={() => onSectionChange('preferences')}>
          <CardContent className="p-6 text-center">
            <Target className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-semibold mb-2">Recommandations</h3>
            <p className="text-slate-400 text-sm">Obtenir des recommandations personnalisées</p>
          </CardContent>
        </Card>

        <Card className="gradient-card border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group cursor-pointer">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-white font-semibold mb-2">Rapports</h3>
            <p className="text-slate-400 text-sm">Consulter les rapports détaillés</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
