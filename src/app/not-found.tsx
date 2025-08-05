import type { Metadata } from "next";
import { getMetadata } from "@/lib/constants/metadata";

export const metadata: Metadata = getMetadata("notFound");
export default function NotFound() {
    return (
        <div className={''}>
            صفحه مورد نظر یافت نشد
        </div>
    );
}