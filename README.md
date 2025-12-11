# HR Workflow Designer

A production-ready React application for visually designing and testing HR workflows. Built with React Flow, TypeScript, and modern React patterns.

## Overview

This application enables HR administrators to create, configure, and simulate internal workflows such as employee onboarding, leave approvals, and document verification through an intuitive drag-and-drop interface.

## Features

### Core Capabilities
- **Visual Workflow Builder**: Drag-and-drop canvas with React Flow
- **5 Custom Node Types**: Start, Task, Approval, Automated Step, and End nodes
- **Dynamic Node Configuration**: Type-specific forms with validation
- **Workflow Validation**: Real-time checks for cycles, disconnected nodes, and structural integrity
- **Workflow Simulation**: Step-by-step execution testing with detailed logs
- **Mock API Integration**: RESTful endpoints for automation actions and workflow simulation

### Technical Excellence
- **Type-Safe Architecture**: Full TypeScript implementation with discriminated unions
- **Modular Design**: Separation of concerns across components, hooks, services, and utilities
- **Extensible Framework**: Easy to add new node types, validation rules, and API endpoints
- **Modern React Patterns**: Custom hooks, controlled components, and efficient state management

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation
```bash
npm install
```

### Running the Application

**Terminal 1 - API Server:**
```bash
npm run api
```

**Terminal 2 - Development Server:**
```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Architecture

### Project Structure
```
src/
├── components/
│   ├── forms/              # Node configuration forms (type-specific)
│   ├── nodes/              # Custom React Flow node components
│   ├── Sidebar.tsx         # Node type palette
│   ├── TestingPanel.tsx    # Workflow simulation interface
│   └── WorkflowCanvas.tsx  # Main React Flow canvas
├── hooks/
│   └── useWorkflow.ts      # Workflow state management
├── services/
│   └── api.ts              # API client abstraction
├── types/
│   └── workflow.ts         # TypeScript type definitions
└── utils/
    └── workflowValidation.ts # Validation logic
```

### Design Principles

1. **State Management**: Custom `useWorkflow` hook encapsulates all workflow operations
2. **Type Safety**: Discriminated unions ensure compile-time type checking
3. **API Abstraction**: Service layer enables easy backend integration
4. **Component Modularity**: Each node type has dedicated form and visual components
5. **Validation**: Extensible validation utility with real-time feedback

## Node Types & Configuration

| Node Type | Required Fields | Optional Fields |
|-----------|----------------|----------------|
| **Start** | Title | Metadata (key-value pairs) |
| **Task** | Title | Description, Assignee, Due Date, Custom Fields |
| **Approval** | Title | Approver Role, Auto-approve Threshold |
| **Automated** | Title, Action | Action Parameters (dynamic) |
| **End** | End Message | Summary Flag |

## API Endpoints

### `GET /api/automations`
Returns available automation actions.

**Response:**
```json
[
  {
    "id": "send_email",
    "label": "Send Email",
    "params": ["to", "subject", "body"]
  }
]
```

### `POST /api/simulate`
Simulates workflow execution with step-by-step results.

**Request:**
```json
{
  "nodes": [...],
  "edges": [...]
}
```

**Response:**
```json
{
  "workflowId": "sim_1234567890",
  "status": "success",
  "steps": [
    {
      "nodeId": "node_123",
      "nodeType": "start",
      "status": "completed",
      "message": "Executed start node: Onboarding",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

## Implementation Status

### ✅ Completed Requirements

**Deliverables:**
- React application (Vite)
- React Flow canvas with 5 custom node types
- Node configuration forms for all node types
- Mock API integration (GET /automations, POST /simulate)
- Workflow testing/sandbox panel
- Comprehensive README

**Functional Requirements:**
- Drag-and-drop nodes from sidebar
- Connect nodes with edges
- Select and edit nodes
- Delete nodes/edges (keyboard shortcuts)
- Auto-validation (cycles, disconnected nodes, structure)
- All node type forms with required/optional fields
- Dynamic form fields based on automation actions
- Workflow serialization and simulation
- Step-by-step execution logging

**Architecture:**
- Clean folder structure
- Separation of canvas, node, and API logic
- Reusable custom hooks
- Scalable abstractions
- Thoughtful component decomposition
- Extensible form structure
- Clear TypeScript interfaces

**Bonus Features:**
- Mini-map (React Flow built-in)
- Zoom controls (React Flow built-in)
- Real-time validation feedback

### 🔮 Future Enhancements

With additional time, these features would add significant value:
- Export/Import workflows as JSON
- Node templates and workflow templates
- Undo/Redo functionality
- Visual validation errors on nodes
- Auto-layout algorithms
- Node version history
- Collaborative editing
- Workflow analytics

## Technical Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **React Flow 11** - Workflow visualization
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **JSON Server** - Mock API server
- **Axios** - HTTP client

## Assumptions

- No authentication required (as specified)
- No backend persistence (workflows are session-based)
- Mock API for demonstration purposes
- Modern browser support (ES6+)
- Single workflow editing at a time

## Extensibility Guide

### Adding a New Node Type

1. Add type to `NodeType` union in `types/workflow.ts`
2. Create node component in `components/nodes/`
3. Create form component in `components/forms/`
4. Register in `components/nodes/index.ts`
5. Add initialization in `hooks/useWorkflow.ts`

### Adding Validation Rules

Extend `utils/workflowValidation.ts` with new validation functions.

### Adding API Endpoints

Extend `services/api.ts` with new methods following the existing pattern.

---

**Made by Dharshini Srinivas**
