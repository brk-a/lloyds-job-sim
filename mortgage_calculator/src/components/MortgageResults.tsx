import React from 'react';
import { type MortgageResult } from '../types/mortgage';
import MortgageChart from './MortgageChart';
import { type MortgageFormData } from '../types/mortgage';

interface Props {
  result: MortgageResult;
  formData: MortgageFormData;
  onBack: () => void;
}

const MortgageResults: React.FC<Props> = ({ result, formData, onBack }) => {
  const affordabilityCheck = result.monthlyPayment * 2.5 < formData.income / 12;

  return (
    <div className="results-container">
      <div className="results-header">
        <button onClick={onBack} className="back-btn">← Back</button>
        <h2>Your Mortgage Results</h2>
        {/* <div className="actions">
          <button>Save PDF</button>
          <button>Share</button>
        </div> */}
      </div>

      <div className="key-metrics">
        <div className="metric-card">
          <h3>£{result.monthlyPayment.toLocaleString()}</h3>
          <p>Monthly Payment</p>
        </div>
        <div className="metric-card">
          <h3>£{result.totalInterest.toLocaleString()}</h3>
          <p>Total Interest</p>
        </div>
        <div className="metric-card">
          <h3>{affordabilityCheck ? '✅ Affordable' : '⚠️ Review'}</h3>
          <p>Affordability Check</p>
        </div>
      </div>

      <MortgageChart result={result} />
      
      <div className="explainer">
        <p>💡 <strong>How it works:</strong> This assumes 4.5% APR. Monthly payments cover principal + interest. 
        Longer terms = lower monthly payments but more total interest.</p>
      </div>

      <footer>
        <p>Questions? <a href="#">Chat with us</a> | <a href="#">Accessibility</a></p>
      </footer>
    </div>
  );
};

export default MortgageResults;
