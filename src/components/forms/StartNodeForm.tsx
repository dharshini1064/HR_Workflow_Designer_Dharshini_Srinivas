import { useState, useEffect } from 'react';
import { StartNodeData } from '../../types/workflow';

interface Props {
  data: StartNodeData;
  onChange: (data: StartNodeData) => void;
}

export default function StartNodeForm({ data, onChange }: Props) {
  const [title, setTitle] = useState(data.title || '');
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(
    data.metadata ? Object.entries(data.metadata).map(([k, v]) => ({ key: k, value: v })) : []
  );

  useEffect(() => {
    const metadataObj = metadata.reduce((acc, item) => {
      if (item.key) acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);

    onChange({
      ...data,
      title,
      metadata: Object.keys(metadataObj).length > 0 ? metadataObj : undefined,
    });
  }, [title, metadata]);

  const addMetadataField = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const updateMetadata = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...metadata];
    updated[index][field] = value;
    setMetadata(updated);
  };

  const removeMetadata = (index: number) => {
    setMetadata(metadata.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Start Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter start title"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium">Metadata (Optional)</label>
          <button
            type="button"
            onClick={addMetadataField}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            + Add
          </button>
        </div>
        {metadata.map((item, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={item.key}
              onChange={(e) => updateMetadata(index, 'key', e.target.value)}
              placeholder="Key"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              value={item.value}
              onChange={(e) => updateMetadata(index, 'value', e.target.value)}
              placeholder="Value"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => removeMetadata(index)}
              className="px-3 py-2 text-red-600 hover:text-red-800"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

