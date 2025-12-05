# Styling Rules & Architecture

This project uses a **strict separation** between global styles and component-scoped styles. All global styles follow the **BEM (Block Element Modifier)** methodology and are declared within the `/assets/styles/` directory.

If you're writing CSS here — it's **global**, and you'd better follow the system. No freelancing. No improvising.

---

## Directory Structure (Globals Only)

| File              | Purpose                                                                 |
|-------------------|-------------------------------------------------------------------------|
| `_base.scss`      | Root layout containers (`.wrapper`, `.container`, `body`, `html`)       |
| `_fonts.scss`     | Font declarations and font imports                                      |
| `_form.scss`      | Input fields, buttons, checkboxes, etc. (global form appearance)        |
| `_functions.scss` | SCSS helper functions (e.g., `strip-unit()`, math helpers)              |
| `_mixins.scss`    | Reusable SCSS mixins (e.g., media queries, positioning)                 |
| `_normalize.scss` | Normalize/reset styles                                                  |
| `_typography.scss`| Headings, paragraphs, text utilities                                    |
| `_ui.scss`        | Global visual utilities (e.g., `.ui-icon`, `.ui-badge`, `.ui-shadow`)   |
| `_variables.scss` | Design tokens: colors, spacing, breakpoints, z-index, etc.              |
| `main.scss`       | Master SCSS file for importing all of the above                         |

> **Note:** All files prefixed with `_` are partials and are imported via `main.scss`.

---

## Core Styling Rules

### 1. Global Styles Only in `/assets/styles/`
- All SCSS files here affect the **entire app**.
- They must be written in **BEM** format.
- Do **not** write styles here that are specific to one-off components or pages.
- This file is strictly for **UI primitives** used across multiple areas of the app (e.g., modal, button, tooltip).
- Styles defined here must be:
  - Globally shared across multiple views or components
  - Independent from specific business logic or content
- Example: `modal`, `drawer`, `overlay`, `skeleton-loader` — allowed
- Example: `product-card`, `shop-sidebar`, `checkout-form` — forbidden

### 2. BEM Methodology (Block Element Modifier)
We use BEM for naming all global and scoped classes:

```scss
/* GOOD */
.card {}
.card__image {}
.card__title {}
.card--active {}

/* BAD */
.image-card {}
titleOfCard {}
.activeCard {}
