
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  MapPin,
  Building2,
  Users,
  DollarSign,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface HomePageProps {
  onSectionChange: (section: string) => void;
}

export function HomePage({ onSectionChange }: HomePageProps) {
  const quickStats = [
    { label: 'Régions Analysées', value: '12', icon: MapPin, color: 'text-cyan-400' },
    { label: 'Secteurs Couverts', value: '15+', icon: Building2, color: 'text-green-400' },
    { label: 'Indicateurs', value: '50+', icon: BarChart3, color: 'text-blue-400' },
    { label: 'Recommandations', value: '100%', icon: Target, color: 'text-purple-400' },
  ];

  const features = [
    {
      title: 'Analyse Combinée',
      description: 'Analyse régionale et sectorielle intégrée avec visualisations interactives',
      icon: BarChart3,
      color: 'from-cyan-500 to-blue-500',
      action: () => onSectionChange('analysis')
    },
    {
      title: 'Recommandations IA',
      description: 'Recommandations personnalisées basées sur vos préférences d\'investissement',
      icon: Target,
      color: 'from-green-500 to-emerald-500',
      action: () => onSectionChange('preferences')
    },
    {
      title: 'Assistant Intelligent',
      description: 'Assistant IA pour expliquer les analyses et recommandations',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500',
      action: () => onSectionChange('ai-assistant')
    }
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            AI + Finance
          </h1>
        </div>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Système de Recommandation d'Investissements Régionaux - Maroc
        </p>
        <p className="text-slate-400 max-w-3xl mx-auto">
          Utilisation de l'intelligence artificielle pour analyser, comparer et recommander des 
          opportunités d'investissement par secteur et par région.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="gradient-card border-slate-700/50 hover:border-slate-600/50 transition-all duration-300">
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

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="gradient-card border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group cursor-pointer"
                  onClick={feature.action}>
              <CardHeader>
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 mb-4">{feature.description}</p>
                <Button 
                  variant="ghost" 
                  className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    feature.action();
                  }}
                >
                  Explorer <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* How it Works */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white text-center text-2xl">Comment ça fonctionne</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">1. Collecte de données</h3>
              <p className="text-slate-400">
                Données économiques organisées - flux de chiffrage, termes d'évaluation, offres 
                d'emploi et d'investissement.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">2. Analyse de prédilection</h3>
              <p className="text-slate-400">
                Analyse les indicateurs entre secteurs et régions par fonctions des indicateurs clés 
                et les tendances économiques.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">3. Recommandations</h3>
              <p className="text-slate-400">
                IA détecter les recommandations d'investissement en fonction des données disponible 
                et les tendances des régions.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <div className="text-center space-y-6 py-8">
        <h2 className="text-2xl font-bold text-white">Prêt à commencer?</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Explorez les données économiques du Maroc et découvrez les meilleures opportunités d'investissement
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            onClick={() => onSectionChange('analysis')}
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            Voir l'Analyse
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800"
            onClick={() => onSectionChange('preferences')}
          >
            <Target className="w-5 h-5 mr-2" />
            Définir Préférences
          </Button>
        </div>
      </div>
    </div>
  );
}
