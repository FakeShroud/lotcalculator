export interface CalculatorInputs {
  balance: number;
  riskPercentage: number;
  stopLossPips: number;
}

export interface CalculationResult {
  riskAmount: number;
  lotSize: number;
  roundedLotSize: number;
}
