import type { NotificationDTO } from "./types/notification";

export function getNotificationHref(notification: NotificationDTO): string {
  if (notification.type === "follow") {
    return `/u/${notification.sender.username}`;
  }
  return `/post/${notification.targetId}`;
}
