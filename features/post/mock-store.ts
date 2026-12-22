import { apiFetch } from "@/lib/api/client";
import { mockPosts } from "./fixtures";
import type { CreatePostInput, FeedPage, PostDTO } from "./types/post";
import { mapPostToDTO } from "./mappers/mapper";
import { BackendPost } from "@/types/BackEndPost";

// TEMPORARY in-memory store for post features whose backend writes are not
// wired yet. It is environment-agnostic (no fetch, no server-only APIs) so the
// server and client data modules can share exactly one implementation.

const PAGE_SIZE = 5;

let store: PostDTO[] = [...mockPosts];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getPostsByAuthor(options: {
  username: string;
  cursor?: string;
}): Promise<FeedPage> {
  await delay(250);

  const authorPosts = store.filter(
    (post) => post.author.username === options.username
  );

  const start = options.cursor
    ? authorPosts.findIndex((post) => post.id === options.cursor) + 1
    : 0;

  if (start < 0 || start >= authorPosts.length) {
    return { items: [], nextCursor: null };
  }

  const items = authorPosts.slice(start, start + PAGE_SIZE);
  const nextIndex = start + items.length;

  return {
    items,
    nextCursor:
      nextIndex < authorPosts.length ? items[items.length - 1].id : null,
  };
}

export function countPostsByAuthor(username: string): number {
  return store.filter((post) => post.author.username === username).length;
}
interface CreatePostResponse {
  msg: string;
  post: BackendPost;
}

export async function createPost(
  input: CreatePostInput
): Promise<PostDTO> {
  const response = await apiFetch<CreatePostResponse>("/api/posts", {
    method: "POST",
    body: JSON.stringify({
      content: input.text,
      Image: [],
    }),
  });

  return mapPostToDTO(response.post);
}

export async function deletePost(id: string): Promise<void> {
  await delay(200);
  store = store.filter((post) => post.id !== id);
}
