import type { BackendComment } from "@/lib/api/types";
import type { CommentDTO } from "../types/comment";

export function mapCommentToDTO(comment: BackendComment): CommentDTO {
  return {
    postId: comment.post,
    id: comment._id,
    author: {
      _id: comment.author._id,
      username: comment.author.username,
      displayName: comment.author.displayName,
      avatarUrl: comment.author.avatar ?? null,
    },
    text: comment.content,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt,
  };
}
