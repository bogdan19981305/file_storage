import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KeepTrol — Digital file storage",
  description:
    "Save digital assets with secure cloud storage. Simple statistics, activity, and sharing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} scroll-smooth`}>
      <body className="min-h-dvh bg-white antialiased text-slate-900">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
