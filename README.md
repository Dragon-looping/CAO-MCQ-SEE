# CAO SEE MCQ

An editorial, frontend-only MCQ practice platform for **Computer Architecture & Organization** featuring 158 authentic questions across five syllabus units, immediate answer feedback, explanations, and stratified Mixed Practice.

## Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **State & Persistence**: Zustand (`localStorage` with corruption-safe rehydration)
- **Icons**: Lucide React
- **Testing**: Vitest + jsdom

## Question Bank Structure

- **Unit 01**: Computer Fundamentals, Performance and Addressing Modes (`29` questions)
- **Unit 02**: Basic Processing Unit (`30` questions)
- **Unit 03**: Memory Organization (`38` questions)
- **Unit 04**: I/O Organization and Arithmetic Algorithms (`31` questions)
- **Unit 05**: Computer Architecture, RISC and Pipelining (`30` questions)
- **Mixed Practice**: `20` questions (4 randomly selected questions from each of the 5 units)

## Local Installation

```bash
npm install
```

## Development Commands

Start the local development server:

```bash
npm run dev
```

Run TypeScript type checking, linter, and unit tests:

```bash
npx tsc --noEmit
npm run lint
npm test
```

## Production Build

Generate the static production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Vercel Deployment

The repository includes [vercel.json](./vercel.json) configured for Vite SPA hosting:

- **Framework Preset**: `Vite`
- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Fallback**: Rewrites all routes to `/index.html`
- **Security & Cache Headers**: Configured for `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and immutable `/assets/*` caching.

Deploy with Vercel CLI or by connecting the Git repository in the Vercel dashboard:

```bash
npx vercel --prod
```
