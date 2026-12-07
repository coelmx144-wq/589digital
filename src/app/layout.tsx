import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coelmx144-wq.github.io"),
  title: {
    default: "589 Digital — Your vision. Our expertise.",
    template: "%s | 589 Digital",
  },
  description:
    "Alaska-based digital solutions company building premium websites, custom software, and AI-powered tools that help businesses modernize and grow.",
  keywords: [
    "Alaska web development",
    "custom software",
    "AI integration",
    "local SEO",
    "digital solutions",
    "589 Digital",
  ],
  authors: [{ name: "589 Digital" }],
  creator: "589 Digital",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "589 Digital — Your vision. Our expertise.",
    description:
      "Premium websites, custom software, and AI-powered solutions built for businesses that want to stand out.",
    siteName: "589 Digital",
  },
  twitter: {
    card: "summary_large_image",
    title: "589 Digital — Your vision. Our expertise.",
    description:
      "Premium websites, custom software, and AI-powered solutions built for businesses that want to stand out.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#181818",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="grain min-h-screen flex flex-col antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
