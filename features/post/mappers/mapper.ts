import type { BackendPost, BackendUpdatedPost } from "@/lib/api/types";
import type { PostDTO } from "../types/post";

export function mapPostToDTO(post: BackendPost): PostDTO {
  return {
    id: post._id,
    imageUrl: post.Image?.[0] ?? null,
    author: {
      _id: post.author._id,
      username: post.author.username,
      displayName: post.author.displayName,
      avatarUrl: post.author.avatar ?? null,
    },
    likeCount: post.likeCount,
    text: post.content,
    commentCount: post.commentCount,
    editedAt: post.updatedAt,
    createdAt: post.createdAt,
    likedByMe: post.likedByMe,
  };
}

export function mapEditedPostToDTO(
  currentPost: PostDTO,
  editedPost: BackendUpdatedPost
): PostDTO {
  return {
    ...currentPost,
    text: editedPost.content,
    imageUrl: editedPost.Image?.[0] ?? null,
    editedAt: editedPost.updatedAt,
  };
}
