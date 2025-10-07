import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "News Verifier - AI-Powered News Credibility Analysis",
  description: "Advanced credibility analysis, fake news detection, and bias identification to help you navigate the information landscape",
  keywords: ["news", "verification", "fake news", "credibility", "fact-checking", "media literacy"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
