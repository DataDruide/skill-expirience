# Architecture rules

- Keep Erebos portfolio metadata, screenshot pointers and repository links in `src/lib/erebos-project.ts`; use that module in project presentation and contact selection so the research project remains consistent even when hosted project data is unavailable.
- For a source-defined project without a database UUID, save contact interest in the message and leave the project reference null; this preserves existing inquiry validation and foreign-key constraints.
- Distinguish repository links and explicit research status from live-demo URLs in project detail metadata; source availability is not evidence of production readiness.