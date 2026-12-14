# Diguifi Studios

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is gamers, game developers, and people curious about the creator's work. Visitors come to discover and explore the projects. Software buyers are a secondary audience.

## Product Purpose

Showcase the creator's projects and give visitors a way to explore their work. The site's main purpose is the portfolio; selling software is secondary. A small personal blog is a possible future addition, not a current requirement or implemented feature.

Success means helping visitors discover and understand the work. Specific metrics have not been defined.

## Positioning

Diguifi Studios approaches game development as self-expression and art. Each project carries the creator's personal identity: the studio's distinctive quality is the creator's own DNA expressed through the work.

## Operating Context

The current implementation offers a public project catalog, individual game and tool pages, and links to external project destinations. Visitors can explore the portfolio without signing in.

Secondary workflows in the current code include a storefront, Google sign-in, checkout, orders, eligible bundle downloads and subscription management, account notifications, and administrative management screens. These describe repository capabilities, not verification of backend availability or completed purchases.

## Capabilities and Constraints

- Existing frontend: React, TypeScript, Vite, and React Router.
- Project catalog content is maintained in `src/data/games.json`; project imagery is in `public/imgs/`.
- Store, account, order, notification, and admin workflows depend on an external API. Checkout uses a backend-provided redirect URL.
- The repository includes a GitHub Pages deployment workflow and SPA fallback support.
- The possible personal blog has no confirmed scope, publishing workflow, or schedule.
- Required site languages and product-specific accessibility requirements remain undecided. Existing English interface copy and Brazilian locale formatting are implementation evidence, not a confirmed language policy.

## Brand Commitments

Preserve the Diguifi Studios name and the creator-led artistic identity. Treat game development as an expressive medium, and let the projects communicate the creator's personal voice. The portfolio has priority over commercial promotion.

Green is the creator's favorite color and the confirmed palette direction for the portfolio overhaul. The selected visual direction is the personal screening program; preserve its artwork-first sequence and project index while replacing the proposed plum and salmon palette with greens.

## Evidence on Hand

- `src/data/games.json`: existing project names, descriptions, metadata, and links. Existing descriptions are source content, not independently verified proof of claims.
- `public/imgs/`: existing project artwork and screenshots.
- `src/features/home/`: portfolio browsing and project detail implementation.
- `src/features/store/`, `src/features/auth/`, `src/features/orders/`, `src/features/notifications/`, and `src/features/admin/`: implemented secondary workflows.
- `src/features/legal/PrivacyPage.tsx`: existing privacy policy content; its presence does not establish legal review.

No testimonials, awards, audience metrics, or commercial performance claims were supplied during initialization. Do not invent them.

## Product Principles

- Make discovering and exploring the projects the primary purpose of the site.
- Preserve the creator's artistic authorship and personal expression across projects.
- Serve gamers, fellow developers, and visitors interested in the creator's work.
- Keep purchasing secondary to the showcase.
- Treat the personal blog as an open future possibility until its scope is confirmed.
