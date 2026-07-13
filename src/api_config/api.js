import axios from "axios";

const backend_uri = import.meta.env.VITE_BACKEND_URL

const api = axios.create({
  baseURL: backend_uri,
  withCredentials: true,
});
export default api;