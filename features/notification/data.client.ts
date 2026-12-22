import { apiFetch } from "@/lib/api/client";
import type {
  MarkAllNotificationsReadResponse,
  MarkNotificationReadResponse,
  NotificationsResponse,
} from "@/lib/api/types";
import { mapNotificationToDTO } from "./mappers/notificationMapper";
import type { NotificationPage } from "./types/notification";

const NOTIFICATIONS_PAGE_SIZE = 20;

export async function getNotifications(
  page = 1,
  limit = NOTIFICATIONS_PAGE_SIZE
): Promise<NotificationPage> {
  const response = await apiFetch<NotificationsResponse>(
    `/api/notifications?page=${page}&limit=${limit}`
  );

  return {
    items: response.userNotification.map(mapNotificationToDTO),
    page: response.pagination.currantPage,
    totalPages: response.pagination.totalPages,
    totalCount: response.pagination.totalNotification,
    unreadCount: response.pagination.unread,
  };
}

export async function markNotificationAsRead(
  notificationId: string
): Promise<void> {
  await apiFetch<MarkNotificationReadResponse>(
    `/api/notifications/${encodeURIComponent(notificationId)}/read`,
    { method: "PATCH" }
  );
}

export async function markAllNotificationsAsRead(): Promise<number> {
  const response = await apiFetch<MarkAllNotificationsReadResponse>(
    "/api/notifications/read-all",
    { method: "PATCH" }
  );
  return response.updatedCount;
}
