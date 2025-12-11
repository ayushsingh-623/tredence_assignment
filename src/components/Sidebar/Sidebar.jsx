import { Play, CheckSquare, CheckCircle, Zap, Square } from 'lucide-react';

const Sidebar = ({ onAddNode }) => {
  const nodeTypes = [
    { type: 'start', label: 'Start Node', icon: Play, color: '#10b981' },
    { type: 'task', label: 'Task Node', icon: CheckSquare, color: '#3b82f6' },
    { type: 'approval', label: 'Approval Node', icon: CheckCircle, color: '#f59e0b' },
    { type: 'automated', label: 'Automated Step', icon: Zap, color: '#8b5cf6' },
    { type: 'end', label: 'End Node', icon: Square, color: '#ef4444' },
  ];

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="sidebar">
      <h3>Node Palette</h3>
      <div className="node-palette">
        {nodeTypes.map(({ type, label, icon: Icon, color }) => (
          <div
            key={type}
            className="node-item"
            draggable
            onDragStart={(event) => onDragStart(event, type)}
          >
            <Icon size={16} style={{ color }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
