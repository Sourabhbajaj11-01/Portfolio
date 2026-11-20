---
name: Obsidian Atelier
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c6c6cf'
  on-secondary: '#2f3037'
  secondary-container: '#45464e'
  on-secondary-container: '#b4b4bd'
  tertiary: '#ffffff'
  on-tertiary: '#2f3033'
  tertiary-container: '#e2e2e5'
  on-tertiary-container: '#636467'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e2e1eb'
  secondary-fixed-dim: '#c6c6cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#45464e'
  tertiary-fixed: '#e2e2e5'
  tertiary-fixed-dim: '#c6c6c9'
  on-tertiary-fixed: '#1a1c1e'
  on-tertiary-fixed-variant: '#454749'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-hero:
    fontFamily: Syne
    fontSize: 5rem
    fontWeight: '700'
    lineHeight: 5.25rem
    letterSpacing: -0.035em
  display-hero-mobile:
    fontFamily: Syne
    fontSize: 3rem
    fontWeight: '700'
    lineHeight: 3.25rem
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Syne
    fontSize: 3.25rem
    fontWeight: '600'
    lineHeight: 3.75rem
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.625rem
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 2rem
    fontWeight: '600'
    lineHeight: 2.5rem
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 1.375rem
    fontWeight: '500'
    lineHeight: 1.875rem
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.8rem
    letterSpacing: -0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: 1.6rem
    letterSpacing: 0em
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.4rem
    letterSpacing: 0.005em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '400'
    lineHeight: 1rem
    letterSpacing: 0.06em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: 0.875rem
    letterSpacing: 0.12em
  counter-display:
    fontFamily: Syne
    fontSize: 3.5rem
    fontWeight: '700'
    lineHeight: 3.5rem
    letterSpacing: -0.03em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
  space-2xl: 5rem
  space-3xl: 8rem
---

## Brand & Style

This design system targets an elite creative technologist and multidisciplinary designer whose work spans physical computing, generative software, and high-craft brand systems. The audience consists of design directors, luxury brand executives, venture founders, and curatorial leads seeking deep domain mastery and uncompromising taste.

The aesthetic fuses **Refined Minimalist Editorial** with **Tactile Darkroom Brutalism**:
- **Atmospheric Depth:** Layered matte blacks, volcanic charcoals, and zinc stone instead of generic digital grays.
- **Editorial Precision:** Dramatic typographic tension pairing razor-sharp grotesque geometric structure with expressive, high-contrast display scale.
- **Tactile Restraint:** Physical print and gallery aesthetics translated to digital space—monolithic 1px structural framing, delicate micro-badges, tabular technical readouts, and whispered ambient depth.
- **Quiet Authority:** Zero gaudy neon accents or gratuitous motion. Visual impact is derived entirely through structural scale, contrast, strict micro-typography, and rhythmic negative space.

## Colors

The palette is anchored in deep charcoal and volcanic minerals, graduated to establish tactile surface separation without relying on heavy dropshadows:

- **Canvas & Backdrops:**
  - Base Obsidian: `#09090b` (Deepest canvas)
  - Surface Primary / Charcoal: `#121212` (Card bases and structural panels)
  - Surface Elevated: `#18181b` (Interactive states and raised cards)
  - Surface Accentuated: `#27272a` (Subtle overlays, micro-capsule fills, popovers)
  - Surface Highlight: `#3f3f46` (Active borders, subtle hair-thin strokes)

- **Linework & Separators:**
  - Ghost Line: `rgba(255, 255, 255, 0.08)` (Structural 1px layout boundaries)
  - Hairline Border: `rgba(255, 255, 255, 0.14)` (Card outlines and focus frames)
  - Active Line: `rgba(244, 244, 245, 0.35)` (Hover states and active tabs)

- **Typography & Foreground:**
  - Pure Highlight: `#fafafa` (Display headers, primary action icons, active states)
  - Primary Body: `#f4f4f5` (Body copy, high legibility text)
  - Secondary / Editorial Subtext: `#a1a1aa` (Metadata, captions, descriptions)
  - Muted / Technical Readout: `#71717a` (Index numbering, dates, micro-badges)

## Typography

The typographic hierarchy builds tension between avant-garde editorial impact and utilitarian precision:

- **Display & Main Project Titles (Syne):** Unconventional, sculpted letterforms with tight tracking that command immediate gaze. Used sparingly for project names, hero manifests, and stat numerical values.
- **Editorial Subheaders & Body Text (Hanken Grotesk):** Neutral, exceptionally clear grotesque sans-serif that balances Syne's expressiveness. Gives extended case studies and client rationales pristine legibility.
- **Technical Readouts & Metadata (JetBrains Mono):** Upper-cased and wide-tracked monospaced typography applied to project metadata, taxonomy chips, coordinates, years, and system counters.

All headings must apply negative letter-spacing (`-0.02em` to `-0.035em`) to preserve density. Text never uses soft pure grays with low contrast; contrast is maintained at WCAG AAA standards against charcoal backgrounds.

## Layout & Spacing

The layout model is a structured, asymmetrical 12-column fluid grid system bounded inside an ultra-wide max-width container (`1440px`). 

