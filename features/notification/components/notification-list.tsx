"use client";

import { BellIcon } from "lucide-react";

import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNotificationActions, useNotifications } from "../context";
import { NotificationItem } from "./notification-item";

function NotificationListSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-start gap-3 rounded-xl border bg-card p-4"
        >
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function NotificationList() {
  const {
    items,
    status,
    error,
    page,
    totalPages,
    isLoadingMore,
    loadMoreError,
  } = useNotifications();
  const { refresh, loadMore, markAsRead } = useNotificationActions();

  const hasItems = items.length > 0;

  if (!hasItems && (status === "idle" || status === "loading")) {
    return <NotificationListSkeleton />;
  }

  if (!hasItems && status === "error") {
    return (
      <ErrorState
        title="Couldn't load notifications"
        description={error ?? "Please try again."}
        onRetry={() => void refresh()}
      />
    );
  }

  if (!hasItems) {
    return (
      <EmptyState
        icon={BellIcon}
        title="No notifications yet"
        description="Likes, comments, and new followers will show up here."
      />
    );
  }

  const hasMore = page < totalPages;

  return (
    <div className="flex flex-col gap-3">
      {status === "error" && error ? (
        <ErrorState
          title="Couldn't refresh notifications"
          description={error}
          onRetry={() => void refresh()}
          className="py-8"
        />
      ) : null}

      {items.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRead={markAsRead}
        />
      ))}

      {loadMoreError ? (
        <ErrorState
          title="Couldn't load more notifications"
          description={loadMoreError}
          onRetry={() => void loadMore()}
          className="py-10"
        />
      ) : null}

      {isLoadingMore ? <NotificationListSkeleton /> : null}

      {hasMore && !loadMoreError ? (
        <div className="flex justify-center pt-2">
          <Button
            variant="outline"
            onClick={() => void loadMore()}
            disabled={isLoadingMore}
          >
            {isLoadingMore ? "Loading…" : "Load more"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
