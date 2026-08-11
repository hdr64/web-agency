# Novaform — Agency Site Scaffold

Dark-mode, motion-driven marketing site scaffold: hero, manifesto, services
bento grid, selected work with parallax, and footer.

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
```

## Stack

- **React 18 + Vite**
- **Tailwind CSS** — design tokens (color/type/motion) live in `tailwind.config.js`
- **Framer Motion** — scroll reveals, magnetic buttons, the manifesto word-wash
- **Lenis** — inertia smooth scrolling, disabled automatically under
  `prefers-reduced-motion`
- **lucide-react** — icon set

## Design system

| Token | Value | Use |
|---|---|---|
| `ink-950` | `#08070A` | Page background |
| `ink-900/800/700` | — | Panels, borders, hover states |
| `bone` | `#F3EFE9` | Primary text (warm off-white, not pure `#fff`) |
| `fog` | `#8D8894` | Secondary text |
| `amber` | `#FF8A3D` | Signature warm accent / glow |
| `indigo` | `#5B4CFF` | Signature cool accent / glow |

Type: **Clash Display** (headlines) + **General Sans** (body) via Fontshare,
**JetBrains Mono** (labels/eyebrows) via Google Fonts — all loaded in
`index.html`. Swap the `<link>` tags and `fontFamily` config together if you
change faces.

The "liquid chrome" gradient-text treatment (`.text-liquid` in
`src/styles/Layout.css`) is the site's signature — used on the hero headline
and reprised on the footer's "Let's Talk." Keep it rare; it's meant to mark
the one or two most important lines on the page, not every heading.

## Wiring up the 3D scene

`src/components/Hero.jsx` reserves `<div id="canvas-container">` as a full-bleed,
absolutely-positioned layer behind the hero copy. It currently renders a
CSS-only placeholder (two blurred ambient blobs + grain). To add real WebGL:

1. `npm install three @react-three/fiber @react-three/drei`
2. Replace the placeholder markup inside `#canvas-container` with a
   `<Canvas>` from `@react-three/fiber`, keeping the div's `absolute inset-0`
   sizing so it still fills the hero behind the text.
3. Keep (or fade out) the grain overlay on top for texture continuity with
   the rest of the site.

## Accessibility notes already built in

- Real text is preserved for screen readers in `TextReveal` (word-splitting
  is `aria-hidden`, a `.sr-only` copy carries the actual content).
- All interactive elements keep a visible `:focus-visible` ring.
- Every animation respects `prefers-reduced-motion` — Lenis, the custom
  cursor, and all Framer Motion transitions degrade to instant/native.
- The custom cursor only activates on fine-pointer (mouse/trackpad) devices.

## File map

```
src/
  App.jsx                 Page assembly
  main.jsx                React root
  styles/Layout.css        Tailwind layers + custom utilities (glass, grain,
                           liquid-chrome text, focus states, reduced motion)
  components/
    SmoothScroll.jsx       Lenis provider
    Cursor.jsx              Custom cursor
    Navbar.jsx              Fixed nav, scroll-aware glass bg, mobile menu
    Hero.jsx                Headline, CTA, #canvas-container
    About.jsx                Manifesto with scroll-linked word opacity
    Services.jsx             Bento grid
    Work.jsx                  Selected work w/ image parallax
    Footer.jsx                "Let's Talk" + contact/social
    ui/
      MagneticButton.jsx      Pointer-following button wrapper
      TextReveal.jsx           Word-by-word scroll reveal
      RevealOnScroll.jsx        Generic fade + translate-up wrapper
  data/content.js           Services + work copy (swap in real case studies)
  hooks/usePrefersReducedMotion.js
```
