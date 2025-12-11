import { useCallback } from 'react';
import { NodeType } from '../types/workflow';

interface Props {
  onAddNode: (type: NodeType) => void;
}

const nodeTypes: Array<{ type: NodeType; label: string; color: string }> = [
  { type: 'start', label: 'Start', color: 'bg-blue-500' },
  { type: 'task', label: 'Task', color: 'bg-green-500' },
  { type: 'approval', label: 'Approval', color: 'bg-yellow-500' },
  { type: 'automated', label: 'Automated', color: 'bg-purple-500' },
  { type: 'end', label: 'End', color: 'bg-red-500' },
];

export default function Sidebar({ onAddNode }: Props) {
  const handleDragStart = useCallback(
    (event: React.DragEvent, nodeType: NodeType) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Node Types</h2>
        <div className="space-y-2">
          {nodeTypes.map((node) => (
            <div
              key={node.type}
              draggable
              onDragStart={(e) => handleDragStart(e, node.type)}
              className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-move hover:shadow-md transition-shadow"
            >
              <div className={`w-4 h-4 rounded ${node.color}`}></div>
              <span className="font-medium capitalize">{node.label}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-4">
          Drag nodes onto the canvas to add them
        </p>
      </div>
    </div>
  );
}

