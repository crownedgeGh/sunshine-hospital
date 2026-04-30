## Why

Sunshine Hospitals currently has no digital presence, leaving patients unable to discover services, book appointments, or access health information online. A professional, fully responsive hospital website will establish trust, reduce front-desk load through self-service, and serve as the primary patient-facing digital touchpoint.

## What Changes

- **New**: Full public-facing hospital website built with React JS, Tailwind CSS, shadcn/ui, and React Icons
- **New**: Twitter-themed shadcn color scheme (primary `#1c9cf0`, dark base) applied globally — no hardcoded colors
- **New**: 14 pages covering the complete patient journey from discovery through booking and ongoing care
- **New**: Fully mobile-responsive layout with a sticky top navigation and mobile hamburger menu
- **New**: Online appointment booking form with department and doctor selection
- **New**: Health packages catalog with pricing and booking CTAs
- **New**: Doctor directory with filters by specialization and availability
- **New**: Departmental pages with treatment details, equipment, and doctor listings
- **New**: Blog section for health tips and disease awareness content
- **New**: Patient Portal scaffold (login/register, reports, appointments, billing) — marked optional/advanced
- **New**: Emergency page with ambulance contact and first-response instructions
- **New**: Legal pages (Privacy Policy, Terms & Conditions, Disclaimer)
- **New**: Careers page with job listings and apply form

## Capabilities

### New Capabilities

- `navigation`: Global top navigation bar with mobile hamburger menu, sticky header, and footer with social links and quick-links
- `home-page`: Landing page — hero section, quick actions, about preview, departments highlights, doctors preview, why-choose-us, testimonials, blog preview
- `about-page`: Hospital introduction, mission & vision, chairman message, history & journey, infrastructure, certifications and awards
- `doctors-page`: Doctor listing with search and filters (specialization, availability); individual doctor profile cards with booking CTA
- `departments-page`: Full department listing (Cardiology, Orthopedics, Neurology, Oncology, Gynecology, Pediatrics, Emergency) and per-department detail pages with treatments, equipment, doctors, and FAQs
- `appointment-booking`: Multi-field appointment form (patient name, phone, email, department, doctor, date/time, notes) with confirmation feedback
- `health-packages`: Package catalog (Full Body Checkup, Diabetes, Heart) with included tests, price, and book button
- `testimonials-page`: Star-rated patient reviews with optional video testimonial embed
- `blog-page`: Health article listing with category filters and individual article view
- `contact-page`: Address, phone, email, embedded Google Map placeholder, and contact form
- `faq-page`: Accordion-style FAQs covering appointments, treatments, and billing
- `emergency-page`: Emergency hotline number, ambulance details, step-by-step emergency instructions
- `careers-page`: Job openings list and application form with HR contact
- `patient-portal`: Auth screens (login/register) and authenticated views (reports, prescriptions, appointment history, billing) — advanced/optional
- `legal-pages`: Privacy Policy, Terms & Conditions, and Disclaimer pages

### Modified Capabilities

<!-- No existing specs exist in this greenfield project. -->

## Impact

- **Dependencies introduced**: React JS (v18+), React Router DOM (v6), Tailwind CSS (v3), shadcn/ui component library, React Icons, tweakcn Twitter theme CSS variables
- **No breaking changes**: Greenfield project with no existing codebase
- **Hosting**: Static SPA suitable for deployment on Vercel, Netlify, or any CDN
- **Accessibility**: All interactive components must use shadcn primitives (Radix-based) for built-in ARIA compliance
- **Theme constraint**: All colors and typography sourced exclusively from the shadcn Twitter theme CSS variables — zero hardcoded hex values in component files
