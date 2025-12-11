import { useForm } from 'react-hook-form';

const ApprovalNodeForm = ({ node, onSave, onCancel }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: node.data.title || '',
      approverRole: node.data.approverRole || 'Manager',
      autoApproveThreshold: node.data.autoApproveThreshold || 1
    }
  });

  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="node-form">
      <h3>Approval Node Configuration</h3>

      <div className="form-group">
        <label>Title *</label>
        <input {...register('title', { required: true })} placeholder="Enter approval title" />
      </div>

      <div className="form-group">
        <label>Approver Role</label>
        <select {...register('approverRole')}>
          <option value="Manager">Manager</option>
          <option value="HRBP">HR Business Partner</option>
          <option value="Director">Director</option>
          <option value="VP">Vice President</option>
          <option value="CEO">CEO</option>
        </select>
      </div>

      <div className="form-group">
        <label>Auto-approve Threshold</label>
        <input
          {...register('autoApproveThreshold', { valueAsNumber: true })}
          type="number"
          min="1"
          placeholder="Number of approvals needed"
        />
        <small>Number of approvals required for auto-approval</small>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default ApprovalNodeForm;
