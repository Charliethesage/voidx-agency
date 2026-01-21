import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google"; // VoidX Fonts
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VoidX | AI Growth Agency",
  description: "Next-gen AI powered growth agency. Futuristic strategies for the modern web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${syne.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
