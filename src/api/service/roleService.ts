import { apiClient } from "../client";

export function getRoles() {
  return apiClient.get("/auth/roles");
}
