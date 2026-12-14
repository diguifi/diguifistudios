---
name: Diguifi Studios
description: A personal screening program in forest, sage and fresh green.
colors:
  bg: "#062b19"
  bg-mid: "#0b3824"
  surface: "#103e2b"
  surface-raised: "#194e37"
  text: "#f7f7ed"
  muted: "#bbd1bb"
  accent: "#c9f849"
  accent-on: "#062b19"
  accent-dim: "#254d28"
  sage: "#91c590"
  border: "#3d6650"
  border-mid: "#6f9777"
  danger: "#ffb4a5"
  success: "#c9f849"
typography:
  display:
    fontFamily: "Tilt Warp, Nunito Sans, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: "Tilt Warp, Nunito Sans, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: ".95rem"
    fontWeight: 400
rounded:
  sm: "12px"
  md: "14px"
  lg: "16px"
  pill: "999px"
spacing:
  compact: "8px"
  control: "12px"
  related: "16px"
  group: "24px"
  section: "32px"
  wide: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  navigation-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pill}"
    padding: "9px 24px"
  input:
    backgroundColor: "{colors.bg-mid}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  tag:
    textColor: "{colors.muted}"
    padding: "3px 0"
  login-panel:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.bg}"
    rounded: "{rounded.lg}"
    padding: "40px"
  screening-caption:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    padding: "10px clamp(16px, 1.8vw, 28px)"
---

# Design System: Diguifi Studios

## Overview

**Creative North Star: "Personal screening program"**

The studio feels personal, artistic and readable. Rounded display lettering and a forest-green ground frame the creator's actual work; fresh green and sage make navigation and actions easy to find. Project imagery supplies the expressive detail rather than decorative interface effects.

This shared language carries into project details, accounts, the store and administrative surfaces. PRODUCT.md owns audience and product truth; the home surface brief owns the opening project, top-index composition and sequence. This file records reusable visual decisions from the implemented artifact, not a requirement to repeat the homepage on every route.

**Key Characteristics:**
- Forest ground with offwhite reading text.
- Rounded, expressive display type paired with clear body type.
- Authentic project imagery in gently curved frames.
- Flat surfaces with tonal separation and quiet pill controls.

## Colors

The palette combines deep green grounds, soft sage and a bright fresh-green accent; token values above are normative and mirror src/styles.css.

### Primary
- **Fresh green** (`accent`): primary actions, selected navigation, project captions, selection, caret and focus. `success` shares this value for positive status.
- **Forest ink** (`accent-on`): dark text on fresh green; shares the page-ground value.

### Secondary
- **Sage** (`sage`): project index and sign-in panel; dark text sits on this lighter field.

### Neutral
- **Forest ground** (`bg`): page canvas and dark controls on light caption strips.
- **Inner forest** (`bg-mid`): form-field backgrounds.
- **Forest surface** (`surface`): dialogs and recovery containers.
- **Raised forest** (`surface-raised`): menus, quiet hover fills and status containers.
- **Offwhite** (`text`): primary text and outlined sign-in control.
- **Soft leaf** (`muted`): supporting copy, metadata and tags.
- **Quiet green** (`border`) and **visible green** (`border-mid`): row separators and control outlines respectively.
- **Dim accent** (`accent-dim`): declared source token; no current component assignment is established.
- **Warm error** (`danger`): error text and destructive menu actions; this semantic exception does not expand the brand palette.

**The Green Ground Rule.** Keep the forest canvas and tonal green surfaces across routes; let project artwork introduce its own colors.

## Typography

**Display Font:** Tilt Warp, with Nunito Sans and sans-serif fallbacks.
**Body Font:** Nunito Sans, with sans-serif fallback.

Both families are self-hosted from public/fonts. Tilt Warp uses regular weight (400); its naturally heavy, rounded letterforms give the studio its voice. Nunito Sans uses regular, semibold and bold (400/600/700) for comfortable reading and controls. Root size is (16px).

### Hierarchy
- **Display:** fluid page titles use the frontmatter display role; the brand has its own fluid range from (1.7rem) to (4.5rem), with line height (1).
- **Headline:** section headings use the headline role. Project captions scale responsively and are not a fixed-size universal title token.
- **Body:** regular copy uses the body role. Supporting detail and section introductions commonly stop at (65ch); login copy uses (55ch).
- **Label:** metadata and tags use the label role. Primary control text is bold (700), with line height (1.3).

**The Two Voices Rule.** Use Tilt Warp for the studio, navigation and headings; use Nunito Sans for reading text, metadata and ordinary form controls. Keep display weight at the supplied regular face.

## Layout

The shared header and main container stop at (1600px), centered with desktop gutters (24px). Main content has bottom space (48px). The footer follows the same gutter rhythm. Related items use compact spacing; section and column gaps open to the wider steps recorded above.

