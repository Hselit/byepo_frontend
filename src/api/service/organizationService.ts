import { apiClient } from "../client";

export function getOrganizations() {
  return apiClient.get("/organizations");
}

export function createOrganizations(payload:any) {
  return apiClient.post("/organizations", payload);
}

export function updateOrganizations(organizationsId:number,payload:any) {
  return apiClient.put(`/organizations/${organizationsId}`, payload);
}

export function deleteOrganizations(organizationsId:number) {
  return apiClient.delete(`/organizations/${organizationsId}`);
}