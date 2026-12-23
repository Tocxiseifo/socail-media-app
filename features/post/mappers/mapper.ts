import type { BackendPost, BackendUpdatedPost } from "@/lib/api/types";
import type { PostDTO } from "../types/post";

// The backend has no editedAt column; timestamps only diverge after an edit.
// Ignore sub-second drift so freshly created posts aren't labelled "edited".
const EDIT_TOLERANCE_MS = 1000;

function getEditedAt(
  createdAt?: string,
  updatedAt?: string
): string | null {
  if (!createdAt || !updatedAt) return null;
  const created = new Date(createdAt).getTime();
  const updated = new Date(updatedAt).getTime();
  if (Number.isNaN(created) || Number.isNaN(updated)) return null;
  return updated - created > EDIT_TOLERANCE_MS ? updatedAt : null;
}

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
    editedAt: getEditedAt(post.createdAt, post.updatedAt),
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
