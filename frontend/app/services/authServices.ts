import { authInstance } from "./interceptors";
export async function login(credentials: {
  username: string;
  password: string;
}) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}

export function register(data: { username: string; password: string }) {
  return authInstance.post("/register", data);
}

export function refreshToken(data: { refresh_token: string }) {
  return authInstance.post("/refreshToken", data);
}
