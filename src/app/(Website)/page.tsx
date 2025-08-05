import type { Metadata } from "next";
import { getMetadata } from "@/lib/constants/metadata";

export const metadata: Metadata = getMetadata("home");

export default function Home() {
  return (
    <></>
  );
}
