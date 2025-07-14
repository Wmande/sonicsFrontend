import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CursorFollower from '@/pages/components/CursorFollower';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sonics-Basketball",
  description: "Kimilili Basketball",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={inter.className}>
     
        <div>
        <CursorFollower />{children}</div>
      </body>
    </html>
  );
}
