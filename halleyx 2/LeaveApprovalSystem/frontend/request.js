document.addEventListener('DOMContentLoaded', () => {
  const user = api.getCurrentUser();
  if (!user || user.role !== 'Employee') {
    alert('Only employees can request leave.');
    window.location.href = 'index.html';
    return;
  }
  
  const nav = document.getElementById('navLinks');
  nav.innerHTML = `<span class="text-light me-3">${user.name}</span><button onclick="api.logout()" class="btn btn-sm btn-outline-light">Logout</button>`;
  
  document.getElementById('leaveForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if(!user.managerId) {
      alert('You have no manager assigned to approve this.');
      return;
    }
    const data = {
      employeeId: user._id,
      managerId: user.managerId._id || user.managerId, 
      startDate: document.getElementById('startDate').value,
      endDate: document.getElementById('endDate').value,
      reason: document.getElementById('reason').value
    };
    
    try {
      await api.submitLeave(data);
      alert('Leave requested successfully!');
      window.location.href = 'index.html';
    } catch(err) {
      console.error(err);
      alert('Error submitting leave. Make sure the backend server is running.');
    }
  });
});
