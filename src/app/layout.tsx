import type { Metadata } from "next";
import "./globals.css";

import Providers from "./providers";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Revision CCTV",
  description:
    "سامانه گارانتی ریویژن",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Providers>
        <Navbar/>
          {children}
        </Providers>
      </body>
    </html>
  );
}