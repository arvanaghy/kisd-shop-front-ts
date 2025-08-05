import CopyRight from "@/domains/layout/components/main/CopyRight";


export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full min-h-screen bg-amber-300">
            {children}
            <CopyRight />
        </div>
    );

}