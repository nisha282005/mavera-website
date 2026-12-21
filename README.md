# Mavera Website

Customer-facing marketing website for **Mavera — AI Cloud Intelligence Platform** by Maitsys.

## Tech Stack

- **React + TypeScript + Vite**
- **Tailwind CSS**
- **React Router**
- **Framer Motion**
- **Lucide React**
- **Recharts**
- **React Hook Form + Zod**

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Design system

Styling follows `../Mavera_Design_System.md`. All colours, typography, spacing, radii, shadows and motion come from tokens in `src/styles/theme.css` (light theme). Tailwind utilities map to them, for example `bg-mv-surface`, `text-mv-text-muted`, `border-mv-border`, `shadow-mv-lg`, `font-heading`. Avoid raw hex values in components.
