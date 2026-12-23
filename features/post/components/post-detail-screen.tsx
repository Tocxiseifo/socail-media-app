"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { toast } from "sonner";

import type { PostDTO } from "@/features/post/types/post";
import type { CommentDTO } from "@/features/comment/types/comment";
import type { SessionUser } from "@/features/auth/types/user";
import { deletePost, toggleLike } from "@/features/post/data.client";
import { PostCard } from "@/features/post/components/post-card";
import { CommentForm } from "@/features/comment/components/comment-form";
import { CommentThread } from "@/features/comment/components/comment-thread";
import { deleteComment, getComments } from "@/features/comment/data.client";
import { ErrorState } from "@/components/error-state";
import { Skeleton } from "@/components/ui/skeleton";

interface PostDetailScreenProps {
  initialPost: PostDTO;
  user: SessionUser | null;
}

function CommentListSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="flex gap-3 rounded-xl border bg-card p-4">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PostDetailScreen({
  initialPost,
  user,
}: PostDetailScreenProps) {
  const router = useRouter();
  const [post, setPost] = useState<PostDTO>(initialPost);
  const [comments, setComments] = useState<CommentDTO[]>([]);
  // The backend answers 404 for posts without comments, so skip the request
  // entirely when the post reports zero comments.
  const hasCommentsAtLoad = initialPost.commentCount > 0;
  const [commentsStatus, setCommentsStatus] = useState<
    "loading" | "ready" | "error"
  >(hasCommentsAtLoad ? "loading" : "ready");
  const [deleting, setDeleting] = useState(false);

  const applyComments = useCallback((data: CommentDTO[]) => {
    setComments(data);
    setCommentsStatus("ready");
  }, []);

  const handleCommentsError = useCallback(() => {
    setCommentsStatus("error");
    toast.error("Couldn't load comments");
  }, []);

  useEffect(() => {
    if (!hasCommentsAtLoad) return;
    const controller = new AbortController();
    getComments(post.id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) applyComments(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) handleCommentsError();
      });
    return () => controller.abort();
  }, [post.id, hasCommentsAtLoad, applyComments, handleCommentsError]);

  const retryComments = () => {
    setCommentsStatus("loading");
    getComments(post.id).then(applyComments).catch(handleCommentsError);
  };

  const handleLikeToggle = () => {
    const target = post;
    const optimistic: PostDTO = {
      ...target,
      likedByMe: !target.likedByMe,
      likeCount: target.likeCount + (target.likedByMe ? -1 : 1),
    };
    setPost(optimistic);

    void toggleLike(target.id, target.likedByMe)
      .then((result) => {
        if (!result) throw new Error();
        setPost({
          ...target,
          likedByMe: result.likedByMe,
          likeCount: result.likeCount,
        });
      })
      .catch(() => {
        setPost(target);
        toast.error("Couldn't save that like");
      });
  };

  const handleCommentCreated = (created: CommentDTO) => {
    setComments((current) => [...current, created]);
    setPost((current) => ({
      ...current,
      commentCount: current.commentCount + 1,
    }));
  };

  const handleCommentDeleted = async (commentId: string) => {
    try {
      await deleteComment(commentId);
      setComments((current) =>
        current.filter((comment) => comment.id !== commentId)
      );
      setPost((current) => ({
        ...current,
        commentCount: Math.max(0, current.commentCount - 1),
      }));
      toast.success("Comment deleted");
    } catch {
      toast.error("Couldn't delete comment");
    }
  };

  const handlePostDeleted = async () => {
    if (deleting) return;
    setDeleting(true);
    try {
      await deletePost(initialPost.id);
      toast.success("Post deleted");
      router.push("/");
    } catch {
      toast.error("Couldn't delete post");
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <Link
        href="/"
        className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0 lg:py-1"
      >
        <ArrowLeftIcon className="size-4" strokeWidth={1.5} aria-hidden="true" />
        Back to feed
      </Link>

      <PostCard
        post={post}
        viewerUsername={user?.username ?? null}
        onLikeToggle={handleLikeToggle}
        onEdited={setPost}
        onDeleted={() => void handlePostDeleted()}
      />

      <section aria-label="Conversation" className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.05em] text-muted-foreground">
          Comments ({post.commentCount})
        </h2>

        <CommentForm
          postId={initialPost.id}
          viewer={user}
          onCreated={handleCommentCreated}
        />

        {commentsStatus === "loading" ? (
          <CommentListSkeleton />
        ) : commentsStatus === "error" ? (
          <ErrorState
            title="Couldn't load comments"
            description="Check your connection and try again."
            onRetry={retryComments}
            className="py-10"
          />
        ) : (
          <CommentThread
            comments={comments}
            viewerUsername={user?.username ?? null}
            onDeleted={(id) => void handleCommentDeleted(id)}
          />
        )}
      </section>
    </div>
  );
}
