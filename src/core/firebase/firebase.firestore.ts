import { API_BASE_URL } from "./firebase.config";
import { getIdToken } from "./firebase.auth";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function getCollection<T>(path: string): Promise<T[]> {
  const body = await getResource<unknown>(path);

  if (!Array.isArray(body)) {
    throw new ApiError(200, "A API não retornou uma coleção.");
  }

  return body as T[];
}

export async function getResource<T>(path: string): Promise<T> {
  const token = await getIdToken();
  const response = await fetch(`${API_BASE_URL}/${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? String(body.error)
        : `Erro HTTP ${response.status}`;
    throw new ApiError(response.status, message);
  }

  return body as T;
}

export async function apiRequest<T>(
  path: string,
  method: "POST" | "PUT" | "PATCH" | "DELETE",
  data?: unknown,
): Promise<T> {
  const token = await getIdToken();
  const response = await fetch(`${API_BASE_URL}/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? String(body.error)
        : `Erro HTTP ${response.status}`;
    throw new ApiError(response.status, message);
  }

  return body as T;
}
