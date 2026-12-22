import type { BackendNotification } from "@/lib/api/types";
import type { NotificationDTO } from "../types/notification";

export function mapNotificationToDTO(
  notification: BackendNotification
): NotificationDTO {
  return {
    id: notification._id,
    type: notification.type,
    sender: {
      id: notification.sender._id,
      username: notification.sender.username,
      displayName:
        notification.sender.displayName ?? notification.sender.username,
      avatarUrl: notification.sender.avatar ?? null,
    },
    targetId: notification.targetId,
    isRead: notification.isRead,
    createdAt: notification.createdAt,
  };
}
