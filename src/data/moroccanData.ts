
export const moroccanRegions = [
  'Casablanca-Settat', 'Rabat-Salé-Kénitra', 'Marrakech-Safi', 'Fès-Meknès', 
  'Tanger-Tétouan-Al Hoceima', 'Oriental', 'Souss-Massa', 'Béni Mellal-Khénifra',
  'Drâa-Tafilalet', 'Laâyoune-Sakia El Hamra', 'Dakhla-Oued Ed-Dahab', 'Guelmim-Oued Noun'
];

export const economicSectors = [
  'Agriculture', 'Industrie', 'Services', 'BTP', 'Tourisme', 'Technologies', 
  'Télécommunications', 'Transport', 'Énergie', 'Textile', 'Automobile', 
  'Aéronautique', 'Phosphates', 'Finance', 'Pêche'
];

// Données démographiques complètes par région et année (2014-2024)
export const demographicData = [
  // Casablanca-Settat
  { region: 'Casablanca-Settat', year: 2024, population: 7200000, age_0_14: 23.5, age_15_59: 65.2, age_60_plus: 11.3, households: 1800000 },
  { region: 'Casablanca-Settat', year: 2023, population: 7100000, age_0_14: 24.1, age_15_59: 64.8, age_60_plus: 11.1, households: 1750000 },
  { region: 'Casablanca-Settat', year: 2022, population: 7000000, age_0_14: 24.8, age_15_59: 64.2, age_60_plus: 11.0, households: 1700000 },
  { region: 'Casablanca-Settat', year: 2021, population: 6900000, age_0_14: 25.2, age_15_59: 63.9, age_60_plus: 10.9, households: 1650000 },
  { region: 'Casablanca-Settat', year: 2020, population: 6800000, age_0_14: 25.8, age_15_59: 63.5, age_60_plus: 10.7, households: 1600000 },
  
  // Rabat-Salé-Kénitra
  { region: 'Rabat-Salé-Kénitra', year: 2024, population: 4850000, age_0_14: 25.1, age_15_59: 63.8, age_60_plus: 11.1, households: 1200000 },
  { region: 'Rabat-Salé-Kénitra', year: 2023, population: 4780000, age_0_14: 25.5, age_15_59: 63.5, age_60_plus: 11.0, households: 1180000 },
  { region: 'Rabat-Salé-Kénitra', year: 2022, population: 4710000, age_0_14: 26.0, age_15_59: 63.1, age_60_plus: 10.9, households: 1160000 },
  { region: 'Rabat-Salé-Kénitra', year: 2021, population: 4640000, age_0_14: 26.4, age_15_59: 62.8, age_60_plus: 10.8, households: 1140000 },
  { region: 'Rabat-Salé-Kénitra', year: 2020, population: 4570000, age_0_14: 26.9, age_15_59: 62.4, age_60_plus: 10.7, households: 1120000 },
  
  // Marrakech-Safi
  { region: 'Marrakech-Safi', year: 2024, population: 4750000, age_0_14: 28.2, age_15_59: 62.1, age_60_plus: 9.7, households: 950000 },
  { region: 'Marrakech-Safi', year: 2023, population: 4680000, age_0_14: 28.8, age_15_59: 61.7, age_60_plus: 9.5, households: 930000 },
  { region: 'Marrakech-Safi', year: 2022, population: 4610000, age_0_14: 29.3, age_15_59: 61.3, age_60_plus: 9.4, households: 910000 },
  { region: 'Marrakech-Safi', year: 2021, population: 4540000, age_0_14: 29.8, age_15_59: 60.9, age_60_plus: 9.3, households: 890000 },
  { region: 'Marrakech-Safi', year: 2020, population: 4470000, age_0_14: 30.2, age_15_59: 60.6, age_60_plus: 9.2, households: 870000 },
  
  // Fès-Meknès
  { region: 'Fès-Meknès', year: 2024, population: 4450000, age_0_14: 26.8, age_15_59: 63.5, age_60_plus: 9.7, households: 890000 },
  { region: 'Fès-Meknès', year: 2023, population: 4380000, age_0_14: 27.3, age_15_59: 63.2, age_60_plus: 9.5, households: 870000 },
  { region: 'Fès-Meknès', year: 2022, population: 4310000, age_0_14: 27.8, age_15_59: 62.8, age_60_plus: 9.4, households: 850000 },
  { region: 'Fès-Meknès', year: 2021, population: 4240000, age_0_14: 28.2, age_15_59: 62.5, age_60_plus: 9.3, households: 830000 },
  { region: 'Fès-Meknès', year: 2020, population: 4170000, age_0_14: 28.6, age_15_59: 62.2, age_60_plus: 9.2, households: 810000 },
  
  // Tanger-Tétouan-Al Hoceima
  { region: 'Tanger-Tétouan-Al Hoceima', year: 2024, population: 3720000, age_0_14: 25.9, age_15_59: 64.2, age_60_plus: 9.9, households: 760000 },
  { region: 'Tanger-Tétouan-Al Hoceima', year: 2023, population: 3650000, age_0_14: 26.4, age_15_59: 63.9, age_60_plus: 9.7, households: 740000 },
  { region: 'Tanger-Tétouan-Al Hoceima', year: 2022, population: 3580000, age_0_14: 26.9, age_15_59: 63.5, age_60_plus: 9.6, households: 720000 },
  { region: 'Tanger-Tétouan-Al Hoceima', year: 2021, population: 3510000, age_0_14: 27.3, age_15_59: 63.2, age_60_plus: 9.5, households: 700000 },
  { region: 'Tanger-Tétouan-Al Hoceima', year: 2020, population: 3440000, age_0_14: 27.7, age_15_59: 62.9, age_60_plus: 9.4, households: 680000 },
  
  // Oriental
  { region: 'Oriental', year: 2024, population: 2450000, age_0_14: 27.1, age_15_59: 62.8, age_60_plus: 10.1, households: 520000 },
  { region: 'Oriental', year: 2023, population: 2420000, age_0_14: 27.5, age_15_59: 62.5, age_60_plus: 10.0, households: 510000 },
  { region: 'Oriental', year: 2022, population: 2390000, age_0_14: 27.9, age_15_59: 62.2, age_60_plus: 9.9, households: 500000 },
  { region: 'Oriental', year: 2021, population: 2360000, age_0_14: 28.3, age_15_59: 61.9, age_60_plus: 9.8, households: 490000 },
  { region: 'Oriental', year: 2020, population: 2330000, age_0_14: 28.7, age_15_59: 61.6, age_60_plus: 9.7, households: 480000 }
];

