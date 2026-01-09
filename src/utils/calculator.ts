import type { CalculatorInputs, CalculationResult } from '../types';

const PIP_VALUE = 10;
const CONTRACT_SIZE = 100;
const BROKER_STEP = 0.01;

export function calculateLotSize(inputs: CalculatorInputs): CalculationResult {
  const riskAmount = inputs.balance * (inputs.riskPercentage / 100);
  const lossPerLot = inputs.stopLossPips * PIP_VALUE;
  const lotSize = lossPerLot > 0 ? riskAmount / lossPerLot : 0;
  const roundedLotSize = Math.floor(lotSize / BROKER_STEP) * BROKER_STEP;

  return {
    riskAmount,
    lotSize: parseFloat(lotSize.toFixed(2)),
    roundedLotSize: parseFloat(roundedLotSize.toFixed(2))
  };
}

export function isValid(inputs: CalculatorInputs): boolean {
  return inputs.balance > 0 && inputs.riskPercentage > 0 && inputs.stopLossPips > 0;
}
