import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/context/AppProviders";
import { BottomNav } from "@/components/BottomNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://athomas13727.github.io/goatwise-web/"),
  title: "GoatWise — Goat Skill-a-thon Quiz Prep",
  description:
    "Fun, encouraging quizzes for kids and teens practicing goat skill-a-thon knowledge. Pick a difficulty and topic, get instant feedback and memory tips. No accounts required.",
  applicationName: "GoatWise",
  appleWebApp: {
    capable: true,
    title: "GoatWise",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png" }],
  },
  openGraph: {
    title: "GoatWise",
    description:
      "Goat skill-a-thon practice quizzes with feedback and memory tips.",
    images: [{ url: "/app-icon.png" }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#147d40",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppProviders>
          <div className="mx-auto min-h-dvh w-full max-w-lg px-4 pb-24 pt-4">
            {children}
          </div>
          <BottomNav />
        </AppProviders>
      </body>
    </html>
  );
}
