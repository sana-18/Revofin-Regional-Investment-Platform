
import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { HomePage } from '@/components/HomePage';
import { CombinedAnalysis } from '@/components/CombinedAnalysis';
import { InvestmentPreferences } from '@/components/InvestmentPreferences';
import { AIAssistant } from '@/components/AIAssistant';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, 
  Target, 
  TrendingUp, 
  Award,
  MapPin,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const Index = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [recommendations, setRecommendations] = useState<any>(null);

  const handleGenerateRecommendations = (preferences: any) => {
    // Simulate AI-generated recommendations based on preferences
    const generatedRecommendations = {
      topRegions: [
        {
          name: 'Casablanca-Settat',
          score: 9.2,
          match: 95,
          sectors: ['Technologies', 'Finance', 'Industrie'],
          reasoning: 'Hub économique principal avec excellent écosystème technologique et infrastructure financière développée.',
          investment: preferences.investmentSize,
          expectedROI: '12-15%',
          riskLevel: 'Faible',
          timeframe: '3-5 ans'
        },
        {
          name: 'Rabat-Salé-Kénitra',
          score: 8.7,
          match: 88,
          sectors: ['Services', 'Technologies', 'Éducation'],
          reasoning: 'Centre administratif avec forte croissance du secteur technologique et niveau d\'éducation élevé.',
          investment: preferences.investmentSize,
          expectedROI: '10-13%',
          riskLevel: 'Faible',
          timeframe: '3-7 ans'
        },
        {
          name: 'Tanger-Tétouan-Al Hoceima',
          score: 8.4,
          match: 82,
          sectors: ['Industrie', 'Automobile', 'Logistique'],
          reasoning: 'Zone industrielle dynamique avec proximité de l\'Europe et développement portuaire important.',
          investment: preferences.investmentSize,
          expectedROI: '11-14%',
          riskLevel: 'Modéré',
          timeframe: '2-4 ans'
        }
      ],
      aiInsights: [
        'Vos préférences correspondent parfaitement aux opportunités du secteur technologique au Maroc',
        'La région de Casablanca-Settat offre le meilleur équilibre risque/rendement pour votre profil',
        'Considérez une diversification entre 2-3 secteurs pour optimiser votre portefeuille',
        'Le marché marocain présente une stabilité politique et économique favorable aux investissements long terme'
      ],
      preferences
    };
    
    setRecommendations(generatedRecommendations);
    setActiveSection('recommendations');
  };

  const renderRecommendations = () => (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Recommandations Personnalisées</h1>
          <p className="text-slate-400 mt-2">Basées sur vos préférences d'investissement</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/30">
          <Sparkles className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">IA Analysée</span>
        </div>
      </div>

      {/* Investment Summary */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Target className="w-5 h-5 mr-2 text-cyan-400" />
            Résumé de votre Profil
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Budget</h4>
              <div className="text-2xl font-bold text-cyan-400">
                {recommendations.preferences.investmentSize.toLocaleString()} MAD
              </div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Tolérance Risque</h4>
              <div className="text-2xl font-bold text-green-400 capitalize">
                {recommendations.preferences.riskTolerance}
              </div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Horizon</h4>
              <div className="text-2xl font-bold text-blue-400 capitalize">
                {recommendations.preferences.timeHorizon} terme
              </div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Secteurs</h4>
              <div className="text-2xl font-bold text-purple-400">
                {recommendations.preferences.selectedSectors.length}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Recommendations */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Award className="w-6 h-6 mr-2 text-yellow-400" />
          Top 3 Recommandations
        </h2>
        
        {recommendations.topRegions.map((region: any, index: number) => (
          <Card key={index} className="gradient-card border-slate-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-400' :
                    index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                    'bg-gradient-to-r from-orange-300 to-yellow-600'
                  }`}>
                    <span className="text-white font-bold">#{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{region.name}</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                        Score: {region.score}/10
                      </Badge>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        Match: {region.match}%
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500"
                  onClick={() => setActiveSection('ai-assistant')}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  Expliquer
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">ROI Estimé:</span>
                    <span className="text-green-400 font-semibold">{region.expectedROI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Niveau de Risque:</span>
                    <span className="text-yellow-400 font-semibold">{region.riskLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Délai Recommandé:</span>
                    <span className="text-blue-400 font-semibold">{region.timeframe}</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Secteurs Clés:</h4>
                  <div className="flex flex-wrap gap-2">
                    {region.sectors.map((sector: string, sIndex: number) => (
                      <Badge key={sIndex} variant="secondary" className="bg-slate-700 text-slate-300">
                        {sector}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-slate-800/50 rounded-lg">
                <h4 className="text-white font-semibold mb-2 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-cyan-400" />
                  Analyse IA:
                </h4>
                <p className="text-slate-300">{region.reasoning}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Insights */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Bot className="w-5 h-5 mr-2 text-green-400" />
            Insights de l'Assistant IA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recommendations.aiInsights.map((insight: string, index: number) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-slate-800/50 rounded-lg">
                <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>
                <p className="text-slate-300">{insight}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Button
              onClick={() => setActiveSection('ai-assistant')}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
            >
              <Bot className="w-4 h-4 mr-2" />
              Discuter avec l'Assistant IA
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage onSectionChange={setActiveSection} />;
      case 'analysis':
        return <CombinedAnalysis />;
      case 'preferences':
        return <InvestmentPreferences onGenerateRecommendations={handleGenerateRecommendations} />;
      case 'recommendations':
        return recommendations ? renderRecommendations() : <HomePage onSectionChange={setActiveSection} />;
      case 'ai-assistant':
        return <AIAssistant />;
      default:
        return (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Section en développement</h2>
            <p className="text-slate-400">Cette fonctionnalité sera bientôt disponible.</p>
            <Button 
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-500"
              onClick={() => setActiveSection('home')}
            >
              Retour à l'accueil
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