- **Grid Alignment:**
  - **Desktop (1024px+):** 12 columns with `2.5rem` gutters and `4rem` outer margin. Works, case studies, and editorial essays intentionally break bilateral symmetry (e.g., 4 columns for metadata/sticky brief, 8 columns for visual display).
  - **Tablet (768px - 1023px):** 6 columns with `1.5rem` gutters and `2.5rem` margins. Side-by-side elements collapse into sequential rhythms.
  - **Mobile (< 768px):** 4 columns with `1rem` gutters and `1.25rem` margins. Complex layouts stack vertically.

- **Cadence & Whitespace:**
  - Case study sections leverage expansive structural gaps (`space-2xl` and `space-3xl`) to establish architectural pacing.
  - Micro-spacing (`space-xs` and `space-sm`) maintains rigid, compact relationships between technical metadata and labels.

## Elevation & Depth

Visual hierarchy uses physical material separation rather than fuzzy, unfocused elevation:

1. **Surface Tiers:**
   - **Level 0 (Canvas):** `#09090b` matte background.
   - **Level 1 (Structural Inset):** `#121212` with a 1px solid stroke of `rgba(255, 255, 255, 0.08)`.
   - **Level 2 (Hover / Floating Cards):** `#18181b` blended with a top-to-bottom subtle matte gradient (`linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)`).
   - **Level 3 (Overlays & Modals):** Semi-opaque frosted charcoal (`rgba(18, 18, 18, 0.78)`) with `backdrop-filter: blur(16px)` and a crisp 1px stroke of `rgba(255, 255, 255, 0.12)`.

2. **Shadow Treatment:**
   - Heavy drop shadows are omitted entirely. When floating elements require separation, use directional ambient occlusion: `0 16px 36px -12px rgba(0, 0, 0, 0.85)` tinted with charcoal.
   - Active interactive focus frames use a razor-thin internal edge highlight (`inset 0 1px 0 0 rgba(255, 255, 255, 0.18)`).

## Shapes

The shape architecture is calibrated to **Soft (Level 1)**, giving a monolithic, darkroom slide aesthetic that avoids both severe brutalist 0px angles and overly friendly high-radius curves:

- **Base Components (Buttons, Chips, Micro-Badges):** `4px` (`rounded-sm`) radius, creating crisp, architectural silhouettes.
- **Card Containers & Visual Media:** `8px` (`rounded-lg`) radius, softened just enough to frame high-resolution renders and typography without feeling soft.
- **Floating Modals & Interactive Drawers:** `12px` (`rounded-xl`) radius.
- **Micro Technical Tags:** Strict `2px` corners or sharp pill geometry (`9999px`) reserved solely for status indicators (e.g., active availability dots).

## Components

### Buttons & Interactive Controls
- **Primary Action:** Solid `#fafafa` fill with `#09090b` text in `Hanken Grotesk` Medium. Flat, no drop shadow. Hover state transforms with a crisp micro-opacity drop to `#e4e4e7` and subtle -1px Y-axis lift.
- **Secondary / Ghost Action:** Background `#121212` with 1px border `rgba(255, 255, 255, 0.12)`, text `#f4f4f5`. Hover triggers an internal fill shift to `#18181b` and border transition to `rgba(255, 255, 255, 0.25)`.
- **Text / Inline Links:** Monospaced or grotesque text with an interactive underline positioned 4px below baseline; underline starts at 30% opacity and transitions to 100% white on hover.

### Micro-Badges & Taxonomy Chips
- Compact footprint using `label-caps` font (`JetBrains Mono`, `0.6875rem`, all caps, tracked out).
- Surface consists of `#18181b` with a 1px border of `rgba(255, 255, 255, 0.08)`. Padding: `4px 8px`.
- Prefix indicators (e.g., release year, stack role) are rendered in `#71717a`.

### Cards & Project Showcases
- Constructed from a matte gradient foundation: top border includes a 1px pseudo-highlight `linear-gradient(90deg, rgba(255,255,255,0.18), transparent 80%)`.
- Media images sit flush within container borders, treated with subtle desaturation (5–10%) that shifts to full vibrance on hover.
- Metadata is arranged in a strict grid-aligned header or footer using monospaced taxonomy pairs (`ROLE // ARCHITECTURE`, `YEAR // 2024`).

### Stats Counters & Data Blocks
- Built with `counter-display` typography (`Syne` bold) in `#fafafa`.
- Paired immediately with a 1px hairline horizontal partition line and an uppercase sub-label in `JetBrains Mono` (`#71717a`).

### Lists & Index Rows
- Modular directory view for projects and essays: 1px divider lines `rgba(255, 255, 255, 0.08)` top and bottom.
- Row elements align across columns: `01` (index), `PROJECT TITLE` (Syne 600), `CLIENT / CONTEXT` (Hanken Grotesk 400), `YEAR` (Mono).
- Hover state: full row surface illuminates to `#18181b` with instantaneous border activation.

### Input Fields
- Understated architectural inputs: `#121212` background, 1px border `rgba(255, 255, 255, 0.1)`. Padding: `12px 16px`.
- Placeholder text in `#71717a`. Active focus states illuminate the 1px border to `#fafafa` without colored outer glow rings.