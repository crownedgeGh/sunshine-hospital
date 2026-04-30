## Context

Sunshine Hospitals is a greenfield project with no existing codebase. The website must serve as the primary patient-facing digital presence: informational, trustworthy, and easy to navigate on any device. The client mandates a specific visual identity derived from the tweakcn Twitter shadcn theme (`#1c9cf0` primary blue, dark base `#000000`) with zero hardcoded color values in component files.

**Tech stack mandated by client:**
- React JS 18+ (SPA with React Router DOM v6)
- Tailwind CSS v3 (utility-first, configured for CSS variable-based theme)
- shadcn/ui (Radix-based, fully themed via CSS variables)
- React Icons (icon library)
- tweakcn Twitter theme applied via `globals.css` CSS variables

**Constraints:**
- No hardcoded hex/rgb colors anywhere in component files — all colors via `bg-primary`, `text-foreground`, `border-border`, etc.
- All interactive elements must use shadcn primitives for accessibility (ARIA)
- Fully mobile-responsive (mobile-first breakpoints)
- No backend in scope — forms will show success states only (no real submission)
- Patient Portal is optional/advanced — scaffold only, no real auth

## Goals / Non-Goals

**Goals:**
- Deliver a production-ready, visually consistent SPA across 14 pages
- Apply the Twitter shadcn theme globally with no color hard-coding
- Achieve full mobile responsiveness (hamburger nav, stacked layouts, touch targets)
- Cover the complete patient journey: discover → learn → find doctor → book appointment → contact
- Provide a scalable file/folder structure that a developer can extend easily
- Ensure all pages are accessible via shadcn/Radix primitives

**Non-Goals:**
- Real backend API integration (no database, no auth server)
- CMS integration or dynamic content fetching
- Payment processing for health packages
- Actual video embedding (testimonials use placeholder UI)
- Google Maps real API key integration (embed placeholder iframe)
- SEO/meta tag optimization beyond base HTML
- Multi-language / i18n support

## Decisions

### D1: Single-page application with React Router DOM v6
**Decision**: Use React Router DOM v6 with `createBrowserRouter` and `<Outlet>` layout pattern.
**Rationale**: Client mandated React JS. React Router v6 is the standard routing solution. A SPA avoids server-side rendering complexity while still providing smooth client-side navigation.
**Alternative considered**: Next.js — rejected because client explicitly specified React JS (not Next.js) and no SSR requirement exists.

### D2: Tailwind CSS + shadcn/ui with Twitter theme CSS variables
**Decision**: Configure Tailwind to read colors from CSS custom properties (e.g., `--primary`, `--background`). Define all CSS variables in `globals.css` using the tweakcn Twitter theme values. All components reference only Tailwind semantic classes.
**Rationale**: This ensures zero hardcoded colors in component files. Swapping the theme in the future requires only a `globals.css` change. shadcn/ui is already built on this pattern.
**Alternative considered**: Direct Tailwind color palette — rejected because it would require hardcoding colors in `tailwind.config.js` and would break the no-hardcode rule.

**Twitter theme CSS variables (from tweakcn):**
```
--background: 0 0% 0%;              /* #000000 */
--foreground: 210 17% 91%;          /* #e7e9ea */
--primary: 203 86% 53%;             /* #1c9cf0 */
--primary-foreground: 0 0% 100%;    /* #ffffff */
--secondary: 195 8% 95%;            /* #f0f3f4 */
--secondary-foreground: 210 11% 13%;/* #0f1419 */
--accent: 210 90% 8%;               /* #061622 */
--accent-foreground: 203 86% 53%;   /* #1c9cf0 */
--card: 228 9% 10%;                 /* #17181c */
--card-foreground: 0 0% 85%;        /* #d9d9d9 */
--muted: 0 0% 9%;                   /* #181818 */
--muted-foreground: 210 4% 45%;     /* #72767a */
--border: 225 4% 15%;               /* #242628 */
--input: 210 32% 19%;               /* #22303c */
--ring: 203 83% 55%;                /* #1da1f2 */
--destructive: 354 85% 57%;         /* #f4212e */
```

