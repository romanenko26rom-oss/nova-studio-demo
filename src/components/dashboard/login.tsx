"use client";

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LayoutDashboard,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Logo, ThemeToggle } from "@/components/navigation";
import {
  demoEmail,
  demoPassword,
  matchesDemoAccount,
  setDemoSession,
} from "@/lib/demo-session";
import styles from "./dashboard.module.css";
import { DashboardLoading } from "./loading";

export function DashboardLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return;
    router.prefetch("/admin/demo/");
    // A short, visible transition separates sign-in from the dashboard entrance.
    const timer = window.setTimeout(() => router.replace("/admin/demo/"), 520);
    return () => window.clearTimeout(timer);
  }, [opening, router]);

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!matchesDemoAccount(email, password)) {
      setError("Enter the demo email and password shown below.");
      return;
    }
    if (!setDemoSession(true)) {
      setError("Allow session storage in your browser and try again.");
      return;
    }
    setOpening(true);
  }

  if (opening) return <DashboardLoading />;

  return (
    <main id="main-content" className={styles.signIn}>
      <header className={styles.signInHeader}>
        <Logo />
        <ThemeToggle />
      </header>
      <section
        className={styles.signInCard}
        aria-labelledby="dashboard-sign-in"
      >
        <span className={styles.signInIcon}>
          <LayoutDashboard aria-hidden="true" size={23} />
        </span>
        <p className="eyebrow">Nova Studio workspace</p>
        <h1 id="dashboard-sign-in">Dashboard sign-in</h1>
        <p>Use the shared demo account to explore the studio dashboard.</p>

        <form className={styles.signInForm} method="post" onSubmit={signIn}>
          <div className={styles.signInField}>
            <label htmlFor="demo-email">Email address</label>
            <input
              id="demo-email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              required
            />
          </div>
          <div className={styles.signInField}>
            <label htmlFor="demo-password">Password</label>
            <div className={styles.passwordField}>
              <input
                id="demo-password"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                required
              />
              <button
                type="button"
                className="icon-button"
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button button-primary">
            Sign In <ArrowRight aria-hidden="true" size={17} />
          </button>
        </form>

        <div className={styles.credentials}>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <code>{demoEmail}</code>
              </dd>
            </div>
            <div>
              <dt>Password</dt>
              <dd>
                <code>{demoPassword}</code>
              </dd>
            </div>
          </dl>
          <button
            className="text-link"
            type="button"
            onClick={() => {
              setEmail(demoEmail);
              setPassword(demoPassword);
              setError("");
            }}
          >
            Use demo credentials
          </button>
        </div>
        <Link className="text-link" href="/">
          <ArrowLeft aria-hidden="true" size={16} /> Back to portfolio
        </Link>
      </section>
    </main>
  );
}
