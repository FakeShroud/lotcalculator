import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface AdvancedSettingsProps {
  pointSize: number;
  pipSize: number;
  brokerStepSize: number;
  onPointSizeChange: (value: number) => void;
  onPipSizeChange: (value: number) => void;
  onBrokerStepSizeChange: (value: number) => void;
  onPreset: () => void;
}

export function AdvancedSettings({
  pointSize,
  pipSize,
  brokerStepSize,
  onPointSizeChange,
  onPipSizeChange,
  onBrokerStepSizeChange,
  onPreset
}: AdvancedSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-800/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-gray-900 dark:text-gray-100">
          Advanced Settings
        </span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Brokers can define XAUUSD pip/point differently—adjust these if needed.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Point Size ($)
              </label>
              <input
                type="number"
                step="0.001"
                value={pointSize}
                onChange={(e) => onPointSizeChange(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Pip Size ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={pipSize}
                onChange={(e) => onPipSizeChange(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                1 pip = {(pipSize / pointSize).toFixed(0)} points
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Broker Step Size
              </label>
              <input
                type="number"
                step="0.01"
                value={brokerStepSize}
                onChange={(e) => onBrokerStepSizeChange(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>
          </div>

          <button
            onClick={onPreset}
            className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
          >
            Load Typical XAUUSD Preset
          </button>
        </div>
      )}
    </div>
  );
}
