import { useState, useEffect } from 'react';
import { EndNodeData } from '../../types/workflow';

interface Props {
  data: EndNodeData;
  onChange: (data: EndNodeData) => void;
}

export default function EndNodeForm({ data, onChange }: Props) {
  const [endMessage, setEndMessage] = useState(data.endMessage || '');
  const [summary, setSummary] = useState(data.summary || false);

  useEffect(() => {
    onChange({
      ...data,
      endMessage,
      summary,
    });
  }, [endMessage, summary]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">End Message</label>
        <input
          type="text"
          value={endMessage}
          onChange={(e) => setEndMessage(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          placeholder="Enter end message"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="summary"
          checked={summary}
          onChange={(e) => setSummary(e.target.checked)}
          className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
        />
        <label htmlFor="summary" className="ml-2 text-sm font-medium">
          Include Summary
        </label>
      </div>
    </div>
  );
}

