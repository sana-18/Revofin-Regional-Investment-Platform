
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

// Données démographiques (2014-2024)
export const demographicData = [
  { region: 'Casablanca-Settat', year: 2024, population: 7200000, age_0_14: 23.5, age_15_59: 65.2, age_60_plus: 11.3, households: 1800000 },
  { region: 'Rabat-Salé-Kénitra', year: 2024, population: 4850000, age_0_14: 25.1, age_15_59: 63.8, age_60_plus: 11.1, households: 1200000 },
  { region: 'Marrakech-Safi', year: 2024, population: 4750000, age_0_14: 28.2, age_15_59: 62.1, age_60_plus: 9.7, households: 950000 },
  { region: 'Fès-Meknès', year: 2024, population: 4450000, age_0_14: 26.8, age_15_59: 63.5, age_60_plus: 9.7, households: 890000 },
  { region: 'Tanger-Tétouan-Al Hoceima', year: 2024, population: 3720000, age_0_14: 25.9, age_15_59: 64.2, age_60_plus: 9.9, households: 760000 },
  { region: 'Oriental', year: 2024, population: 2450000, age_0_14: 27.1, age_15_59: 62.8, age_60_plus: 10.1, households: 520000 }
];

// Marché du travail par région (2024)
export const laborMarketData = [
  { 
    region: 'Casablanca-Settat', 
    activity_rate: 47.2, 
    unemployment_rate: 9.8, 
    employment_rate: 42.6, 
    underemployment_rate: 8.5,
    activity_rate_urban: 45.8,
    activity_rate_rural: 52.1,
    activity_rate_male: 72.1,
    activity_rate_female: 22.8
  },
  { 
    region: 'Rabat-Salé-Kénitra', 
    activity_rate: 45.8, 
    unemployment_rate: 11.2, 
    employment_rate: 40.7, 
    underemployment_rate: 7.8,
    activity_rate_urban: 44.2,
    activity_rate_rural: 49.5,
    activity_rate_male: 69.8,
    activity_rate_female: 21.9
  },
  { 
    region: 'Tanger-Tétouan-Al Hoceima', 
    activity_rate: 48.5, 
    unemployment_rate: 8.9, 
    employment_rate: 44.2, 
    underemployment_rate: 9.1,
    activity_rate_urban: 46.1,
    activity_rate_rural: 53.8,
    activity_rate_male: 74.2,
    activity_rate_female: 23.1
  }
];

// PIB régional (2010-2022)
export const regionalGDPData = [
  { 
    region: 'Casablanca-Settat', 
    year: 2022, 
    gdp_billion_mad: 398.5, 
    gdp_per_capita: 55300, 
    national_contribution: 31.2,
    growth_rate: 3.8,
    agriculture_va: 8.2,
    industry_va: 32.1,
    services_va: 59.7
  },
  { 
    region: 'Rabat-Salé-Kénitra', 
    year: 2022, 
    gdp_billion_mad: 245.2, 
    gdp_per_capita: 50500, 
    national_contribution: 19.2,
    growth_rate: 3.5,
    agriculture_va: 12.5,
    industry_va: 25.8,
    services_va: 61.7
  },
  { 
    region: 'Tanger-Tétouan-Al Hoceima', 
    year: 2022, 
    gdp_billion_mad: 156.8, 
    gdp_per_capita: 42100, 
    national_contribution: 12.3,
    growth_rate: 4.2,
    agriculture_va: 15.1,
    industry_va: 35.2,
    services_va: 49.7
  }
];

// Éducation
export const educationData = [
  { 
    region: 'Casablanca-Settat', 
    literacy_rate_2014: 78.5, 
    literacy_rate_2004: 69.2,
    primary_net_enrollment: 98.5,
    secondary_net_enrollment: 89.2,
    college_girls_enrollment: 92.1,
    gross_enrollment_2017: 85.4,
    gross_enrollment_2001: 62.8
  },
  { 
    region: 'Rabat-Salé-Kénitra', 
    literacy_rate_2014: 81.2, 
    literacy_rate_2004: 72.1,
    primary_net_enrollment: 99.1,
    secondary_net_enrollment: 91.5,
    college_girls_enrollment: 94.2,
    gross_enrollment_2017: 87.8,
    gross_enrollment_2001: 65.2
  }
];

