import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Super S's 🐍",
  description:
    "A fun 4-week speech practice program to help kids master the S sound!",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐍</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-violet-50 min-h-screen">{children}</body>
    </html>
  );
}
