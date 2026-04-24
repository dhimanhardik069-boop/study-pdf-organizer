# Design Brief

## Direction

Academic Sanctuary — calm, focused study interface prioritizing organization and reduced cognitive load through intentional surface hierarchy and subject-specific visual anchors.

## Tone

Minimal editorial with Nordic restraint. Purposeful over playful. Every element serves the organization system, not decoration. Study-optimized for long sessions with cool undertones reducing eye strain.

## Differentiation

10-column subject grid as hero layout. Each column features a unique left-side color stripe (chemistry, physics, biology, etc.) for instant visual scannability without clutter.

## Color Palette

| Token              | OKLCH            | Role                                    |
| ------------------ | ---------------- | --------------------------------------- |
| background         | 0.98 0.008 230   | Light cool off-white, primary surface   |
| foreground         | 0.18 0.015 230   | Dark text, high contrast                |
| card               | 1.0 0.004 230    | Pure white for file cards and sections  |
| primary            | 0.42 0.14 240    | Deep ocean indigo, focus and CTAs       |
| accent             | 0.6 0.15 170     | Cool teal, secondary highlights         |
| muted              | 0.94 0.01 230    | Subtle backgrounds, dividers            |
| destructive        | 0.55 0.22 25     | Red for delete/destructive actions      |

## Typography

- Display: Space Grotesk — geometric, clean, modern. Used for subject column headers and page titles.
- Body: Figtree — open letterforms, excellent readability. Files names, metadata, labels.
- Mono: Geist Mono — file sizes, timestamps, technical data.
- Scale: H1 `text-5xl font-bold tracking-tight`, H2 `text-2xl font-semibold`, labels `text-xs font-semibold uppercase tracking-widest`, body `text-base`

## Elevation & Depth

Surface hierarchy via background shifts, not shadows. Card stack effect: primary bg → slightly muted alternation → white cards. Subtle borders (1px, 0.9 OKLCH) separate zones. No decorative shadows.

## Structural Zones

| Zone       | Background               | Border               | Notes                                                   |
| ---------- | ------------------------ | -------------------- | ------------------------------------------------------- |
| Header     | card (white)             | border-b, 1px        | Sticky upload bar with subject selector, elevated feel |
| Grid       | alternating bg / muted   | —                    | 10-column grid, each column has subject-stripe accent  |
| Card       | card (white)             | 1px border           | File items with name, size, date, actions (download/delete) |
| Footer     | muted                    | border-t, 1px        | File statistics: total size, file count               |

## Spacing & Rhythm

Spacious layout breathing room between columns. Section gap: `gap-6` (24px). Card internal: `p-4` (16px). Subject stripe: 4px left border. Consistent rhythm creates focus-friendly environment.

## Component Patterns

- Buttons: Primary `bg-primary text-primary-foreground rounded-sm px-4 py-2`, secondary outlined, destructive `bg-destructive`. Hover: subtle opacity shift, no scale.
- Cards: Pure white `bg-card`, 1px border, `rounded-sm` (6px), shadow none. Subject column adds left-border-4 stripe.
- Badges/Flags: Subject name as label above cards, `text-sm font-semibold uppercase tracking-widest`.

## Motion

- Entrance: files fade-in as loaded, stagger 50ms between items. No bounce or scale.
- Hover: file cards lift slightly via opacity/border-color shift, 0.2s ease. Upload button hover darkens primary.
- Decorative: none. Motion serves function only.

## Constraints

- No gradients, no full-page backgrounds, no decorative patterns
- All text semantic tokens only; no arbitrary colors
- Subject stripes are functional landmarks, not decoration
- Grid responsive: 1 column mobile, 2 tablet (md), 3 desktop (lg), 10+ full screen (2xl)
- Accessibility first: 4.5:1 contrast minimum, keyboard navigation, clear focus states

## Signature Detail

Subject column color stripes (chemistry=indigo/240, physics=purple/290, biology=green/145, etc.) create a subject-at-a-glance system without visual clutter—students instantly recognize their materials by column color while maintaining typographic clarity.
