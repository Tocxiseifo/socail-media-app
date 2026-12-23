"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleUserIcon, LogOut, SettingsIcon } from "lucide-react";
import { toast } from "sonner";

import type { SessionUser } from "@/features/auth/types/user";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/features/auth/context";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";

interface SidebarUserBlockProps {
  user: SessionUser;
  /** Compact renders an avatar-only trigger for the mobile top bar. */
  compact?: boolean;
}

export function SidebarUserBlock({
  user,
  compact = false,
}: SidebarUserBlockProps) {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out");
      router.push("/login");
    } catch {
      toast.error("Couldn't log out. Please try again.");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className={cn(
              "rounded-lg text-left transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              compact
                ? "flex size-11 items-center justify-center p-1"
                : "flex w-full items-center gap-3 p-2"
            )}
            aria-label={`Account menu for ${user.displayName}`}
          />
        }
      >
        <Avatar size="default">
          {user.avatarUrl ? (
            <AvatarImage src={user.avatarUrl} alt="" />
          ) : null}
          <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
        </Avatar>
        {compact ? null : (
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium">
              {user.displayName}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              @{user.username}
            </span>
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={compact ? "bottom" : "top"}
        align={compact ? "end" : "start"}
        className="w-56"
      >
        <div className="px-2.5 py-2 sm:px-1.5 sm:py-1">
          <p className="truncate text-sm font-medium">{user.displayName}</p>
          <p className="truncate text-xs text-muted-foreground">
            @{user.username}
          </p>
        </div>
        <DropdownMenuItem render={<Link href={`/u/${user.username}`} />}>
          <CircleUserIcon strokeWidth={1.5} />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/settings/profile" />}>
          <SettingsIcon strokeWidth={1.5} />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={() => void handleLogout()}
        >
          <LogOut strokeWidth={1.5} />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