// Marché du travail par région, année et sexe (2020-2024)
export const laborMarketData = [
  // Casablanca-Settat
  { 
    region: 'Casablanca-Settat', year: 2024,
    activity_rate: 47.2, unemployment_rate: 9.8, employment_rate: 42.6, underemployment_rate: 8.5,
    activity_rate_urban: 45.8, activity_rate_rural: 52.1,
    activity_rate_male: 72.1, activity_rate_female: 22.8,
    unemployment_rate_male: 8.5, unemployment_rate_female: 12.8
  },
  { 
    region: 'Casablanca-Settat', year: 2023,
    activity_rate: 46.8, unemployment_rate: 10.2, employment_rate: 42.0, underemployment_rate: 8.8,
    activity_rate_urban: 45.4, activity_rate_rural: 51.8,
    activity_rate_male: 71.8, activity_rate_female: 22.1,
    unemployment_rate_male: 8.9, unemployment_rate_female: 13.2
  },
  { 
    region: 'Casablanca-Settat', year: 2022,
    activity_rate: 46.3, unemployment_rate: 10.8, employment_rate: 41.3, underemployment_rate: 9.2,
    activity_rate_urban: 44.9, activity_rate_rural: 51.2,
    activity_rate_male: 71.2, activity_rate_female: 21.5,
    unemployment_rate_male: 9.4, unemployment_rate_female: 13.8
  },
  
  // Rabat-Salé-Kénitra
  { 
    region: 'Rabat-Salé-Kénitra', year: 2024,
    activity_rate: 45.8, unemployment_rate: 11.2, employment_rate: 40.7, underemployment_rate: 7.8,
    activity_rate_urban: 44.2, activity_rate_rural: 49.5,
    activity_rate_male: 69.8, activity_rate_female: 21.9,
    unemployment_rate_male: 9.8, unemployment_rate_female: 14.2
  },
  { 
    region: 'Rabat-Salé-Kénitra', year: 2023,
    activity_rate: 45.2, unemployment_rate: 11.8, employment_rate: 39.9, underemployment_rate: 8.2,
    activity_rate_urban: 43.8, activity_rate_rural: 49.1,
    activity_rate_male: 69.3, activity_rate_female: 21.2,
    unemployment_rate_male: 10.3, unemployment_rate_female: 14.8
  },
  
  // Tanger-Tétouan-Al Hoceima
  { 
    region: 'Tanger-Tétouan-Al Hoceima', year: 2024,
    activity_rate: 48.5, unemployment_rate: 8.9, employment_rate: 44.2, underemployment_rate: 9.1,
    activity_rate_urban: 46.1, activity_rate_rural: 53.8,
    activity_rate_male: 74.2, activity_rate_female: 23.1,
    unemployment_rate_male: 7.5, unemployment_rate_female: 11.8
  }
];

