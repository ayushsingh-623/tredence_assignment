import { useForm, useFieldArray } from 'react-hook-form';
import { useState, useEffect } from 'react';

const AutomatedStepNodeForm = ({ node, onSave, onCancel }) => {
  const [automations, setAutomations] = useState([]);
  const [selectedAction, setSelectedAction] = useState(node.data.action || '');

  const { register, handleSubmit, control, watch } = useForm({
    defaultValues: {
      title: node.data.title || '',
      action: node.data.action || '',
      parameters: node.data.parameters || {}
    }
  });

  const watchedAction = watch('action');

  useEffect(() => {
    // Fetch available automations
    fetch('/automations')
      .then(response => response.json())
      .then(data => setAutomations(data))
      .catch(error => console.error('Error fetching automations:', error));
  }, []);

  useEffect(() => {
    setSelectedAction(watchedAction);
  }, [watchedAction]);

  const getSelectedAutomation = () => {
    return automations.find(auto => auto.id === selectedAction);
  };

  const onSubmit = (data) => {
    onSave(data);
  };

  const selectedAutomation = getSelectedAutomation();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="node-form">
      <h3>Automated Step Configuration</h3>

      <div className="form-group">
        <label>Title *</label>
        <input {...register('title', { required: true })} placeholder="Enter automation title" />
      </div>

      <div className="form-group">
        <label>Action</label>
        <select {...register('action')}>
          <option value="">Select an action</option>
          {automations.map(auto => (
            <option key={auto.id} value={auto.id}>{auto.label}</option>
          ))}
        </select>
      </div>

      {selectedAutomation && selectedAutomation.params && (
        <div className="form-group">
          <label>Parameters</label>
          {selectedAutomation.params.map(param => (
            <div key={param} className="parameter-row">
              <label>{param}:</label>
              <input
                {...register(`parameters.${param}`)}
                placeholder={`Enter ${param}`}
              />
            </div>
          ))}
        </div>
      )}

      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default AutomatedStepNodeForm;
