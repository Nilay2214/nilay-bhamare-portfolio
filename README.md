# The Build — A Developer's Story
### Premium Cinematic Personal Developer Portfolio for Nilay Bhamare

> My personal portfolio showcasing projects, skills, experience, certifications, and journey as a Software Developer specializing in Java, Spring Boot, React.js, MySQL, and full-stack development.

A high-performance, accessible, responsive, and cinematic personal developer portfolio for **Nilay Bhamare**, positioned as **Final-Year Information Technology Engineering Student (2027 Pass-Out) + Java/Full-Stack Developer + Aspiring Software Engineer**.

Built with modern web standards, Space Grotesk display typography, an Obsidian & Graphite cinematic palette, film grain texture, procedural Web Audio API sounds, an interactive developer CLI terminal, and a **Single Source of Truth** data layer.

---

## 🎬 Narrative Flow & Film Chapters

The website is structured as a continuous visual story:
- **00 / OPENING & HERO**: Typography-first film title sequence (`JAVA DEVELOPER / SOFTWARE ENGINEER`) with integrated real `nilay_hero` portrait blending seamlessly into obsidian darkness.
- **01 / IDENTITY**: `WHO AM I?` &mdash; Large narrative statement with reserved secondary visual space and verified engineering focus.
- **02 / CRAFT**: `THE CRAFT` &mdash; Structured technical systems map across Java & Core Architecture, Backend & REST Services, Databases & Storage, Web, and DevOps.
- **03 / BUILD**: `WHAT I BUILD` &mdash; Major visual engineering case studies detailing problem, approach, sequence flow, challenges, and measurable outcomes.
- **04 / CODE**: `BEHIND THE CODE` &mdash; Real Java Spring Boot transactional service snippets, RFC-7807 error handling, and SQL indexing.
- **05 / GRIND**: `THE GRIND` &mdash; Problem solving consistency across LeetCode & GitHub.
- **06 / JOURNEY**: `THE JOURNEY` &mdash; Chronological milestones in software development, academic degree details, and coursework.
- **07 / FOUNDATIONS**: `WHAT'S NEXT?` &mdash; Currently building, currently learning, and career objectives.
- **08 / FINAL SCENE**: `THE STORY ISN'T OVER.` &mdash; High-impact closing frame, working contact form, social connections, and `"THE STORY CONTINUES..."`.

---

## 📸 Image Architecture & Easy Replacement

Image paths are completely centralized in [`src/data/portfolioData.ts`](./src/data/portfolioData.ts):

```ts
images: {
  // Primary Verified Hero Image
  hero: "/images/nilay_hero.png",

  // Reserved Secondary Image Slot for Chapter 01 / IDENTITY
  secondary: {
    src: "/images/secondary-placeholder.webp",
    enabled: false, // Set to true when you add your second real image!
    alt: "Nilay Bhamare — Engineering Workspace & Development",
  }
}
```

### How to add your second image later:
1. Place your second photo in `public/images/` (e.g. `public/images/workspace.webp`).
2. In `src/data/portfolioData.ts`, update `personalInfo.images.secondary`:
   ```ts
   secondary: {
     src: "/images/workspace.webp",
     enabled: true,
     alt: "Nilay Bhamare — Engineering Workspace",
   }
   ```
3. That's it! No UI components need to be edited.

---

## 🎨 Color System

- **Obsidian Black (`#090A0D`)**: 70% of the visual space (deep, cinematic background)
- **Graphite & Charcoal (`#15171C`, `#1D2026`)**: 15% (solid architectural surfaces & cards)
- **Warm White & Stone (`#F3F0E8`, `#A7A39A`)**: 10% (primary & secondary typography)
- **Muted Electric Blue (`#6E8CFF`) & Soft Amber (`#D6A85F`)**: 5% (deliberate visual punctuation & timeline milestones)

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom CSS Design System
- **Icons**: [Lucide React](https://lucide.dev/) + Custom Brand SVGs
- **Typography**: Space Grotesk &bull; Inter &bull; JetBrains Mono
- **Audio**: Procedural Web Audio API synthesizer (0 KB external download penalty)

---

## ⚡ Quick Commands

```bash
# Start development server
npm run dev

# Run production build check
npm run build

# Preview production build locally
npm run preview
```

---

## 📄 License

MIT License &copy; 2027 Nilay Bhamare.
