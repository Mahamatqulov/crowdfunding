import axios from "axios";
import { cookies } from "../lib/cookies";
import { authStore } from "@/features/auth/model";

const API = axios.create({
  baseURL: "http://91.213.99.20:4000/api/",
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = cookies.get("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshed = await authStore.refreshToken();
      if (refreshed) {
        originalRequest.headers.Authorization = `Bearer ${cookies.get(
          "access_token"
        )}`;
        return API(originalRequest);
      }
    }

    return Promise.reject(error);
  }
);

export default API;
