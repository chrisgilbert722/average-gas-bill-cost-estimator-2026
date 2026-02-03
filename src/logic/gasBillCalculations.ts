export interface GasBillInput {
    homeSize: 'small' | 'medium' | 'large' | 'xlarge';
    heatingUsage: 'low' | 'average' | 'high';
    climateZone: 'mild' | 'moderate' | 'cold';
    season: 'summer' | 'winter';
    region: 'low-cost' | 'average' | 'high-cost';
}

export interface GasBillResult {
    estimatedTherms: number;
    costPerTherm: number;
    monthlyBillLow: number;
    monthlyBillHigh: number;
    yearlyAverageLow: number;
    yearlyAverageHigh: number;
    nationalAverage: number;
}

export const defaultValues: GasBillInput = {
    homeSize: 'medium',
    heatingUsage: 'average',
    climateZone: 'moderate',
    season: 'winter',
    region: 'average'
};

export function calculateGasBill(input: GasBillInput): GasBillResult {
    // Base monthly therms by home size (winter baseline)
    const baseTherms = {
        small: 40,
        medium: 70,
        large: 100,
        xlarge: 140
    };

    // Heating usage multiplier
    const heatingMultipliers = {
        low: 0.7,
        average: 1.0,
        high: 1.4
    };

    // Climate zone multiplier
    const climateMultipliers = {
        mild: 0.6,
        moderate: 1.0,
        cold: 1.5
    };

    // Season multiplier
    const seasonMultipliers = {
        summer: 0.25,  // Minimal gas use (water heating, cooking)
        winter: 1.0
    };

    // Regional cost per therm
    const regionRates = {
        'low-cost': { low: 0.80, high: 1.10 },
        average: { low: 1.10, high: 1.50 },
        'high-cost': { low: 1.50, high: 2.20 }
    };

    // Calculate estimated therms
    const estimatedTherms = Math.round(
        baseTherms[input.homeSize] *
        heatingMultipliers[input.heatingUsage] *
        climateMultipliers[input.climateZone] *
        seasonMultipliers[input.season]
    );

    // Get regional rates
    const rates = regionRates[input.region];
    const costPerThermLow = rates.low;
    const costPerThermHigh = rates.high;

    // Calculate monthly bill
    const monthlyBillLow = estimatedTherms * costPerThermLow;
    const monthlyBillHigh = estimatedTherms * costPerThermHigh;

    // Calculate yearly average (assuming 6 winter months, 6 summer months)
    const winterTherms = baseTherms[input.homeSize] * heatingMultipliers[input.heatingUsage] * climateMultipliers[input.climateZone];
    const summerTherms = winterTherms * 0.25;
    const yearlyTherms = (winterTherms * 6) + (summerTherms * 6);
    const yearlyAverageLow = (yearlyTherms * costPerThermLow) / 12;
    const yearlyAverageHigh = (yearlyTherms * costPerThermHigh) / 12;

    // National average
    const nationalAverage = 70;

    return {
        estimatedTherms,
        costPerTherm: (costPerThermLow + costPerThermHigh) / 2,
        monthlyBillLow: Math.round(monthlyBillLow),
        monthlyBillHigh: Math.round(monthlyBillHigh),
        yearlyAverageLow: Math.round(yearlyAverageLow),
        yearlyAverageHigh: Math.round(yearlyAverageHigh),
        nationalAverage
    };
}
