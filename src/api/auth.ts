import { request, ApiError } from "./client";

interface LoginResponse {
  accessToken: string;     // назви цих двох полів візьмеш зі Swagger
  refreshToken: string;
}

const USE_MOCK = true;     // вимкнеш, коли бекенд буде готовий

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  if (USE_MOCK) {
    if (!email || !password) throw new ApiError(401, "Bad credentials");
    return { accessToken: "demo", refreshToken: "demo" };
  }
  return request<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export const logoutRequest = (refreshToken: string) =>
  request<void>("/auth/logout", {
    method: "POST",
    body: JSON.stringify({ refreshToken }),
  });   