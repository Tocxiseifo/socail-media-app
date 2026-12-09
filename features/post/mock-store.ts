import { mockPosts } from "./fixtures";
import type {
  CreatePostInput,
  FeedPage,
  PostAuthor,
  PostDTO,
} from "./types/post";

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

export async function createPost(
  input: CreatePostInput,
  author: PostAuthor
): Promise<PostDTO> {
  const post: PostDTO = {
    id: crypto.randomUUID(),
    author,
    text: input.text.trim(),
    imageUrl: null,
    likeCount: 0,
    commentCount: 0,
    likedByMe: false,
    createdAt: new Date().toISOString(),
    editedAt: null,
  };

  store = [post, ...store];
  return post;
}

export async function updatePost(
  id: string,
  input: CreatePostInput
): Promise<PostDTO | null> {
  await delay(200);

  const existing = store.find((post) => post.id === id);
  if (!existing) return null;

  const updated: PostDTO = {
    ...existing,
    text: input.text.trim(),
    editedAt: new Date().toISOString(),
  };
  store = store.map((post) => (post.id === id ? updated : post));
  return updated;
}

export async function deletePost(id: string): Promise<void> {
  await delay(200);
  store = store.filter((post) => post.id !== id);
}
