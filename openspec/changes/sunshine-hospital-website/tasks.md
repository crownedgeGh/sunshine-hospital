## 1. Project Setup

- [x] 1.1 Bootstrap project with Vite + React: `npm create vite@latest sunshine-hospital -- --template react`
- [x] 1.2 Install core dependencies: `npm install react-router-dom react-hook-form react-icons sonner`
- [x] 1.3 Install and configure Tailwind CSS v3: `npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p`
- [x] 1.4 Initialize shadcn/ui: `npx shadcn@latest init` (select appropriate options)
- [x] 1.5 Apply Twitter theme CSS variables from tweakcn to `src/index.css` / `globals.css` (primary `#1c9cf0`, base `#000000`, full variable set from design.md)
- [x] 1.6 Configure `tailwind.config.js` to use CSS variable-based colors (no hardcoded hex values)
- [x] 1.7 Set up React Router DOM v6 with `createBrowserRouter` in `src/main.jsx`
- [x] 1.8 Install required shadcn components: `npx shadcn@latest add button card input select textarea badge accordion dialog sheet tabs form separator avatar`
- [x] 1.9 Install `sonner` for toast notifications and add `<Toaster />` to `App.jsx`
- [x] 1.10 Create folder structure: `src/components/ui`, `src/components/layout`, `src/components/shared`, `src/pages/*`, `src/data`, `src/hooks`, `src/lib`

## 2. Static Mock Data

- [x] 2.1 Create `src/data/doctors.js` — array of 8+ doctor objects (id, name, photo, qualification, specialization, experience, availability, departmentId)
- [x] 2.2 Create `src/data/departments.js` — array of 7 department objects (id, slug, name, icon, description, treatments, equipment, doctorIds, faqs)
- [x] 2.3 Create `src/data/packages.js` — array of health packages (id, name, tests, price, popular flag, description)
- [x] 2.4 Create `src/data/testimonials.js` — array of 8+ testimonials (id, name, rating, review, treatment, isVideo flag)
- [x] 2.5 Create `src/data/blog.js` — array of 6+ articles (id, slug, title, category, author, date, excerpt, body)
- [x] 2.6 Create `src/data/careers.js` — array of 4+ job listings (id, title, department, location, type, description)
- [x] 2.7 Create `src/data/faqs.js` — array of FAQs grouped by category (Appointments, Treatments, Billing)

## 3. Layout Components

- [x] 3.1 Create `src/components/layout/Navbar.jsx` — sticky top bar with logo, nav links, "Book Appointment" button; active link detection via `useMatch`
- [x] 3.2 Implement mobile hamburger menu in Navbar using shadcn `Sheet` component
- [x] 3.3 Create `src/components/layout/Footer.jsx` — 3-column grid (contact info, quick links, department links) with social media icons from React Icons
- [x] 3.4 Create `src/components/layout/Layout.jsx` — wrapper with `<Navbar />`, `<Outlet />`, `<Footer />` using React Router `<Outlet>`
- [x] 3.5 Wire `Layout` as the root layout route in the router config

## 4. Shared Components

- [x] 4.1 Create `src/components/shared/DoctorCard.jsx` — card with photo placeholder, name, qualification, specialization, experience, availability, "Book Appointment" button (links to `/appointment?doctor=<id>`)
- [x] 4.2 Create `src/components/shared/DepartmentCard.jsx` — card with icon, department name, brief description, "Learn More" link
- [x] 4.3 Create `src/components/shared/PackageCard.jsx` — card with name, tests list, price (₹), "Book Now" button, optional "Most Popular" badge
- [x] 4.4 Create `src/components/shared/TestimonialCard.jsx` — card with patient name, star rating (React Icons), review text, treatment tag
- [x] 4.5 Create `src/components/shared/BlogCard.jsx` — card with title, category badge, date, excerpt, "Read More" link
- [x] 4.6 Create `src/components/shared/SectionHeader.jsx` — reusable centered heading + subtitle component used across all pages
- [x] 4.7 Create `src/hooks/useScrollTop.js` — hook that scrolls to top on route change

## 5. Home Page

