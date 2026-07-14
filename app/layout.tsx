import type { Metadata } from "next";
import { Geist, Geist_Mono, Tektur, Cantarell } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cantarell = Cantarell({
  variable: "--font-cantarell",
  subsets: ["latin"],
  weight: ["400"],
});

const tektur = Tektur({
  variable: "--font-tektur",
  subsets: ["latin"],
  weight: ["400"],
});

const siteUrl = "https://muawaz-ahmad.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Muawaz Ahmad | Creative Web Designer & Developer",
    template: "%s | Muawaz Ahmad",
  },

  description:
    "Creative web designer and full-stack developer specializing in modern, high-performance websites with exceptional UI, smooth animations, and seamless user experiences.",

  keywords: [
    "Muawaz Ahmad",
    "Portfolio",
    "Web Designer",
    "Web Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "UI Design",
    "Creative Developer",
    "Pakistan",
  ],

  authors: [
    {
      name: "Muawaz Ahmad",
      url: siteUrl,
    },
  ],

  creator: "Muawaz Ahmad",
  publisher: "Muawaz Ahmad",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Muawaz Ahmad | Creative Web Designer & Developer",
    description:
      "Explore my portfolio featuring modern web design, interactive experiences, and full-stack development projects.",
    url: siteUrl,
    siteName: "Muawaz Ahmad Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Place this image inside /public
        width: 1200,
        height: 630,
        alt: "Muawaz Ahmad Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Muawaz Ahmad | Creative Web Designer & Developer",
    description:
      "Creative web designer and developer building modern, interactive digital experiences.",
    images: ["/home/bg.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  category: "technology",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cantarell.variable} ${tektur.variable} h-full antialiased`}
    >
      {/* <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Pixel&display=swap"
          rel="stylesheet"
        />
      </head> */}
      <body className="min-h-full flex flex-col">
        
        <Navbar />
        {children}
      </body>
    </html>
  );
}
