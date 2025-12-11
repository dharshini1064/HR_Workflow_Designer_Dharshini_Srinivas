import { Handle, Position, NodeProps } from 'reactflow';
import { ApprovalNodeData } from '../../types/workflow';

export default function ApprovalNode({ data }: NodeProps<ApprovalNodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-yellow-50 border-2 border-yellow-500 min-w-[180px]">
      <div className="font-semibold text-yellow-900 mb-1">{data.title || 'Approval'}</div>
      {data.approverRole && (
        <div className="text-xs text-yellow-700">Role: {data.approverRole}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-yellow-500" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-yellow-500" />
    </div>
  );
}

