
import type { Metadata } from "next";
import { getMetadata } from "@/lib/constants/metadata";
import "@/styles/globals.css";

import { vazir } from "@/lib/fonts/vazir";


export const metadata: Metadata = getMetadata("notFound");
export default function NotFound() {
    return (
        <div className={`grid items-center justify-items-center min-h-screen ${vazir.variable} font-bold antialiased`}>
            صفحه مورد نظر یافت نشد
        </div>
    );
}