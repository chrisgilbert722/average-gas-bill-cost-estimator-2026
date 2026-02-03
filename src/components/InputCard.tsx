import { GasBillInput } from '../logic/gasBillCalculations';

interface InputCardProps { inputs: GasBillInput; onInputChange: (newInputs: Partial<GasBillInput>) => void; }

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="homeSize">Home Size</label>
            <select id="homeSize" value={inputs.homeSize} onChange={(e) => onInputChange({ homeSize: e.target.value as GasBillInput['homeSize'] })}>
                <option value="small">Small (under 1,000 sq ft)</option>
                <option value="medium">Medium (1,000-2,000 sq ft)</option>
                <option value="large">Large (2,000-3,000 sq ft)</option>
                <option value="xlarge">Extra Large (3,000+ sq ft)</option>
            </select>

            <label htmlFor="heatingUsage">Heating Usage Level</label>
            <select id="heatingUsage" value={inputs.heatingUsage} onChange={(e) => onInputChange({ heatingUsage: e.target.value as GasBillInput['heatingUsage'] })}>
                <option value="low">Low (keep it cool)</option>
                <option value="average">Average</option>
                <option value="high">High (keep it warm)</option>
            </select>

            <label htmlFor="climateZone">Climate Zone</label>
            <select id="climateZone" value={inputs.climateZone} onChange={(e) => onInputChange({ climateZone: e.target.value as GasBillInput['climateZone'] })}>
                <option value="mild">Mild (minimal heating needed)</option>
                <option value="moderate">Moderate</option>
                <option value="cold">Cold (harsh winters)</option>
            </select>

            <label htmlFor="season">Season</label>
            <select id="season" value={inputs.season} onChange={(e) => onInputChange({ season: e.target.value as GasBillInput['season'] })}>
                <option value="winter">Winter (heating season)</option>
                <option value="summer">Summer (minimal use)</option>
            </select>

            <label htmlFor="region">Region (Rate Tier)</label>
            <select id="region" value={inputs.region} onChange={(e) => onInputChange({ region: e.target.value as GasBillInput['region'] })}>
                <option value="low-cost">Low-cost states</option>
                <option value="average">Average</option>
                <option value="high-cost">High-cost states</option>
            </select>
        </div>
    );
}
