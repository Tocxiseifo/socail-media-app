"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  useNotificationActions,
  useNotificationUnreadCount,
} from "../context";
import { NotificationList } from "./notification-list";

export function NotificationsScreen() {
  const unreadCount = useNotificationUnreadCount();
  const { markAllAsRead } = useNotificationActions();

  const description =
    unreadCount > 0
      ? `You have ${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}.`
      : "Updates from people you interact with.";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description={description}
        actions={
          unreadCount > 0 ? (
            <Button
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => void markAllAsRead()}
            >
              Mark all as read
            </Button>
          ) : undefined
        }
      />
      <NotificationList />
    </div>
  );
}
