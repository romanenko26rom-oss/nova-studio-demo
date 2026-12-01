# Architecture

Nova Studio is built with Next.js, React, TypeScript and Tailwind CSS. Next.js prerenders public routes at build time into `out/`. Portfolio, services, journal and site settings come from bundled JSON.

The browser handles filtering, theme preferences, FAQ disclosure and form validation. Form values live in memory during the demo. The dashboard renders bundled sample data after a browser-only demo sign-in. A session storage flag controls the interface for the current browser session. GSAP, CSS and Motion handle movement, with reduced-motion support.

Chart.js draws the responsive studio-hours chart inside a dedicated canvas container. A Next.js route template remounts the incoming public page for its entry animation. The public navigation remains outside that template.
