
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { MapPin, Building2, TrendingUp, Users, DollarSign, GraduationCap } from 'lucide-react';
import { 
  moroccanRegions,
  demographicData,
  regionalGDPData,
  laborMarketData,
  sectorEmploymentData
} from '@/data/moroccanData';

const COLORS = ['#00BCD4', '#4CAF50', '#FF9800', '#F44336', '#9C27B0', '#2196F3', '#FFC107', '#795548', '#607D8B', '#E91E63', '#009688', '#673AB7'];

// Données complètes pour toutes les régions avec secteurs primaire, secondaire, tertiaire
const completeRegionalData = [
  { name: 'Casablanca-Settat', population: 7200000, gdp: 398500, education: 82.1, employment: 47.2, growth: 3.8, investment: 95, primarySector: 8.2, secondarySector: 32.1, tertiarySector: 59.7 },
  { name: 'Rabat-Salé-Kénitra', population: 4850000, gdp: 245200, education: 84.5, employment: 45.8, growth: 3.5, investment: 88, primarySector: 12.5, secondarySector: 25.8, tertiarySector: 61.7 },
  { name: 'Marrakech-Safi', population: 4750000, gdp: 189400, education: 76.3, employment: 43.2, growth: 3.2, investment: 75, primarySector: 22.1, secondarySector: 28.5, tertiarySector: 49.4 },
  { name: 'Fès-Meknès', population: 4450000, gdp: 156800, education: 78.9, employment: 41.5, growth: 2.9, investment: 72, primarySector: 18.7, secondarySector: 29.8, tertiarySector: 51.5 },
  { name: 'Tanger-Tétouan-Al Hoceima', population: 3720000, gdp: 156800, education: 79.2, employment: 48.5, growth: 4.2, investment: 82, primarySector: 15.1, secondarySector: 35.2, tertiarySector: 49.7 },
  { name: 'Oriental', population: 2450000, gdp: 89200, education: 74.1, employment: 39.8, growth: 2.5, investment: 65, primarySector: 25.3, secondarySector: 24.1, tertiarySector: 50.6 },
  { name: 'Souss-Massa', population: 2770000, gdp: 112500, education: 71.8, employment: 44.1, growth: 3.8, investment: 78, primarySector: 28.9, secondarySector: 22.3, tertiarySector: 48.8 },
  { name: 'Béni Mellal-Khénifra', population: 2520000, gdp: 78900, education: 68.5, employment: 42.3, growth: 2.8, investment: 68, primarySector: 32.1, secondarySector: 21.5, tertiarySector: 46.4 },
  { name: 'Drâa-Tafilalet', population: 1635000, gdp: 45600, education: 64.2, employment: 38.9, growth: 2.2, investment: 58, primarySector: 38.5, secondarySector: 18.2, tertiarySector: 43.3 },
  { name: 'Laâyoune-Sakia El Hamra', population: 367000, gdp: 28900, education: 82.3, employment: 46.7, growth: 4.5, investment: 85, primarySector: 15.8, secondarySector: 28.9, tertiarySector: 55.3 },
  { name: 'Dakhla-Oued Ed-Dahab', population: 142000, gdp: 18700, education: 85.1, employment: 52.1, growth: 5.2, investment: 92, primarySector: 22.1, secondarySector: 25.4, tertiarySector: 52.5 },
  { name: 'Guelmim-Oued Noun', population: 433000, gdp: 22100, education: 71.2, employment: 41.8, growth: 2.9, investment: 63, primarySector: 28.7, secondarySector: 23.1, tertiarySector: 48.2 }
];

