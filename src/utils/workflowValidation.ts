import { NodeData } from '../types/workflow';

export interface ValidationError {
  nodeId: string;
  message: string;
}

export function validateWorkflow(
  nodes: NodeData[],
  edges: { source: string; target: string }[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check for start node
  const startNodes = nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ nodeId: '', message: 'Workflow must have at least one Start node' });
  } else if (startNodes.length > 1) {
    startNodes.forEach(node => {
      errors.push({ nodeId: node.id, message: 'Workflow can only have one Start node' });
    });
  }

  // Check for end node
  const endNodes = nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ nodeId: '', message: 'Workflow must have at least one End node' });
  }

  // Check for cycles (simple check)
  const visited = new Set<string>();
  const recStack = new Set<string>();

  function hasCycle(nodeId: string): boolean {
    if (recStack.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;

    visited.add(nodeId);
    recStack.add(nodeId);

    const outgoingEdges = edges.filter(e => e.source === nodeId);
    for (const edge of outgoingEdges) {
      if (hasCycle(edge.target)) return true;
    }

    recStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id) && hasCycle(node.id)) {
      errors.push({ nodeId: node.id, message: 'Workflow contains a cycle' });
    }
  }

  // Check for disconnected nodes
  const connectedNodes = new Set<string>();
  edges.forEach(edge => {
    connectedNodes.add(edge.source);
    connectedNodes.add(edge.target);
  });

  nodes.forEach(node => {
    if (!connectedNodes.has(node.id) && node.type !== 'start' && node.type !== 'end') {
      errors.push({ nodeId: node.id, message: 'Node is not connected to the workflow' });
    }
  });

  return errors;
}

