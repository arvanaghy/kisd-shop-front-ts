import MobileNav from "@/domains/layout/components/website/MobileNav";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid place-items-start justify-items-center min-h-screen ">
            {children}
            <MobileNav />
        </div>
    );

}