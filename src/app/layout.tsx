import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const title = "Samia Shakila | Portfolio";
const description =
  "Portfolio of Samia Shakila: Co-Lead at Nakshika, Best Deputy Head at CUCC and Speak to Lead finalist.";
const image = { url: "/images/hero/samia.png", alt: "Portrait of Samia Shakila" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: title, template: "%s | Samia Shakila" },
  description,
  authors: [{ name: "Samia Shakila" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Samia",
    lastName: "Shakila",
    url: "/",
    siteName: title,
    title,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#060D0D", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} data-scroll-behavior="smooth">
      <body className="bg-midnight font-sans text-ink antialiased">{children}</body>
    </html>
  );
}