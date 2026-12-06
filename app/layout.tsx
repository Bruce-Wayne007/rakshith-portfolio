import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { portfolioData } from "@/content/data";
import { InteractiveBackground } from "@/components/InteractiveBackground";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.meta.siteUrl),
  title: portfolioData.meta.siteTitle,
  description: portfolioData.meta.description,
  keywords: [
    "A. J. Rakshith Kumar",
    "Rakshith Kumar",
    "Data Science",
    "Machine Learning",
    "Portfolio",
    "IDEAS-TIH",
    "ISI Kolkata",
  ],
  authors: [{ name: "A. J. Rakshith Kumar" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.description,
    siteName: "A. J. Rakshith Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-[#0D0D0D] text-[#F5F5F5] antialiased">
        <InteractiveBackground />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
