"use client";

import { useCallback, useEffect, useState } from "react";

import type { FeedPage } from "@/features/post/types/post";
import { usePostList } from "@/features/post/hooks/use-post-list";
import { getHomeFeed } from "@/features/post/data.client";
import type { SessionUser } from "@/features/auth/types/user";
import { Composer } from "@/features/post/components/composer";
import { PostFeed } from "@/features/post/components/post-feed";
import { PostListSkeleton } from "@/features/post/components/post-list-skeleton";
import { ErrorState } from "@/components/error-state";

interface HomeFeedScreenProps {
  initialPage: FeedPage;
  user: SessionUser | null;
}

type FeedStatus = "loading" | "ready" | "error";

export function HomeFeedScreen({ initialPage, user }: HomeFeedScreenProps) {
  const { posts, likeToggle, edited, deleted, prepend, replace } = usePostList({
    initialItems: initialPage.items,
  });
  const [nextCursor, setNextCursor] = useState<string | null>(
    initialPage.nextCursor
  );
  const [status, setStatus] = useState<FeedStatus>(
    initialPage.items.length > 0 ? "ready" : "loading"
  );
  const [feedError, setFeedError] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);

  const applyFeedPage = useCallback(
    (page: FeedPage) => {
      replace(page.items);
      setNextCursor(page.nextCursor);
      setStatus("ready");
    },
    [replace]
  );

  const handleFeedError = useCallback(() => {
    setFeedError("Check your connection and try again.");
    setStatus("error");
  }, []);

  useEffect(() => {
    if (initialPage.items.length > 0) return;
    const controller = new AbortController();
    getHomeFeed({ signal: controller.signal })
      .then((page) => {
        if (!controller.signal.aborted) applyFeedPage(page);
      })
      .catch(() => {
        if (!controller.signal.aborted) handleFeedError();
      });
    return () => controller.abort();
  }, [initialPage.items.length, applyFeedPage, handleFeedError]);

  const retryFeed = () => {
    setStatus("loading");
    setFeedError(null);
    getHomeFeed().then(applyFeedPage).catch(handleFeedError);
  };

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;

    setLoadingMore(true);
    setLoadMoreError(null);
    try {
      const page = await getHomeFeed({ cursor: nextCursor });
      replace([...posts, ...page.items]);
      setNextCursor(page.nextCursor);
    } catch {
      setLoadMoreError("Couldn't load more posts.");
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {user ? (
        <Composer
          author={{
            _id: user.id,
            username: user.username,
            displayName: user.displayName,
            avatarUrl: user.avatarUrl,
          }}
          onCreated={prepend}
        />
      ) : null}

      {status === "loading" ? (
        <PostListSkeleton count={3} />
      ) : status === "error" ? (
        <ErrorState
          title="Couldn't load posts"
          description={feedError ?? undefined}
          onRetry={retryFeed}
          className="py-10"
        />
      ) : (
        <PostFeed
          posts={posts}
          viewerUsername={user?.username ?? null}
          nextCursor={nextCursor}
          loadingMore={loadingMore}
          loadError={loadMoreError}
          onLoadMore={() => void loadMore()}
          onLikeToggle={likeToggle}
          onEdited={edited}
          onDeleted={deleted}
        />
      )}
    </div>
  );
}
