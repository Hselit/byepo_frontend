import { BASE_URL } from "./config";
import axios from "axios";

export const apiClient = axios.create({
    baseURL:BASE_URL
});

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

