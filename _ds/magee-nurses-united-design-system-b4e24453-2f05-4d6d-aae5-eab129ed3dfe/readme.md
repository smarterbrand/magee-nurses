# Magee Nurses United — Design System

A brand & UI system for **Magee Nurses United**, a local of nurses at Magee organizing as a member of **SEIU Healthcare Pennsylvania** / the **Service Employees International Union (SEIU)**. The system applies SEIU's 2026 *Boundless Power* brand refresh — tagline **Unite. Fight. Win.** — to the local's member-facing surfaces.

> **Worker power is unstoppable.** The creative platform is *Boundless Power*: bold typography that breaks boundaries, dynamic imagery that conveys strength, and design that emphasizes momentum and movement — expansive yet structured, commanding yet future-focused.

## Source materials
- **`uploads/SEIU_Brand_Guides.pdf`** — *SEIU Brand Guides, February 2026, V1.1* (71 pp). The single source of truth for logo, color, type, imagery, graphic elements, voice, and local-adaptation rules. All values here are transcribed from it. (Note: the guide repeatedly marks brand copy "WIP.")
- **`uploads/magee-nurses-logo.svg`** — the official Magee Nurses & Advanced Practitioners United wordmark (recolored variants in `assets/logos/`).
- Extracted brand photography lives in `assets/imagery/` (pulled from the guide's imagery + applications sections).

No product codebase or Figma file was provided. The UI kits are therefore **brand-faithful applications** of the documented system, not recreations of a pre-existing product. Where the guide does not specify something (e.g. a product icon set), the gap is flagged below.

---

## CONTENT FUNDAMENTALS — how we write

SEIU's voice is **direct, active, defiant, and grounded in material reality.** It "enters the room already in motion" — never warming up, justifying itself, or easing the reader in.

**Tone & casing**
- **Headlines:** ALL CAPS, short, punchy. Often chantable. ("WHEN WE FIGHT WE WIN", "WE WON", "SHOW UP. STAND UP.")
- **Body & subheads:** sentence case, plainspoken.
- **Eyebrows / labels:** UPPERCASE, mono, wide tracking ("WINNING FOR WORKING PEOPLE").
- **Person:** collective first person — **we / our / us**. The reader is inside the struggle, not addressed from a distance.

**Rules of thumb**
- Use verbs and present tense. Show pressure, not process.
- Lead with material outcomes — real dollars, real ratios, real gains. No euphemisms, no "advocating for."
- Be defiant: don't apologize for power, don't dilute conflict, name who benefits and who doesn't.
- Could the line be chanted? Does it imply action, not just intention? If a sentence sounds like it's clearing its throat, cut it.
- **The test:** if the copy doesn't feel like it could end with *Unite. Fight. Win.*, it probably shouldn't start.

**Examples**
- ✅ "We fight for higher wages — and we win them." ✅ "We don't beg. We organize." ✅ "Take what working people are owed."
- ❌ "We are committed to advocating for better wages." ❌ Soft qualifiers, corporate euphemism, permission-seeking.

**Emoji:** not used. The brand expresses energy through type, color, and the swoosh — never emoji.

---

## VISUAL FOUNDATIONS

**Color** — four iconic values, used in deliberate ratios. Union Purple `#6E3DB8` (~35%) and Strong Black `#010203` (~35%) carry the system; Power Gold `#FFCE08` (~20%) is the highlight/accent; Warm Stone `#F2EEE9` (~10%) is the light ground. Always high-contrast pairings. Purple-on-black is reserved for big headlines / highlight words only. Tints & shades in `tokens/colors.css` are derived for UI needs (hover, borders, surfaces) and are *not* part of the canonical four.

**Type** — three voices, set in the brand's official Google webfonts (see `tokens/typography.css`):
- **Display** — **Barlow Semi Condensed Black / Barlow Black**. ALL CAPS headlines, tight leading (~0.88) and kerning (−0.02em). Use the widest/most-compressed cut that makes type biggest on the canvas.
- **Sans** — **DM Sans** (Regular + Bold). Subheads + body, sentence case, standard leading (~1.55), bold for emphasis.
- **Mono** — **Fira Mono Medium**. Eyebrows, labels, detail text; uppercase, wide tracking, often full-justified.
- **Alignment:** left or centred only. Eyebrows full-justified. **Never right-align.**

**Backgrounds & composition** — solid color-blocking, not gradients. Full-bleed imagery or cut-out subjects. The **swoosh** is a full-bleed momentum accent that bleeds off the canvas (solid behind the subject; thin outline may sit on top, below detail text) — never dominant, never on top of a subject. **Horizontal rules** (~2px standard, ~6px bold) group and separate content and frame logo lockups. Large headlines can be **outlined** to break up dense art.

**Imagery** — bold, intentional portraits (direct eye contact = strength; off-camera gaze = vision/hope) balanced with documentary action shots of members. Treatments: full-color vibrance, **purple monotone**, or **brand duotone** (brand colors only), with a subtle textural/grain feel. Warm, real, dignified — never stocky or cool-corporate.

**Motion** — purposeful and forward (the swoosh animates in behind subjects). Eased fades and reveals; **no bounce/elastic.** `--ease-out` / `--ease-inout`, 120–360ms.

**Interaction states** — hover *darkens* fills (gold/purple go one step down) or lightens via low-opacity overlay on dark; press *shrinks* slightly (`--press-scale: 0.97`); focus uses a 2px purple border / gold ring. Links: purple on light, gold on dark.

**Borders, radii, shadows, blur** — the system is **flat and crisp**: near-square corners (`--radius-sm` 2px / `--radius-md` 4px; pill only for buttons & tags), strong solid 2px borders, **color-blocking instead of soft shadows.** Shadows are restrained, neutral (no colored glows) and used only for raised product UI — never on identity graphics. Transparency is used for image protection gradients and subtle swoosh layering; heavy blur/glass is **not** part of the language.

**Cards** — solid color blocks or white with a strong 2px black border and/or a top rule; minimal rounding; the photo and color do the work, not drop shadows.

---

## ICONOGRAPHY

The SEIU brand is **typographic and graphic, not icon-driven.** It ships no icon font or icon set. Its "icons" are brand graphic elements:
- **The Magee Nurses United wordmark** — the primary identity mark (`assets/logos/`, `components/brand/Logo.jsx`).
- **The swoosh** — the signature mark of momentum (see `components/brand/Swoosh.jsx`, `assets/graphics/swoosh.svg`).
- **Small solid squares** — used as logo clearspace units and as eyebrow/list markers (rendered in gold; see `Eyebrow`).
- **Horizontal rules** — framing/grouping lines.
- **Forward arrow (→)** — reinforces motion on buttons/links (set in the type face, not a custom glyph).

**Emoji and decorative Unicode icons are not used.**

For **product UI** that genuinely needs functional icons (nav, forms, status), no brand set exists — use a **CDN line-icon set as a flagged substitute**. Recommended: **[Lucide](https://lucide.dev)** (2px stroke, rounded — sympathetic to Barlow's softened geometry) or **Phosphor**. Keep stroke weight aligned to the 2px border system, color them with brand tokens, and prefer outline over filled. **Flag any icon use as a substitution pending an official SEIU/local icon set.**

---

## VISUAL SUBSTITUTIONS (please confirm / supply originals)
1. **Fonts** — **resolved.** The brand uses the official Google webfonts (Barlow Semi Condensed / Barlow, DM Sans, Fira Mono) loaded via `tokens/fonts.css`. The licensed Adobe faces (Loos / CoFo Sans / Trim Mono) are intentionally not used.
2. **Logo** — **resolved.** The official **Magee Nurses & Advanced Practitioners United** wordmark is in `assets/logos/` (black / stone / purple variants) and inlined in `components/brand/Logo.jsx` (recolors to any brand color).
3. **Swoosh** — the swoosh is still a **reconstructed path** (`assets/graphics/swoosh.svg`) pending the official SEIU vector.
4. **Icons** — no brand icon set exists; CDN substitute recommended above.

---

## INDEX / manifest

**Root**
- `styles.css` — global entry point (consumers link this one file). `@import`s only.
- `readme.md` — this guide. · `SKILL.md` — Agent Skill wrapper.

**`tokens/`** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.

**`components/`** (namespace `window.MageeNursesUnitedDesignSystem_b4e244`)
- `brand/` — **Logo** (Magee wordmark; `logo` / `tagline` variants), **Swoosh**.
- `core/` — **Button**, **Eyebrow**, **Tag**, **Input**.
- `content/` — **Stat**, **Quote**, **MemberCard**.

Each component has `.jsx` + `.d.ts` + `.prompt.md`; each directory has a `*.card.html` specimen.

**`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.

**`ui_kits/`**
- `website/` — Magee Nurses United campaign site (home / campaign / join) — `index.html` + `parts.jsx`.
- `social/` — 1080×1080 social & statement graphic templates — `index.html` + `parts.jsx`.

**`assets/`** — `logos/` (Magee wordmark, 3 colorways), `imagery/` (member/rally photography), `graphics/` (swoosh).

**Tabs to explore:** the **Design System** tab renders every `@dsCard` (foundations, components, both UI kits).
