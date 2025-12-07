import axios from "axios";

// Use environment variable (VITE_API_URL) or fallback to port 5000
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : "http://localhost:5000/api",
});

export default api;
