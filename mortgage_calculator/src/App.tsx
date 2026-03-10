import React from 'react';
import MortgageWizard from './components/MortgageWizard';
import './MortgageCalc.css';

const App: React.FC = () => {
  return (
    <div className="calc-container">
      <header>
        <h1>Mortgage Calculator</h1>
        <span className="help-icon" title="Step-by-step mortgage calculator. Enter your details to see payments.">?</span>
      </header>
      <MortgageWizard />
    </div>
  );
};

export default App;