// PIB régional complet (2020-2024)
export const regionalGDPData = [
  // Casablanca-Settat
  { 
    region: 'Casablanca-Settat', year: 2024,
    gdp_billion_mad: 398.5, gdp_per_capita: 55300, national_contribution: 31.2,
    growth_rate: 3.8, agriculture_va: 8.2, industry_va: 32.1, services_va: 59.7
  },
  { 
    region: 'Casablanca-Settat', year: 2023,
    gdp_billion_mad: 384.2, gdp_per_capita: 54100, national_contribution: 31.0,
    growth_rate: 3.2, agriculture_va: 8.5, industry_va: 31.8, services_va: 59.7
  },
  { 
    region: 'Casablanca-Settat', year: 2022,
    gdp_billion_mad: 372.1, gdp_per_capita: 53200, national_contribution: 30.8,
    growth_rate: 2.8, agriculture_va: 8.9, industry_va: 31.5, services_va: 59.6
  },
  { 
    region: 'Casablanca-Settat', year: 2021,
    gdp_billion_mad: 361.8, gdp_per_capita: 52400, national_contribution: 30.5,
    growth_rate: 2.1, agriculture_va: 9.2, industry_va: 31.2, services_va: 59.6
  },
  { 
    region: 'Casablanca-Settat', year: 2020,
    gdp_billion_mad: 354.3, gdp_per_capita: 52100, national_contribution: 30.2,
    growth_rate: -1.5, agriculture_va: 9.8, industry_va: 30.8, services_va: 59.4
  },
  
  // Rabat-Salé-Kénitra
  { 
    region: 'Rabat-Salé-Kénitra', year: 2024,
    gdp_billion_mad: 245.2, gdp_per_capita: 50500, national_contribution: 19.2,
    growth_rate: 3.5, agriculture_va: 12.5, industry_va: 25.8, services_va: 61.7
  },
  { 
    region: 'Rabat-Salé-Kénitra', year: 2023,
    gdp_billion_mad: 236.8, gdp_per_capita: 49500, national_contribution: 19.1,
    growth_rate: 3.1, agriculture_va: 12.8, industry_va: 25.5, services_va: 61.7
  },
  { 
    region: 'Rabat-Salé-Kénitra', year: 2022,
    gdp_billion_mad: 229.7, gdp_per_capita: 48800, national_contribution: 19.0,
    growth_rate: 2.7, agriculture_va: 13.2, industry_va: 25.2, services_va: 61.6
  },
  
  // Tanger-Tétouan-Al Hoceima
  { 
    region: 'Tanger-Tétouan-Al Hoceima', year: 2024,
    gdp_billion_mad: 156.8, gdp_per_capita: 42100, national_contribution: 12.3,
    growth_rate: 4.2, agriculture_va: 15.1, industry_va: 35.2, services_va: 49.7
  },
  { 
    region: 'Tanger-Tétouan-Al Hoceima', year: 2023,
    gdp_billion_mad: 150.5, gdp_per_capita: 41200, national_contribution: 12.1,
    growth_rate: 3.9, agriculture_va: 15.5, industry_va: 34.8, services_va: 49.7
  },
  { 
    region: 'Tanger-Tétouan-Al Hoceima', year: 2022,
    gdp_billion_mad: 144.8, gdp_per_capita: 40500, national_contribution: 12.0,
    growth_rate: 3.5, agriculture_va: 15.9, industry_va: 34.5, services_va: 49.6
  }
];

