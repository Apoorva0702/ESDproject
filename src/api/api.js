const API_BASE = 'http://localhost:8080'; // e.g. 'http://localhost:8080' if backend runs separately

async function fetchRaw(path, opts={}) {
  return fetch(`${API_BASE}${path}`, { credentials: 'include', headers: {'Content-Type':'application/json', ...(opts.headers||{})}, ...opts });
}

export function startLogin(){ window.location.href = `${API_BASE}/login`; }
export function checkSession(){ return fetchRaw('/auth/me', { method: 'GET' }); }
export function doLogout(){ return fetchRaw('/signout', { method: 'GET' }); }
export function fetchDomains(){ return fetchRaw('/api/domains', { method: 'GET' }); }
export function fetchSpecialisations(){ return fetchRaw('/api/specialisations', { method: 'GET' }); }
export function fetchGrades(){ return fetchRaw('/api/grades', { method: 'GET' }); }
export function createPlacement(payload){ return fetchRaw('/api/placements/createoffer', { method: 'POST', body: JSON.stringify(payload) }); }
export function updatePlacement(payload){ return fetchRaw('/api/placements/updateoffer', { method: 'PUT', body: JSON.stringify(payload) }); }
export function getAllOffers(){ return fetchRaw('/api/placements/showoffers', { method: 'GET' }); }
export function getOfferById(id){ return fetchRaw(`/api/placements/${id}`, { method: 'GET' }); }
