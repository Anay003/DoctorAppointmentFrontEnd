import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7250/api",
});

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem("token", token);
  } 
  else {
    localStorage.removeItem("token");
  }
}

export function authHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};  // Attach token manually before every request
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


export default api;