// Éducation par région et année
export const educationData = [
  { 
    region: 'Casablanca-Settat', year: 2024,
    literacy_rate: 82.1, primary_net_enrollment: 99.2, secondary_net_enrollment: 91.5,
    college_girls_enrollment: 94.8, gross_enrollment: 89.2
  },
  { 
    region: 'Casablanca-Settat', year: 2023,
    literacy_rate: 81.3, primary_net_enrollment: 98.8, secondary_net_enrollment: 90.8,
    college_girls_enrollment: 94.2, gross_enrollment: 88.5
  },
  { 
    region: 'Casablanca-Settat', year: 2022,
    literacy_rate: 80.5, primary_net_enrollment: 98.5, secondary_net_enrollment: 90.1,
    college_girls_enrollment: 93.6, gross_enrollment: 87.8
  },
  
  { 
    region: 'Rabat-Salé-Kénitra', year: 2024,
    literacy_rate: 84.5, primary_net_enrollment: 99.5, secondary_net_enrollment: 93.2,
    college_girls_enrollment: 96.1, gross_enrollment: 91.5
  },
  { 
    region: 'Rabat-Salé-Kénitra', year: 2023,
    literacy_rate: 83.8, primary_net_enrollment: 99.1, secondary_net_enrollment: 92.5,
    college_girls_enrollment: 95.5, gross_enrollment: 90.8
  },
  { 
    region: 'Rabat-Salé-Kénitra', year: 2022,
    literacy_rate: 83.1, primary_net_enrollment: 98.8, secondary_net_enrollment: 91.8,
    college_girls_enrollment: 94.9, gross_enrollment: 90.1
  }
];

// Emploi par secteur détaillé (2020-2024)
export const sectorEmploymentData = [
  { sector: 'Agriculture', year: 2024, employment: 3250000, growth_rate: -2.1, contribution_percent: 32.8 },
  { sector: 'Agriculture', year: 2023, employment: 3320000, growth_rate: -1.8, contribution_percent: 33.2 },
  { sector: 'Agriculture', year: 2022, employment: 3380000, growth_rate: -1.5, contribution_percent: 33.8 },
  { sector: 'Agriculture', year: 2021, employment: 3430000, growth_rate: -1.2, contribution_percent: 34.2 },
  { sector: 'Agriculture', year: 2020, employment: 3470000, growth_rate: -0.8, contribution_percent: 34.8 },
  
  { sector: 'Industrie', year: 2024, employment: 1280000, growth_rate: 4.2, contribution_percent: 12.9 },
  { sector: 'Industrie', year: 2023, employment: 1228000, growth_rate: 3.8, contribution_percent: 12.3 },
  { sector: 'Industrie', year: 2022, employment: 1183000, growth_rate: 3.5, contribution_percent: 11.8 },
  { sector: 'Industrie', year: 2021, employment: 1143000, growth_rate: 3.1, contribution_percent: 11.4 },
  { sector: 'Industrie', year: 2020, employment: 1108000, growth_rate: 2.8, contribution_percent: 11.1 },
  
  { sector: 'Services', year: 2024, employment: 4320000, growth_rate: 5.8, contribution_percent: 43.6 },
  { sector: 'Services', year: 2023, employment: 4083000, growth_rate: 5.2, contribution_percent: 40.8 },
  { sector: 'Services', year: 2022, employment: 3880000, growth_rate: 4.8, contribution_percent: 38.8 },
  { sector: 'Services', year: 2021, employment: 3703000, growth_rate: 4.5, contribution_percent: 37.0 },
  { sector: 'Services', year: 2020, employment: 3545000, growth_rate: 4.1, contribution_percent: 35.5 },
  
  { sector: 'BTP', year: 2024, employment: 1150000, growth_rate: 3.5, contribution_percent: 11.6 },
  { sector: 'BTP', year: 2023, employment: 1112000, growth_rate: 3.2, contribution_percent: 11.1 },
  { sector: 'BTP', year: 2022, employment: 1077000, growth_rate: 2.8, contribution_percent: 10.8 },
  { sector: 'BTP', year: 2021, employment: 1048000, growth_rate: 2.5, contribution_percent: 10.5 },
  { sector: 'BTP', year: 2020, employment: 1022000, growth_rate: 2.1, contribution_percent: 10.2 },
  
  { sector: 'Technologies', year: 2024, employment: 320000, growth_rate: 12.5, contribution_percent: 3.2 },
  { sector: 'Technologies', year: 2023, employment: 284000, growth_rate: 11.8, contribution_percent: 2.8 },
  { sector: 'Technologies', year: 2022, employment: 254000, growth_rate: 11.2, contribution_percent: 2.5 },
  { sector: 'Technologies', year: 2021, employment: 228000, growth_rate: 10.8, contribution_percent: 2.3 },
  { sector: 'Technologies', year: 2020, employment: 206000, growth_rate: 10.2, contribution_percent: 2.1 }
];

