import MobileTopMenu from "@/domains/layout/components/MobileTopMenu";
import TopMenu from "@/domains/layout/components/TopMenu";
import MobileNav from "@/domains/layout/components/MobileNav";
import Footer from "@/domains/layout/components/Footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid place-items-start justify-items-center min-h-screen ">
            <TopMenu />
            <MobileTopMenu />
            {children}
            <MobileNav />
            <Footer/>
        </div>
    );

}