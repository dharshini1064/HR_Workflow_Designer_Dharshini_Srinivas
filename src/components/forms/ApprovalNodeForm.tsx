import { useState, useEffect } from 'react';
import { ApprovalNodeData } from '../../types/workflow';

interface Props {
  data: ApprovalNodeData;
  onChange: (data: ApprovalNodeData) => void;
}

export default function ApprovalNodeForm({ data, onChange }: Props) {
  const [title, setTitle] = useState(data.title || '');
  const [approverRole, setApproverRole] = useState(data.approverRole || '');
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(
    data.autoApproveThreshold?.toString() || '0'
  );

  useEffect(() => {
    onChange({
      ...data,
      title,
      approverRole,
      autoApproveThreshold: parseInt(autoApproveThreshold) || 0,
    });
  }, [title, approverRole, autoApproveThreshold]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="Enter approval title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Approver Role</label>
        <select
          value={approverRole}
          onChange={(e) => setApproverRole(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
        >
          <option value="">Select role</option>
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="VP">VP</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Auto-approve Threshold</label>
        <input
          type="number"
          value={autoApproveThreshold}
          onChange={(e) => setAutoApproveThreshold(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="Enter threshold (0-100)"
          min="0"
          max="100"
        />
        <p className="text-xs text-gray-500 mt-1">Auto-approve if score is above this threshold</p>
      </div>
    </div>
  );
}

