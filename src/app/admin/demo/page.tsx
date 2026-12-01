import { DashboardDemo } from "@/components/dashboard/demo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio dashboard demo",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardDemo />;
}
