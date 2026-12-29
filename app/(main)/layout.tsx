import { AppShell } from "@/components/app-shell";
import ServiceWorker from "@/components/serviceWorker";
import { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#0f172a",
};
export default function MainLayout({ children }: LayoutProps<"/">) {
  
  return(
    <>
      <AppShell>{children}</AppShell>
    </>
  )
}
