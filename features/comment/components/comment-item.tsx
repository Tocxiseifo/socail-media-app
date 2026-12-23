"use client";

import Link from "next/link";
import { useState } from "react";
import { Trash2Icon } from "lucide-react";

import { timeAgo } from "@/lib/time";
import { getInitials } from "@/lib/initials";
import type { CommentDTO } from "@/features/comment/types/comment";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface CommentItemProps {
  comment: CommentDTO;
  viewerUsername: string | null;
  onDeleted?: (commentId: string) => void;
}

export function CommentItem({
  comment,
  viewerUsername,
  onDeleted,
}: CommentItemProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isOwner = comment.author.username === viewerUsername;

  return (
    <div className="group flex gap-3 rounded-xl border bg-card p-4">
      <Link
        href={`/u/${comment.author.username}`}
        className="-m-1.5 shrink-0 rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`${comment.author.displayName}'s profile`}
      >
        <Avatar size="sm">
          {comment.author.avatarUrl ? (
            <AvatarImage src={comment.author.avatarUrl} alt="" />
          ) : null}
          <AvatarFallback>
            {getInitials(comment.author.displayName)}
          </AvatarFallback>
        </Avatar>
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <Link
            href={`/u/${comment.author.username}`}
            className="max-w-full truncate text-sm font-semibold hover:underline"
          >
            {comment.author.displayName}
          </Link>
          <span className="max-w-full truncate text-xs text-muted-foreground">
            @{comment.author.username}
          </span>
          <span className="text-xs text-muted-foreground" aria-hidden="true">
            ·
          </span>
          <time
            dateTime={comment.createdAt}
            title={new Date(comment.createdAt).toLocaleString()}
            className="text-xs text-muted-foreground"
          >
            {timeAgo(comment.createdAt)}
          </time>
        </div>
        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-5">
          {comment.text}
        </p>
      </div>

      {isOwner && onDeleted ? (
        <>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Delete your comment: ${comment.text.slice(0, 40)}`}
            className="-mt-2 -mr-2 shrink-0 opacity-60 transition-opacity hover:text-destructive focus-visible:lg:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2Icon strokeWidth={1.5} aria-hidden="true" />
          </Button>
          <ConfirmDialog
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            title="Delete this comment?"
            description="This cannot be undone."
            confirmLabel="Delete"
            destructive
            onConfirm={() => onDeleted(comment.id)}
          />
        </>
      ) : null}
    </div>
  );
}
