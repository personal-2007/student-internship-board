import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  timeout: 10000
});

export async function fetchInternships(params) {
  const { data } = await api.get("/api/internships", { params });
  return data;
}

export async function fetchInternship(id) {
  const { data } = await api.get(`/api/internships/${encodeURIComponent(id)}`);
  return data;
}

export async function submitApplication(payload) {
  const { data } = await api.post("/api/applications", payload);
  return data;
}
