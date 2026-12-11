const API_BASE = '/api';

/**
 * Centralized Fetch API wrapper.
 * Automatically attaches JWT token from localStorage and handles JSON parsing & HTTP errors.
 */
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('nova_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}
