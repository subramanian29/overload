import { API_URL } from '../config'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.status === 204 ? null : response.json()
}

export const workoutApi = {
  fetchAll: () => request(API_URL),
  create: (workout) => request(API_URL, { method: 'POST', body: JSON.stringify(workout) }),
  update: (id, workout) => request(`${API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(workout) }),
  remove: (id) => request(`${API_URL}/${id}`, { method: 'DELETE' }),
}
