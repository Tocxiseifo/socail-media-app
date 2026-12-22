export type NotificationType = "follow" | "like" | "comment";

export interface NotificationActor {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
}

export interface NotificationDTO {
  id: string;
  type: NotificationType;
  sender: NotificationActor;
  targetId: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationPage {
  items: NotificationDTO[];
  page: number;
  totalPages: number;
  totalCount: number;
  unreadCount: number;
}
