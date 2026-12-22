<div align="center">

# LamandWeb

**Minimalist Company Profile & Digital Studio Landing Page**

[![React](https://img.shields.io/badge/React-TypeScript-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-Components-5A0EF8?style=flat-square)](https://daisyui.com/)

</div>

> Scroll-aware company profile built around a full-bleed hero, `About Us` metrics grid, and React hooks (`useState`, `useEffect`, `useRef`) for smooth navigation without extra clutter.

## Hook Architecture

| Hook | Role in `src/App.tsx` | Behavior |
| :--- | :--- | :--- |
| `useState` | `scrolled`, `active` | Toggles navbar glass styling past `80vh` and highlights the active section link |
| `useRef` | `sectionRefs` | Stores section DOM nodes (`Record<string, HTMLElement \| null>`) without re-renders |
| `useEffect` | Scroll tracker + cleanup | Syncs scroll position with active state and removes the `scroll` listener on unmount |

## Highlights

- **Adaptive Navbar:** Transitions from transparent over the hero to a blurred light bar (`bg-white/80 backdrop-blur-md shadow-md`).
- **Smooth Anchor Jumps:** `handleNavClick` calls `scrollIntoView({ behavior: "smooth" })` via `sectionRefs`.
- **Trust Metrics:** Responsive 3-column `stats` grid (`3+` Shipped Projects, `98%` Client Satisfaction, `100%` Mobile-First & Responsive).
- **Typography:** Configured for **Plus Jakarta Sans** with **Deep Indigo (`#4F46E5`)** / amber-cyan accents.

<details>
<summary><strong>Core Implementation (<code>src/App.tsx</code>)</strong></summary>

```tsx
const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

useEffect(() => {
  const onScroll = () => {
    setScrolled(window.scrollY > window.innerHeight * 0.8);

    const sections = ["home", "about"];
    let current = "home";
    sections.forEach((id) => {
      const el = sectionRefs.current[id];
      if (el && window.scrollY >= el.offsetTop - 100) {
        current = id;
      }
    });
    setActive(current);
  };

  onScroll();
  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);

const handleNavClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  id: string,
) => {
  e.preventDefault();
  sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
};
```

</details>

## Quick Start

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Next Milestones

- [ ] Wire `Service`, `Portofolio`, `Testimoni`, and `Contact` sections to `sectionRefs`
- [ ] Add `useRef` scroll-and-focus for the `Contact Team` CTA
- [ ] Swap placeholder image URLs for local assets
- [ ] Ship staging build (GitHub Pages / temporary subdomain) prior to handover
