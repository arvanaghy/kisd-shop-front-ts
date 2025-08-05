import WebsiteLayout from "@/domains/layout/components/website/Layout";

export default function layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <WebsiteLayout>{children}</WebsiteLayout>
    );
}