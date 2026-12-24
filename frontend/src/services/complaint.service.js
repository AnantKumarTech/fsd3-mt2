const API = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "/api" : "http://localhost:5000/api")
).replace(/\/$/, "");

export async function request(path, options = {}) {
  try {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.message || `Request failed (${response.status})`);
    return payload;
  } catch (error) {
    if (error instanceof TypeError) throw new Error("Unable to reach the API. Check your connection and try again.");
    throw error;
  }
}
export const getComplaints = (filters = {}) => {
  const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
  return request(`/complaints${params.toString() ? `?${params}` : ""}`);
};
export const getComplaint = id => request(`/complaints/${id}`);
export const createComplaint = data => request("/complaints", { method: "POST", body: JSON.stringify(data) });
export const updateComplaint = (id, data) => request(`/complaints/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteComplaint = id => request(`/complaints/${id}`, { method: "DELETE" });
export const getDashboard = () => request("/dashboard");
