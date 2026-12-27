import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type {
  CurrentUserResponse,
  LoginResponse,
  RegisterResponse,
} from "@/lib/api/types";
import { mapUserToSessionUser } from "./mappers/userMapper";
import type { SessionUser } from "./types/user";

export interface RegisterInput {
  email: string;
  username: string;
  displayName: string;
  password: string;
}

export async function fetchCurrentUser(): Promise<SessionUser | null> {
  try {
    const { user } = await apiFetch<CurrentUserResponse>("/api/auth/me");
    return user ? mapUserToSessionUser(user) : null;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }
    throw error;
  }
}

export async function login(
  email: string,
  password: string
): Promise<SessionUser> {
  await apiFetch<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  const user = await fetchCurrentUser();
  if (!user) {
    throw new Error("Login failed");
  }
  return user;
}

export async function register(input: RegisterInput): Promise<SessionUser> {
  await apiFetch<RegisterResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return login(input.email, input.password);
}

export async function logout(): Promise<void> {
  try {
    await apiFetch("/api/auth/logOut", { method: "POST" });
  } catch {
    // Best effort: the server clears the cookies if the session is still valid.
  }
}
