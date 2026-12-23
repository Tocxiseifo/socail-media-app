import type { ReactNode } from "react";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { getCurrentUser } from "@/features/auth/data.server";
import { SidebarNav } from "@/components/sidebar-nav";
import { SidebarUserBlock } from "@/components/sidebar-user-block";
import { BottomNav } from "@/components/bottom-nav";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-11 items-center rounded-md px-4 text-lg font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className
      )}
    >
      Vesper<span className="text-primary">.</span>
    </Link>
  );
}

export async function AppShell({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-dvh">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-popover focus:px-4 focus:py-2 focus:text-sm focus:text-popover-foreground focus:ring-1 focus:ring-border"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-background/95 py-2 pr-[max(0.75rem,env(safe-area-inset-right))] pl-[max(0.75rem,env(safe-area-inset-left))] pt-[calc(0.5rem+env(safe-area-inset-top))] backdrop-blur supports-backdrop-filter:bg-background/80 lg:hidden">
        <Wordmark className="px-1" />
        {user ? (
          <SidebarUserBlock user={user} compact />
        ) : (
          <Link
            href="/login"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Log in
          </Link>
        )}
      </header>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col gap-6 bg-sidebar px-4 py-6 lg:flex">
        <Wordmark />

        {user ? (
          <Link
            href="/#composer"
            className={cn(buttonVariants({ variant: "default" }), "w-full")}
          >
            <PlusIcon strokeWidth={1.5} aria-hidden="true" />
            New post
          </Link>
        ) : (
          <div className="flex flex-col gap-2">
            <Link
              href="/signup"
              className={cn(buttonVariants({ variant: "default" }), "w-full")}
            >
              Join Vesper
            </Link>
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "outline" }), "w-full")}
            >
              Log in
            </Link>
          </div>
        )}

        <SidebarNav user={user} />

        <div className="mt-auto">
          {user ? <SidebarUserBlock user={user} /> : null}
        </div>
      </aside>

      <div className="lg:pl-[280px]">
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1200px] px-4 pt-5 pb-[calc(7rem+env(safe-area-inset-bottom))] focus:outline-none sm:px-5 lg:px-12 lg:pt-10 lg:pb-16"
        >
          {children}
        </main>
      </div>

      <BottomNav user={user} />
    </div>
  );
}
