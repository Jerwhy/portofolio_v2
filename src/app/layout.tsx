import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeremia — Senior Frontend Developer & Next.js Specialist",
  description:
    "Portofolio Jeremia — Frontend Developer & Cloud Enthusiast dengan pengalaman 3+ tahun membangun web modern berbasis React, Next.js, dan performa tinggi.",
  keywords: [
    "Frontend Developer",
    "Next.js Specialist",
    "React Developer",
    "Web Performance",
    "Cloud Enthusiast",
    "Jeremia Portfolio",
    "Indonesia Frontend Developer",
  ],
  authors: [{ name: "Jeremia" }],
  openGraph: {
    title: "Jeremia — Senior Frontend Developer & Next.js Specialist",
    description:
      "Portofolio Jeremia — Frontend Developer & Cloud Enthusiast dengan pengalaman 3+ tahun membangun web modern berbasis React, Next.js, dan performa tinggi.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeremia — Senior Frontend Developer & Next.js Specialist",
    description:
      "Portofolio Jeremia — Frontend Developer & Cloud Enthusiast dengan pengalaman 3+ tahun membangun web modern berbasis React, Next.js, dan performa tinggi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
