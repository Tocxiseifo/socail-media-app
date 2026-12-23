import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type {
  FeedResponse,
  LikeResponse,
  UpdatePostResponse,
} from "@/lib/api/types";
import { mapEditedPostToDTO, mapPostToDTO } from "./mappers/mapper";
import {
  createPost as createPostInStore,
  getPostsByAuthor,
} from "./mock-store";
import type { CreatePostInput, FeedPage, PostDTO } from "./types/post";

export { getPostsByAuthor };

export async function getHomeFeed(options?: {
  cursor?: string;
  signal?: AbortSignal;
}): Promise<FeedPage> {
  const response = await apiFetch<FeedResponse>("/api/posts/feed", {
    signal: options?.signal,
  });

  return {
    items: response.feeds.map(mapPostToDTO),
    nextCursor: null,
  };
}

export async function toggleLike(
  id: string,
  likedByMe: boolean
): Promise<{ likedByMe: boolean; likeCount: number }> {
  const response = await apiFetch<LikeResponse>(`/api/posts/like/${id}`, {
    method: likedByMe ? "DELETE" : "POST",
  });

  return { likedByMe: response.likedByMe, likeCount: response.likeCount };
}

export async function createPost(
  input: CreatePostInput,
): Promise<PostDTO> {
  return createPostInStore(input);
}

export async function updatePost(
  currentPost: PostDTO,
  input: CreatePostInput
): Promise<PostDTO | null> {
  try {
    const response = await apiFetch<UpdatePostResponse>(
      `/api/posts/${currentPost.id}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          content: input.text,
          Image: currentPost.imageUrl ? [currentPost.imageUrl] : [],
        }),
      }
    );

    return mapEditedPostToDTO(currentPost, response.editedPost);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) {
      return null;
    }
    throw error;
  }
}

export async function deletePost(id: string): Promise<void> {
  await apiFetch(`/api/posts/${id}` , {
    method:"DELETE"
  })
}