- [x] 5.1 Create `src/pages/Home/HomePage.jsx` as the `/` route
- [x] 5.2 Build Hero section — full-width, hero hospital image on right, "Sunshine Hospitals" heading, tagline, description, "Book Appointment" + "Emergency: Call Now" buttons
- [x] 5.3 Build Quick Actions grid — 4 icon cards (Book Appointment, Find Doctor, Emergency, Health Packages) with 2×2 mobile layout
- [x] 5.4 Build About Preview section — introductory paragraph + "Read More" button linking to `/about`
- [x] 5.5 Build Departments Highlights grid — 7 `DepartmentCard` components from mock data
- [x] 5.6 Build Doctors Preview section — 4 `DoctorCard` components + "View All Doctors" button
- [x] 5.7 Build Why Choose Us section — 4 differentiator items with React Icons (stethoscope, clock, equipment, currency)
- [x] 5.8 Build Testimonials preview section — 3 `TestimonialCard` components
- [x] 5.9 Build Blog Preview section — 3 `BlogCard` components + "View All Articles" button

## 6. About Page

- [x] 6.1 Create `src/pages/About/AboutPage.jsx` as the `/about` route
- [x] 6.2 Build hospital introduction + mission/vision section with two-column layout (desktop) and stacked (mobile)
- [x] 6.3 Build Director Message section with photo placeholder, name, title, and message text
- [x] 6.4 Build History & Journey timeline — vertical timeline component with 7 milestones (1999–2024)
- [x] 6.5 Build Infrastructure Stats section — 4 stat cards (beds, OT rooms, ICU capacity, labs) with icon and count
- [x] 6.6 Build Certifications & Awards section — 4 badge/card items (NABH, ISO, JCI, NABL)

## 7. Doctors Page

- [x] 7.1 Create `src/pages/Doctors/DoctorsPage.jsx` as the `/doctors` route
- [x] 7.2 Implement search input with real-time filtering of doctor cards by name
- [x] 7.3 Implement department filter buttons (All + per-department)
- [x] 7.4 Implement availability filter using shadcn `Select`
- [x] 7.5 Render filtered `DoctorCard` grid — update on filter/search change
- [x] 7.6 Implement "No doctors found" empty state with reset filters button

## 8. Departments Pages

- [x] 8.1 Create `src/pages/Departments/DepartmentsPage.jsx` as the `/departments` route — full department grid using `DepartmentCard`
- [x] 8.2 Create `src/pages/Departments/DepartmentDetailPage.jsx` as the `/departments/:id` route
- [x] 8.3 Implement department lookup by id from `src/data/departments.js`; show 404 message for invalid ids
- [x] 8.4 Build department overview section (name, description, hero banner)
- [x] 8.5 Build services offered list with checkmarks + stats cards (beds, doctor count)
- [x] 8.6 Build doctors-in-department section using `DoctorCard` filtered by department
- [ ] 8.7 Build department FAQ using shadcn `Accordion` (type="single" collapsible)

## 9. Appointment Booking Page

- [x] 9.1 Create `src/pages/Appointment/AppointmentPage.jsx` as the `/appointment` route
- [x] 9.2 Build form layout using shadcn `Form` + `react-hook-form` + zod validation
- [x] 9.3 Add Patient Name, Phone (Indian mobile regex), Email, Reason fields with validation
- [x] 9.4 Add Department `Select` wired to `src/data/departments.js`
- [x] 9.5 Add Doctor `Select` that filters options based on selected department
- [x] 9.6 Implement `?doctor=<id>` query param pre-population for Doctor field using `useSearchParams`
- [x] 9.7 Add Date input — disable past dates via min attribute
- [x] 9.8 Add Time slot `Select` with predefined time options (9AM–4:30PM)
- [x] 9.9 Show Sonner success toast on submit and reset form

## 10. Health Packages Page

- [x] 10.1 Create `src/pages/HealthPackages/HealthPackagesPage.jsx` as the `/health-packages` route
- [x] 10.2 Render all packages as `PackageCard` grid from `src/data/packages.js`
- [x] 10.3 Ensure "Most Popular" badge renders on `popular: true` packages
- [x] 10.4 Wire "Book This Package" to navigate to `/appointment`

## 11. Testimonials Page

- [x] 11.1 Create `src/pages/Testimonials/TestimonialsPage.jsx` as the `/testimonials` route
- [x] 11.2 Render all testimonial cards from `src/data/testimonials.js` with department filter
- [x] 11.3 Video testimonials show `RiPlayCircleLine` overlay indicator for items with `isVideo: true`

## 12. Blog Pages

