"use client";

import { useState } from "react";
import { toast } from "sonner";

import type { FollowState } from "@/features/user/types/user";
import { toggleFollow } from "@/features/user/data.client";
import { Button } from "@/components/ui/button";

interface FollowButtonProps {
  username: string;
  initialIsFollowing: boolean;
  viewerUsername: string;
  onChanged?: (state: FollowState) => void;
}

export function FollowButton({
  username,
  initialIsFollowing,
  viewerUsername,
  onChanged,
}: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [pending, setPending] = useState(false);

  const handleClick = () => {
    const optimistic = !isFollowing;
    setIsFollowing(optimistic);
    setPending(true);

    void toggleFollow(username, viewerUsername)
      .then((result) => {
        setIsFollowing(result.isFollowing);
        onChanged?.(result);
      })
      .catch(() => {
        setIsFollowing(!optimistic);
        toast.error("Couldn't update follow");
      })
      .finally(() => setPending(false));
  };

  return (
    <Button
      variant={isFollowing ? "outline" : "default"}
      size="sm"
      className="min-w-24"
      onClick={handleClick}
      disabled={pending}
      aria-pressed={isFollowing}
      aria-busy={pending}
    >
      {isFollowing ? "Following" : "Follow"}
    </Button>
  );
}
