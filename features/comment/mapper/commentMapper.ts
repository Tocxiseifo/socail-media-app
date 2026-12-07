import { CommentType } from "@/types/BackEndPost";
import { CommentDTO } from "../types/comment";

export function mapCommentToDTO(comment:CommentType) : CommentDTO{
    return{
        postId:comment.post,
        id:comment._id,
        author:{
            _id:comment.author._id,
            username:comment.author.username,
            displayName:comment.author.displayName,
            avatarUrl:comment.author.avatar ?? null
        },
        text:comment.content,
        createdAt:comment.createdAt,
        updatedAt:comment.updatedAt
    }
}