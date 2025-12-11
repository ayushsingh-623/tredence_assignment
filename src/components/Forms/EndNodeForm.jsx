import { useForm } from 'react-hook-form';

const EndNodeForm = ({ node, onSave, onCancel }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: node.data.title || '',
      endMessage: node.data.endMessage || '',
      summaryFlag: node.data.summaryFlag || false
    }
  });

  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="node-form">
      <h3>End Node Configuration</h3>

      <div className="form-group">
        <label>Title</label>
        <input {...register('title')} placeholder="Enter end node title" />
      </div>

      <div className="form-group">
        <label>End Message</label>
        <textarea {...register('endMessage')} placeholder="Enter completion message" rows="3" />
      </div>

      <div className="form-group">
        <label>
          <input {...register('summaryFlag')} type="checkbox" />
          Include workflow summary
        </label>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default EndNodeForm;
