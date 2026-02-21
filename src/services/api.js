import { getSession } from "./authStorage";

const BASE_URL = "http://10.57.8.107:5000"; // your PC IP for Expo Go

export async function apiFetch(endpoint, options = {}) {
  const { token } = await getSession();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  // ✅ Attach JWT automatically
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "API error");
  }

  return data;
}