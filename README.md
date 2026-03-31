# AEM Mastery

A premium Next.js learning platform for people who want to learn Adobe Experience Manager from beginner topics to advanced delivery patterns.

## What is included

- Role-based learning paths for authors, developers, admins, and architects
- Topic detail pages covering AEM fundamentals, authoring, development, workflows, advanced features, and operations
- Tutorials, case studies, resources, FAQ, contact, and blog layouts
- Shared TypeScript data model and reusable UI components

## Project structure

- `app/` route-based pages using the Next.js App Router
- `components/` layout, cards, sections, and UI primitives
- `lib/data/site-data.ts` mock curriculum, tutorials, resources, and case studies
- `types/` shared TypeScript types

## Run locally

If your global `npm` command works normally:

```powershell
npm install
npm run dev
```

If your machine has the broken npm wrapper issue seen in this workspace, use the local helper:

```powershell
.\npmw.cmd install
.\npmw.cmd run dev
```

## Verify production build

```powershell
.\npmw.cmd run build
```

## Main entry points

- `app/page.tsx` homepage
- `app/learning-paths/[role]/page.tsx` role-based dynamic pages
- `app/topics/[slug]/page.tsx` topic detail dynamic pages
- `lib/data/site-data.ts` primary content source

## Notes

- The older static files in the workspace were left untouched.
- The project currently uses mock data and UI-only forms, so newsletter/contact submission is not connected to a backend yet.
