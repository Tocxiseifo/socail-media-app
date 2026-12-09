import { apiFetch } from "@/lib/api/client";
import type { FeedResponse, LikeResponse } from "@/lib/api/types";
import { mapPostToDTO } from "./mappers/mapper";
import {
  createPost as createPostInStore,
  deletePost as deletePostInStore,
  getPostsByAuthor,
  updatePost as updatePostInStore,
} from "./mock-store";
import type {
  CreatePostInput,
  FeedPage,
  PostAuthor,
  PostDTO,
} from "./types/post";

export { getPostsByAuthor };

export async function getHomeFeed(_options?: {
  cursor?: string;
}): Promise<FeedPage> {
  const response = await apiFetch<FeedResponse>("/api/posts/feed");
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
  author: PostAuthor
): Promise<PostDTO> {
  return createPostInStore(input, author);
}

export async function updatePost(
  id: string,
  input: CreatePostInput
): Promise<PostDTO | null> {
  return updatePostInStore(id, input);
}

export async function deletePost(id: string): Promise<void> {
  return deletePostInStore(id);
}
