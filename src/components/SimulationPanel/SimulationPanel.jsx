import { useState } from 'react';
import { Play, AlertTriangle, CheckCircle } from 'lucide-react';

const SimulationPanel = ({ nodes, edges }) => {
  const [simulationResult, setSimulationResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const validateWorkflow = () => {
    const errors = [];

    // Check if there's exactly one start node
    const startNodes = nodes.filter(node => node.type === 'start');
    if (startNodes.length === 0) {
      errors.push('Workflow must have a start node');
    } else if (startNodes.length > 1) {
      errors.push('Workflow can only have one start node');
    }

    // Check if there's at least one end node
    const endNodes = nodes.filter(node => node.type === 'end');
    if (endNodes.length === 0) {
      errors.push('Workflow must have at least one end node');
    }

    // Check for isolated nodes
    const connectedNodeIds = new Set();
    edges.forEach(edge => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });

    const isolatedNodes = nodes.filter(node => !connectedNodeIds.has(node.id) && node.type !== 'start');
    if (isolatedNodes.length > 0) {
      errors.push(`Found ${isolatedNodes.length} isolated node(s)`);
    }

    return errors;
  };

  const simulateWorkflow = async () => {
    setIsSimulating(true);
    setSimulationResult(null);

    try {
      const validationErrors = validateWorkflow();
      if (validationErrors.length > 0) {
        setSimulationResult({
          success: false,
          errors: validationErrors,
          logs: []
        });
        return;
      }

      const response = await fetch('/simulate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const result = await response.json();
      setSimulationResult(result);
    } catch (error) {
      setSimulationResult({
        success: false,
        errors: ['Simulation failed: ' + error.message],
        logs: []
      });
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="simulation-panel">
      <h3 className="panel-title">Workflow Simulation</h3>

      <button
        className="simulate-btn"
        onClick={simulateWorkflow}
        disabled={isSimulating}
      >
        <Play size={16} />
        {isSimulating ? 'Simulating...' : 'Run Simulation'}
      </button>

      {simulationResult && (
        <div className="simulation-result">
          <div className="result-header">
            {simulationResult.success ? (
              <CheckCircle size={20} className="success-icon" />
            ) : (
              <AlertTriangle size={20} className="error-icon" />
            )}
            <span>{simulationResult.success ? 'Success' : 'Failed'}</span>
          </div>

          {simulationResult.errors && simulationResult.errors.length > 0 && (
            <div className="errors">
              <h4>Validation Errors:</h4>
              <ul>
                {simulationResult.errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {simulationResult.logs && simulationResult.logs.length > 0 && (
            <div className="logs">
              <h4>Execution Logs:</h4>
              <div className="log-entries">
                {simulationResult.logs.map((log, index) => (
                  <div key={index} className="log-entry">
                    <span className="timestamp">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className="node-type">{log.nodeType}</span>
                    <span className="action">{log.action}</span>
                    <span className={`status ${log.status}`}>{log.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SimulationPanel;
