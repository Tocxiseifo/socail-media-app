"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  CircleUserIcon,
  HomeIcon,
  LogInIcon,
  PlusIcon,
  type LucideIcon,
} from "lucide-react";

import type { SessionUser } from "@/features/auth/types/user";
import { NotificationUnreadBadge } from "@/features/notification/components/notification-unread-badge";
import { cn } from "@/lib/utils";

interface BottomNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  showUnreadBadge?: boolean;
  /** Anchor-only links (e.g. the composer shortcut) never own a pathname. */
  anchorOnly?: boolean;
}

function BottomLink({ item, active }: { item: BottomNavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium transition-colors",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )}
    >
      <span className="relative">
        <Icon className="size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        {item.showUnreadBadge ? (
          <NotificationUnreadBadge className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 text-[10px]" />
        ) : null}
      </span>
      <span className="max-w-full truncate">{item.label}</span>
    </Link>
  );
}

export function BottomNav({ user }: { user: SessionUser | null }) {
  const pathname = usePathname();

  const items: BottomNavItem[] = user
    ? [
        { label: "Home", href: "/", icon: HomeIcon },
        {
          label: "Notifications",
          href: "/notifications",
          icon: BellIcon,
          showUnreadBadge: true,
        },
        {
          label: "New post",
          href: "/#composer",
          icon: PlusIcon,
          anchorOnly: true,
        },
        {
          label: "Profile",
          href: `/u/${user.username}`,
          icon: CircleUserIcon,
        },
      ]
    : [
        { label: "Home", href: "/welcome", icon: HomeIcon },
        { label: "Log in", href: "/login", icon: LogInIcon },
      ];

  const isActive = (item: BottomNavItem) => {
    if (item.anchorOnly) return false;
    return item.href === "/"
      ? pathname === "/"
      : pathname.startsWith(item.href);
  };

  return (
    <nav
      aria-label="Main"
      style={{
        gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
      }}
      className="fixed inset-x-0 bottom-0 z-40 grid border-t bg-card pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] lg:hidden"
    >
      {items.map((item) => (
        <BottomLink
          key={item.label}
          item={item}
          active={isActive(item)}
        />
      ))}
    </nav>
  );
}
