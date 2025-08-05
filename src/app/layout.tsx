import "@/styles/globals.css";

import { vazir } from "@/lib/fonts/vazir";
import { yekan } from "@/lib/fonts/yekan";
import { estedad } from "@/lib/fonts/estedad";
import MainLayout from "@/domains/layout/components/main/Layout";

import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa">
      <body
        className={`${yekan.variable}  ${estedad.variable} ${vazir.variable} antialiased`}
      >
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
