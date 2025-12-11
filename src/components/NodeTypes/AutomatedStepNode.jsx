import { Handle, Position } from '@xyflow/react';
import { Zap } from 'lucide-react';

const AutomatedStepNode = ({ data }) => {
  return (
    <div className="node automated-node">
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <Zap size={16} />
        <span>{data.title}</span>
      </div>
      <div className="node-content">
        <p><strong>Action:</strong> {data.action || 'No action selected'}</p>
        <div className="parameters">
          <strong>Parameters:</strong>
          {data.parameters && Object.keys(data.parameters).length > 0 ? (
            <ul>
              {Object.entries(data.parameters).map(([key, value]) => (
                <li key={key}>{key}: {value}</li>
              ))}
            </ul>
          ) : (
            <p>No parameters</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AutomatedStepNode;
