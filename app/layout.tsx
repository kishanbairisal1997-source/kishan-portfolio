
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kishan Bairisal | React Native Developer",
  description:
    "Portfolio of Kishan Bairisal, React Native Developer with 4.5+ years of experience building Android and iOS applications.",
  keywords: [
    "Kishan Bairisal",
    "React Native Developer",
    "Mobile Application Developer",
    "JavaScript",
    "TypeScript",
    "Android",
    "iOS",
  ],
  authors: [{ name: "Kishan Bairisal" }],
  openGraph: {
    title: "Kishan Bairisal | React Native Developer",
    description:
      "Building cross-platform mobile applications with React Native.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
