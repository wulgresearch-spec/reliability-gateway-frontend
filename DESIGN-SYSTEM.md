# Reliability Gateway — Navy editorial design system

Date: 2026-12-24
Scope: Public marketing homepage, Platform, How it works, Solutions, Developers, Contact, and shared palette alignment on login and console. No changes to authentication, API routes, backend execution, or environment variables.

## Design language

- Deep navy `#0c1b34` and midnight navy `#142b4b` for hero, navigation and callouts.
- White `#ffffff` for narrative sections and product illustration panels; pale navy-tinted `#f1f5fa` for secondary surfaces.
- Slate navy `#50627a` for supporting copy, navy accent `#315b87` for editorial highlighted text, light blue `#b9d3f1` for emphasis on dark surfaces.
- Manrope headings and Inter body text (existing self-hosted Next.js font pipeline), restrained rounding and pill-shaped marketing calls to action.
- No decorative iconography in marketing navigation or new homepage sections. The authenticated console retains functional status and operation icons for usability.

## Homepage narrative

1. Navy split hero with illustrative request lifecycle panel and six concise Gateway capabilities.
2. White split request-orchestration section with readable request, configured response checks and execution-summary panels.
3. White reversed evidence section with an accessible native HTML table and supporting evidence cards.
4. Ordered 12-stage execution path, documentation, solution and protected-console links.

All illustration text is rendered directly as HTML (not screenshots). Sample status, request IDs and evidence are explicitly illustrative, and there are no claimed accuracy, uptime, customer, revenue, or performance numbers. No third-party branding, copy or financial examples are reused. The application remains responsible for factual and business verification.

## Verification

Run Frontend CI (typecheck, lint, Next.js build). Review desktop and mobile widths across the public pages and login. Confirm the existing protected console routes and backend proxy remain unchanged. Do not treat preview deployment as production acceptance.