At (1100px) and below, header spacing tightens, project captions wrap and detail columns move closer. At (760px) and below, gutters become (16px), primary navigation occupies a second header row, and details, sign-in and paired form fields stack into one column. Rows wrap rather than forcing horizontal page overflow. Minimum document width is (320px).

The homepage index has contained horizontal scrolling and follows the current project. Its opening artwork is wider on desktop and becomes (1.65) aspect ratio on mobile; the rest of the screening entries adopt the same mobile ratio. These are signature homepage adaptations, not compulsory proportions for unrelated content. Detail media uses (16 / 10); gallery images use contain while thumbnails use cover.

## Elevation & Depth

Surfaces are flat at rest. Green tonal changes, borders and imagery establish hierarchy. Menus use the source's medium shadow; the larger shadow is declared but has no current component assignment. Dialogs use a dark full-screen scrim rather than a decorative card shadow.

### Shadow Vocabulary
- **Menu:** `0 12px 28px rgb(0 18 8 / 25%)`.
- **Large, reserved:** `0 20px 64px rgb(0 18 8 / 45%)`; declaration exists, current usage is not established.

**The Flat at Rest Rule.** Keep ordinary content and controls flat; reserve the implemented menu shadow for floating action surfaces.

## Shapes

Use gently curved media and panel edges, with the source's small, medium and large radius tokens. The medium radius is declared but has no current selector use. Pills identify navigation and actions; circular controls identify compact icon actions. Borders are thin and tonal, except the more visible outlined sign-in control. Screening artwork and its caption join into one silhouette: only the top media corners and bottom caption corners are rounded.

## Components

### Buttons

Quiet, rounded and clearly actionable. Primary controls use fresh green with forest text; ghost controls are transparent with a visible-green border. Shared minimum height is (44px). Hover changes the fill over (160ms ease); disabled controls reduce opacity to (.6) and use a not-allowed cursor. Fresh-green primary hover uses the implemented lighter tint. Focus uses a (3px) accent outline with (5px) offset; light sage and fresh-green containers switch the outline to forest for contrast.

### Chips

Tags are muted inline text separated by slash marks, not filled badges. Selected project-index links use fresh-green pills on sage. Preserve this distinction between descriptive metadata and navigation state.

### Cards / Containers

General content remains on the canvas, with row separators where needed. The sign-in panel uses sage and dark text, generous desktop padding, and a smaller mobile inset (28px). Modal and recovery containers use forest surface fills. Do not apply the sign-in panel treatment indiscriminately to project descriptions.

### Inputs / Fields

Fields use inner-forest fill, visible-green outlines, the small radius and a minimum height (48px). Labels are bold; placeholders remain muted at full opacity. Textareas start at (140px) and resize vertically. Form errors use warm error text in a raised-forest container. Focus follows the global outline treatment.

### Navigation

Rounded display type carries primary links; the active route becomes a fresh-green pill. Inactive hover uses raised forest. Sign-in has an offwhite outline. The header wraps on narrow screens; it does not become a new navigation pattern. User dropdowns use the menu shadow, rounded items and forest hover fill. The keyboard skip link is revealed on focus.

### Screening entry

Authentic artwork meets a fresh-green caption strip with title/year and a dark pill action. The opening entry includes a tagline; later entries omit it. Captions wrap at intermediate widths and stack on mobile. Artwork hover brightens over (220ms ease), without moving the surrounding layout. Smooth anchor scrolling respects reduced-motion preference; loading animation and control transitions also become effectively instantaneous under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep forest, sage and fresh green in their established ground, panel and action roles.
- **Do** retain real project imagery and adapt cropping to the frame while keeping its subject identifiable.
- **Do** pair rounded display lettering with readable body copy and visible keyboard focus.
- **Do** preserve the same visual language in portfolio, store and account routes.
- **Do** stack and wrap controls at the implemented breakpoints and contain index scrolling within its rail.

### Don't:
- **Don't** replace the supplied display face with a system display font or synthesize extra display weights.
- **Don't** add decorative shadows to ordinary content surfaces.
- **Don't** treat homepage ordering or its opening project as a global component requirement.
- **Don't** convert original-image adaptations or unresolved numerical gates into claims of measured fidelity.

Evidence: src/styles.css, src/features/home/HomePage.tsx, src/app/AppLayout.tsx, PRODUCT.md, the home surface brief, and desktop/mobile/login/details review captures. No reviewed craft defect is canonized here. A dormant eyebrow selector is not a reusable system pattern. The independent finish review records disposition `ship`; the engine's plate-resolution and reproduction gates remain unresolved under the documented original-image override. This document does not alter that state.
