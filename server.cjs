const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Custom route for simulate endpoint
server.post('/simulate', (req, res) => {
  const { nodes, edges } = req.body;
  
  // Simple validation
  const errors = [];
  if (!nodes || nodes.length === 0) {
    errors.push('Workflow must have at least one node');
  }
  
  const startNodes = nodes.filter(n => n.data?.type === 'start');
  if (startNodes.length === 0) {
    errors.push('Workflow must have a Start node');
  }
  
  const endNodes = nodes.filter(n => n.data?.type === 'end');
  if (endNodes.length === 0) {
    errors.push('Workflow must have an End node');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      workflowId: 'sim_' + Date.now(),
      status: 'failed',
      steps: [],
      errors,
    });
  }

  // Simulate workflow execution
  const steps = [];
  const startNode = startNodes[0];
  
  // Simulate execution starting from start node
  const visited = new Set();
  const queue = [{ nodeId: startNode.id, nodeType: startNode.data.type }];
  
  let stepIndex = 0;
  while (queue.length > 0 && stepIndex < 20) {
    const current = queue.shift();
    if (visited.has(current.nodeId)) continue;
    
    visited.add(current.nodeId);
    
    const nodeData = nodes.find(n => n.id === current.nodeId)?.data;
    const nodeTitle = nodeData?.title || nodeData?.label || current.nodeId;
    
    // Add step for current node
    steps.push({
      nodeId: current.nodeId,
      nodeType: current.nodeType,
      status: 'completed',
      message: `Executed ${current.nodeType} node: ${nodeTitle}`,
      timestamp: new Date(Date.now() + stepIndex * 1000).toISOString(),
    });
    
    // Find next nodes
    const outgoingEdges = edges.filter(e => e.source === current.nodeId);
    outgoingEdges.forEach(edge => {
      const nextNode = nodes.find(n => n.id === edge.target);
      if (nextNode && !visited.has(nextNode.id)) {
        queue.push({ nodeId: nextNode.id, nodeType: nextNode.data.type });
      }
    });
    
    stepIndex++;
  }

  res.json({
    workflowId: 'sim_' + Date.now(),
    status: 'success',
    steps,
  });
});

server.use(router);
server.listen(3001, () => {
  console.log('JSON Server is running on http://localhost:3001');
});

