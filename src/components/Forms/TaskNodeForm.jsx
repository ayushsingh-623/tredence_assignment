import { useForm, useFieldArray } from 'react-hook-form';

const TaskNodeForm = ({ node, onSave, onCancel }) => {
  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      title: node.data.title || '',
      description: node.data.description || '',
      assignee: node.data.assignee || '',
      dueDate: node.data.dueDate || '',
      customFields: node.data.customFields || [{ key: '', value: '' }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customFields'
  });

  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="node-form">
      <h3>Task Node Configuration</h3>

      <div className="form-group">
        <label>Title *</label>
        <input {...register('title', { required: true })} placeholder="Enter task title" />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea {...register('description')} placeholder="Enter task description" rows="3" />
      </div>

      <div className="form-group">
        <label>Assignee</label>
        <input {...register('assignee')} placeholder="Enter assignee name" />
      </div>

      <div className="form-group">
        <label>Due Date</label>
        <input {...register('dueDate')} type="date" />
      </div>

      <div className="form-group">
        <label>Custom Fields (Optional)</label>
        {fields.map((field, index) => (
          <div key={field.id} className="metadata-row">
            <input
              {...register(`customFields.${index}.key`)}
              placeholder="Field name"
            />
            <input
              {...register(`customFields.${index}.value`)}
              placeholder="Field value"
            />
            <button type="button" onClick={() => remove(index)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => append({ key: '', value: '' })}>
          Add Custom Field
        </button>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default TaskNodeForm;
