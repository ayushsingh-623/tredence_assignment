import { Handle, Position } from '@xyflow/react';
import { CheckCircle } from 'lucide-react';

const ApprovalNode = ({ data }) => {
  return (
    <div className="node approval-node">
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <CheckCircle size={16} />
        <span>{data.title}</span>
      </div>
      <div className="node-content">
        <p><strong>Approver:</strong> {data.approverRole || 'Not specified'}</p>
        <p><strong>Threshold:</strong> {data.autoApproveThreshold || 1} approval(s)</p>
      </div>
    </div>
  );
};

export default ApprovalNode;
