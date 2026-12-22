"use client";

import { cn } from "@/lib/utils";
import { useNotificationUnreadCount } from "../context";

interface NotificationUnreadBadgeProps {
  className?: string;
}

export function NotificationUnreadBadge({
  className,
}: NotificationUnreadBadgeProps) {
  const unreadCount = useNotificationUnreadCount();
  if (unreadCount <= 0) return null;

  const label = unreadCount > 99 ? "99+" : String(unreadCount);

  return (
    <span
      aria-label={`${unreadCount} unread notifications`}
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold leading-none text-primary-foreground",
        className
      )}
    >
      {label}
    </span>
  );
}