// Comptes extérieurs détaillés (2020-2024)
export const externalAccountsData = [
  { 
    year: 2024, 
    exports_billion_mad: 385.2, imports_billion_mad: 578.1, trade_balance: -192.9,
    automobile_exports: 135.8, textile_exports: 42.5, phosphates_exports: 78.9,
    tourism_receipts: 95.3, fdi_billion_mad: 18.5
  },
  { 
    year: 2023, 
    exports_billion_mad: 368.5, imports_billion_mad: 542.8, trade_balance: -174.3,
    automobile_exports: 128.2, textile_exports: 39.8, phosphates_exports: 72.1,
    tourism_receipts: 88.7, fdi_billion_mad: 16.8
  },
  { 
    year: 2022, 
    exports_billion_mad: 352.1, imports_billion_mad: 518.4, trade_balance: -166.3,
    automobile_exports: 121.5, textile_exports: 37.2, phosphates_exports: 68.8,
    tourism_receipts: 82.1, fdi_billion_mad: 15.2
  },
  { 
    year: 2021, 
    exports_billion_mad: 334.8, imports_billion_mad: 492.6, trade_balance: -157.8,
    automobile_exports: 114.2, textile_exports: 35.1, phosphates_exports: 64.5,
    tourism_receipts: 75.8, fdi_billion_mad: 13.9
  },
  { 
    year: 2020, 
    exports_billion_mad: 318.5, imports_billion_mad: 468.2, trade_balance: -149.7,
    automobile_exports: 107.8, textile_exports: 33.4, phosphates_exports: 61.2,
    tourism_receipts: 68.5, fdi_billion_mad: 12.1
  }
];

// Finances publiques détaillées (2020-2024)
export const publicFinancesData = [
  { 
    year: 2024, 
    revenues_billion_mad: 285.4, expenditures_billion_mad: 325.8, budget_balance: -40.4,
    debt_percent_gdp: 70.8, internal_financing: 65.2, external_financing: 34.8
  },
  { 
    year: 2023, 
    revenues_billion_mad: 272.1, expenditures_billion_mad: 308.5, budget_balance: -36.4,
    debt_percent_gdp: 69.2, internal_financing: 67.1, external_financing: 32.9
  },
  { 
    year: 2022, 
    revenues_billion_mad: 258.8, expenditures_billion_mad: 291.2, budget_balance: -32.4,
    debt_percent_gdp: 67.8, internal_financing: 68.9, external_financing: 31.1
  },
  { 
    year: 2021, 
    revenues_billion_mad: 245.5, expenditures_billion_mad: 274.9, budget_balance: -29.4,
    debt_percent_gdp: 66.5, internal_financing: 70.2, external_financing: 29.8
  },
  { 
    year: 2020, 
    revenues_billion_mad: 232.2, expenditures_billion_mad: 258.6, budget_balance: -26.4,
    debt_percent_gdp: 65.1, internal_financing: 71.8, external_financing: 28.2
  }
];

// Comptes nationaux détaillés (2020-2024)
export const nationalAccountsData = [
  { 
    year: 2024, 
    gdp_current_billion_mad: 1278.5, gdp_volume_billion_mad: 1156.8,
    agriculture_va_percent: 12.1, industry_va_percent: 28.4, services_va_percent: 59.5,
    growth_rate: 3.4
  },
  { 
    year: 2023, 
    gdp_current_billion_mad: 1235.2, gdp_volume_billion_mad: 1119.5,
    agriculture_va_percent: 11.8, industry_va_percent: 28.9, services_va_percent: 59.3,
    growth_rate: 1.3
  },
  { 
    year: 2022, 
    gdp_current_billion_mad: 1220.1, gdp_volume_billion_mad: 1105.2,
    agriculture_va_percent: 12.2, industry_va_percent: 28.6, services_va_percent: 59.2,
    growth_rate: 1.1
  },
  { 
    year: 2021, 
    gdp_current_billion_mad: 1207.9, gdp_volume_billion_mad: 1093.1,
    agriculture_va_percent: 12.8, industry_va_percent: 28.1, services_va_percent: 59.1,
    growth_rate: 7.9
  },
  { 
    year: 2020, 
    gdp_current_billion_mad: 1123.5, gdp_volume_billion_mad: 1013.2,
    agriculture_va_percent: 13.5, industry_va_percent: 27.5, services_va_percent: 59.0,
    growth_rate: -6.3
  }
];
