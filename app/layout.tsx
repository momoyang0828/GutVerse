import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GutVerse",
  description: "A behavior-driven microbiome ecosystem simulator"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
