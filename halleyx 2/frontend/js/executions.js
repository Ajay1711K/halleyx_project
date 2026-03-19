document.addEventListener('DOMContentLoaded', loadExecutions);

async function loadExecutions() {
  const tbody = document.querySelector('#executionsTable tbody');
  
  try {
    const executions = await api.getExecutions();
    
    if(executions.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No executions found. Go to Workflows and run one.</td></tr>';
      return;
    }

    let html = '';
    executions.forEach(ex => {
      let statusBadge = '';
      if(ex.status === 'Completed') statusBadge = '<span class="badge bg-success">Completed</span>';
      else if(ex.status === 'Failed') statusBadge = '<span class="badge bg-danger">Failed</span>';
      else if(ex.status === 'Pending') statusBadge = '<span class="badge bg-warning text-dark"><i class="bi bi-hourglass-split"></i> Pending</span>';
      else statusBadge = '<span class="badge bg-primary spinner-grow spinner-grow-sm px-2 py-1"><span class="visually-hidden">Running</span></span> Running';

      html += `
        <tr>
          <td><small class="text-muted font-monospace">${ex._id}</small></td>
          <td><small class="font-monospace">${ex.workflowId}</small></td>
          <td>${statusBadge}</td>
          <td><pre class="bg-light p-1 rounded small mb-0" style="max-width: 200px; overflow: hidden; text-overflow: ellipsis;">${JSON.stringify(ex.inputData)}</pre></td>
          <td>${new Date(ex.createdAt).toLocaleString()}</td>
          <td>
            <a href="logs.html?executionId=${ex._id}" class="btn btn-sm btn-outline-dark"><i class="bi bi-list-task me-1"></i> Logs</a>
          </td>
        </tr>
      `;
    });
    
    tbody.innerHTML = html;
  } catch (error) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger py-4">Error loading executions. Server might be down.</td></tr>';
  }
}
