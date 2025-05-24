
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Target, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Shield, 
  Building2,
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';
import { moroccanRegions, economicSectors } from '@/data/moroccanData';

interface InvestmentPreferencesProps {
  onGenerateRecommendations: (preferences: any) => void;
}

export function InvestmentPreferences({ onGenerateRecommendations }: InvestmentPreferencesProps) {
  const [investmentSize, setInvestmentSize] = useState([500000]);
  const [riskTolerance, setRiskTolerance] = useState('moderate');
  const [timeHorizon, setTimeHorizon] = useState('medium');
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [investmentPriorities, setInvestmentPriorities] = useState<string[]>([]);
  const [yearFilter, setYearFilter] = useState('2024');
  const [genderFilter, setGenderFilter] = useState('all');
  const [environmentFilter, setEnvironmentFilter] = useState('all');

  const priorities = [
    'Croissance du marché', 'Stabilité économique', 'Innovation technologique',
    'Soutien gouvernemental', 'Potentiel d\'emploi', 'Impact environnemental',
    'Accessibilité géographique', 'Infrastructure développée'
  ];

  const handleSectorToggle = (sector: string) => {
    setSelectedSectors(prev => 
      prev.includes(sector) 
        ? prev.filter(s => s !== sector)
        : [...prev, sector]
    );
  };

  const handleRegionToggle = (region: string) => {
    setSelectedRegions(prev => 
      prev.includes(region) 
        ? prev.filter(r => r !== region)
        : [...prev, region]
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
      selectedRegions,
      investmentPriorities,
      filters: {
        year: yearFilter,
        gender: genderFilter,
        environment: environmentFilter
      }
    };
    onGenerateRecommendations(preferences);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Préférences d'Investissement</h1>
          <p className="text-slate-400 mt-2">Configurez vos critères pour obtenir des recommandations basées sur les données marocaines</p>
        </div>
      </div>

      {/* Filtres d'analyse */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Filter className="w-5 h-5 mr-2 text-cyan-400" />
            Filtres d'Analyse
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-white">Année de référence</Label>
              <Select value={yearFilter} onValueChange={setYearFilter}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-white">Analyse par sexe</Label>
              <Select value={genderFilter} onValueChange={setGenderFilter}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="male">Homme</SelectItem>
                  <SelectItem value="female">Femme</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-white">Milieu</Label>
              <Select value={environmentFilter} onValueChange={setEnvironmentFilter}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="all">Urbain et Rural</SelectItem>
                  <SelectItem value="urban">Urbain</SelectItem>
                  <SelectItem value="rural">Rural</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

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
      </div>

      {/* Regions Selection */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Building2 className="w-5 h-5 mr-2 text-cyan-400" />
            Régions d'Intérêt
          </CardTitle>
          <p className="text-slate-400">Sélectionnez les régions marocaines qui vous intéressent</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {moroccanRegions.map(region => (
              <Button
                key={region}
                variant={selectedRegions.includes(region) ? "default" : "outline"}
                className={`justify-start text-xs ${
                  selectedRegions.includes(region)
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    : "border-slate-600 text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500"
                }`}
                onClick={() => handleRegionToggle(region)}
              >
                {region}
              </Button>
            ))}
          </div>
          <div className="mt-4 text-sm text-slate-400">
            {selectedRegions.length} région(s) sélectionnée(s)
          </div>
        </CardContent>
      </Card>

      {/* Sectors Selection */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Building2 className="w-5 h-5 mr-2 text-green-400" />
            Secteurs d'Activité
          </CardTitle>
          <p className="text-slate-400">Sélectionnez les secteurs économiques d'intérêt</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {economicSectors.map(sector => (
              <Button
                key={sector}
                variant={selectedSectors.includes(sector) ? "default" : "outline"}
                className={`justify-start text-xs ${
                  selectedSectors.includes(sector)
                    ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                    : "border-slate-600 text-slate-300 hover:bg-green-500/20 hover:border-green-500"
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

      {/* Investment Priorities */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-400" />
            Priorités d'Investissement
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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

      {/* Generate Recommendations */}
      <Card className="gradient-card border-slate-700/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Générer les Recommandations</h3>
              <p className="text-slate-400">
                Analyse basée sur les données socio-économiques marocaines les plus récentes
              </p>
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              onClick={handleGenerateRecommendations}
              disabled={selectedSectors.length === 0 && selectedRegions.length === 0}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Analyser les Données
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
