import { GasBillResult, GasBillInput } from '../logic/gasBillCalculations';

interface BreakdownTableProps { result: GasBillResult; inputs: GasBillInput; }

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
    const homeLabels = { small: 'Small (<1,000 sq ft)', medium: 'Medium (1-2k sq ft)', large: 'Large (2-3k sq ft)', xlarge: 'Extra Large (3k+ sq ft)' };
    const heatingLabels = { low: 'Low', average: 'Average', high: 'High' };
    const climateLabels = { mild: 'Mild', moderate: 'Moderate', cold: 'Cold' };
    const seasonLabels = { summer: 'Summer', winter: 'Winter' };
    const regionLabels = { 'low-cost': 'Low-cost', average: 'Average', 'high-cost': 'High-cost' };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Home Size</td><td style={{ textAlign: 'right' }}>{homeLabels[inputs.homeSize]}</td></tr>
                <tr><td>Heating Usage</td><td style={{ textAlign: 'right' }}>{heatingLabels[inputs.heatingUsage]}</td></tr>
                <tr><td>Climate Zone</td><td style={{ textAlign: 'right' }}>{climateLabels[inputs.climateZone]}</td></tr>
                <tr><td>Season</td><td style={{ textAlign: 'right' }}>{seasonLabels[inputs.season]}</td></tr>
                <tr><td>Region</td><td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Estimated Usage</td><td style={{ textAlign: 'right' }}>{result.estimatedTherms} therms</td></tr>
                <tr><td>Cost per Therm</td><td style={{ textAlign: 'right' }}>${result.costPerTherm.toFixed(2)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.monthlyBillHigh <= 100 ? 'var(--color-positive)' : 'var(--color-negative)' }}>
                    <td>Monthly Bill</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.monthlyBillLow)} – {formatCurrency(result.monthlyBillHigh)}</td>
                </tr>
                <tr><td>Yearly Average (per month)</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.yearlyAverageLow)} – {formatCurrency(result.yearlyAverageHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
