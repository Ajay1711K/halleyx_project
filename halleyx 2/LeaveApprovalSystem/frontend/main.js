document.addEventListener('DOMContentLoaded', () => {
  const user = api.getCurrentUser();
  if (user) {
    document.getElementById('loginSection').classList.add('d-none');
    document.getElementById('dashboardSection').classList.remove('d-none');
    
    // Setup Nav
    const nav = document.getElementById('navLinks');
    nav.innerHTML = `<span class="text-light me-3">${user.name} (${user.role})</span>
                     <button onclick="api.logout()" class="btn btn-sm btn-outline-light ms-2">Logout</button>`;
                     
    if(user.role === 'Manager') {
       nav.insertAdjacentHTML('afterbegin', `<a href="approvals.html" class="btn btn-sm btn-light me-3">Pending Approvals</a>`);
       document.getElementById('welcomeText').textContent = 'Welcome, Manager. Go to Approvals tab to review requests.';
    } else {
       document.getElementById('employeeDash').style.display = 'block';
       document.getElementById('welcomeText').textContent = 'Dashboard';
       loadMyLeaves(user._id);
    }
  }
});

async function seedAndLogin() {
  await api.seedUsers();
  const users = await api.getUsers();
  let html = '';
  users.forEach(u => {
    html += `<div class="col-6 mb-3"><button class="btn btn-outline-secondary w-100 py-3" onclick='login(${JSON.stringify(u)})'>Login as<br><strong>${u.name}</strong><br><small>${u.role}</small></button></div>`;
  });
  document.getElementById('userList').innerHTML = html;
}

function login(user) {
  api.setCurrentUser(user);
  window.location.reload();
}

async function loadMyLeaves(empId) {
  const leaves = await api.getEmployeeLeaves(empId);
  const tbody = document.getElementById('myLeavesBody');
  if(leaves.length === 0) {
      tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted">No leave requests found.</td></tr>';
      return;
  }
  tbody.innerHTML = leaves.map(l => `
    <tr>
      <td>${new Date(l.startDate).toLocaleDateString()} to ${new Date(l.endDate).toLocaleDateString()}</td>
      <td>${l.reason}</td>
      <td><span class="badge status-badge ${l.status.toLowerCase()}">${l.status}</span></td>
    </tr>
  `).join('');
}
