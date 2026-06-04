import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api/v1",
});

// Attach token automatically if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;