### D3: Folder structure — feature-based pages with shared components
**Decision**:
```
src/
  components/
    ui/           # shadcn auto-generated components
    layout/       # Navbar, Footer, Layout wrapper
    shared/       # DoctorCard, DepartmentCard, PackageCard, etc.
  pages/
    Home/
    About/
    Doctors/
    Departments/
    Appointment/
    HealthPackages/
    Testimonials/
    Blog/
    Contact/
    FAQ/
    Emergency/
    Careers/
    PatientPortal/
    Legal/
  data/           # Static mock data (doctors, departments, packages, blogs)
  hooks/          # Custom hooks (useMobile, useScrollTop)
  lib/            # shadcn utils (cn helper)
  assets/         # Images, icons
```
**Rationale**: Feature-based folders keep each page self-contained. Shared UI cards (DoctorCard, DepartmentCard) are reused across pages. Static data in `data/` decouples content from UI.

### D4: Static mock data instead of API calls
**Decision**: All data (doctors, departments, packages, blog posts) stored as JS/TS objects in `src/data/`. Components import and render this data.
**Rationale**: No backend is in scope. This allows realistic UI with proper filtering/listing without API complexity. Data can be swapped for a real API later by replacing imports with `fetch` calls.

### D5: React Icons for all iconography
**Decision**: Use `react-icons` (specifically the `ri` / `fa` / `md` sets) for all icons. No SVG files or custom icon components.
**Rationale**: Client mandated React Icons. Single dependency, tree-shakeable, consistent with shadcn patterns.

### D6: Mobile-first responsive design
**Decision**: Use Tailwind's `sm:`, `md:`, `lg:` breakpoint prefixes. Navbar collapses to a hamburger menu on `md` and below using shadcn `Sheet` component.
**Rationale**: Hospital audiences include patients on mobile devices. Mobile-first ensures the base layout works on small screens and progressively enhances for desktop.

### D7: Patient Portal as scaffold-only
**Decision**: Create login/register pages and portal dashboard routes, but forms will not connect to any auth service. Show a "Coming Soon" or mock-logged-in state.
**Rationale**: The client marked this as optional/advanced. Scaffolding the routes and UI enables future backend integration without structural rework.

## Risks / Trade-offs

- **[Risk] Large number of pages increases initial delivery scope** → Mitigation: Prioritize core pages (Home, Doctors, Departments, Appointment, Contact) first; remaining pages follow the same patterns and can be completed in parallel.
- **[Risk] Twitter theme is dark-mode-first; hospital websites are typically light** → Mitigation: The theme is applied as-is per client instruction. The design will use `--card` backgrounds and `--muted` surfaces to create visual depth without the stark black baseline being jarring. The client accepted this theme explicitly.
- **[Risk] No real form submission may feel incomplete** → Mitigation: Appointment and contact forms will use `react-hook-form` + shadcn `Form` components with client-side validation and a success toast (shadcn `Sonner`) to simulate submission.
- **[Risk] Google Maps requires an API key** → Mitigation: Use an OpenStreetMap embed (`<iframe>` from openstreetmap.org) which is free and key-free, or a styled placeholder card.
- **[Risk] Static mock data won't support real search/filter** → Mitigation: Implement filter logic in-memory using `Array.filter()` over the mock data — sufficient for a demo and easy to replace with API queries later.
- **[Risk] shadcn components must be individually installed** → Mitigation: Document required shadcn components in tasks.md so the implementer runs `npx shadcn@latest add` for each before building pages.

## Migration Plan

This is a greenfield project — no migration needed.

**Deployment path**: `npm run build` → static `dist/` folder → deploy to Vercel or Netlify with SPA fallback (all routes → `index.html`).

**Rollback**: Not applicable for initial launch. Once live, redeployment of a previous build artifact is the rollback mechanism.

## Open Questions

- **OQ1**: Should the Appointment form send an email notification (e.g., via EmailJS or Formspree)? — Currently out of scope; implementer should confirm with client before launch.
- **OQ2**: Real doctor/department images — will the client provide assets, or should the implementation use placeholder image services (e.g., `placehold.co`) for the prototype?
- **OQ3**: Should blog articles be hardcoded mock content or is there a future CMS (e.g., Contentful, Sanity) planned? — Determines whether to structure `src/data/blog.js` as a flat array or an API-shaped object.
- **OQ4**: Is the Patient Portal expected in the first release, or strictly post-launch? — Affects task prioritization.
