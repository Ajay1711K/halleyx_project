const urlParams = new URLSearchParams(window.location.search);
const executionId = urlParams.get('executionId');

document.addEventListener('DOMContentLoaded', async () => {
  if(!executionId) {
    alert('Execution ID is missing');
    window.location.href = 'executions.html';
    return;
  }

  document.getElementById('execIdDisplay').textContent = `Tracking Execution: ${executionId}`;

  try {
    // We could fetch Execution Details directly, but we can also display logs
    const logs = await api.getLogs(executionId);
    
    // Attempt logic for fetching the execution independently if there's a resume button needed
    const defaultHeaders = {};
    const res = await fetch(`${API_BASE_URL}/executions/${executionId}`);
    const executionData = await res.json();
    renderExecutionInfo(executionData);
    
    renderLogs(logs);

  } catch(e) {
    document.getElementById('logsContainer').innerHTML = '<div class="alert alert-danger">Error loading logs.</div>';
    document.getElementById('executionDetails').innerHTML = '<div class="text-danger">Error loading details.</div>';
  }
});

function renderExecutionInfo(ex) {
  const container = document.getElementById('executionDetails');
  
  let statusBadge = '';
  if(ex.status === 'Completed') statusBadge = '<span class="badge bg-success">Completed</span>';
  else if(ex.status === 'Failed') statusBadge = '<span class="badge bg-danger">Failed</span>';
  else if(ex.status === 'Pending') statusBadge = '<span class="badge bg-warning text-dark"><i class="bi bi-hourglass-split"></i> Pending</span>';
  else statusBadge = '<span class="badge bg-primary">Running</span>';

  let html = `
    <ul class="list-group list-group-flush mb-3">
      <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent px-0">
        Status <span>${statusBadge}</span>
      </li>
      <li class="list-group-item bg-transparent px-0 border-bottom-0">
        <small class="text-muted d-block">Input Data:</small>
        <pre class="bg-light p-2 rounded small mt-1 border">${JSON.stringify(ex.inputData, null, 2)}</pre>
      </li>
    </ul>
  `;
  
  if(ex.status === 'Pending') {
    html += `
      <div class="alert alert-warning border-warning border small text-dark p-2 text-center" role="alert">
        <i class="bi bi-exclamation-triangle-fill"></i> Waiting for manual approval.
      </div>
      <button class="btn btn-warning w-100 fw-bold shadow-sm" onclick="resumeExecution()"><i class="bi bi-check-circle me-1"></i> Approve & Resume</button>
    `;
  }

  container.innerHTML = html;
}

function renderLogs(logs) {
  const container = document.getElementById('logsContainer');
  
  if(logs.length === 0) {
    container.innerHTML = '<div class="text-muted text-center">No logs generated yet.</div>';
    return;
  }

  let html = '<div class="position-absolute h-100 border-start ms-4" style="left:12px; top:10px; z-index:0; border-left: 2px dashed #dee2e6 !important;"></div>';
  
  logs.forEach(log => {
    let icon = 'bi-circle-fill text-secondary';
    let alertClass = 'bg-light';
    
    if(log.action === 'Workflow Started' || log.action === 'Workflow Completed') {
      icon = 'bi-check-circle-fill text-success';
      alertClass = 'bg-success bg-opacity-10 border-success border';
    } else if (log.action === 'Step Failed') {
      icon = 'bi-x-circle-fill text-danger';
      alertClass = 'bg-danger bg-opacity-10 border-danger border';
    } else if (log.action === 'Workflow Paused') {
      icon = 'bi-pause-circle-fill text-warning';
      alertClass = 'bg-warning bg-opacity-10 border-warning border';
    } else if (log.action === 'Rule Matched') {
      icon = 'bi-diagram-2-fill text-primary';
    } else {
      icon = 'bi-play-circle-fill text-primary';
    }

    let stepInfo = log.stepId ? `<strong>Step: </strong>${log.stepId.name || log.stepId} <br>` : '';

    html += `
      <div class="d-flex position-relative mb-4 z-1">
        <div class="me-3 mt-1 bg-white px-1">
           <i class="bi ${icon} fs-5"></i>
        </div>
        <div class="w-100 card border-0 shadow-sm ${alertClass}">
          <div class="card-body py-2 px-3">
             <div class="d-flex justify-content-between align-items-center mb-1">
                <h6 class="mb-0 fw-bold">${log.action}</h6>
                <small class="text-muted" style="font-size: 0.70rem;">${new Date(log.createdAt).toLocaleTimeString()}</small>
             </div>
             <p class="mb-0 small text-secondary">
               ${stepInfo}
               <code>${JSON.stringify(log.result)}</code>
             </p>
          </div>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

async function resumeExecution() {
  const defaultHeaders = { 'Content-Type': 'application/json' };
  try {
    await fetch(`${API_BASE_URL}/executions/${executionId}/resume`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify({ approved: true })
    });
    window.location.reload();
  } catch(e) { alert('Error resuming workflow'); }
}
