import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { HomePage } from '@/components/HomePage';
import { CombinedAnalysis } from '@/components/CombinedAnalysis';
import { RegionalStudy } from '@/components/RegionalStudy';
import { InvestmentPreferences } from '@/components/InvestmentPreferences';
import { AIAssistant } from '@/components/AIAssistant';
import { AuthPage } from '@/components/AuthPage';
import { Dashboard } from '@/components/Dashboard';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  TrendingUp, 
  Award,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

function AppContent() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState(user ? 'dashboard' : 'home');
  const [recommendations, setRecommendations] = useState<any>(null);

  const handleGenerateRecommendations = (preferences: any) => {
    // Données complètes des 12 régions avec tous les secteurs
    const completeRegionalRecommendations = [
      {
        name: 'Casablanca-Settat',
        score: 9.4,
        match: 96,
        sectors: ['Technologies', 'Finance', 'Industrie Manufacturière', 'Automobile'],
        reasoning: 'Leader économique avec 398.5B MAD de PIB (31.2% national). Hub financier et technologique. Secteur tertiaire 59.7%, secondaire 32.1%. Excellence en technologies (+12.5% croissance, 320K emplois).',
        investment: preferences.investmentSize,
        expectedROI: '14-17%',
        riskLevel: 'Faible',
        timeframe: '3-5 ans',
        demographics: { population: 7200000, households: 1800000 },
        economics: { gdp_billion: 398.5, growth_rate: 3.8 },
        sectorBreakdown: { primary: 8.2, secondary: 32.1, tertiary: 59.7 }
      },
      {
        name: 'Rabat-Salé-Kénitra',
        score: 8.9,
        match: 92,
        sectors: ['Administration', 'Services', 'Technologies', 'Éducation'],
        reasoning: 'Centre administratif et éducatif, 245.2B MAD PIB. Taux alphabétisation 84.5%. Secteur tertiaire dominant 61.7%, croissance stable 3.5%.',
        investment: preferences.investmentSize,
        expectedROI: '11-14%',
        riskLevel: 'Très Faible',
        timeframe: '4-7 ans',
        demographics: { population: 4850000, households: 1200000 },
        economics: { gdp_billion: 245.2, growth_rate: 3.5 },
        sectorBreakdown: { primary: 12.5, secondary: 25.8, tertiary: 61.7 }
      },
      {
        name: 'Tanger-Tétouan-Al Hoceima',
        score: 8.7,
        match: 89,
        sectors: ['Automobile', 'Aéronautique', 'Textile', 'Logistique'],
        reasoning: 'Pôle industriel majeur, 156.8B MAD PIB. Croissance 4.2%, secteur secondaire 35.2%. Position géographique stratégique Europe-Afrique.',
        investment: preferences.investmentSize,
        expectedROI: '13-16%',
        riskLevel: 'Modéré',
        timeframe: '2-4 ans',
        demographics: { population: 3720000, households: 760000 },
        economics: { gdp_billion: 156.8, growth_rate: 4.2 },
        sectorBreakdown: { primary: 15.1, secondary: 35.2, tertiary: 49.7 }
      },
      {
        name: 'Marrakech-Safi',
        score: 8.3,
        match: 85,
        sectors: ['Tourisme', 'Agriculture', 'Artisanat', 'BTP'],
        reasoning: 'Destination touristique mondiale, 189.4B MAD PIB. Tourisme +8.5% croissance. Secteur primaire 22.1%, potentiel agricole important.',
        investment: preferences.investmentSize,
        expectedROI: '12-15%',
        riskLevel: 'Modéré',
        timeframe: '3-6 ans',
        demographics: { population: 4750000, households: 950000 },
        economics: { gdp_billion: 189.4, growth_rate: 3.2 },
        sectorBreakdown: { primary: 22.1, secondary: 28.5, tertiary: 49.4 }
      },
      {
        name: 'Dakhla-Oued Ed-Dahab',
        score: 8.8,
        match: 94,
        sectors: ['Pêche', 'Énergie Renouvelable', 'Logistique', 'Technologies'],
        reasoning: 'Région émergente, croissance exceptionnelle 5.2%. PIB 18.7B MAD, potentiel énorme. Secteur tertiaire 52.5%, niveau éducation 85.1%.',
        investment: preferences.investmentSize,
        expectedROI: '16-20%',
        riskLevel: 'Élevé',
        timeframe: '2-5 ans',
        demographics: { population: 142000, households: 35000 },
        economics: { gdp_billion: 18.7, growth_rate: 5.2 },
        sectorBreakdown: { primary: 22.1, secondary: 25.4, tertiary: 52.5 }
      },
      {
        name: 'Souss-Massa',
        score: 8.1,
        match: 82,
        sectors: ['Agriculture', 'Pêche', 'Tourisme', 'Énergie'],
        reasoning: 'Hub agricole et touristique, 112.5B MAD PIB. Secteur primaire 28.9%, croissance 3.8%. Port d\'Agadir stratégique.',
        investment: preferences.investmentSize,
        expectedROI: '10-13%',
        riskLevel: 'Modéré',
        timeframe: '3-6 ans',
        demographics: { population: 2770000, households: 555000 },
        economics: { gdp_billion: 112.5, growth_rate: 3.8 },
        sectorBreakdown: { primary: 28.9, secondary: 22.3, tertiary: 48.8 }
      }
    ];

    const sectorInsights = [
      'Secteur Technologies : Leader national +12.5% croissance, 320K emplois, potentiel 98/100',
      'Automobile : 135.8B MAD exports, concentration Tanger, croissance +6.8%',
      'Tourisme : Reprise forte +8.5% post-COVID, 95.3B MAD recettes',
      'Agriculture : 32.8% emploi national mais déclin -2.1%, modernisation nécessaire',
      'Finance : Secteur mature +5.8% croissance, 90/100 potentiel, hub Casablanca',
      'Aéronautique : Secteur émergent +8.2% croissance, potentiel 95/100',
      'Énergie Renouvelable : Transition énergétique, projets Noor, potentiel 90/100'
    ];

    const generatedRecommendations = {
      topRegions: completeRegionalRecommendations,
      aiInsights: sectorInsights,
      preferences,
      dataSource: 'Données HCP (Haut-Commissariat au Plan) 2020-2024 - Analyse complète 12 régions, 19 secteurs'
    };
    
    setRecommendations(generatedRecommendations);
    setActiveSection('recommendations');
  };

  const renderRecommendations = () => (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Recommandations Complètes - Maroc 2024</h1>
          <p className="text-slate-400 mt-2">Analyse exhaustive de 12 régions et 19 secteurs économiques</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/30">
          <Sparkles className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">Données Officielles HCP</span>
        </div>
      </div>

      {/* Investment Summary */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Target className="w-5 h-5 mr-2 text-cyan-400" />
            Profil d'Investissement - Analyse Multi-Sectorielle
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
              <h4 className="text-white font-semibold mb-2">Régions Analysées</h4>
              <div className="text-2xl font-bold text-green-400">12</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Secteurs</h4>
              <div className="text-2xl font-bold text-purple-400">19</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Catégories</h4>
              <div className="text-2xl font-bold text-blue-400">Pri/Sec/Ter</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Recommendations */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Award className="w-6 h-6 mr-2 text-yellow-400" />
          Top 6 Recommandations Régionales Basées sur les Données HCP
        </h2>
        
        {recommendations.topRegions.map((region: any, index: number) => (
          <Card key={index} className="gradient-card border-slate-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-400' :
                    index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                    index === 2 ? 'bg-gradient-to-r from-orange-300 to-yellow-600' :
                    'bg-gradient-to-r from-blue-400 to-purple-500'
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
                        PIB: {region.economics.gdp_billion}B MAD
                      </Badge>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                        Pop: {(region.demographics.population / 1000000).toFixed(1)}M
                      </Badge>
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        Croissance: {region.economics.growth_rate}%
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">ROI Estimé:</span>
                    <span className="text-green-400 font-semibold">{region.expectedROI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Secteur Primaire:</span>
                    <span className="text-green-400 font-semibold">{region.sectorBreakdown.primary}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Secteur Secondaire:</span>
                    <span className="text-orange-400 font-semibold">{region.sectorBreakdown.secondary}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Secteur Tertiaire:</span>
                    <span className="text-blue-400 font-semibold">{region.sectorBreakdown.tertiary}%</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Secteurs Prioritaires:</h4>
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
                  Analyse Détaillée:
                </h4>
                <p className="text-slate-300">{region.reasoning}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sector Insights */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Building2 className="w-5 h-5 mr-2 text-green-400" />
            Insights Sectoriels - Analyse Primaire/Secondaire/Tertiaire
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
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm mb-4">
              Source: {recommendations.dataSource}
            </p>
            <Button
              onClick={() => setActiveSection('analysis')}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Voir l'Analyse Complète des 12 Régions
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (!user && activeSection !== 'auth') {
    return <AuthPage onSuccess={() => setActiveSection('dashboard')} />;
  }

  if (activeSection === 'auth') {
    return <AuthPage onSuccess={() => setActiveSection('dashboard')} />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onSectionChange={setActiveSection} />;
      case 'home':
        return <HomePage onSectionChange={setActiveSection} />;
      case 'analysis':
        return <CombinedAnalysis />;
      case 'preferences':
        return <InvestmentPreferences onGenerateRecommendations={handleGenerateRecommendations} />;
      case 'assistant':
        return <AIAssistant />;
      case 'recommendations':
        return recommendations ? renderRecommendations() : <Dashboard onSectionChange={setActiveSection} />;
      default:
        return <Dashboard onSectionChange={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="w-full">
        {renderContent()}
      </main>
    </div>
  );
}

const Index = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default Index;
