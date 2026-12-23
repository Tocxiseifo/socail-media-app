import { ApiError } from "@/lib/api/errors";
import { serverApiFetch } from "@/lib/api/server";
import type { PostResponse } from "@/lib/api/types";
import { mapPostToDTO } from "./mappers/mapper";
import {
  countPostsByAuthor,
  getPostsByAuthor,
} from "./mock-store";
import type { PostDTO } from "./types/post";

export { countPostsByAuthor, getPostsByAuthor };

// Backend post ids are Mongo ObjectIds. Malformed ids make the backend throw a
// CastError (500), so treat them as missing without making the request.
const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;

export async function getPostById(id: string): Promise<PostDTO | null> {
  if (!OBJECT_ID_PATTERN.test(id)) return null;
  try {
    const { post } = await serverApiFetch<PostResponse>(`/api/posts/${id}`);
    return mapPostToDTO(post);
  } catch (error) {
    // The backend answers 400 for a missing post; 404 is handled for parity.
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) {
      return null;
    }
    throw error;
  }
}
