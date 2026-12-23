import Link from "next/link";
import type { ReactNode } from "react";

import type { ProfileCardUser } from "@/features/user/types/user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/initials";

interface UserCardProps {
  user: ProfileCardUser;
  action?: ReactNode;
}

export function UserCard({ user, action }: UserCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-3 sm:p-4">
      <Link
        href={`/u/${user.username}`}
        className="-m-1 shrink-0 rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`${user.displayName}'s profile`}
      >
        <Avatar>
          {user.avatarUrl ? (
            <AvatarImage src={user.avatarUrl} alt="" />
          ) : null}
          <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
        </Avatar>
      </Link>

      <Link
        href={`/u/${user.username}`}
        className="min-h-11 min-w-0 flex-1 rounded-md py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="block truncate text-sm font-semibold">
          {user.displayName}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          @{user.username}
        </span>
        {user.bio ? (
          <span className="mt-0.5 line-clamp-2 block break-words text-xs text-muted-foreground sm:truncate">
            {user.bio}
          </span>
        ) : null}
      </Link>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
