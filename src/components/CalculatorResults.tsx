import { Copy, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import type { CalculationResult } from '../types';

interface CalculatorResultsProps {
  result: CalculationResult;
  showRounded: boolean;
  onToggleRounded: () => void;
}

export function CalculatorResults({ result, showRounded, onToggleRounded }: CalculatorResultsProps) {
  const [copied, setCopied] = useState(false);

  const displayedLotSize = showRounded ? result.roundedLotSize : result.lotSize;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(displayedLotSize.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Recommended Lot Size
          </h3>
          <button
            onClick={copyToClipboard}
            className="p-2 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
            aria-label="Copy result"
          >
            {copied ? (
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            ) : (
              <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
          </button>
        </div>
        <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
          {displayedLotSize.toFixed(2)}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          lots
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="roundedToggle"
          checked={showRounded}
          onChange={onToggleRounded}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label htmlFor="roundedToggle" className="text-sm text-gray-700 dark:text-gray-300">
          Round down to broker step size
          {showRounded && result.roundedLotSize !== result.lotSize && (
            <span className="text-gray-500 dark:text-gray-400 ml-1">
              (from {result.lotSize.toFixed(2)})
            </span>
          )}
        </label>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
          Calculation Breakdown
        </h4>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Price Move:</span>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              ${result.priceMove.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Loss per 1.00 lot:</span>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              ${result.lossPerLot.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {result.formula}
          </div>
        </div>
      </div>
    </div>
  );
}
