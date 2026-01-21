# VoidX Frontend Engineering Standards

## 1. The Tech Stack (Strict)
* **Framework:** Next.js 14+ (App Router). Use Server Components by default. Use "use client" only when interaction is needed.
* **Styling:** Tailwind CSS. No custom CSS files unless absolutely necessary for complex animations.
* **Animation:** Framer Motion. All distinct elements must have a subtle entry animation (fade-in + slide-up).
* **Icons:** Lucide React.
* **Language:** TypeScript (Strict mode).

## 2. The Design System (VoidX Aesthetic)
* **Visual Vibe:** "Futuristic Dark Mode", "High-End Agency", "Liquid Metal".
* **Colors:**
    * Background: `#050505` (Obsidian) - NEVER pure black `#000000`.
    * Primary Text: `#EDEDED` (Off-white).
    * Secondary Text: `#A1A1AA` (Zinc-400).
    * Accents: `#7C3AED` (Electric Violet) and `#2563EB` (Royal Blue) for gradients.
* **Components:**
    * **Cards:** Glassmorphism style. Background `bg-white/5`, Border `border-white/10`, Backdrop Blur `backdrop-blur-md`.
    * **Buttons:** No solid blocks. Use gradients or glowing borders.
* **Fonts:**
    * Headings: 'Syne' or 'Space Grotesk' (Bold, tight tracking).
    * Body: 'Inter' (Clean, readable).

## 3. Coding Rules
* **DRY (Don't Repeat Yourself):** Extract reusable UI parts (Buttons, Cards) into `@/components/ui`.
* **Responsiveness:** Mobile-first approach. Always define `md:` and `lg:` breakpoints.
* **Images:** Always use `next/image` with proper aspect ratios.
