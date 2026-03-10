export interface MortgageFormData {
  deposit: number;
  price: number;
  income: number;
  term: number;
}

export interface MortgageResult {
  monthlyPayment: number;
  totalInterest: number;
  totalCost: number;
  principal: number;
}
