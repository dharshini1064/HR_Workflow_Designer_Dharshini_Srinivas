import { Handle, Position, NodeProps } from 'reactflow';
import { EndNodeData } from '../../types/workflow';

export default function EndNode({ data }: NodeProps<EndNodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-red-50 border-2 border-red-500 min-w-[150px]">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="font-semibold text-red-900">{data.endMessage || 'End'}</div>
      </div>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-red-500" />
    </div>
  );
}

