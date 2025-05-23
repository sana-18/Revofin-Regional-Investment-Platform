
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

const regions = [
  'Casablanca-Settat', 'Rabat-Salé-Kénitra', 'Marrakech-Safi', 'Fès-Meknès', 
  'Tanger-Tétouan-Al Hoceima', 'Oriental', 'Souss-Massa', 'Béni Mellal-Khénifra',
  'Drâa-Tafilalet', 'Laâyoune-Sakia El Hamra', 'Dakhla-Oued Ed-Dahab', 'Guelmim-Oued Noun'
];

const sectors = [
  'Agriculture', 'Industrie', 'Services', 'Tourisme', 'Technologies', 'Énergie',
  'Textile', 'Automobile', 'Aéronautique', 'Immobilier', 'BTP', 'Finance'
];

const regionalData = [
  { name: 'Casablanca-Settat', population: 6862000, gdp: 250000, education: 75, employment: 65, growth: 4.2, investment: 85 },
  { name: 'Rabat-Salé-Kénitra', population: 4580000, gdp: 180000, education: 80, employment: 70, growth: 3.8, investment: 78 },
  { name: 'Marrakech-Safi', population: 4520000, gdp: 120000, education: 65, employment: 60, growth: 3.5, investment: 70 },
  { name: 'Fès-Meknès', population: 4236000, gdp: 95000, education: 68, employment: 58, growth: 3.2, investment: 65 },
  { name: 'Tanger-Tétouan-Al Hoceima', population: 3557000, gdp: 110000, education: 70, employment: 62, growth: 4.0, investment: 72 },
  { name: 'Oriental', population: 2314000, gdp: 65000, education: 62, employment: 55, growth: 2.8, investment: 60 }
];

const sectorData = [
  { name: 'Agriculture', contribution: 15, employment: 35, growth: 2.5, potential: 70, investment: 12 },
  { name: 'Industrie', contribution: 25, employment: 20, growth: 4.2, potential: 85, investment: 35 },
  { name: 'Services', contribution: 45, employment: 30, growth: 3.8, potential: 80, investment: 40 },
  { name: 'Tourisme', contribution: 8, employment: 10, growth: 5.2, potential: 90, investment: 18 },
  { name: 'Technologies', contribution: 4, employment: 3, growth: 8.5, potential: 95, investment: 25 },
  { name: 'Énergie', contribution: 3, employment: 2, growth: 6.8, potential: 88, investment: 20 }
];

const COLORS = ['#00BCD4', '#4CAF50', '#FF9800', '#F44336', '#9C27B0', '#2196F3'];

export function CombinedAnalysis() {
  const [selectedRegion, setSelectedRegion] = useState('Casablanca-Settat');
  const [selectedSector, setSelectedSector] = useState('Industrie');
  const [analysisType, setAnalysisType] = useState('overview');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Analyse Combinée</h1>
          <p className="text-slate-400 mt-2">Analyse régionale et sectorielle intégrée</p>
        </div>
        <div className="flex space-x-4">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-48 bg-slate-800 border-slate-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              {regions.map(region => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedSector} onValueChange={setSelectedSector}>
            <SelectTrigger className="w-48 bg-slate-800 border-slate-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              {sectors.map(sector => (
                <SelectItem key={sector} value={sector}>{sector}</SelectItem>
              ))}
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
          {/* Key Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Population</p>
                    <p className="text-2xl font-bold text-white">35.7M</p>
                    <p className="text-green-400 text-sm">+2.1% croissance</p>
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
                    <p className="text-2xl font-bold text-white">132 Mrd $</p>
                    <p className="text-green-400 text-sm">+3.2% croissance</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Taux d'Emploi</p>
                    <p className="text-2xl font-bold text-white">63.2%</p>
                    <p className="text-green-400 text-sm">+1.5% amélioration</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Niveau d'Éducation</p>
                    <p className="text-2xl font-bold text-white">71.8%</p>
                    <p className="text-green-400 text-sm">+4.2% progression</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-cyan-400" />
                  Répartition PIB par Région
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} angle={-45} textAnchor="end" height={80} />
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
                  Contribution par Secteur
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="contribution"
                      label={({name, value}) => `${name}: ${value}%`}
                    >
                      {sectorData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
        </TabsContent>

        <TabsContent value="regional" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Indicateurs Démographiques</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area type="monotone" dataKey="population" stroke="#00BCD4" fill="#00BCD4" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Niveaux d'Éducation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="education" fill="#4CAF50" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sectoral" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Potentiel de Croissance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sectorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="potential" fill="#FF9800" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Emploi par Secteur</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sectorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line type="monotone" dataKey="employment" stroke="#9C27B0" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white">Comparaison Région vs Secteur Sélectionnés</CardTitle>
              <p className="text-slate-400">
                {selectedRegion} - {selectedSector}
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Score Global</h4>
                  <div className="text-3xl font-bold text-cyan-400">8.7/10</div>
                  <p className="text-slate-400 text-sm mt-2">Excellent potentiel</p>
                </div>
                <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Risque</h4>
                  <div className="text-3xl font-bold text-green-400">Faible</div>
                  <p className="text-slate-400 text-sm mt-2">Investissement sûr</p>
                </div>
                <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">ROI Estimé</h4>
                  <div className="text-3xl font-bold text-blue-400">12.5%</div>
                  <p className="text-slate-400 text-sm mt-2">Retour attractif</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
