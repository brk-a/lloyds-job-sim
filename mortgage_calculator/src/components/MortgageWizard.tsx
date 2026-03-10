import React, { useState } from 'react';
import { type MortgageFormData, type MortgageResult } from '../types/mortgage';
import MortgageResults from './MortgageResults';

const MortgageWizard: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<MortgageFormData>({
    deposit: 0,
    price: 300000,
    income: 60000,
    term: 25
  });
  const [result, setResult] = useState<MortgageResult | null>(null);

  const calculateMortgage = (): MortgageResult => {
    const principal = formData.price - formData.deposit;
    const monthlyRate = 0.045 / 12; // 4.5% APR
    const payments = formData.term * 12;

    const monthlyPayment = principal * 
      (monthlyRate * Math.pow(1 + monthlyRate, payments)) / 
      (Math.pow(1 + monthlyRate, payments) - 1);

    const totalPaid = monthlyPayment * payments;
    const totalInterest = totalPaid - principal;

    return {
      monthlyPayment: Number(monthlyPayment.toFixed(0)),
      totalInterest: Number(totalInterest.toFixed(0)),
      totalCost: Number(totalPaid.toFixed(0)),
      principal
    };
  };

  const handleInputChange = (field: keyof MortgageFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: Number(value) || 0
    }));
  };

  const nextStep = () => {
    if (step === 1) {
      const calcResult = calculateMortgage();
      setResult(calcResult);
      setStep(2);
    }
  };

  const prevStep = () => setStep(1);

  return (
    <div className="wizard-container">
      {step === 1 && (
        <div className="step-one">
          <h2>Step 1 of 2: Your Details</h2>
          <div className="form-group">
            <label title="e.g. 10% of home price (£30k for £300k home)">
              Home Price (£)
              <input
                type="number"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                aria-label="Home price"
              />
            </label>
          </div>
          <div className="form-group">
            <label title="Your deposit amount">
              Deposit (£)
              <input
                type="number"
                value={formData.deposit}
                onChange={(e) => handleInputChange('deposit', e.target.value)}
                aria-label="Deposit amount"
              />
            </label>
          </div>
          <div className="form-group">
            <label title="Annual salary for affordability check">
              Income (£/yr)
              <input
                type="number"
                value={formData.income}
                onChange={(e) => handleInputChange('income', e.target.value)}
                aria-label="Annual income"
              />
            </label>
          </div>
          <div className="form-group">
            <label>
              Term (years)
              <select 
                value={formData.term} 
                onChange={(e) => handleInputChange('term', e.target.value)}
                aria-label="Mortgage term"
              >
                <option value={15}>15 years</option>
                <option value={25}>25 years</option>
                <option value={30}>30 years</option>
              </select>
            </label>
          </div>
          <button 
            onClick={nextStep}
            disabled={formData.price <= 0 || formData.deposit < 0}
            className="primary-btn"
          >
            See Results
          </button>
        </div>
      )}

      {step === 2 && result && (
        <MortgageResults result={result} formData={formData} onBack={prevStep} />
      )}
    </div>
  );
};

export default MortgageWizard;
