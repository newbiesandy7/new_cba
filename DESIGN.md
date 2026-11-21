---
name: Artisan Roast Academy
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#54433a'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#877369'
  outline-variant: '#dac2b6'
  surface-tint: '#934b19'
  primary: '#6c2f00'
  on-primary: '#ffffff'
  primary-container: '#8b4513'
  on-primary-container: '#ffc29f'
  inverse-primary: '#ffb68c'
  secondary: '#705a4f'
  on-secondary: '#ffffff'
  secondary-container: '#fbdcce'
  on-secondary-container: '#766055'
  tertiary: '#675f32'
  on-tertiary: '#ffffff'
  tertiary-container: '#b6ac78'
  on-tertiary-container: '#474016'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbc9'
  primary-fixed-dim: '#ffb68c'
  on-primary-fixed: '#321200'
  on-primary-fixed-variant: '#753401'
  secondary-fixed: '#fbdcce'
  secondary-fixed-dim: '#dec1b3'
  on-secondary-fixed: '#281810'
  on-secondary-fixed-variant: '#574238'
  tertiary-fixed: '#efe3ab'
  tertiary-fixed-dim: '#d2c791'
  on-tertiary-fixed: '#201c00'
  on-tertiary-fixed-variant: '#4e471d'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  espresso-black: '#1A1A1A'
  crema-white: '#FFFCF7'
  roasted-bean: '#4E342E'
  latte-gold: '#C6A664'
typography:
  headline-display:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  section-gap: 80px
  content-gap: 32px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The design system is centered on a "craft-first" educational philosophy. It targets aspiring baristas and coffee connoisseurs who value technical precision as much as the sensory experience of a perfect pour. The personality is authoritative yet welcoming—like a master craftsman inviting an apprentice into their workshop.

The visual style is **Minimalist with Tactile accents**. It leverages heavy whitespace and a clean, structured layout to signify professional education, while using rich, coffee-inspired textures and warm, high-contrast imagery to evoke the sensory world of specialty coffee. This creates a "Premium Academic" aesthetic that feels more like a high-end design studio than a traditional classroom.

## Colors

The palette is rooted in the lifecycle of a coffee bean. The primary **Saddle Brown** is used for action elements and brand markers, providing a rich, organic feel. **Secondary Deep Umber** provides the "academic" weight, used for dark backgrounds or high-importance text.

**Named Colors:**
- **Espresso Black:** Used for primary body text and structural elements to ensure readability.
- **Crema White:** A warm, off-white background color used to soften the UI and reduce eye strain during long-form reading.
- **Latte Gold:** An accent color reserved for achievement badges, premium course highlights, or "Expert" level indicators.

## Typography

Typography balances modern modernism with technical precision. **Manrope** serves as the primary typeface, offering a clean, geometric structure that feels contemporary and highly legible across both headlines and long-form educational content.

To lean into the "Barista Science" aspect of the academy, **JetBrains Mono** is introduced for labels, metadata, and technical specifications (e.g., brew ratios, water temperature, timing). This monospaced contrast reinforces the "craft and calculation" narrative. Headlines should use tight tracking and high weights to command attention.

## Layout & Spacing

The layout follows a **12-column fixed grid** for desktop, centering the content to maintain a premium, editorial feel. 

**Spacing Rhythm:**
- Use a strictly defined **8px base unit**.
- **Generous Whitespace:** Section gaps are intentionally large (80px+) to allow the high-quality coffee photography and typography to breathe.
- **The "Editorial" Stack:** In course pages, content should be centered with wide margins (max-width: 800px) to mimic the experience of reading a specialty coffee journal.
- **Mobile Adaption:** On mobile, margins shrink to 20px, and grid columns collapse to a single-column flow, while maintaining the 8px vertical rhythm.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** rather than traditional shadows. Surfaces are stacked using subtle shifts between `crema-white` and `neutral-color-hex`.

- **Flat Depth:** Cards and containers use low-contrast outlines (1px solid #E0E0E0) instead of drop shadows to maintain a clean, modern look.
- **Contextual Tinting:** High-priority cards (like "Current Enrolled Course") may use a very soft, diffused shadow tinted with the primary brown color (e.g., `rgba(139, 69, 19, 0.08)`) to suggest a warm, physical presence on the page.
- **Glassmorphism:** Use sparingly for fixed navigation bars or image overlays to maintain a sense of lightness and modern tech.

## Shapes

The design system utilizes **Soft** geometry. This slight rounding (4px-12px) prevents the UI from feeling too clinical or aggressive, echoing the organic curves of coffee beans and ceramic cups while retaining a structured, professional discipline.

- **Buttons & Inputs:** Standard 4px (0.25rem) radius.
- **Cards & Featured Sections:** 8px (0.5rem) radius.
- **Interactive Icons:** Circular containers (pill-shaped) are reserved for play buttons or status indicators to distinguish them from structural elements.

## Components

### Buttons
- **Primary:** Solid `secondary-color-hex` with `crema-white` text. No gradients. Heavyweight Manrope labels.
- **Secondary:** Outlined with 1.5px border in `primary-color-hex`.
- **Tertiary/Ghost:** Text-only with the monospaced `label-caps` style for "Technical Actions" like "View Log" or "Reset Timer."

### Cards
Cards should be "Information Rich." Use `label-code` for data points (e.g., "Duration: 4 Weeks", "Difficulty: Advanced"). Backgrounds should be flat white with a subtle 1px border.

### Inputs & Fields
Inputs use a minimal "Underline" style or a very light gray filled background with a 1px bottom border. This mimics the look of a student's notebook.

### Progress Indicators
Educational progress bars should use the `tertiary-color-hex` (Olive/Brass) to signify growth and achievement without the clichéd use of "Success Green."

### Specialized Components
- **Brew Timer:** A dedicated circular or large-format digital display component using JetBrains Mono.
- **Ratio Calculator:** A split-view component using a structured grid to show Water vs. Coffee proportions.