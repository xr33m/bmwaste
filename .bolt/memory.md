# Project memory

## Product intent & audience

- Static multi-page business website with a homepage, booking page, per-service pages, and per-town pages (likely a local service business serving multiple towns).
- Audience: end customers browsing services and booking online.

## Brand personality & voice

- Not yet established; inferred service-business tone (clear, local, trustworthy) pending confirmation.

## Visual design & UX direction

- Multi-page navigation from the homepage to "Book", service pages, and town pages.
- No bespoke design system observed yet; pages are standalone HTML.

## Decisions, constraints & rationale

- Project was a plain static HTML site with no `package.json`, so Bolt's preview had nothing to serve.
- Added a minimal Vite dev-server setup (`package.json` + Vite) to serve existing HTML pages without restructuring; build confirmed working across booking, service, and town pages.
- Booking folder contains HTML files with unusual names containing `?preset=...` query strings; left as-is since they reflect how pages were saved. Do not "clean up" these filenames without confirmation.
- Preview entry point defaults to the homepage.

## Open questions & assumptions

- Assumption: homepage is the intended preview landing page; user may want a different entry point.
- Which service(s) and towns the business covers — page names exist but content intent unconfirmed.
- Whether the `?preset=` booking filenames should eventually be normalized.
- No brand/design guidance captured yet (no `.bolt/prompt` present).