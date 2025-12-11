import { Handle, Position, NodeProps } from 'reactflow';
import { TaskNodeData } from '../../types/workflow';

export default function TaskNode({ data }: NodeProps<TaskNodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-green-50 border-2 border-green-500 min-w-[180px]">
      <div className="font-semibold text-green-900 mb-1">{data.title || 'Task'}</div>
      {data.assignee && (
        <div className="text-xs text-green-700">Assignee: {data.assignee}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-green-500" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-green-500" />
    </div>
  );
}

