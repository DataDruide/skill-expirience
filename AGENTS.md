# Architecture rules

- Keep Erebos portfolio metadata, screenshot pointers and repository links in `src/lib/erebos-project.ts`; use that module in project presentation and contact selection so the research project remains consistent even when hosted project data is unavailable.
- For a source-defined project without a database UUID, save contact interest in the message and leave the project reference null; this preserves existing inquiry validation and foreign-key constraints.
- Distinguish repository links and explicit research status from live-demo URLs in project detail metadata; source availability is not evidence of production readiness.
- Keep project filtering pure in `src/lib/project-discovery.ts` and retain the full source list; discovery controls must never delete or mutate portfolio projects.
- Use `ScreenshotViewer` for enlarged portfolio screenshots and the existing dialog primitives for search; this preserves keyboard focus management without adding another UI framework.
- Lazy-load login and admin routes independently of the public portfolio; protected management code should not increase the initial public-page download.
- Enhance theme changes with the native View Transition API only when supported and motion is allowed; retain instant switching and storage-safe fallbacks.