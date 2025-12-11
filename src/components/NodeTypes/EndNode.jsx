import { Handle, Position } from '@xyflow/react';
import { Square } from 'lucide-react';

const EndNode = ({ data }) => {
  return (
    <div className="node end-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <Square size={16} />
        <span>{data.title}</span>
      </div>
      <div className="node-content">
        <p><strong>Message:</strong> {data.endMessage || 'Workflow completed'}</p>
        <p><strong>Summary:</strong> {data.summaryFlag ? 'Yes' : 'No'}</p>
      </div>
    </div>
  );
};

export default EndNode;
