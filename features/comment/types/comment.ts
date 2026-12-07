import type { PostAuthor } from "@/features/post/types/post";
import { CommentType } from "@/types/BackEndPost";

export interface CommentDTO {
  id: string;
  postId: string;
  author: PostAuthor;
  text: string;
  createdAt: string;
  updatedAt:string
}

export interface AddCommentInput {
  postId: string;
  text: string;
}

export interface Comments {
  comments:CommentType[]
  msg:string
}
export interface AddCommentResponse {
  msg: string;
  comments: CommentType;
}