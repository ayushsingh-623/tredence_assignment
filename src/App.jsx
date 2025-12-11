import { useCallback, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './App.css';

// Import custom node types
import StartNode from './components/NodeTypes/StartNode';
import TaskNode from './components/NodeTypes/TaskNode';
import ApprovalNode from './components/NodeTypes/ApprovalNode';
import AutomatedStepNode from './components/NodeTypes/AutomatedStepNode';
import EndNode from './components/NodeTypes/EndNode';

// Import forms
import StartNodeForm from './components/Forms/StartNodeForm';
import TaskNodeForm from './components/Forms/TaskNodeForm';
import ApprovalNodeForm from './components/Forms/ApprovalNodeForm';
import AutomatedStepNodeForm from './components/Forms/AutomatedStepNodeForm';
import EndNodeForm from './components/Forms/EndNodeForm';

// Import components
import Sidebar from './components/Sidebar/Sidebar';
import SimulationPanel from './components/SimulationPanel/SimulationPanel';

// Define node types
const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode,
};

// Initial nodes
const initialNodes = [
  {
    id: '1',
    type: 'start',
    position: { x: 250, y: 25 },
    data: { title: 'Start Workflow' },
  },
];

const initialEdges = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
    setShowForm(true);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setShowForm(false);
  }, []);

  const addNode = (type, position) => {
    const newNode = {
      id: `${nodes.length + 1}`,
      type,
      position,
      data: { title: `${type.charAt(0).toUpperCase() + type.slice(1)} Node` },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const onSaveNode = (data) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNode.id
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    );
    setShowForm(false);
    setSelectedNode(null);
  };

  const onCancelForm = () => {
    setShowForm(false);
    setSelectedNode(null);
  };

  const renderForm = () => {
    if (!selectedNode || !showForm) return null;

    const formProps = {
      node: selectedNode,
      onSave: onSaveNode,
      onCancel: onCancelForm,
    };

    switch (selectedNode.type) {
      case 'start':
        return <StartNodeForm {...formProps} />;
      case 'task':
        return <TaskNodeForm {...formProps} />;
      case 'approval':
        return <ApprovalNodeForm {...formProps} />;
      case 'automated':
        return <AutomatedStepNodeForm {...formProps} />;
      case 'end':
        return <EndNodeForm {...formProps} />;
      default:
        return null;
    }
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      // Use currentTarget to get the canvas container bounds (more robust)
      const bounds = event.currentTarget.getBoundingClientRect();
      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      addNode(type, position);
    },
    [addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>HR Workflow Designer</h1>
      </header>
      <div className="app-content">
        <Sidebar onAddNode={addNode} />
        <div className="canvas-container" onDrop={onDrop} onDragOver={onDragOver}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant="dots" gap={12} size={1} />
          </ReactFlow>
        </div>
        <SimulationPanel nodes={nodes} edges={edges} />
        {showForm && (
          <div className="form-overlay">
            <div className="form-modal">
              {renderForm()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