- [x] 12.1 Create `src/pages/Blog/BlogPage.jsx` as the `/blog` route
- [x] 12.2 Implement search input + category filter buttons derived from unique categories in `src/data/blog.js`
- [x] 12.3 Render filtered `BlogCard` grid with empty state
- [x] 12.4 Create `src/pages/Blog/BlogDetailPage.jsx` as the `/blog/:slug` route
- [x] 12.5 Implement article lookup by slug; show "Article not found" for invalid slugs
- [x] 12.6 Render full article content with title, author, date, category badge, body text, and related posts

## 13. Contact Page

- [x] 13.1 Create `src/pages/Contact/ContactPage.jsx` as the `/contact` route
- [x] 13.2 Build contact info cards (address, phone, email, OPD hours) using shadcn `Card` + React Icons
- [x] 13.3 Add Google Maps link placeholder card
- [x] 13.4 Build contact form with Name, Email, Phone, Subject, Message fields using shadcn `Form` + zod
- [x] 13.5 Add validation and Sonner success toast on submit

## 14. FAQ Page

- [x] 14.1 Create `src/pages/FAQ/FAQPage.jsx` as the `/faq` route
- [x] 14.2 Render FAQ sections by category from `src/data/faqs.js` using shadcn `Accordion` (type="single" collapsible)
- [x] 14.3 Verify at least 3 questions per category render correctly

## 15. Emergency Page

- [x] 15.1 Create `src/pages/Emergency/EmergencyPage.jsx` as the `/emergency` route
- [x] 15.2 Build prominent emergency number display with `tel:` link in destructive color
- [x] 15.3 Build 6 emergency service cards (Cardiac, Stroke, Trauma, Pediatric, Toxicology, Ambulance)
- [x] 15.4 Build response time stats section and "Not an Emergency?" CTA

## 16. Careers Page

- [x] 16.1 Create `src/pages/Careers/CareersPage.jsx` as the `/careers` route
- [x] 16.2 Render job listings from `src/data/careers.js` as shadcn `Card` list with requirements
- [x] 16.3 Implement "Apply Now" button that opens shadcn `Dialog` with application form
- [x] 16.4 Build application form inside Dialog (Name, Email, Phone, Experience, Cover Letter) with zod
- [x] 16.5 Show success toast on submit and close dialog
- [x] 16.6 Add HR email contact at bottom of page
- [ ] 16.7 Show "No current openings" empty state when careers data is empty

## 17. Patient Portal (Optional/Advanced)

- [x] 17.1 Create `src/pages/PatientPortal/PatientPortal.jsx` as the `/patient-portal` route with login + dashboard
- [ ] 17.2 Create `src/pages/PatientPortal/RegisterPage.jsx` as the `/portal/register` route
- [x] 17.3 Dashboard with Tabs (Appointments, Reports) showing mock data
- [ ] 17.4 Create stub pages for Prescriptions, Billing — each showing mock empty state
- [x] 17.5 Wire mock login (any Patient ID + 6+ char password) to show dashboard

## 18. Legal Pages

- [x] 18.1 Create `src/pages/PrivacyPolicy.jsx` as the `/privacy-policy` route with 6 sections
- [x] 18.2 Create `src/pages/TermsOfService.jsx` as the `/terms-of-service` route with 7 sections
- [ ] 18.3 Create `src/pages/Legal/DisclaimerPage.jsx` as the `/disclaimer` route with medical disclaimer content

## 19. Router Configuration

- [x] 19.1 Define all routes in `src/router.jsx` using `createBrowserRouter` with `Layout` as the root
- [x] 19.2 Add `useScrollTop` hook to Layout so every route change scrolls to top
- [x] 19.3 Configure Vercel SPA fallback: all routes → `index.html` (added `vercel.json`)

## 20. Final QA

- [x] 20.1 Verify no hardcoded hex/rgb colors exist in any component file (grep check)
- [ ] 20.2 Test all pages on mobile (375px), tablet (768px), and desktop (1280px) breakpoints
- [ ] 20.3 Test Navbar hamburger menu open/close on mobile
- [ ] 20.4 Test appointment form validation — required fields, phone pattern, past date rejection
- [ ] 20.5 Test doctor and department filters/search on respective pages
- [ ] 20.6 Test all internal links navigate to correct routes without 404
- [ ] 20.7 Test Sonner toast appears on appointment, contact, and careers form submissions
- [ ] 20.8 Verify footer social media links open in new tab
- [ ] 20.9 Run `npm run build` — confirm zero build errors before delivery
