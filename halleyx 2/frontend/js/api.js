const API_BASE_URL = 'http://localhost:5000/api';

const api = {
  // Workflows
  getWorkflows: async () => {
    const res = await fetch(`${API_BASE_URL}/workflows`);
    return res.json();
  },
  getWorkflowById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/workflows/${id}`);
    return res.json();
  },
  createWorkflow: async (data) => {
    const res = await fetch(`${API_BASE_URL}/workflows`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  // Steps
  getStepsByWorkflow: async (workflowId) => {
    const res = await fetch(`${API_BASE_URL}/steps/workflow/${workflowId}`);
    return res.json();
  },
  createStep: async (data) => {
    const res = await fetch(`${API_BASE_URL}/steps`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  // Rules
  getRulesByStep: async (stepId) => {
    const res = await fetch(`${API_BASE_URL}/rules/step/${stepId}`);
    return res.json();
  },
  createRule: async (data) => {
    const res = await fetch(`${API_BASE_URL}/rules`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  // Executions
  getExecutions: async () => {
    const res = await fetch(`${API_BASE_URL}/executions`);
    return res.json();
  },
  startExecution: async (workflowId, inputData) => {
    const res = await fetch(`${API_BASE_URL}/executions/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId, inputData })
    });
    return res.json();
  },
  getLogs: async (executionId) => {
    const res = await fetch(`${API_BASE_URL}/logs/execution/${executionId}`);
    return res.json();
  }
};
