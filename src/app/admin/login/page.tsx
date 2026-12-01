import { DashboardLogin } from "@/components/dashboard/login";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard sign-in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <DashboardLogin />;
}
