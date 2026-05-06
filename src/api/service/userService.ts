import { apiClient } from "../client";


export type LoginPayload = {
  email: string;
  password: string;
};

export function register(payload:any) {
  return apiClient.post("/auth/signup", payload);
}

export function getUserById(userId:number) {
  return apiClient.get(`/user/${userId}`);
}

export function login(payload: LoginPayload) {
  return apiClient.post("/auth/login", payload);
}
