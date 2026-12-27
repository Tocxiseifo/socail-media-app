import { ApiError } from "@/lib/api/errors";
import { serverApiFetch } from "@/lib/api/server";
import type { CurrentUserResponse } from "@/lib/api/types";
import { mapUserToSessionUser } from "./mappers/userMapper";
import type { SessionUser } from "./types/user";

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const { user } = await serverApiFetch<CurrentUserResponse>("/api/auth/me");
    return user ? mapUserToSessionUser(user) : null;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }
    throw error;
  }
}
