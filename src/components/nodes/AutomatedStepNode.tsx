import { Handle, Position, NodeProps } from 'reactflow';
import { AutomatedStepNodeData } from '../../types/workflow';

export default function AutomatedStepNode({ data }: NodeProps<AutomatedStepNodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-purple-50 border-2 border-purple-500 min-w-[180px]">
      <div className="font-semibold text-purple-900 mb-1">{data.title || 'Automated Step'}</div>
      {data.actionId && (
        <div className="text-xs text-purple-700">Action: {data.actionId}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-purple-500" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-purple-500" />
    </div>
  );
}

