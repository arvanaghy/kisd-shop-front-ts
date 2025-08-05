import TopMenu from "@/domains/layout/components/website/TopMenu";
import Footer from "@/domains/layout/components/website/Footer";
import MobileNav from "@/domains/layout/components/website/MobileNav";
import MobileTopMenu from "@/domains/layout/components/website/MobileTopMenu";
import { Toaster } from "react-hot-toast";


export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full bg-gray-50">
            <TopMenu />
            <MobileTopMenu />
            <div className="min-h-[90vh]">
                <Toaster
                    toastOptions={{
                        className: "font-EstedadMedium",
                        duration: 9000,
                        position: "top-center",
                    }}
                />
                {children}
            </div>
            <div
                className="md:hidden fixed h-[8vh] bottom-0 w-full bg-gray-500 rounded-t-lg"
                style={{ zIndex: 9999 }}
            >
                <MobileNav />
            </div>
            <div className="min-h-[20vh]">
                <Footer />
            </div>
        </div>
    );

}