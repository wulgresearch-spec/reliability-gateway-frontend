# Enterprise Architecture Design System — Production UI Refresh

Date: 2026-12-14
Scope: marketing homepage, Platform, How it works, Solutions, Developers, Contact, login and console visual consistency via shared CSS tokens. Existing route contents and BFF/auth logic remain intact.

## Approved direction
- Ice Canvas `#F0F5FA` for the page background and subtle architectural grid.
- Midnight Navy `#162A4A` for typography, primary actions and immersive sections.
- Deep Card Slate `#223759` for structured pipeline cards and operator navigation.
- Slate Steel `#62748E` for metadata and secondary text.
- Verified Emerald `#2E8B6E` reserved for positive states and small indicators.
- Restrained radius (14px), crisp 1px borders, diffused shadows, accessible focus states, common fonts and mobile stacking.

## Visual language and copy discipline
- Homepage: “Continuous precision. Built for critical AI scale.”; request-path diagram with two floating **illustrative** cards (routing topology and telemetry signal), and clear sample labels.
- All marketing pages share the same header, hero surface, typography, cards, buttons and dark callout sections.
- Login and operator console share core palette while keeping auth and API routes unchanged.
- No unsupported live uptime, low-latency, reliability guarantee, or production-security claim is presented as measured fact.
- Routing links remain functional. SVG is decorative example telemetry; the diagram is not real provider streaming.

## Release verification
- Run GitHub frontend CI: typecheck, lint, Next.js build.
- Confirm Vercel project `reliability-gateway-frontend` and its existing production branch `develop` points to the same SHA before claiming production acceptance.
- Validate homepage and routes `/platform`, `/how-it-works`, `/solutions`, `/docs`, `/contact`, `/login`; operator console still requires authentication.