const sectorsData = [
  // Secteur Primaire
  { name: 'Agriculture', contribution: 12.1, employment: 32.8, growth: -2.1, potential: 75, investment: 28, type: 'Primaire' },
  { name: 'Pêche', contribution: 1.2, employment: 2.1, growth: 1.8, potential: 70, investment: 8, type: 'Primaire' },
  { name: 'Mines', contribution: 2.8, employment: 1.3, growth: 3.5, potential: 85, investment: 15, type: 'Primaire' },
  
  // Secteur Secondaire
  { name: 'Industrie Manufacturière', contribution: 16.8, employment: 10.5, growth: 4.2, potential: 88, investment: 45, type: 'Secondaire' },
  { name: 'Textile', contribution: 3.2, employment: 4.8, growth: 2.1, potential: 72, investment: 18, type: 'Secondaire' },
  { name: 'Automobile', contribution: 5.1, employment: 3.2, growth: 6.8, potential: 92, investment: 28, type: 'Secondaire' },
  { name: 'Aéronautique', contribution: 1.8, employment: 1.1, growth: 8.2, potential: 95, investment: 15, type: 'Secondaire' },
  { name: 'BTP', contribution: 6.2, employment: 11.6, growth: 3.5, potential: 78, investment: 32, type: 'Secondaire' },
  { name: 'Énergie', contribution: 2.1, employment: 0.8, growth: 5.2, potential: 90, investment: 22, type: 'Secondaire' },
  
  // Secteur Tertiaire
  { name: 'Commerce', contribution: 12.5, employment: 15.2, growth: 3.8, potential: 82, investment: 25, type: 'Tertiaire' },
  { name: 'Transport', contribution: 4.8, employment: 6.1, growth: 4.1, potential: 85, investment: 20, type: 'Tertiaire' },
  { name: 'Télécommunications', contribution: 2.9, employment: 1.5, growth: 6.5, potential: 88, investment: 18, type: 'Tertiaire' },
  { name: 'Finance', contribution: 5.2, employment: 2.8, growth: 5.8, potential: 90, investment: 35, type: 'Tertiaire' },
  { name: 'Tourisme', contribution: 7.1, employment: 8.9, growth: 8.5, potential: 95, investment: 42, type: 'Tertiaire' },
  { name: 'Technologies', contribution: 4.2, employment: 3.2, growth: 12.5, potential: 98, investment: 55, type: 'Tertiaire' },
  { name: 'Administration', contribution: 8.9, employment: 12.1, growth: 2.2, potential: 65, investment: 15, type: 'Tertiaire' },
  { name: 'Éducation', contribution: 6.1, employment: 8.5, growth: 3.2, potential: 85, investment: 25, type: 'Tertiaire' },
  { name: 'Santé', contribution: 4.8, employment: 5.2, growth: 4.8, potential: 88, investment: 30, type: 'Tertiaire' }
];

