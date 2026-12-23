import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfoliosaif.vercel.app"),
  title: "Saif El-Islam Adel — AI Engineer & Developer",
  description:
    "Personal portfolio of Saif El-Islam Adel, Artificial Intelligence undergraduate at Kafr El-Sheikh National University (KNU), building Computer Vision, Edge AI, IoT, and Full-Stack systems.",
  openGraph: {
    title: "Saif El-Islam Adel — AI Engineer & Developer",
    description:
      "AI Engineering, Computer Vision, Edge AI, IoT & Full-Stack Portfolio of Saif El-Islam Adel.",
    images: [{ url: "/images/sa-logo.jpg", width: 1024, height: 1024, alt: "SA Logo" }],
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
      className={`${outfit.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-black font-sans text-base text-[#f4f7f5] antialiased">
        {children}
      </body>
    </html>
  );
}
