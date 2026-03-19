const API_BASE_URL = 'http://localhost:5001/api';

const api = {
  getCurrentUser: () => JSON.parse(localStorage.getItem('user')),
  setCurrentUser: (user) => localStorage.setItem('user', JSON.stringify(user)),
  logout: () => { localStorage.removeItem('user'); window.location.href='index.html'; },
  
  seedUsers: async () => {
    const res = await fetch(`${API_BASE_URL}/users/seed`, { method: 'POST' });
    return res.json();
  },
  getUsers: async () => {
    const res = await fetch(`${API_BASE_URL}/users`);
    return res.json();
  },
  submitLeave: async (data) => {
    const res = await fetch(`${API_BASE_URL}/leaves`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  getEmployeeLeaves: async (employeeId) => {
    const res = await fetch(`${API_BASE_URL}/leaves/employee/${employeeId}`);
    return res.json();
  },
  getManagerPendingLeaves: async (managerId) => {
    const res = await fetch(`${API_BASE_URL}/leaves/manager/${managerId}/pending`);
    return res.json();
  },
  updateLeaveStatus: async (id, status, managerComment) => {
    const res = await fetch(`${API_BASE_URL}/leaves/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, managerComment })
    });
    return res.json();
  }
};
