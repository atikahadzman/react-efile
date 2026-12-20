import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// automatically attach access token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");
    
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
});

// set token as global
export const getToken = () => localStorage.getItem("access_token");

export default api;