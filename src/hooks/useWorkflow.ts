import { useState, useCallback } from 'react';
import {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import { NodeData, NodeType } from '../types/workflow';

const initialNodeId = () => `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
  );

  const addNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      const id = initialNodeId();
      const baseData: Partial<NodeData> = {
        id,
        type,
        label: type.charAt(0).toUpperCase() + type.slice(1),
      };

      let nodeData: NodeData;
      switch (type) {
        case 'start':
          nodeData = { ...baseData, type: 'start', title: 'Start' } as NodeData;
          break;
        case 'task':
          nodeData = {
            ...baseData,
            type: 'task',
            title: 'Task',
            description: '',
            assignee: '',
            dueDate: '',
          } as NodeData;
          break;
        case 'approval':
          nodeData = {
            ...baseData,
            type: 'approval',
            title: 'Approval',
            approverRole: '',
            autoApproveThreshold: 0,
          } as NodeData;
          break;
        case 'automated':
          nodeData = {
            ...baseData,
            type: 'automated',
            title: 'Automated Step',
            actionId: '',
            actionParams: {},
          } as NodeData;
          break;
        case 'end':
          nodeData = {
            ...baseData,
            type: 'end',
            endMessage: 'End',
            summary: false,
          } as NodeData;
          break;
        default:
          nodeData = baseData as NodeData;
      }

      const newNode: Node = {
        id,
        type,
        position,
        data: nodeData,
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes]
  );

  const updateNodeData = useCallback(
    (nodeId: string, data: NodeData) => {
      setNodes((nds) =>
        nds.map((node) => (node.id === nodeId ? { ...node, data } : node))
      );
      if (selectedNode?.id === nodeId) {
        setSelectedNode(data);
      }
    },
    [setNodes, selectedNode]
  );

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId));
      setEdges((eds) =>
        eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId)
      );
      if (selectedNode?.id === nodeId) {
        setSelectedNode(null);
      }
    },
    [setNodes, setEdges, selectedNode]
  );

  const deleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
    },
    [setEdges]
  );

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node.data as NodeData);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return {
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
  };
}

