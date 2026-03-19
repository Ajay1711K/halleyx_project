document.addEventListener('DOMContentLoaded', () => {
  loadWorkflows();

  document.getElementById('saveWfBtn').addEventListener('click', async () => {
    const name = document.getElementById('wfName').value;
    const description = document.getElementById('wfDesc').value;
    
    if(!name) return alert('Name is required');

    try {
      const res = await api.createWorkflow({ name, description });
      // Close modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('createWfModal'));
      modal.hide();
      
      // Navigate to builder
      window.location.href = `builder.html?id=${res._id}`;
    } catch (e) {
      alert('Error creating workflow');
    }
  });
});

async function loadWorkflows() {
  const grid = document.getElementById('workflowsGrid');
  try {
    const workflows = await api.getWorkflows();
    grid.innerHTML = '';
    
    if(workflows.length === 0) {
      grid.innerHTML = '<div class="col-12 text-center text-muted py-5"><i class="bi bi-inboxes display-1"></i><p class="mt-3">No workflows found. Create one to get started.</p></div>';
      return;
    }

    workflows.forEach(wf => {
      grid.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm border-0">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start">
                <h5 class="card-title fw-bold text-truncate">${wf.name}</h5>
                <span class="badge bg-light text-dark shadow-sm border">v${wf.version}</span>
              </div>
              <p class="card-text text-muted small mt-2">${wf.description || 'No description provided.'}</p>
            </div>
            <div class="card-footer bg-white border-0 pt-0 d-flex justify-content-between">
              <a href="builder.html?id=${wf._id}" class="btn btn-sm btn-outline-primary"><i class="bi bi-gear-fill me-1"></i> Builder</a>
              <button class="btn btn-sm btn-success shadow-sm" onclick="runWorkflow('${wf._id}')"><i class="bi bi-play-fill me-1"></i> Run</button>
            </div>
          </div>
        </div>
      `;
    });
  } catch (e) {
    grid.innerHTML = '<div class="col-12 text-danger">Failed to load workflows. Make sure backend is running.</div>';
  }
}

async function runWorkflow(id) {
  const input = prompt("Enter input data as JSON (e.g. {'amount': 150, 'priority': 'High'})", "{}");
  if (input === null) return;
  
  try {
    let parsed = JSON.parse(input);
    const res = await api.startExecution(id, parsed);
    alert('Workflow started! Execution ID: ' + res._id);
    window.location.href = `executions.html`; // normally, but let's go there later
  } catch(e) {
    alert('Invalid JSON or server error');
  }
}
