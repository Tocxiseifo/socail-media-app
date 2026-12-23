import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type {
  CommentsResponse,
  CreateCommentResponse,
} from "@/lib/api/types";
import { mapCommentToDTO } from "./mapper/commentMapper";
import type { AddCommentInput, CommentDTO, EditComment } from "./types/comment";
  
export async function getComments(
  postId: string,
  signal?: AbortSignal
): Promise<CommentDTO[]> {
  try {
    const response = await apiFetch<CommentsResponse>(
      `/api/posts/comment/${postId}`,
      { signal }
    );
    return response.comments.map(mapCommentToDTO);
  } catch (error) {
    // The backend answers 404 when a post has no comments yet.
    if (error instanceof ApiError && error.status === 404) {
      return [];
    }
    throw error;
  }
}

export async function addComment(input: AddCommentInput): Promise<CommentDTO> {
  const response = await apiFetch<CreateCommentResponse>(
    `/api/posts/comment/${input.postId}`,
    {
      method: "POST",
      body: JSON.stringify({ content: input.text }),
    }
  );
  return mapCommentToDTO(response.comment);
}

export async function deleteComment(commentId:string) {
  const response = await apiFetch(`/api/posts/comment/${commentId}` , {
    method:"DELETE"
  })
  return response
}

export async function editComment(commentId:string , input:AddCommentInput) {
  const response = await apiFetch<EditComment>(`/api/posts/comment/${commentId}` , {
    method:"PATCH",
    body:JSON.stringify({content :input.text})
  })
  return response
}