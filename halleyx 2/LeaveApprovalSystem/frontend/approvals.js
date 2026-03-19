document.addEventListener('DOMContentLoaded', () => {
  const user = api.getCurrentUser();
  if (!user || user.role !== 'Manager') {
    alert('Access Denied. Managers only.');
    window.location.href = 'index.html';
    return;
  }
  
  const nav = document.getElementById('navLinks');
  nav.innerHTML = `<span class="text-light me-3">Manager: ${user.name}</span><button onclick="api.logout()" class="btn btn-sm btn-outline-light">Logout</button>`;
  
  loadPendingLeaves(user._id);
});

async function loadPendingLeaves(managerId) {
  try {
    const leaves = await api.getManagerPendingLeaves(managerId);
    const container = document.getElementById('pendingList');
    if(leaves.length === 0) {
        container.innerHTML = '<div class="col-12 text-muted p-3 text-center">No pending requests nicely done!</div>';
        return;
    }
    
    container.innerHTML = leaves.map(l => `
      <div class="col-md-6 mb-4">
        <div class="card bg-light p-4 border border-warning shadow-sm h-100">
          <h5 class="fw-bold text-dark">${l.employeeId.name} <br><small class="text-muted fw-normal">${l.employeeId.email}</small></h5>
          <hr>
          <p class="mb-1"><strong>Dates:</strong> ${new Date(l.startDate).toLocaleDateString()} to ${new Date(l.endDate).toLocaleDateString()}</p>
          <p class="mb-3"><strong>Reason:</strong> ${l.reason}</p>
          <div class="mt-auto">
            <input type="text" id="comment-${l._id}" class="form-control mb-3" placeholder="Manager comment (optional)">
            <div class="d-flex gap-2">
              <button class="btn btn-success flex-grow-1 fw-bold" onclick="processLeave('${l._id}', 'Approved')">Approve</button>
              <button class="btn btn-danger flex-grow-1 fw-bold" onclick="processLeave('${l._id}', 'Rejected')">Reject</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  } catch(e) {
      console.error(e);
      document.getElementById('pendingList').innerHTML = '<div class="alert alert-danger">Error fetching leaves. Server might be down.</div>';
  }
}

async function processLeave(leaveId, status) {
  const comment = document.getElementById(`comment-${leaveId}`).value;
  try {
     await api.updateLeaveStatus(leaveId, status, comment);
     alert(`Leave request has been ${status}!`);
     window.location.reload();
  } catch(e) {
     alert('Error processing leave request');
  }
}
