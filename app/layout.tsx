  import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Update the import path below to the correct location of CursorFollower, for example:
import CursorFollower from '../pages/components/CursorFollower';
// Or, if the file does not exist, create 'frontend/components/CursorFollower.tsx' and implement the component.
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bungoma Basketball League",
  description: "Bungoma Basketball League",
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
        <Analytics />
        {/* Main content */}
        <div>
        <CursorFollower />{children}</div>
      </body>
    </html>
  );
}
