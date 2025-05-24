
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  MapPin, 
  TrendingUp, 
  Users, 
  GraduationCap, 
  Building2, 
  DollarSign,
  Calendar,
  Filter
} from 'lucide-react';
import { 
  moroccanRegions,
  demographicData,
  laborMarketData,
  regionalGDPData,
  educationData,
  sectorEmploymentData
} from '@/data/moroccanData';

const COLORS = ['#00BCD4', '#4CAF50', '#FF9800', '#F44336', '#9C27B0', '#2196F3', '#FFC107', '#795548'];

export function RegionalStudy() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2024');
  const [activeStudy, setActiveStudy] = useState('demographics');

  const years = ['2020', '2021', '2022', '2023', '2024'];

  const getFilteredData = (dataSet: any[], region: string, year: string) => {
    let filtered = dataSet;
    
    if (region !== 'all') {
      filtered = filtered.filter(item => item.region === region);
    }
    
    if (year !== 'all') {
      filtered = filtered.filter(item => item.year === parseInt(year));
    }
    
    return filtered;
  };

  const getRegionRankings = () => {
    const latestData = regionalGDPData.filter(item => item.year === 2024);
    return latestData
      .sort((a, b) => b.gdp_billion_mad - a.gdp_billion_mad)
      .map((item, index) => ({
        ...item,
        rank: index + 1,
        scoreGlobal: Math.round((item.gdp_per_capita / 1000 + item.growth_rate * 10) / 2 * 10) / 10
      }));
  };

  const getSectorTrends = () => {
    return sectorEmploymentData
      .filter(item => item.year === 2024)
      .sort((a, b) => b.growth_rate - a.growth_rate);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Étude Régionale Complète</h1>
          <p className="text-slate-400 mt-2">Analyse socio-économique détaillée du Maroc 2020-2024</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/30">
          <Calendar className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">Données Officielles</span>
        </div>
      </div>

      {/* Filtres */}
      <Card className="gradient-card border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Filter className="w-5 h-5 mr-2 text-cyan-400" />
            Filtres d'Analyse
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white text-sm font-medium">Région</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="all">Toutes les régions</SelectItem>
                  {moroccanRegions.map(region => (
                    <SelectItem key={region} value={region}>{region}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-white text-sm font-medium">Année</label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="all">Toutes les années</SelectItem>
                  {years.map(year => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeStudy} onValueChange={setActiveStudy}>
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="demographics" className="data-[state=active]:bg-cyan-500">Démographie</TabsTrigger>
          <TabsTrigger value="labor" className="data-[state=active]:bg-cyan-500">Marché du Travail</TabsTrigger>
          <TabsTrigger value="economy" className="data-[state=active]:bg-cyan-500">Économie</TabsTrigger>
          <TabsTrigger value="education" className="data-[state=active]:bg-cyan-500">Éducation</TabsTrigger>
          <TabsTrigger value="rankings" className="data-[state=active]:bg-cyan-500">Classements</TabsTrigger>
        </TabsList>

        <TabsContent value="demographics" className="space-y-6">
          {/* Indicateurs démographiques */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Population Totale</p>
                    <p className="text-2xl font-bold text-white">
                      {(demographicData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.population, 0) / 1000000).toFixed(1)}M
                    </p>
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
                    <p className="text-slate-400 text-sm">Ménages</p>
                    <p className="text-2xl font-bold text-white">
                      {(demographicData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.households, 0) / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-green-400 text-sm">+1.8% croissance</p>
                  </div>
                  <Building2 className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Âge Moyen 0-14</p>
                    <p className="text-2xl font-bold text-white">
                      {(demographicData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.age_0_14, 0) / 
                        demographicData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-blue-400 text-sm">Population jeune</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Âge 60+</p>
                    <p className="text-2xl font-bold text-white">
                      {(demographicData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.age_60_plus, 0) / 
                        demographicData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-purple-400 text-sm">Vieillissement</p>
                  </div>
                  <Users className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Graphiques démographiques */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Évolution Démographique par Région</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={getFilteredData(demographicData, selectedRegion, 'all')}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line type="monotone" dataKey="population" stroke="#00BCD4" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Structure par Âge</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={getFilteredData(demographicData, selectedRegion, selectedYear)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="region" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area type="monotone" dataKey="age_0_14" stackId="1" stroke="#4CAF50" fill="#4CAF50" />
                    <Area type="monotone" dataKey="age_15_59" stackId="1" stroke="#FF9800" fill="#FF9800" />
                    <Area type="monotone" dataKey="age_60_plus" stackId="1" stroke="#9C27B0" fill="#9C27B0" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="labor" className="space-y-6">
          {/* Indicateurs du marché du travail */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Taux d'Activité</p>
                    <p className="text-2xl font-bold text-white">
                      {(laborMarketData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.activity_rate, 0) / 
                        laborMarketData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-green-400 text-sm">+0.8% amélioration</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Taux de Chômage</p>
                    <p className="text-2xl font-bold text-white">
                      {(laborMarketData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.unemployment_rate, 0) / 
                        laborMarketData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-red-400 text-sm">Défi persistant</p>
                  </div>
                  <Users className="w-8 h-8 text-red-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Emploi Hommes</p>
                    <p className="text-2xl font-bold text-white">
                      {(laborMarketData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.activity_rate_male, 0) / 
                        laborMarketData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-blue-400 text-sm">Activité masculine</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Emploi Femmes</p>
                    <p className="text-2xl font-bold text-white">
                      {(laborMarketData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.activity_rate_female, 0) / 
                        laborMarketData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-purple-400 text-sm">Potentiel inexploité</p>
                  </div>
                  <Users className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Graphiques marché du travail */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Évolution du Chômage par Région</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getFilteredData(laborMarketData, selectedRegion, selectedYear)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="region" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="unemployment_rate" fill="#F44336" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Différence Hommes-Femmes</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getFilteredData(laborMarketData, selectedRegion, selectedYear)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="region" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="activity_rate_male" fill="#2196F3" />
                    <Bar dataKey="activity_rate_female" fill="#9C27B0" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="economy" className="space-y-6">
          {/* Indicateurs économiques */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">PIB Total</p>
                    <p className="text-2xl font-bold text-white">
                      {(regionalGDPData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.gdp_billion_mad, 0)).toFixed(0)}B MAD
                    </p>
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
                    <p className="text-slate-400 text-sm">PIB/Habitant Moyen</p>
                    <p className="text-2xl font-bold text-white">
                      {(regionalGDPData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.gdp_per_capita, 0) / 
                        regionalGDPData.filter(item => item.year === 2024).length / 1000).toFixed(0)}K MAD
                    </p>
                    <p className="text-blue-400 text-sm">Progression</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Croissance Moyenne</p>
                    <p className="text-2xl font-bold text-white">
                      {(regionalGDPData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.growth_rate, 0) / 
                        regionalGDPData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-cyan-400 text-sm">Reprise économique</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Services</p>
                    <p className="text-2xl font-bold text-white">
                      {(regionalGDPData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.services_va, 0) / 
                        regionalGDPData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-purple-400 text-sm">Secteur dominant</p>
                  </div>
                  <Building2 className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Graphiques économiques */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">PIB par Région (2024)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getFilteredData(regionalGDPData, selectedRegion, selectedYear)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="region" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="gdp_billion_mad" fill="#00BCD4" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Structure Économique</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Agriculture', value: 12.1, fill: '#4CAF50' },
                        { name: 'Industrie', value: 28.4, fill: '#FF9800' },
                        { name: 'Services', value: 59.5, fill: '#2196F3' }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, value}) => `${name}: ${value}%`}
                    >
                      {[{ name: 'Agriculture', value: 12.1 }, { name: 'Industrie', value: 28.4 }, { name: 'Services', value: 59.5 }].map((entry, index) => (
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
        </TabsContent>

        <TabsContent value="education" className="space-y-6">
          {/* Indicateurs éducatifs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Taux d'Alphabétisation</p>
                    <p className="text-2xl font-bold text-white">
                      {(educationData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.literacy_rate, 0) / 
                        educationData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-green-400 text-sm">+2.8% progression</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Scolarisation Primaire</p>
                    <p className="text-2xl font-bold text-white">
                      {(educationData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.primary_net_enrollment, 0) / 
                        educationData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-green-400 text-sm">Quasi-universelle</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Scolarisation Secondaire</p>
                    <p className="text-2xl font-bold text-white">
                      {(educationData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.secondary_net_enrollment, 0) / 
                        educationData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-blue-400 text-sm">En amélioration</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Filles au Collège</p>
                    <p className="text-2xl font-bold text-white">
                      {(educationData
                        .filter(item => item.year === 2024)
                        .reduce((sum, item) => sum + item.college_girls_enrollment, 0) / 
                        educationData.filter(item => item.year === 2024).length).toFixed(1)}%
                    </p>
                    <p className="text-purple-400 text-sm">Parité encourageante</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Graphiques éducation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Évolution de l'Alphabétisation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={getFilteredData(educationData, selectedRegion, 'all')}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line type="monotone" dataKey="literacy_rate" stroke="#4CAF50" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white">Taux de Scolarisation par Niveau</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getFilteredData(educationData, selectedRegion, selectedYear)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="region" stroke="#9CA3AF" fontSize={10} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1E293B', 
                        border: '1px solid #475569',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="primary_net_enrollment" fill="#4CAF50" />
                    <Bar dataKey="secondary_net_enrollment" fill="#FF9800" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rankings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Classement des régions */}
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-yellow-400" />
                  Classement Régional 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getRegionRankings().slice(0, 6).map((region, index) => (
                    <div key={region.region} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          index === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-400' :
                          index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                          index === 2 ? 'bg-gradient-to-r from-orange-300 to-yellow-600' :
                          'bg-slate-700'
                        }`}>
                          <span className="text-white font-bold text-sm">#{region.rank}</span>
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{region.region}</h4>
                          <p className="text-slate-400 text-sm">{region.gdp_billion_mad}B MAD</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                          Score: {region.scoreGlobal}/10
                        </Badge>
                        <p className="text-slate-400 text-sm mt-1">{region.growth_rate}% croissance</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tendances sectorielles */}
            <Card className="gradient-card border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                  Secteurs en Croissance 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getSectorTrends().slice(0, 6).map((sector, index) => (
                    <div key={sector.sector} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{sector.sector}</h4>
                          <p className="text-slate-400 text-sm">{(sector.employment / 1000000).toFixed(1)}M emplois</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={`${
                          sector.growth_rate > 8 ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                          sector.growth_rate > 4 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                          'bg-blue-500/20 text-blue-400 border-blue-500/30'
                        }`}>
                          +{sector.growth_rate}%
                        </Badge>
                        <p className="text-slate-400 text-sm mt-1">{sector.contribution_percent}% PIB</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
