import { checkSession } from '../api/api';
export async function refreshAuth() {
  try {
    const res = await checkSession();
    if (!res.ok) {
      console.error("Session check failed:", res.status);
      clearLocalAuth();
      return { ok: false };
    }
    const data = await res.json();
    console.log("DEBUG: /auth/me response:", data);
    localStorage.setItem('email', data.email || '');
    localStorage.setItem('isOutreach', data.isOutreach ? '1' : '0');
    return { ok: true, ...data };
  } catch (e) {
    console.error("Auth check error:", e);
    clearLocalAuth();
    return { ok: false };
  }
}
export function isOutreachLocal() { return localStorage.getItem('isOutreach') === '1'; }
export function clearLocalAuth() { localStorage.removeItem('email'); localStorage.removeItem('isOutreach'); }
