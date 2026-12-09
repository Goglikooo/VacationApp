import api from "../api/axiosConfig";
import type { AuthResponse } from "../types/auth";

export async function loginRequest(email: string, password: string) {
  const response = await api.post<AuthResponse>("/api/auth/login", {
    email,
    password,
  });
  return response.data;
}

let refreshInFlight: Promise<AuthResponse> | null = null;

export function refreshRequest(): Promise<AuthResponse> {
  if (!refreshInFlight) {
    refreshInFlight = api
      .post<AuthResponse>("/api/auth/refresh-token")
      .then(({ data }) => data)
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

export async function logoutRequest(accessToken: string): Promise<void> {
  await api.post("/api/auth/logout", null, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}
