"use client";

import { memo } from "react";
import Link from "next/link";
import {
  HeartIcon,
  MessageCircleIcon,
  UserPlusIcon,
  type LucideIcon,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/initials";
import { timeAgo } from "@/lib/time";
import { cn } from "@/lib/utils";
import { getNotificationHref } from "../navigation";
import type { NotificationDTO, NotificationType } from "../types/notification";

interface NotificationItemProps {
  notification: NotificationDTO;
  onRead: (notificationId: string) => void;
}

const ACTION_TEXT: Record<NotificationType, string> = {
  follow: "started following you",
  like: "liked your post",
  comment: "commented on your post",
};

const TYPE_ICON: Record<NotificationType, LucideIcon> = {
  follow: UserPlusIcon,
  like: HeartIcon,
  comment: MessageCircleIcon,
};

function NotificationItemComponent({
  notification,
  onRead,
}: NotificationItemProps) {
  const targetHref = getNotificationHref(notification);
  const TypeIcon = TYPE_ICON[notification.type];

  const handleRead = () => {
    if (!notification.isRead) {
      onRead(notification.id);
    }
  };

  return (
    <article
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4 transition-colors",
        notification.isRead
          ? "bg-card"
          : "border-primary/40 bg-muted/60 hover:border-primary/60"
      )}
    >
      <Link
        href={`/u/${notification.sender.username}`}
        aria-label={`${notification.sender.displayName}'s profile`}
        className="-m-1.5 shrink-0 rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar size="sm">
          {notification.sender.avatarUrl ? (
            <AvatarImage src={notification.sender.avatarUrl} alt="" />
          ) : null}
          <AvatarFallback>
            {getInitials(notification.sender.displayName)}
          </AvatarFallback>
        </Avatar>
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          href={targetHref}
          onClick={handleRead}
          className="block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <p className="break-words text-sm leading-5">
            <span className="font-semibold">
              {notification.sender.displayName}
            </span>{" "}
            <span className="text-muted-foreground">
              @{notification.sender.username}
            </span>{" "}
            <span>{ACTION_TEXT[notification.type]}</span>
            {!notification.isRead ? (
              <span className="sr-only"> (unread)</span>
            ) : null}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <TypeIcon
              className="size-3.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <time
              dateTime={notification.createdAt}
              title={new Date(notification.createdAt).toLocaleString()}
            >
              {timeAgo(notification.createdAt)}
            </time>
          </p>
        </Link>
      </div>

      {!notification.isRead ? (
        <span
          aria-hidden="true"
          className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
        />
      ) : null}
    </article>
  );
}

export const NotificationItem = memo(NotificationItemComponent);
