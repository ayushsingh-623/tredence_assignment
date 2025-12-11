import { useForm, useFieldArray } from 'react-hook-form';

const StartNodeForm = ({ node, onSave, onCancel }) => {
  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      title: node.data.title || '',
      metadata: node.data.metadata || [{ key: '', value: '' }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'metadata'
  });

  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="node-form">
      <h3>Start Node Configuration</h3>

      <div className="form-group">
        <label>Title</label>
        <input {...register('title', { required: true })} placeholder="Enter title" />
      </div>

      <div className="form-group">
        <label>Metadata (Optional)</label>
        {fields.map((field, index) => (
          <div key={field.id} className="metadata-row">
            <input
              {...register(`metadata.${index}.key`)}
              placeholder="Key"
            />
            <input
              {...register(`metadata.${index}.value`)}
              placeholder="Value"
            />
            <button type="button" onClick={() => remove(index)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => append({ key: '', value: '' })}>
          Add Metadata
        </button>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default StartNodeForm;
