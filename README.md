# {w} Wilber Ulloa — Interactive Resume

A scroll-driven, animated personal resume built with Next.js, GSAP, and Tailwind CSS. It presents the same content in two distinct modes toggled from the nav: a clean **Preview** view and a terminal-style **Code** view.

## Screenshots

### Preview Mode
The hero animates on scroll — logo and toggle slide to nav positions, headline scales up, then the about section pins with the profile summary.

![Preview mode](docs/preview-mode.png)

### Code Mode
Slides in from the right. Left panel stays fixed (profile photo); right panel scrolls independently through the full resume in a neon terminal aesthetic.

![Code mode](docs/code-mode.png)

## Features

- **Scroll-driven animations** via GSAP ScrollTrigger — pinned sections, scrubbed timelines, and snap points
- **Two resume modes** — Preview (design-forward) and Code (terminal-style), toggled with a slide animation
- **Logo crossfade** — black → white as the dark About section enters the viewport
- **Independent panel scroll** in Code mode — image stays fixed, content panel scrolls without a visible scrollbar

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- [GSAP](https://gsap.com) + ScrollTrigger
- [Tailwind CSS](https://tailwindcss.com)
- TypeScript

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

Every professional claim on the site (headline, summary, experience, skills,
education, languages, contact, CV link, `<title>`/OG metadata and JSON-LD) is
rendered from a single typed file: [`content/profile.ts`](content/profile.ts).
It mirrors the downloadable CV (`public/Wilber_Ulloa_Jorge_CV_EN.pdf`) word for
word — edit the copy there, never inside components.

## Project Structure

```
content/
└── profile.ts                      # Single source of truth for all profile content
app/
├── layout.tsx                      # Metadata (title, OG, Twitter) + Person JSON-LD
├── page.tsx                        # Root — hero + all GSAP scroll animations
└── ui/components/
    ├── preview/
    │   ├── about.tsx               # Profile summary + contact row
    │   ├── contact-links.tsx       # Email · WhatsApp · LinkedIn row
    │   ├── metrics.tsx             # Highlight stats + clients line
    │   ├── experience-timeline.tsx # Experience (roles, sub-projects, bullets)
    │   ├── skills.tsx              # Skill groups (pill switcher)
    │   ├── education-languages.tsx
    │   ├── cta.tsx                 # Availability + Download CV
    │   └── nav-toggle.tsx          # Preview / Code toggle
    └── code/
        ├── code.tsx                # Terminal resume layout
        ├── experience.tsx
        └── education.tsx
```

`next.config.ts` permanently redirects the old `/Wilber_Ulloa_CV.pdf` URL to the current CV.
