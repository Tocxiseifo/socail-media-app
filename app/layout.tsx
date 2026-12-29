import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/features/auth/context";
import { NotificationProvider } from "@/features/notification/context";
import  SocketProvider  from "@/providers/socketProvider"
import ServiceWorker from "@/components/serviceWorker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f172a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Vesper",
  description: "A minimal social space.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/my-socalmediaapp/app/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          <SocketProvider>
            <NotificationProvider>
              <ServiceWorker />
              {children}
            </NotificationProvider>
          </SocketProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
