import axios from "axios";

// API client utama
const api = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});

export default api;
