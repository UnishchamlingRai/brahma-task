import { authInstance } from "./interceptors";

export function login(data: { username: string; password: string }) {
  return authInstance.post("/login", data);
}

export function register(data: { username: string; password: string }) {
  return authInstance.post("/register", data);
}

export function refreshToken(data: { refresh_token: string }) {
  return authInstance.post("/refreshToken", data);
}
