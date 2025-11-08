import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Swagat Hai | YouTube Vibes",
  description:
    "Join the Swagat Hai community for movie breakdowns, lively reactions, and the latest entertainment buzz.",
  metadataBase: new URL("https://agentic-7e82ce43.vercel.app"),
  openGraph: {
    title: "Swagat Hai | YouTube Vibes",
    description:
      "Subscribe for fresh reviews, comment your favorite moments, and stay in the loop with upcoming movie drops.",
    url: "https://agentic-7e82ce43.vercel.app",
    siteName: "Swagat Hai",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swagat Hai | YouTube Vibes",
    description:
      "Entertainment recaps, reactions, and community shout-outs. Comment to discover the movie name!",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
