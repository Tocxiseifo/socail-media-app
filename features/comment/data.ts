import { getCurrentUser } from "@/features/auth/data";
import { adjustCommentCount } from "@/features/post/data";
import type {
  AddCommentInput,
  AddCommentResponse,
  CommentDTO,
  Comments,
} from "@/features/comment/types/comment";
import { mockComments } from "@/features/comment/fixtures";
import { apiFetch } from "@/lib/api";
import { mapCommentToDTO } from "./mapper/commentMapper";
import { CommentType } from "@/types/BackEndPost";

let store: CommentDTO[] = [...mockComments];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getComments(postId: string): Promise<CommentDTO[]> {
  const response: Comments = await apiFetch(`/api/posts/comment/${postId}` ,{
    method:"GET"
  })
  return response.comments.map(mapCommentToDTO)
}

export async function addComment(input: AddCommentInput): Promise<CommentDTO> {


  const response : AddCommentResponse = await apiFetch(`/api/posts/comment/${input.postId}`,{
    method:"POST",
    body:JSON.stringify({
      content:input.text
    })
  }) 
  return mapCommentToDTO(response.comments);
}

export async function deleteComment(commentId: string): Promise<void> {
  const existing = store.find((comment) => comment.id === commentId);
  if (!existing) return;

  await delay(150);
  store = store.filter((comment) => comment.id !== commentId);
  await adjustCommentCount(existing.postId, -1);
}
