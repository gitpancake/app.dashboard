# dashboard.henrypye.xyz

Personal app dashboard — routes to Henry's projects as tiles in a Jarvis-esque black/white UI.

## Tech Stack

- **Framework**: Next.js 16 (App Router, React 19)
- **Styling**: Tailwind CSS v4 + shadcn/ui (New York style, zinc base)
- **Language**: TypeScript
- **Font**: Geist Mono (monospace throughout)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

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

## Commands

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run lint      # ESLint
```
