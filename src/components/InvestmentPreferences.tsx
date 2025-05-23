
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Shield, 
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface InvestmentPreferencesProps {
  onGenerateRecommendations: (preferences: any) => void;
}

export function InvestmentPreferences({ onGenerateRecommendations }: InvestmentPreferencesProps) {
  const [investmentSize, setInvestmentSize] = useState([500000]);
  const [riskTolerance, setRiskTolerance] = useState('moderate');
  const [timeHorizon, setTimeHorizon] = useState('medium');
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [investmentPriorities, setInvestmentPriorities] = useState<string[]>([]);

  const sectors = [
    'Agriculture', 'Industrie', 'Services', 'Tourisme', 'Technologies', 'Énergie',
    'Textile', 'Automobile', 'Aéronautique', 'Immobilier', 'BTP', 'Finance'
  ];

  const priorities = [
    'Croissance du marché', 'Stabilité économique', 'Innovation technologique',
    'Soutien gouvernemental', 'Potentiel d\'emploi', 'Impact environnemental'
  ];

  const handleSectorToggle = (sector: string) => {
    setSelectedSectors(prev => 
      prev.includes(sector) 
        ? prev.filter(s => s !== sector)
        : [...prev, sector]
    );
  };

  const handlePriorityToggle = (priority: string) => {
    setInvestmentPriorities(prev => 
      prev.includes(priority) 
        ? prev.filter(p => p !== priority)
        : [...prev, priority]
    );
  };

  const handleGenerateRecommendations = () => {
    const preferences = {
      investmentSize: investmentSize[0],
      riskTolerance,
      timeHorizon,
      selectedSectors,
      investmentPriorities
    };
    onGenerateRecommendations(preferences);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Préférences d'Investissement</h1>
          <p className="text-slate-400 mt-2">Configurez vos critères pour obtenir des recommandations personnalisées</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-500/30">
          <Target className="w-5 h-5 text-cyan-400" />
          <span className="text-cyan-400 font-medium">Configuration Intelligente</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Investment Size */}
        <Card className="gradient-card border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-green-400" />
              Taille d'Investissement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">100K MAD</span>
                <span className="text-white font-bold">{investmentSize[0].toLocaleString()} MAD</span>
                <span className="text-slate-400">10M MAD</span>
              </div>
              <Slider
                value={investmentSize}
                onValueChange={setInvestmentSize}
                max={10000000}
                min={100000}
                step={50000}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-2 mt-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500"
                  onClick={() => setInvestmentSize([500000])}
                >
                  500K
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500"
                  onClick={() => setInvestmentSize([2000000])}
                >
                  2M
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500"
                  onClick={() => setInvestmentSize([5000000])}
                >
                  5M+
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Tolerance */}
        <Card className="gradient-card border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Shield className="w-5 h-5 mr-2 text-orange-400" />
              Tolérance au Risque
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={riskTolerance} onValueChange={setRiskTolerance}>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <RadioGroupItem value="conservative" id="conservative" />
                  <Label htmlFor="conservative" className="flex-1 cursor-pointer">
                    <div className="text-white font-medium">Conservateur</div>
                    <div className="text-slate-400 text-sm">Risque faible, rendements stables</div>
                  </Label>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">2-4%</Badge>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate" className="flex-1 cursor-pointer">
                    <div className="text-white font-medium">Modéré</div>
                    <div className="text-slate-400 text-sm">Équilibre risque/rendement</div>
                  </Label>
                  <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">5-8%</Badge>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <RadioGroupItem value="aggressive" id="aggressive" />
                  <Label htmlFor="aggressive" className="flex-1 cursor-pointer">
                    <div className="text-white font-medium">Agressif</div>
                    <div className="text-slate-400 text-sm">Risque élevé, potentiel de croissance</div>
                  </Label>
                  <Badge variant="secondary" className="bg-red-500/20 text-red-400">10%+</Badge>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Time Horizon */}
        <Card className="gradient-card border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Clock className="w-5 h-5 mr-2 text-purple-400" />
              Horizon Temporel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={timeHorizon} onValueChange={setTimeHorizon}>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <RadioGroupItem value="short" id="short" />
                  <Label htmlFor="short" className="flex-1 cursor-pointer">
                    <div className="text-white font-medium">Court terme (1-3 ans)</div>
                    <div className="text-slate-400 text-sm">Liquidité rapide</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="flex-1 cursor-pointer">
                    <div className="text-white font-medium">Moyen terme (3-7 ans)</div>
                    <div className="text-slate-400 text-sm">Croissance soutenue</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <RadioGroupItem value="long" id="long" />
                  <Label htmlFor="long" className="flex-1 cursor-pointer">
                    <div className="text-white font-medium">Long terme (7+ ans)</div>
                    <div className="text-slate-400 text-sm">Maximisation du rendement</div>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Investment Priorities */}
        <Card className="gradient-card border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-blue-400" />
              Priorités d'Investissement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              {priorities.map(priority => (
                <div key={priority} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <Checkbox
                    id={priority}
                    checked={investmentPriorities.includes(priority)}
                    onCheckedChange={() => handlePriorityToggle(priority)}
                  />
                  <Label htmlFor={priority} className="text-white cursor-pointer flex-1">
                    {priority}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sectors Selection */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Building2 className="w-5 h-5 mr-2 text-cyan-400" />
            Secteurs d'Intérêt
          </CardTitle>
          <p className="text-slate-400">Sélectionnez les secteurs qui vous intéressent</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sectors.map(sector => (
              <Button
                key={sector}
                variant={selectedSectors.includes(sector) ? "default" : "outline"}
                className={`justify-start ${
                  selectedSectors.includes(sector)
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    : "border-slate-600 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500"
                }`}
                onClick={() => handleSectorToggle(sector)}
              >
                {sector}
              </Button>
            ))}
          </div>
          <div className="mt-4 text-sm text-slate-400">
            {selectedSectors.length} secteur(s) sélectionné(s)
          </div>
        </CardContent>
      </Card>

      {/* Generate Recommendations */}
      <Card className="gradient-card border-slate-700/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Prêt pour les recommandations ?</h3>
              <p className="text-slate-400">
                L'IA analysera vos préférences et générera des recommandations personnalisées
              </p>
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              onClick={handleGenerateRecommendations}
              disabled={selectedSectors.length === 0}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Générer Recommandations
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
