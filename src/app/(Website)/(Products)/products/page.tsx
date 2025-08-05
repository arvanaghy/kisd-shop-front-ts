import type { Metadata } from "next";
import { getMetadata } from "@/lib/constants/metadata";
export const metadata: Metadata = getMetadata("products");

export default function Products() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">

    </div>
  );
}