// Emploi par secteur (2019-2023)
export const sectorEmploymentData = [
  { sector: 'Agriculture', employment_2023: 3250000, employment_2019: 3480000, change_percent: -6.6 },
  { sector: 'Industrie', employment_2023: 1280000, employment_2019: 1220000, change_percent: 4.9 },
  { sector: 'BTP', employment_2023: 1150000, employment_2019: 1080000, change_percent: 6.5 },
  { sector: 'Services', employment_2023: 4320000, employment_2019: 3950000, change_percent: 9.4 },
  { sector: 'Tourisme', employment_2023: 850000, employment_2019: 780000, change_percent: 9.0 }
];

// Comptes extérieurs (2009-2024)
export const externalAccountsData = [
  { 
    year: 2024, 
    exports_billion_mad: 385.2, 
    imports_billion_mad: 578.1, 
    trade_balance: -192.9,
    automobile_exports: 135.8,
    textile_exports: 42.5,
    phosphates_exports: 78.9,
    tourism_receipts: 95.3,
    fdi_billion_mad: 18.5
  },
  { 
    year: 2023, 
    exports_billion_mad: 368.5, 
    imports_billion_mad: 542.8, 
    trade_balance: -174.3,
    automobile_exports: 128.2,
    textile_exports: 39.8,
    phosphates_exports: 72.1,
    tourism_receipts: 88.7,
    fdi_billion_mad: 16.8
  }
];

// Finances publiques (2009-2024)
export const publicFinancesData = [
  { 
    year: 2024, 
    revenues_billion_mad: 285.4, 
    expenditures_billion_mad: 325.8, 
    budget_balance: -40.4,
    debt_percent_gdp: 70.8,
    internal_financing: 65.2,
    external_financing: 34.8
  },
  { 
    year: 2023, 
    revenues_billion_mad: 272.1, 
    expenditures_billion_mad: 308.5, 
    budget_balance: -36.4,
    debt_percent_gdp: 69.2,
    internal_financing: 67.1,
    external_financing: 32.9
  }
];

// Comptes nationaux (2013-2023)
export const nationalAccountsData = [
  { 
    year: 2023, 
    gdp_current_billion_mad: 1278.5, 
    gdp_volume_billion_mad: 1156.8,
    agriculture_va_percent: 12.1,
    industry_va_percent: 28.4,
    services_va_percent: 59.5,
    growth_rate: 3.4
  },
  { 
    year: 2022, 
    gdp_current_billion_mad: 1235.2, 
    gdp_volume_billion_mad: 1119.5,
    agriculture_va_percent: 11.8,
    industry_va_percent: 28.9,
    services_va_percent: 59.3,
    growth_rate: 1.3
  }
];

// Indicateurs sectoriels (2012-2022)
export const sectorIndicatorsData = [
  { 
    sector: 'Agriculture', 
    year: 2022, 
    contribution_percent: 12.1, 
    growth_rate: 4.2, 
    employment_millions: 3.25,
    investment_billion_mad: 18.5,
    productivity_index: 95.2
  },
  { 
    sector: 'Industrie', 
    year: 2022, 
    contribution_percent: 28.4, 
    growth_rate: 3.8, 
    employment_millions: 1.28,
    investment_billion_mad: 85.2,
    productivity_index: 112.8
  },
  { 
    sector: 'Technologies', 
    year: 2022, 
    contribution_percent: 7.2, 
    growth_rate: 8.5, 
    employment_millions: 0.32,
    investment_billion_mad: 28.4,
    productivity_index: 145.6
  }
];
