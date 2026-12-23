import type { ReactNode } from "react";

import type { UserProfile } from "@/features/user/types/user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/initials";

interface ProfileHeaderProps {
  profile: UserProfile;
  action?: ReactNode;
}

export function ProfileHeader({ profile, action }: ProfileHeaderProps) {
  return (
    <section className="rounded-xl border bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <Avatar className="size-16 shrink-0 sm:size-20">
          {profile.avatarUrl ? (
            <AvatarImage src={profile.avatarUrl} alt="" />
          ) : null}
          <AvatarFallback className="text-xl">
            {getInitials(profile.displayName)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="break-words text-2xl font-semibold tracking-[-0.01em]">
                {profile.displayName}
              </h1>
              <p className="break-all text-sm text-muted-foreground">
                @{profile.username}
              </p>
            </div>
            {action ? (
              <div className="shrink-0 [&_a]:min-w-11 [&_button]:min-w-11">
                {action}
              </div>
            ) : null}
          </div>

          {profile.bio ? (
            <p className="mt-3 max-w-prose whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground">
              {profile.bio}
            </p>
          ) : null}

          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.05em] text-muted-foreground">
            <div className="flex gap-1.5">
              <dt>Posts</dt>
              <dd className="text-foreground">{profile.postCount}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt>Followers</dt>
              <dd className="text-foreground">{profile.followerCount}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt>Following</dt>
              <dd className="text-foreground">{profile.followingCount}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
