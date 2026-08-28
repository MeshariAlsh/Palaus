# PALAUS

### A bilingual luxury real-estate digital experience

**Next.js · React · TypeScript · Tailwind CSS · RTL · Cinematic Motion**

PALAUS is a fictional luxury real-estate website designed and developed as a front-end portfolio project. The project explores how **art direction, typography, architectural photography, motion, responsive design, and bilingual interfaces** can be combined into a more considered digital experience.

Rather than building a conventional property-listing interface, I wanted PALAUS to feel closer to an architectural publication or luxury brand website: restrained, image-led, and deliberately paced.

> **Status:** Portfolio project / ongoing refinement  
> **Languages:** English and Arabic  
> **Live Demo:** Add deployment URL after publishing

---

## Preview

### Hero

The landing experience uses full-screen architectural photography, large-scale typography, and restrained navigation to establish the visual identity immediately.

![PALAUS Hero](./public/hero-01.png)

---

### Residences

The residence collection is designed as an editorial showcase rather than a conventional property grid.

When a user hovers over a residence, the cover transitions into a sequence of three exterior images. Each image receives a slow camera push before smoothly crossfading into the next.

![PALAUS Residences](./public/philo-01.png)

The full sequence for each property uses:

```text
exterior.png
      ↓
exterior2.png
      ↓
exterior3.png
      ↓
repeat
```

This avoids the visible reset that can occur with a single looping CSS zoom and creates a more continuous architectural-film effect.

---

### Philosophy

The philosophy section uses asymmetrical composition, large typography, and architectural imagery to move the visual language away from a standard application layout and toward editorial design.

![PALAUS Philosophy](./public/residences-01.png)


## Why I Built It

A large number of modern web applications are technically competent but converge on similar interface patterns: card-based layouts, familiar component libraries, repeated visual systems, and relatively predictable animation.

With PALAUS, I wanted to focus more closely on **visual hierarchy, interaction design, and digital art direction**, and to better understand how a website can communicate the identity of a fictional brand rather than simply present information.

The project became an exercise in balancing several areas of front-end development:

- creating a distinct visual system without relying heavily on pre-built UI components;
- using motion to support architectural photography rather than compete with it;
- designing responsive layouts across different viewport sizes;
- treating English and Arabic as equally important interface experiences;
- creating reusable React components while preserving a highly art-directed layout;
- keeping the application simple to run and deploy without backend infrastructure.

PALAUS is still a portfolio project rather than a production real-estate platform, but it reflects the direction I want to develop further: **design-aware software engineering, interactive front-end systems, and technically considered digital experiences**.

---

## Key Features

### Cinematic Property Interactions

Each residence contains three exterior images.

On hover, the images move through a continuous sequence:

```text
Exterior 01
    ↓
slow push-in
    ↓
crossfade

Exterior 02
    ↓
slow push-in
    ↓
crossfade

Exterior 03
    ↓
slow push-in
    ↓
crossfade

Repeat
```

The transition is structured so that another rendered image remains beneath the active image during the crossfade. This prevents a grey or empty frame from appearing when the animation resets.

The result is intended to feel less like a standard hover effect and more like a restrained architectural camera movement.

---

### English and Arabic

PALAUS supports dedicated locale routes:

```text
/en
/ar
```

Arabic was treated as a design problem as well as a translation problem.

The bilingual implementation includes:

- RTL document direction;
- Arabic-specific typography and spacing;
- direction-aware arrows and navigation behaviour;
- responsive handling for longer Arabic labels;
- localized interface copy rather than direct word-for-word translation;
- section-preserving language switching;
- consistent brand treatment across both language modes.

The aim was to avoid the common approach of simply mirroring an English interface and replacing its text.

---

### Responsive Navigation

The navigation is designed to remain visually minimal over the hero while still adapting to smaller screens.

Particular attention was given to:

- capsule-button sizing;
- Arabic and English text alignment;
- wordmark spacing;
- responsive navigation breakpoints;
- RTL layout behaviour;
- avoiding collisions between the PALAUS wordmark and navigation labels.

---

### Editorial Page Structure

The landing page is structured as a sequence of visual chapters:

1. **Hero** — architectural introduction
2. **Philosophy** — brand and design direction
3. **Residences** — interactive property collection
4. **Place** — architecture in relation to landscape
5. **Interiors** — residential atmosphere and materiality
6. **Journal** — editorial storytelling
7. **Private Enquiry** — demonstration contact experience

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** | Framework and App Router |
| **React 19** | Component architecture and interactions |
| **TypeScript** | Type-safe development |
| **Tailwind CSS 3** | Layout and utility styling |
| **Custom CSS** | Motion, typography, transitions, and visual treatments |
| **Lucide React** | Minimal interface iconography |

