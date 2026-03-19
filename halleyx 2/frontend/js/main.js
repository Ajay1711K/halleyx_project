document.addEventListener('DOMContentLoaded', async () => {
  try {
    const workflows = await api.getWorkflows();
    const executions = await api.getExecutions();

    // Stats
    document.getElementById('totalWorkflows').textContent = workflows.length;
    document.getElementById('totalExecutions').textContent = executions.length;
    
    let successCount = executions.filter(e => e.status === 'Completed').length;
    let successRate = executions.length > 0 ? Math.round((successCount / executions.length) * 100) : 0;
    document.getElementById('successRate').textContent = `${successRate}%`;

    // Recent table
    const tbody = document.querySelector('#recentExecutionsTable tbody');
    let html = '';
    executions.slice(0, 5).forEach(ex => {
      // Find workflow name locally (simple way)
      const wf = workflows.find(w => w._id === ex.workflowId);
      const wfName = wf ? wf.name : 'Unknown';
      let statusBadge = '';
      if(ex.status === 'Completed') statusBadge = '<span class="badge bg-success">Completed</span>';
      else if(ex.status === 'Failed') statusBadge = '<span class="badge bg-danger">Failed</span>';
      else if(ex.status === 'Pending') statusBadge = '<span class="badge bg-warning text-dark">Pending</span>';
      else statusBadge = '<span class="badge bg-primary">Running</span>';

      html += `
        <tr>
          <td><small class="text-muted">${ex._id}</small></td>
          <td class="fw-bold">${wfName}</td>
          <td>${statusBadge}</td>
          <td>${new Date(ex.createdAt).toLocaleString()}</td>
          <td>
            <a href="logs.html?executionId=${ex._id}" class="btn btn-sm btn-outline-secondary">View Logs</a>
          </td>
        </tr>
      `;
    });
    
    if (executions.length === 0) {
      html = '<tr><td colspan="5" class="text-center text-muted py-4">No recent executions found.</td></tr>';
    }
    
    tbody.innerHTML = html;

  } catch (error) {
    console.error('Error loading dashboard', error);
  }
});
