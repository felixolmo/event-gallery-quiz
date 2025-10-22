import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Event Gallery — Quiz",
  description: "Event planning starter",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
