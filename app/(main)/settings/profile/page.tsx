import type { Metadata } from "next";
import Link from "next/link";
import { LogInIcon } from "lucide-react";

import { getCurrentUser } from "@/features/auth/data.server";
import { LogoutButton } from "@/features/auth/components/logout-button";
import { getProfile } from "@/features/user/data.server";
import { ProfileSettingsForm } from "@/features/settings/components/profile-settings-form";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Edit profile",
};

export default async function ProfileSettingsPage() {
  const viewer = await getCurrentUser();
  const profile = viewer
    ? await getProfile(viewer.username, viewer.username)
    : null;

  if (!viewer) {
    return (
      <div className="mx-auto max-w-xl space-y-6">
        <PageHeader
          title="Edit profile"
          description="How you appear across Vesper."
        />
        <EmptyState
          icon={LogInIcon}
          title="Log in to edit your profile"
          description="Sign in to update the name and bio people see on your posts."
          action={
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/login"
                className={buttonVariants({ className: "w-full sm:w-auto" })}
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full sm:w-auto",
                })}
              >
                Create an account
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  const header = (
    <PageHeader
      title="Edit profile"
      description="How you appear across Vesper."
      actions={<LogoutButton />}
    />
  );

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl space-y-6">
        {header}
        <EmptyState
          icon={LogInIcon}
          title="Profile editing isn't available yet"
          description="This account isn't in the profile store yet. Posting, comments, likes, and notifications still work."
          action={
            <Link
              href={`/u/${viewer.username}`}
              className={buttonVariants({ variant: "outline" })}
            >
              View profile
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      {header}
      <ProfileSettingsForm profile={profile} />
    </div>
  );
}
