import { useState, useEffect } from 'react';
import { TaskNodeData } from '../../types/workflow';

interface Props {
  data: TaskNodeData;
  onChange: (data: TaskNodeData) => void;
}

export default function TaskNodeForm({ data, onChange }: Props) {
  const [title, setTitle] = useState(data.title || '');
  const [description, setDescription] = useState(data.description || '');
  const [assignee, setAssignee] = useState(data.assignee || '');
  const [dueDate, setDueDate] = useState(data.dueDate || '');
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>(
    data.customFields ? Object.entries(data.customFields).map(([k, v]) => ({ key: k, value: v })) : []
  );

  useEffect(() => {
    const customFieldsObj = customFields.reduce((acc, item) => {
      if (item.key) acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);

    onChange({
      ...data,
      title,
      description,
      assignee,
      dueDate,
      customFields: Object.keys(customFieldsObj).length > 0 ? customFieldsObj : undefined,
    });
  }, [title, description, assignee, dueDate, customFields]);

  const addCustomField = () => {
    setCustomFields([...customFields, { key: '', value: '' }]);
  };

  const updateCustomField = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...customFields];
    updated[index][field] = value;
    setCustomFields(updated);
  };

  const removeCustomField = (index: number) => {
    setCustomFields(customFields.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Title <span className="text-red-500">*</span></label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Enter task title"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Enter task description"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Assignee</label>
        <input
          type="text"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Enter assignee name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Due Date</label>
        <input
          type="text"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Enter due date (e.g., 2024-12-31)"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium">Custom Fields (Optional)</label>
          <button
            type="button"
            onClick={addCustomField}
            className="text-sm text-green-600 hover:text-green-800"
          >
            + Add
          </button>
        </div>
        {customFields.map((item, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={item.key}
              onChange={(e) => updateCustomField(index, 'key', e.target.value)}
              placeholder="Key"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              value={item.value}
              onChange={(e) => updateCustomField(index, 'value', e.target.value)}
              placeholder="Value"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="button"
              onClick={() => removeCustomField(index)}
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

