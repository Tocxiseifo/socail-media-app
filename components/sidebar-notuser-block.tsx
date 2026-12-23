"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";

import { Avatar, AvatarFallback } from "./ui/avatar";

export default function SidebarNotUserBlock() {
  return (
    <Link
      href="/login"
      aria-label="Log in"
      className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Avatar size="default">
        <AvatarFallback>
          <UserRound strokeWidth={1.5} aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">Log in</span>
    </Link>
  );
}
