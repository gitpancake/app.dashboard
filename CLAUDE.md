# dashboard.henrypye.xyz

Personal app dashboard — routes to Henry's projects as tiles in a Jarvis-esque black/white UI.

## Tech Stack

- **Framework**: Next.js 16 (App Router, React 19)
- **Styling**: Tailwind CSS v4 + shadcn/ui (New York style, zinc base)
- **Language**: TypeScript
- **Font**: Geist Mono (monospace throughout)

## Project Structure

```
config.ts              # App definitions — add/remove/edit apps here
app/
  layout.tsx           # Root layout (dark mode, mono font)
  page.tsx             # Dashboard grid rendering
  globals.css          # Tailwind + shadcn CSS variables
components/ui/         # shadcn components (card, badge, separator)
lib/utils.ts           # cn() utility
```

## Adding an App

Edit `config.ts` — add an entry to the `apps` array:

```ts
{
  name: "my-app",
  url: "https://my-app.henrypye.xyz",
  description: "Short description",
  category: "tools",        // website | personal | flashcastr | tools
  status: "live",           // live | dev | offline
}
```

## Design

- **Aesthetic**: Jarvis-inspired — black background, white/zinc mono type, subtle scanlines, corner-accent hover effects
- **Dark-only**: `<html class="dark">` is hardcoded
- **Layout**: Apps grouped by category, rendered as a responsive grid (1/2/3 columns)
- **Status indicators**: Green dot = live, amber = dev, gray = offline

## Commands

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run lint      # ESLint
```
