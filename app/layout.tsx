import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PULSE - Your Scent DNA",
  description:
    "Discover your unique scent signature through biometric profiling",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