The current project does **not** require:

- a database;
- authentication;
- a CMS;
- external APIs;
- external image hosting.

All content and visual assets are stored locally in the repository.

---

## Project Structure

```text
palaus/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── Collection.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Interiors.tsx
│   ├── Journal.tsx
│   ├── LocaleAttributes.tsx
│   ├── Navigation.tsx
│   ├── Place.tsx
│   └── Reveal.tsx
│
├── lib/
│   └── i18n.ts
│
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── hero/
│       │   ├── hero-01.png
│       │   ├── hero-02.png
│       │   └── hero-03.png
│       │
│       ├── properties/
│       │   ├── villa-01/
│       │   │   ├── cover.jpg
│       │   │   ├── exterior.png
│       │   │   ├── exterior2.png
│       │   │   ├── exterior3.png
│       │   │   └── interior.png
│       │   ├── villa-02/
│       │   └── villa-03/
│       │
│       ├── lifestyle/
│       └── editorial/
│
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

English and Arabic content are stored locally in `lib/i18n.ts`, while individual visual sections are divided into reusable React components.

---

## Running Locally

### Requirements

- Node.js 20+
- pnpm

Clone the repository:

```bash
git clone <your-repository-url>
cd palaus
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

The root route redirects to:

```text
/en
```

The interface can then be switched between English and Arabic using the language control in the navigation.

---

## Production Build

Before deployment, I verify the application using:

```bash
pnpm build
```

Then the production build can be started locally with:

```bash
pnpm start
```

---

## Design Approach

### 1. Architecture remains the focal point

The interface uses large image surfaces, limited decorative elements, restrained colour, and generous whitespace so that the architecture remains visually dominant.

### 2. Motion supports the content

Animation is used to create continuity and depth rather than simply to make the page move.

Examples include:

- slow photographic push-ins;
- overlapping image crossfades;
- reveal animations;
- directional transitions;
- subtle navigation changes.

### 3. The interface is intentionally editorial

PALAUS avoids a heavily card-based application aesthetic.

Typography, negative space, image scale, and asymmetrical layouts are used to create something closer to an architectural publication or luxury campaign.

### 4. Arabic is treated as a first-class design mode

The Arabic interface is not simply the English layout with `direction: rtl` applied.

Typography, line-height, spacing, navigation widths, directional elements, and responsive behaviour were adjusted to suit the language.

---

## What I Learned

This project pushed me to think beyond whether an interface simply *works*.

I spent more time considering how typography, whitespace, motion timing, image sequencing, and responsive behaviour influence the perceived quality of an interface.

One particularly useful lesson came from the residence animation.

The first version used a repeating zoom on a single exterior image. Although technically functional, the animation reset introduced a brief visual interruption. I later redesigned the interaction around three overlapping images with independent zoom cycles and crossfades.

That small change significantly improved the continuity of the interaction.

The bilingual implementation also reinforced that localization is not only a content task. Changing language can affect:

- layout;
- hierarchy;
- spacing;
- animation direction;
- navigation width;
- typography;
- responsive behaviour.

These are areas I would like to explore further through more technically demanding projects involving **interactive graphics, data visualization, spatial interfaces, and 3D experiences on the web**.

---

## Current Limitations

PALAUS is intentionally focused on front-end presentation.

Features that would normally be required for a production real-estate platform are therefore outside the current scope:

- the enquiry form does not currently submit or store personal data;
- there is no user authentication;
- property information is stored locally;
- there is no CMS or administrative interface;
- residences do not contain transactional workflows;
- property names, prices, and information are illustrative.

These constraints allow the repository to remain focused on the visual and front-end engineering goals of the project.

---

## Future Development

Possible future iterations include:

- individual property-detail pages;
- more advanced scroll-linked transitions;
- accessibility auditing and keyboard interaction refinement;
- more extensive performance profiling;
- responsive image optimization;
- a lightweight headless CMS;
- WebGL / Three.js architectural interactions;
- interactive 3D property models;
- more sophisticated page transitions.

---

## Repository Image Paths

The images shown in this README use **relative paths from the repository root**, so they render directly on GitHub.

For example:

```md
![Hero](./public/images/hero/hero-01.png)

![Residence](./public/images/properties/villa-01/exterior2.png)

![Philosophy](./public/images/editorial/striking_modern.png)
```

No `localhost` or externally hosted image URL is required.

---

## Disclaimer

**PALAUS is a fictional brand created for portfolio purposes.**

Property names, descriptions, prices, brand material, and other listing information shown in the interface are illustrative and do not represent real property listings.

---

## Author

Designed and developed as a portfolio project exploring the intersection of:

**front-end engineering · interaction design · visual design · bilingual interfaces**