export function CombinedAnalysis() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedSectorType, setSelectedSectorType] = useState('all');
  const [analysisType, setAnalysisType] = useState('overview');

  const getSectorsByType = (type: string) => {
    if (type === 'all') return sectorsData;
    return sectorsData.filter(sector => sector.type === type);
  };

  const getFilteredRegionalData = () => {
    if (selectedRegion === 'all') return completeRegionalData;
    return completeRegionalData.filter(region => region.name === selectedRegion);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Analyse Combinée - Maroc 2024</h1>
          <p className="text-slate-400 mt-2">Analyse complète de toutes les régions et secteurs marocains</p>
        </div>
        <div className="flex space-x-4">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-48 bg-slate-800 border-slate-700 text-white">
              <SelectValue placeholder="Sélectionner région" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="all">Toutes les régions</SelectItem>
              {moroccanRegions.map(region => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedSectorType} onValueChange={setSelectedSectorType}>
            <SelectTrigger className="w-48 bg-slate-800 border-slate-700 text-white">
              <SelectValue placeholder="Type de secteur" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="all">Tous les secteurs</SelectItem>
              <SelectItem value="Primaire">Secteur Primaire</SelectItem>
              <SelectItem value="Secondaire">Secteur Secondaire</SelectItem>
              <SelectItem value="Tertiaire">Secteur Tertiaire</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs value={analysisType} onValueChange={setAnalysisType}>
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="overview" className="data-[state=active]:bg-cyan-500">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="regional" className="data-[state=active]:bg-cyan-500">Analyse Régionale</TabsTrigger>
          <TabsTrigger value="sectoral" className="data-[state=active]:bg-cyan-500">Analyse Sectorielle</TabsTrigger>
          <TabsTrigger value="comparison" className="data-[state=active]:bg-cyan-500">Comparaison</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Indicateurs nationaux */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Population Totale</p>
                    <p className="text-2xl font-bold text-white">
                      {(completeRegionalData.reduce((sum, region) => sum + region.population, 0) / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-green-400 text-sm">12 régions</p>
                  </div>
                  <Users className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">PIB Total</p>
                    <p className="text-2xl font-bold text-white">
                      {(completeRegionalData.reduce((sum, region) => sum + region.gdp, 0) / 1000).toFixed(0)}B MAD
                    </p>
                    <p className="text-green-400 text-sm">+3.4% croissance</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Secteurs Actifs</p>
                    <p className="text-2xl font-bold text-white">{sectorsData.length}</p>
                    <p className="text-blue-400 text-sm">3 catégories</p>
                  </div>
                  <Building2 className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Éducation Moyenne</p>
                    <p className="text-2xl font-bold text-white">
                      {(completeRegionalData.reduce((sum, region) => sum + region.education, 0) / completeRegionalData.length).toFixed(1)}%
                    </p>
                    <p className="text-purple-400 text-sm">Alphabétisation</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Graphiques principaux */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-cyan-400" />
                  PIB par Région (Milliards MAD)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={getFilteredRegionalData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="gdp" fill="#00BCD4" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Building2 className="w-5 h-5 mr-2 text-green-400" />
                  Répartition Sectorielle Nationale
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Primaire', value: sectorsData.filter(s => s.type === 'Primaire').reduce((sum, s) => sum + s.contribution, 0), fill: '#4CAF50' },
                        { name: 'Secondaire', value: sectorsData.filter(s => s.type === 'Secondaire').reduce((sum, s) => sum + s.contribution, 0), fill: '#FF9800' },
                        { name: 'Tertiaire', value: sectorsData.filter(s => s.type === 'Tertiaire').reduce((sum, s) => sum + s.contribution, 0), fill: '#2196F3' }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, value}) => `${name}: ${value.toFixed(1)}%`}
                    >
                      {[0,1,2].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#4CAF50', '#FF9800', '#2196F3'][index]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Structure économique régionale */}
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white">Structure Économique par Région (Primaire/Secondaire/Tertiaire)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={getFilteredRegionalData()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1E293B', 
                      border: '1px solid #475569',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="primarySector" stackId="1" stroke="#4CAF50" fill="#4CAF50" />
                  <Area type="monotone" dataKey="secondarySector" stackId="1" stroke="#FF9800" fill="#FF9800" />
                  <Area type="monotone" dataKey="tertiarySector" stackId="1" stroke="#2196F3" fill="#2196F3" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regional" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Population par Région</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={getFilteredRegionalData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="population" fill="#9C27B0" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Taux de Croissance par Région</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={getFilteredRegionalData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line type="monotone" dataKey="growth" stroke="#00BCD4" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Tableau de classement des régions */}
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white">Classement des Régions 2024</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-white">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left p-2">Rang</th>
                      <th className="text-left p-2">Région</th>
                      <th className="text-left p-2">Population</th>
                      <th className="text-left p-2">PIB (B MAD)</th>
                      <th className="text-left p-2">Croissance</th>
                      <th className="text-left p-2">Éducation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completeRegionalData
                      .sort((a, b) => b.gdp - a.gdp)
                      .map((region, index) => (
                        <tr key={region.name} className="border-b border-slate-800 hover:bg-slate-800/50">
                          <td className="p-2 font-bold text-cyan-400">#{index + 1}</td>
                          <td className="p-2">{region.name}</td>
                          <td className="p-2">{(region.population / 1000000).toFixed(1)}M</td>
                          <td className="p-2">{(region.gdp / 1000).toFixed(0)}B</td>
                          <td className="p-2 text-green-400">{region.growth}%</td>
                          <td className="p-2">{region.education}%</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sectoral" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Contribution PIB par Secteur</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={getSectorsByType(selectedSectorType)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="contribution" fill="#FF9800" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Potentiel de Croissance par Secteur</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={getSectorsByType(selectedSectorType).sort((a, b) => b.potential - a.potential)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="potential" fill="#4CAF50" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Tableau sectoriel détaillé */}
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white">Analyse Détaillée par Secteur</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-white">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left p-2">Secteur</th>
                      <th className="text-left p-2">Type</th>
                      <th className="text-left p-2">Contribution PIB</th>
                      <th className="text-left p-2">Emploi</th>
                      <th className="text-left p-2">Croissance</th>
                      <th className="text-left p-2">Potentiel</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getSectorsByType(selectedSectorType)
                      .sort((a, b) => b.contribution - a.contribution)
                      .map((sector) => (
                        <tr key={sector.name} className="border-b border-slate-800 hover:bg-slate-800/50">
                          <td className="p-2 font-medium">{sector.name}</td>
                          <td className="p-2">
                            <span className={`px-2 py-1 rounded text-xs ${
                              sector.type === 'Primaire' ? 'bg-green-500/20 text-green-400' :
                              sector.type === 'Secondaire' ? 'bg-orange-500/20 text-orange-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {sector.type}
                            </span>
                          </td>
                          <td className="p-2">{sector.contribution}%</td>
                          <td className="p-2">{sector.employment}%</td>
                          <td className={`p-2 ${sector.growth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {sector.growth > 0 ? '+' : ''}{sector.growth}%
                          </td>
                          <td className="p-2 text-cyan-400">{sector.potential}/100</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white">Matrice Régions vs Secteurs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Meilleure Région</h4>
                  <div className="text-2xl font-bold text-cyan-400">Casablanca-Settat</div>
                  <p className="text-slate-400 text-sm mt-2">398.5B MAD PIB</p>
                </div>
                <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Secteur Leader</h4>
                  <div className="text-2xl font-bold text-green-400">Technologies</div>
                  <p className="text-slate-400 text-sm mt-2">+12.5% croissance</p>
                </div>
                <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Potentiel Émergent</h4>
                  <div className="text-2xl font-bold text-blue-400">Dakhla-Oued Ed-Dahab</div>
                  <p className="text-slate-400 text-sm mt-2">+5.2% croissance</p>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={completeRegionalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1E293B', 
                      border: '1px solid #475569',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="investment" stroke="#00BCD4" fill="#00BCD4" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
