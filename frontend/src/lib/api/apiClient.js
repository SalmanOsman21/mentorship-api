import axios from "axios";
import useAuthStore from "../store/authStore";


const API_URL = "https://mentorship-api-5mdj.onrender.com/api";

const api = axios.create({
    baseURL: API_URL,
    headers:{
        'Content-Type': 'application/json',
    },
})

// interceptor to add the authorization
api.interceptors.request.use((config) => {

    const token = useAuthStore.getState().token;

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})

// Request to response interceptor to add the token

export default api;