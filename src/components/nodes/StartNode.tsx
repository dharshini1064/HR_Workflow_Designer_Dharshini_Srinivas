import { Handle, Position, NodeProps } from 'reactflow';
import { StartNodeData } from '../../types/workflow';

export default function StartNode({ data }: NodeProps<StartNodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-blue-50 border-2 border-blue-500 min-w-[150px]">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        <div className="font-semibold text-blue-900">{data.title || 'Start'}</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-blue-500" />
    </div>
  );
}

