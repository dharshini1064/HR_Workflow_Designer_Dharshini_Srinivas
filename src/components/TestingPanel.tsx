import { useState } from 'react';
import { SimulationResult, SimulationStep } from '../types/workflow';
import { api } from '../services/api';

interface Props {
  nodes: any[];
  edges: any[];
  onClose: () => void;
}

export default function TestingPanel({ nodes, edges, onClose }: Props) {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSimulate = async () => {
    setIsRunning(true);
    setError(null);
    setResult(null);

    try {
      const workflow = { nodes, edges };
      const simulationResult = await api.simulateWorkflow(workflow);
      setResult(simulationResult);
    } catch (err: any) {
      setError(err.message || 'Failed to simulate workflow');
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusColor = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      case 'running':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="w-96 bg-white border-l border-gray-200 h-full overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Workflow Testing</h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>
      </div>

      <div className="p-4 space-y-4">
        <button
          onClick={handleSimulate}
          disabled={isRunning}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? 'Running Simulation...' : 'Run Simulation'}
        </button>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Status:</span>
              <span
                className={`px-2 py-1 rounded text-sm ${
                  result.status === 'success'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {result.status.toUpperCase()}
              </span>
            </div>

            {result.errors && result.errors.length > 0 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="font-medium text-red-800 mb-2">Errors:</div>
                <ul className="list-disc list-inside text-sm text-red-700">
                  {result.errors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <div className="font-medium mb-2">Execution Steps:</div>
              <div className="space-y-2">
                {result.steps.map((step, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-md border ${getStatusColor(step.status)}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium capitalize">{step.nodeType}</span>
                      <span className="text-xs capitalize">{step.status}</span>
                    </div>
                    <div className="text-sm opacity-75">{step.message}</div>
                    <div className="text-xs opacity-50 mt-1">
                      {new Date(step.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

