"use client";

import { useEffect } from "react";

import { useAuth } from "@/features/auth/context";
import { socket } from "@/lib/socket";

export default function SocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const userId = user?.id ?? null;

  useEffect(() => {
    if (isLoading || !userId) return;

    socket.connect();
    return () => {
      socket.disconnect();
    };
  }, [isLoading, userId]);

  return <>{children}</>;
}
