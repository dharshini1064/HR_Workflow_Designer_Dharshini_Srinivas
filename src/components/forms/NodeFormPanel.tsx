import { NodeData, Automation } from '../../types/workflow';
import StartNodeForm from './StartNodeForm';
import TaskNodeForm from './TaskNodeForm';
import ApprovalNodeForm from './ApprovalNodeForm';
import AutomatedStepNodeForm from './AutomatedStepNodeForm';
import EndNodeForm from './EndNodeForm';

interface Props {
  selectedNode: NodeData | null;
  onChange: (data: NodeData) => void;
  automations: Automation[];
  onClose: () => void;
}

export default function NodeFormPanel({ selectedNode, onChange, automations, onClose }: Props) {
  if (!selectedNode) return null;

  const renderForm = () => {
    switch (selectedNode.type) {
      case 'start':
        return <StartNodeForm data={selectedNode} onChange={onChange} />;
      case 'task':
        return <TaskNodeForm data={selectedNode} onChange={onChange} />;
      case 'approval':
        return <ApprovalNodeForm data={selectedNode} onChange={onChange} />;
      case 'automated':
        return (
          <AutomatedStepNodeForm
            data={selectedNode}
            onChange={onChange}
            automations={automations}
          />
        );
      case 'end':
        return <EndNodeForm data={selectedNode} onChange={onChange} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 h-full overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Node Configuration</h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>
      </div>
      <div className="p-4">
        <div className="mb-4">
          <div className="text-sm text-gray-500 mb-1">Node Type</div>
          <div className="font-medium capitalize">{selectedNode.type}</div>
        </div>
        {renderForm()}
      </div>
    </div>
  );
}

