import { Handle, Position } from '@xyflow/react';
import { CheckSquare } from 'lucide-react';

const TaskNode = ({ data }) => {
  return (
    <div className="node task-node">
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <CheckSquare size={16} />
        <span>{data.title}</span>
      </div>
      <div className="node-content">
        <p><strong>Description:</strong> {data.description || 'No description'}</p>
        <p><strong>Assignee:</strong> {data.assignee || 'Unassigned'}</p>
        <p><strong>Due:</strong> {data.dueDate || 'No due date'}</p>
      </div>
    </div>
  );
};

export default TaskNode;
