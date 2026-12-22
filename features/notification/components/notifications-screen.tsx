"use client";

import { useEffect } from "react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  useNotificationActions,
  useNotificationUnreadCount,
} from "../context";
import { NotificationList } from "./notification-list";

export function NotificationsScreen() {
  const unreadCount = useNotificationUnreadCount();
  const { refresh, markAllAsRead } = useNotificationActions();

  useEffect(() => {
    void refresh();
  }, [refresh]);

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
