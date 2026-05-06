import { apiClient } from "../client";

export type FeatureFlagPayload = {
  key: string;
  isEnabled: boolean;
};

export function getFeature() {
  return apiClient.get("/feature-flags");
}

export function createFeature(payload: FeatureFlagPayload) {
  return apiClient.post("/feature-flags", payload);
}

export function updateFeature(featureFlagsId: number, payload: FeatureFlagPayload) {
  return apiClient.put(`/feature-flags/${featureFlagsId}`, payload);
}

export function deleteFeature(featureFlagsId:number) {
  return apiClient.delete(`/feature-flags/${featureFlagsId}`);
}

export function checkFeature(key: string) {
  return apiClient.get("/feature-flags/check", { params: { key } });
}
