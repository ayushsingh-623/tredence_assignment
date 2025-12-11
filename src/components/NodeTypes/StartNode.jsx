import { Handle, Position } from '@xyflow/react';
import { Play } from 'lucide-react';

const StartNode = ({ data }) => {
  return (
    <div className="node start-node">
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <Play size={16} />
        <span>{data.title}</span>
      </div>
      <div className="node-content">
        {data.metadata && data.metadata.length > 0 && (
          <div className="metadata">
            <strong>Metadata:</strong>
            <ul>
              {data.metadata.map((item, index) => (
                item.key && <li key={index}>{item.key}: {item.value}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartNode;
