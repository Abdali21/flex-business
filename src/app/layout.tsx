import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Marketing Opportunity & Strategy Report | Flex Business",
  description:
    "Strategic analysis and growth proposal for Flex Business — prepared by Abdelali Houmaidi, June 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-neutral-900">
        {children}
      </body>
    </html>
  );
}
