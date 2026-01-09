import type { Currency, StopLossUnit } from '../types';

interface CalculatorFormProps {
  accountCurrency: Currency;
  riskAmount: number;
  stopLoss: number;
  stopLossUnit: StopLossUnit;
  xauusdPrice: number;
  contractSize: number;
  onAccountCurrencyChange: (value: Currency) => void;
  onRiskAmountChange: (value: number) => void;
  onStopLossChange: (value: number) => void;
  onStopLossUnitChange: (value: StopLossUnit) => void;
  onXauusdPriceChange: (value: number) => void;
  onContractSizeChange: (value: number) => void;
}

export function CalculatorForm({
  accountCurrency,
  riskAmount,
  stopLoss,
  stopLossUnit,
  xauusdPrice,
  contractSize,
  onAccountCurrencyChange,
  onRiskAmountChange,
  onStopLossChange,
  onStopLossUnitChange,
  onXauusdPriceChange,
  onContractSizeChange
}: CalculatorFormProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Account Currency
        </label>
        <select
          value={accountCurrency}
          onChange={(e) => onAccountCurrencyChange(e.target.value as Currency)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          <option value="USD">USD</option>
          <option value="AUD">AUD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Risk Amount ({accountCurrency})
        </label>
        <input
          type="number"
          step="0.01"
          min="0"
          value={riskAmount}
          onChange={(e) => onRiskAmountChange(parseFloat(e.target.value) || 0)}
          placeholder="How much you're willing to lose"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Stop Loss Size
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            step="0.1"
            min="0"
            value={stopLoss}
            onChange={(e) => onStopLossChange(parseFloat(e.target.value) || 0)}
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
          <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 overflow-hidden">
            <button
              onClick={() => onStopLossUnitChange('points')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                stopLossUnit === 'points'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              Points
            </button>
            <button
              onClick={() => onStopLossUnitChange('pips')}
              className={`px-4 py-2 text-sm font-medium transition-colors border-l border-gray-300 dark:border-gray-600 ${
                stopLossUnit === 'pips'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              Pips
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            XAUUSD Price
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={xauusdPrice}
            onChange={(e) => onXauusdPriceChange(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Contract Size (oz per lot)
          </label>
          <input
            type="number"
            step="1"
            min="1"
            value={contractSize}
            onChange={(e) => onContractSizeChange(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
      </div>
    </div>
  );
}
