import { useState, useMemo } from 'react';
import { Calculator, RotateCcw, Copy, CheckCircle } from 'lucide-react';
import { ThemeToggle } from './components/ThemeToggle';
import { calculateLotSize, isValid } from './utils/calculator';
import type { CalculatorInputs } from './types';

const DEFAULT_VALUES: CalculatorInputs = {
  balance: 10000,
  riskPercentage: 1,
  stopLossPips: 50
};

function App() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_VALUES);
  const [copied, setCopied] = useState(false);

  const valid = isValid(inputs);

  const result = useMemo(() => {
    if (!valid) return null;
    return calculateLotSize(inputs);
  }, [inputs, valid]);

  const handleReset = () => {
    setInputs(DEFAULT_VALUES);
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.roundedLotSize.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      <ThemeToggle />

      <div className="container mx-auto px-4 py-12 max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Calculator className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Gold Lot Size Calculator
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">XAUUSD</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Account Balance ($)
              </label>
              <input
                type="number"
                step="100"
                min="0"
                value={inputs.balance || ''}
                onChange={(e) => setInputs({ ...inputs, balance: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Risk (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={inputs.riskPercentage || ''}
                onChange={(e) => setInputs({ ...inputs, riskPercentage: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Stop Loss (Pips)
              </label>
              <input
                type="number"
                step="1"
                min="0"
                value={inputs.stopLossPips || ''}
                onChange={(e) => setInputs({ ...inputs, stopLossPips: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>
          </div>

          {result && valid && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Lot Size
                  </span>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
                    aria-label="Copy"
                  >
                    {copied ? (
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                </div>
                <div className="text-5xl font-bold text-blue-600 dark:text-blue-400">
                  {result.roundedLotSize.toFixed(2)}
                </div>
                <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-700 text-sm text-gray-600 dark:text-gray-400">
                  Risk: ${result.riskAmount.toFixed(2)}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleReset}
            className="w-full mt-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
