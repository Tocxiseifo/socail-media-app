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
  user: BackendUser;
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
