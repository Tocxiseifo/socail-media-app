import type { PostAuthor } from "@/features/post/types/post";

export interface CommentDTO {
  id: string;
  postId: string;
  author: PostAuthor;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export interface AddCommentInput {
  postId: string;
  text: string;
}

export interface EditComment {
  commentId:string
  content:string
}