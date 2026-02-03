import { GasBillResult } from '../logic/gasBillCalculations';

interface ResultsPanelProps { result: GasBillResult; }

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
    const bgColor = result.monthlyBillHigh <= 100 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Monthly Gas Bill</h2>
            <div className="hero-number">{formatCurrency(result.monthlyBillLow)} – {formatCurrency(result.monthlyBillHigh)}</div>
            <div className="hero-label">your estimated monthly natural gas cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{result.estimatedTherms} therms</div>
                    <div className="stat-label">Monthly Usage</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.yearlyAverageLow)} – {formatCurrency(result.yearlyAverageHigh)}</div>
                    <div className="stat-label">Yearly Average/Month</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.nationalAverage)}</div>
                    <div className="stat-label">National Average</div>
                </div>
            </div>
        </div>
    );
}
