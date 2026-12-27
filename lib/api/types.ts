export interface BackendAuthor {
  _id: string;
  username: string;
  displayName: string;
  avatar?: string;
}

export interface BackendUser {
  id: string;
  username: string;
  email?: string;
  displayName?: string;
  avatar?: string;
}

export interface BackendPost {
  _id: string;
  author: BackendAuthor;
  content: string;
  Image: string[];
  commentCount: number;
  likeCount: number;
  createdAt: string;
  updatedAt: string;
  likedByMe: boolean;
}

export interface BackendComment {
  _id: string;
  post: string;
  author: BackendAuthor;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  user: BackendUser;
  msg?: string;
}

export interface RegisterResponse {
  user: BackendUser;
  msg?: string;
}

export interface CurrentUserResponse {
  user: BackendUser | null;
}

export interface LogoutResponse {
  msg?: string;
}

export interface FeedResponse {
  feeds: BackendPost[];
  msg?: string;
}

export interface PostResponse {
  post: BackendPost;
  msg?: string;
}

export interface BackendUpdatedPost {
  _id: string;
  content: string;
  Image?: string[];
  updatedAt: string;
}

export interface UpdatePostResponse {
  editedPost: BackendUpdatedPost;
  msg?: string;
}

export interface CommentsResponse {
  comments: BackendComment[];
  msg?: string;
}

export interface CreateCommentResponse {
  comment: BackendComment;
  commentCount: number;
  msg?: string;
}

export interface EditComment {
  comment:BackendComment
}
export interface LikeResponse {
  likeCount: number;
  likedByMe: boolean;
  msg?: string;
}

export type BackendNotificationType = "follow" | "like" | "comment";

export interface BackendNotificationSender {
  _id: string;
  username: string;
  displayName?: string;
  avatar?: string | null;
}

export interface BackendNotification {
  _id: string;
  recipient?: string;
  sender: BackendNotificationSender;
  targetId: string;
  type: BackendNotificationType;
  isRead: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface NotificationsResponse {
  msg?: string;
  userNotification: BackendNotification[];
  pagination: {
    totalNotification: number;
    totalPages: number;
    currantPage: number;
    unread: number;
  };
}

export interface MarkNotificationReadResponse {
  msg?: string;
  updated: {
    _id: string;
    isRead: boolean;
  };
}

export interface MarkAllNotificationsReadResponse {
  msg?: string;
  updatedCount: number;
}
