# Canvas Fold

Portfolio website for interior designer Aakriti Bajoria. Next.js (App Router), Tailwind CSS and Motion.

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Before going live

- **Contact details and social links**: `src/lib/site.ts` holds placeholders.
- **Projects**: `src/lib/projects.ts` is sample content (names, places, figures, descriptions).
- **Photos**: `public/projects/` holds Unsplash stock placeholders. Swap in real project photography and update `w`/`h`.
- **Enquiry form**: opens the visitor's email app; there is no server-side delivery.

## Adding a project

Add an object to `projects` in `src/lib/projects.ts`. Its page, catalogue number and listing are generated automatically.
To feature it on the home page, add its slug to `featured` in `src/app/page.tsx`.
