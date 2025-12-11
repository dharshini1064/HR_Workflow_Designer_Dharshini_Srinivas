import { useState, useEffect, useCallback } from 'react';
import { ReactFlowProvider } from 'reactflow';
import Sidebar from './components/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas';
import NodeFormPanel from './components/forms/NodeFormPanel';
import TestingPanel from './components/TestingPanel';
import { useWorkflow } from './hooks/useWorkflow';
import { api } from './services/api';
import { Automation } from './types/workflow';
import { validateWorkflow } from './utils/workflowValidation';

function App() {
  const {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    deleteEdge,
    onNodeClick,
    onPaneClick,
    setSelectedNode,
  } = useWorkflow();

  const [automations, setAutomations] = useState<Automation[]>([]);
  const [showTestingPanel, setShowTestingPanel] = useState(false);
  const [validationErrors, setValidationErrors] = useState<any[]>([]);

  useEffect(() => {
    api.getAutomations().then(setAutomations).catch(console.error);
  }, []);

  useEffect(() => {
    const errors = validateWorkflow(
      nodes.map((n) => n.data as any),
      edges.map((e) => ({ source: e.source, target: e.target }))
    );
    setValidationErrors(errors);
  }, [nodes, edges]);

  const handleNodeDataChange = (data: any) => {
    if (selectedNode) {
      updateNodeData(selectedNode.id, data);
    }
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNode) {
        e.preventDefault();
        deleteNode(selectedNode.id);
      }
    },
    [selectedNode, deleteNode]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <ReactFlowProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar onAddNode={addNode} />
        
        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold">HR Workflow Designer</h1>
            <div className="flex items-center gap-2">
              {validationErrors.length > 0 && (
                <div className="text-sm text-red-600">
                  {validationErrors.length} validation error(s)
                </div>
              )}
              <button
                onClick={() => setShowTestingPanel(!showTestingPanel)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {showTestingPanel ? 'Hide' : 'Show'} Testing Panel
              </button>
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            <WorkflowCanvas
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              onAddNode={addNode}
            />

            {selectedNode && (
              <NodeFormPanel
                selectedNode={selectedNode}
                onChange={handleNodeDataChange}
                automations={automations}
                onClose={() => setSelectedNode(null)}
              />
            )}

            {showTestingPanel && (
              <TestingPanel
                nodes={nodes}
                edges={edges}
                onClose={() => setShowTestingPanel(false)}
              />
            )}
          </div>

          <footer className="bg-white border-t border-gray-200 px-4 py-2 text-center text-sm text-gray-600">
            Made by Dharshini Srinivas
          </footer>
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;

