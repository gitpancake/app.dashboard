# App Dashboard

> This app is no longer hosted. Clone it and run it yourself.

A launcher page: tiles that link to your own apps, in a Jarvis-esque black/white UI.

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
  url: "https://my-app.example.com",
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
