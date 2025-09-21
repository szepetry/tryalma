import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "alma.ai - Assessment",
  description: "Get an assessment of your immigration case",
  icons: {
    icon: "/alma.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white">{children}</body>
    </html>
  );
}
