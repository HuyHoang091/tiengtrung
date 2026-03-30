const BASE = '/api';

async function request(url, options = {}) {
  try {
    const res = await fetch(BASE + url, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } catch (err) {
    console.warn('API Error:', err.message);
    return null;
  }
}

export const api = {
  getAllProgress: () => request('/progress'),
  createProgress: (data) => request('/progress', { method: 'POST', body: JSON.stringify(data) }),
  updateProgress: (id, data) => request(`/progress/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  getSettings: () => request('/settings/1'),
  updateSettings: (data) => request('/settings/1', { method: 'PATCH', body: JSON.stringify(data) }),

  getAllSessions: () => request('/sessions'),
  findSession: (date) => request(`/sessions?date=${date}`),
  createSession: (data) => request('/sessions', { method: 'POST', body: JSON.stringify(data) }),
  updateSession: (id, data) => request(`/sessions/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
};
