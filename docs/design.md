---
name: Vesper
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#c0c7d3'
  on-tertiary: '#2a313b'
  tertiary-container: '#8a919d'
  on-tertiary-container: '#232a34'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#dce3f0'
  tertiary-fixed-dim: '#c0c7d3'
  on-tertiary-fixed: '#151c25'
  on-tertiary-fixed-variant: '#404752'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style
The design system is anchored in a "Midnight Minimalist" aesthetic, blending the sleekness of high-end editorial layouts with the immersive depth of dark-mode interfaces. It is designed for a sophisticated audience that values curation over clutter and quiet confidence over loud trends.

The visual language utilizes **Modern Minimalism** with a hint of **Glassmorphism**. Surfaces feel like polished obsidian, using deep layering and subtle violet luminescence to guide the eye. Every interaction should feel intentional, frictionless, and premium. The emotional response is one of exclusive calm—a digital "night mode" for the cultural elite.

## Colors
The palette is dominated by a near-black foundation to provide maximum contrast for visual content. 

- **Primary (Electric Violet):** Reserved exclusively for high-priority actions, active states, and brand-critical moments. It should be used sparingly to maintain its impact.
- **Surface & Borders:** Depth is created through value shifts rather than shadows. The `#171717` surface acts as the primary container color, while `#262626` provides thin, architectural definition.
- **Typography:** Primary information uses `#F5F5F5` for crisp readability, while metadata and placeholder content use `#9CA3AF` to recede into the background.

## Typography
The system uses **Inter** across all levels to maintain a systematic, utilitarian, and modern feel. 

Hierarchy is established through weight and scale. Large display titles use tight letter-spacing and bold weights to command attention. Body text is optimized for long-form reading with generous line heights. Labels often utilize uppercase styling with increased letter spacing to differentiate functional UI elements from user-generated content. On mobile, display sizes scale down significantly to ensure content remains the focal point without overwhelming the viewport.

## Layout & Spacing
This design system utilizes a **fluid grid** model with generous margins to evoke a gallery-like feel. 

- **Desktop:** A 12-column grid with a fixed sidebar (280px). Content is centered with a max-width of 1200px to prevent excessive line lengths.
- **Mobile:** A single-column flow with 20px side margins. Navigation is anchored to the bottom to facilitate one-handed use.
- **Rhythm:** All spacing is based on an 8px square grid. Use `md` (24px) for standard padding within cards and `lg` (48px) for vertical section spacing to maintain the "airy" premium feel.

## Elevation & Depth
Depth in this system is achieved through **Tonal Layering** and **Violet Glows** rather than traditional black shadows.

1. **Base Layer:** The background (`#0A0A0A`) is the lowest point.
2. **Surface Layer:** Cards and navigation menus (`#171717`) sit slightly above the base, defined by a 1px border (`#262626`).
3. **Interactive Elevation:** Active states or hovered cards do not lift; instead, they emit a very soft, diffused primary color glow (`rgba(139, 92, 246, 0.15)`) with a 20px blur.
4. **Modals:** Use a backdrop blur (20px) behind the modal surface to maintain the sense of a continuous, singular space.

## Shapes
The shape language is consistently "Rounded" to soften the intensity of the dark palette.

- **Cards & Modals:** Use `rounded-xl` (1.5rem / 24px) to create a soft, organic frame for photography and video.
- **Buttons & Inputs:** Use `rounded-lg` (1rem / 16px) for a modern, tactile feel.
- **Avatars:** Strictly circular to contrast against the rectangular grid of the content feed.
- **Indicators:** Small badges and chips use a "Pill" shape (full rounding).

## Components

- **Buttons:** 
  - *Primary:* Solid Electric Violet with white text. High-contrast and impactful.
  - *Secondary:* Ghost style with a `#262626` border and `#F5F5F5` text.
- **Cards:** 
  - Should have no visible shadow. Use a 1px border. 
  - Content should have `24px` internal padding. 
  - Images within cards should have a `12px` inner radius.
- **Navigation:**
  - *Desktop Sidebar:* Transparent background with active links highlighted by a vertical violet bar on the left edge.
  - *Mobile Bottom Bar:* Solid `#171717` with a subtle top border. Icons use `#9CA3AF` for inactive and `#8B5CF6` for active states.
- **Input Fields:** 
  - Deep charcoal fill with no border unless focused. 
  - On focus, the border transitions to Electric Violet with a faint violet outer glow.
- **Chips/Tags:** 
  - Small, pill-shaped containers with `#262626` background and `#9CA3AF` text.
- **Feed Items:** 
  - Minimize visible icons (like Like/Share) until hover or interaction to keep the visual field clean. Use thin, 1.5pt stroke icons.