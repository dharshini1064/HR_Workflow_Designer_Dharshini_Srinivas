import { useState, useEffect } from 'react';
import { AutomatedStepNodeData } from '../../types/workflow';
import { Automation } from '../../types/workflow';

interface Props {
  data: AutomatedStepNodeData;
  onChange: (data: AutomatedStepNodeData) => void;
  automations: Automation[];
}

export default function AutomatedStepNodeForm({ data, onChange, automations }: Props) {
  const [title, setTitle] = useState(data.title || '');
  const [actionId, setActionId] = useState(data.actionId || '');
  const [actionParams, setActionParams] = useState<Record<string, string>>(
    data.actionParams || {}
  );

  const selectedAction = automations.find(a => a.id === actionId);

  useEffect(() => {
    onChange({
      ...data,
      title,
      actionId,
      actionParams,
    });
  }, [title, actionId, actionParams]);

  const updateParam = (paramName: string, value: string) => {
    setActionParams({ ...actionParams, [paramName]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Enter step title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Action</label>
        <select
          value={actionId}
          onChange={(e) => {
            setActionId(e.target.value);
            setActionParams({});
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">Select an action</option>
          {automations.map((automation) => (
            <option key={automation.id} value={automation.id}>
              {automation.label}
            </option>
          ))}
        </select>
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-2">Action Parameters</label>
          {selectedAction.params.map((param) => (
            <div key={param} className="mb-2">
              <input
                type="text"
                value={actionParams[param] || ''}
                onChange={(e) => updateParam(param, e.target.value)}
                placeholder={param}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

