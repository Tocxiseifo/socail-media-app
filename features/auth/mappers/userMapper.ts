import type { BackendUser } from "@/lib/api/types";
import type { SessionUser } from "../types/user";

export function mapUserToSessionUser(user: BackendUser): SessionUser {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName ?? user.username,
    avatarUrl: user.avatar ?? null,
  };
}
