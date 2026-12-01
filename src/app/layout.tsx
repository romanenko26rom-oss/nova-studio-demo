import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nova Studio — Independent Digital Studio",
    template: "%s · Nova Studio",
  },
  description:
    "Digital experiences built for what’s next. Independent design and development by Nova Studio.",
  robots: {
    index: process.env.INDEX_SITE === "true",
    follow: process.env.INDEX_SITE === "true",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.dataset.theme=localStorage.getItem("nova-theme")==="light"?"light":"dark"}catch{}',
          }}
        />
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
