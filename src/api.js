const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5180";

export function authHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const defaultOpts = { headers: authHeaders(), credentials: "same-origin" };
  const merged = {
    ...defaultOpts,
    ...options,
    headers: { ...(defaultOpts.headers || {}), ...(options.headers || {}) },
  };
  const res = await fetch(url, merged);
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    const err = new Error(res.statusText || "API Error");
    err.status = res.status;
    err.response = data;
    throw err;
  }
  return data;
}
