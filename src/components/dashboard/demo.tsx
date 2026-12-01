"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import {
  readDemoSession,
  setDemoSession,
  subscribeToDemoSession,
} from "@/lib/demo-session";
import { Dashboard } from "./workspace";
import { DashboardLoading } from "./loading";
import styles from "./dashboard.module.css";

export function DashboardDemo() {
  const router = useRouter();
  const active = useSyncExternalStore<boolean | null>(
    subscribeToDemoSession,
    readDemoSession,
    () => null,
  );

  useEffect(() => {
    if (active === false) router.replace("/admin/login/");
  }, [active, router]);

  if (active === null) return <DashboardLoading />;

  if (!active) {
    return (
      <main id="main-content" className={styles.sessionCheck}>
        <Link className="text-link" href="/admin/login/">
          Go to demo sign-in
        </Link>
      </main>
    );
  }

  return (
    <Dashboard
      onSignOut={() => {
        setDemoSession(false);
        router.replace("/admin/login/");
      }}
    />
  );
}
