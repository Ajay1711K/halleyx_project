const urlParams = new URLSearchParams(window.location.search);
const workflowId = urlParams.get('id');
let currentSteps = [];
let currentWf = null;
let selectedStepId = null;

document.addEventListener('DOMContentLoaded', async () => {
  if(!workflowId) {
    alert('Workflow ID missing');
    window.location.href = 'workflows.html';
    return;
  }

  try {
    currentWf = await api.getWorkflowById(workflowId);
    document.getElementById('wfTitleDisplay').textContent = `Builder: ${currentWf.name}`;
    await refreshSteps();
  } catch(e) {
    alert('Failed to load workflow.');
  }

  document.getElementById('addStepForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('stepName').value;
    const type = document.getElementById('stepType').value;
    let configStr = document.getElementById('stepConfig').value;
    
    let config = {};
    try {
      config = JSON.parse(configStr);
    } catch(err) {
      alert('Invalid JSON config'); return;
    }

    const order = currentSteps.length + 1;

    try {
      await api.createStep({ workflowId, name, type, config, order });
      document.getElementById('addStepForm').reset();
      document.getElementById('stepConfig').value = '{}';
      await refreshSteps();
    } catch(error) {
      alert('Error creating step');
    }
  });

  document.getElementById('addRuleForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if(!selectedStepId) return;

    const condition = document.getElementById('ruleCondition').value;
    let nextStepId = document.getElementById('ruleNextStep').value;
    if (nextStepId === 'END') nextStepId = null;
    const priority = document.getElementById('rulePriority').value;

    try {
      await api.createRule({ stepId: selectedStepId, condition, nextStepId, priority });
      document.getElementById('addRuleForm').reset();
      document.getElementById('rulePriority').value = '10';
      await loadRulesForStep(selectedStepId);
    } catch(err) {
      alert('Error creating rule');
    }
  });
});

async function refreshSteps() {
  const container = document.getElementById('stepsList');
  try {
    currentSteps = await api.getStepsByWorkflow(workflowId);
    if(currentSteps.length === 0) {
      container.innerHTML = '<div class="text-muted"><i class="bi bi-info-circle me-2"></i>No steps added yet. Use the panel on the left to add your first step.</div>';
      return;
    }

    container.innerHTML = '';
    currentSteps.forEach((step, idx) => {
      let bgClass = '';
      let icon = '';
      if(step.type === 'Task') { bgClass = 'bg-task'; icon = 'bi-gear-fill text-primary'; }
      if(step.type === 'Approval') { bgClass = 'bg-approval'; icon = 'bi-person-check-fill text-warning'; }
      if(step.type === 'Notification') { bgClass = 'bg-notification'; icon = 'bi-envelope-paper-fill text-success'; }

      container.innerHTML += `
        <div class="card w-75 shadow-sm border-0 draggable-step ${bgClass}">
          <div class="card-body d-flex justify-content-between align-items-center py-3">
             <div class="d-flex align-items-center">
                <span class="badge bg-secondary me-3 rounded-pill fs-6">${step.order}</span>
                <div>
                  <h6 class="mb-0 fw-bold"><i class="bi ${icon} me-2"></i>${step.name}</h6>
                  <small class="text-muted">${step.type}</small>
                </div>
             </div>
             <div>
                <button class="btn btn-sm btn-outline-dark" onclick="openRulesModal('${step._id}', '${step.name}')">
                  <i class="bi bi-bezier2 me-1"></i>Rules
                </button>
                <button class="btn btn-sm btn-outline-danger ms-2" onclick="deleteStep('${step._id}')">
                   <i class="bi bi-trash"></i>
                </button>
             </div>
          </div>
        </div>
        ${idx < currentSteps.length - 1 ? '<div class="text-secondary"><i class="bi bi-arrow-down fs-4"></i></div>' : ''}
      `;
    });
  } catch(e) {
    container.innerHTML = '<div class="text-danger">Failed to load steps.</div>';
  }
}

async function deleteStep(id) {
  if(!confirm('Are you sure you want to delete this step?')) return;
  try {
    const defaultHeaders = { method: 'DELETE' };
    await fetch(`${API_BASE_URL}/steps/${id}`, defaultHeaders);
    await refreshSteps();
  } catch(e) { alert('Error deleting'); }
}

async function openRulesModal(stepId, stepName) {
  selectedStepId = stepId;
  document.getElementById('modalStepName').textContent = stepName;
  
  // Populate next step dropdown
  const select = document.getElementById('ruleNextStep');
  select.innerHTML = '<option value="END">-- End Workflow --</option>';
  currentSteps.forEach(s => {
    if(s._id !== stepId) { // Prevent self-loop in simple rules
      select.innerHTML += `<option value="${s._id}">${s.name} (Step ${s.order})</option>`;
    }
  });

  await loadRulesForStep(stepId);
  const modal = new bootstrap.Modal(document.getElementById('rulesModal'));
  modal.show();
}

async function loadRulesForStep(stepId) {
  const list = document.getElementById('rulesList');
  try {
    const rules = await api.getRulesByStep(stepId);
    if(rules.length === 0) {
      list.innerHTML = '<div class="list-group-item text-muted text-center py-4 bg-transparent border-0">No rules defined. <br>The workflow will proceed to the next step linearly.</div>';
      return;
    }

    list.innerHTML = '';
    rules.forEach(rule => {
      let nextStepName = 'End Workflow';
      if(rule.nextStepId) {
        const nStep = currentSteps.find(s => s._id === rule.nextStepId);
        if(nStep) nextStepName = nStep.name;
      }

      list.innerHTML += `
        <div class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <span class="badge bg-dark me-2">Prio: ${rule.priority}</span>
            <span class="fw-bold font-monospace text-primary bg-light px-2 py-1 rounded border">IF <span class="text-dark">${rule.condition}</span></span>
            <br>
            <span class="small text-muted mt-1 d-inline-block"><i class="bi bi-arrow-return-right ms-2 me-1"></i>THEN go to: <strong class="text-dark">${nextStepName}</strong></span>
          </div>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteRule('${rule._id}')"><i class="bi bi-trash"></i></button>
        </div>
      `;
    });
  } catch(e) {
    list.innerHTML = '<div class="text-danger p-3">Error loading rules.</div>';
  }
}

async function deleteRule(id) {
  try {
    await fetch(`${API_BASE_URL}/rules/${id}`, { method: 'DELETE' });
    await loadRulesForStep(selectedStepId);
  } catch(e) { alert('Error deleting rule'); }
}
