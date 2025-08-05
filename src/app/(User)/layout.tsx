import UserLayout from "@/domains/layout/components/user/Layout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
        <UserLayout>{children}</UserLayout>
  );
}