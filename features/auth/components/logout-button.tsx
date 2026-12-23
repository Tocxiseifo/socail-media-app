"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOutIcon } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/features/auth/context";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();
  const { logout } = useAuth();
  const [pending, setPending] = useState(false);

  const handleLogout = async () => {
    setPending(true);
    try {
      await logout();
      toast.success("Logged out");
      router.push("/login");
    } catch {
      toast.error("Couldn't log out. Please try again.");
      setPending(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      className="w-full sm:w-auto"
      disabled={pending}
      onClick={() => void handleLogout()}
    >
      <LogOutIcon strokeWidth={1.5} aria-hidden="true" />
      {pending ? "Logging out…" : "Log out"}
    </Button>
  );
}
