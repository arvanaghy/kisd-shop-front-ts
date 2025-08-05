import type { Metadata } from "next";
import { getMetadata } from "@/lib/constants/metadata";
import "@/styles/globals.css";

import { vazir } from "@/lib/fonts/vazir";
import { yekan } from "@/lib/fonts/yekan";
import { estedad } from "@/lib/fonts/estedad";
import MainLayout from "@/domains/layout/components/MainLayout";


export const metadata: Metadata = getMetadata("home");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${yekan.variable} ${estedad.variable} ${vazir.variable} antialiased`}
      >
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}