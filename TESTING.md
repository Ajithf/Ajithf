# Validation report — 22 December 2026

## Automated checks
- Next.js 16.5.3 production build: passed (Turbopack, TypeScript and App Router page generation).
- Node 24 test suite: 11/11 passed (education status, project evidence, attribution, commands, unknown/invalid input, API response, malformed request, size limits, and private contact redaction).
- npm audit --omit=dev: zero reported vulnerabilities after upgrading from Next.js 16.1.6. This is a point-in-time dependency audit, not a penetration test.
- PDF: one A4 page, rendered and visually inspected; public CV summary only.

## Interactive preview checks
The initial functional preview was inspected in a cloud browser: hero and professional mode rendered; the next-environment control changed the chapter; section navigation and case study dialog opened/closed; the fraud assistant returned the documented metrics, qualification, and evidence links. No application console error was observed in that check. The cloud browser did not support WebGL, so the real-time WebGL rendering could not be visually verified; a CSS 3D fallback is implemented for unsupported devices. Desktop visual inspection was performed; mobile uses responsive layout rules but is not independently device-tested.

## Boundaries
The assistant is a deterministic source-grounded retrieval service, not a generative LLM. No API key, user account, private contact data, or persistent storage is needed. The Vercel source supports POST /api/assistant; the private Sites preview uses the same retrieval knowledge in the browser because static hosting does not run the Next.js API route.

The project documentation and credentials were checked against Ajith's supplied CV and public GitHub records, not independently verified with awarding institutions. No production performance, sole group-project authorship, or unverified title is claimed.

## NEXUS edition — 22 December 2026
21 automated tests cover prior API and ML validation plus XOR learning/loss reduction, activation selection, clustering assignments, source-grounded vector retrieval, evidence-matched skills, allowlisted navigation, and synthetic risk calculations. Package versions checked against npm registry. Generated model outputs are not project results. The local version does not require a paid AI provider. Before enabling optional server generation, configure a durable provider-side or gateway rate limit and budget; no API key is bundled. Keep the deployment access protected and indexing disabled until approval.

Browser QA: verified switching XOR input from (0,1) to (1,1) updates the prediction from 0.999 to 0.002; regenerated k-means samples updated within-cluster score; NEXUS educational response rendered; role matcher distinguished Python/scikit-learn from SQL/Kubernetes. Browser identified SVG precision hydration differences, addressed by rounding chart coordinates and opacity to three decimals. WebGL unavailable in cloud browser; real-device graphics, mobile and formal accessibility audit remain outstanding.
