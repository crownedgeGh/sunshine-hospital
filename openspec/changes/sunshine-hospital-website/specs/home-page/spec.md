## ADDED Requirements

### Requirement: Hero section with CTA buttons
The system SHALL display a full-viewport-height (or large) hero section on the Home page with the hospital name "Sunshine Hospitals", a tagline (e.g., "Caring for Life"), a brief description, and two CTA buttons: "Book Appointment" (primary) and "Emergency: Call Now" (destructive/outlined).

#### Scenario: Hero renders with correct content
- **WHEN** a user lands on the Home page
- **THEN** the hero SHALL display "Sunshine Hospitals", the tagline, description text, and both CTA buttons above the fold on desktop and mobile

#### Scenario: Book Appointment CTA navigates to appointment page
- **WHEN** a user clicks "Book Appointment" in the hero
- **THEN** the router SHALL navigate to `/appointment`

#### Scenario: Emergency CTA shows emergency number
- **WHEN** a user clicks "Emergency: Call Now"
- **THEN** the browser SHALL initiate a phone call via `tel:` link or navigate to `/emergency`

### Requirement: Quick actions grid
The system SHALL display a quick actions section below the hero with four icon cards: Book Appointment, Find Doctor, Emergency Services, and Health Packages. Each card SHALL use a shadcn `Card` with a React Icon and label.

#### Scenario: Quick action cards render
- **WHEN** the Home page loads
- **THEN** four quick action cards SHALL be visible, each with an icon, label, and a link to the corresponding page

#### Scenario: Quick actions stack on mobile
- **WHEN** the viewport is 640px or narrower
- **THEN** the quick actions grid SHALL display as a 2×2 grid (two columns)

### Requirement: About preview section
The system SHALL display a condensed about section on the Home page with a short hospital introduction paragraph and a "Read More" button linking to `/about`.

#### Scenario: About preview renders
- **WHEN** the Home page loads
- **THEN** an about preview section SHALL appear with introductory text and a "Read More" button

### Requirement: Departments highlights section
The system SHALL display a highlighted grid of at least 6 departments (Cardiology, Orthopedics, Neurology, Oncology, Gynecology, Pediatrics) using cards with an icon, department name, and a "Learn More" link per card.

#### Scenario: Departments grid renders
- **WHEN** the Home page loads
- **THEN** at least 6 department cards SHALL be visible with name, icon, and link

#### Scenario: Departments grid is responsive
- **WHEN** the viewport is mobile
- **THEN** department cards SHALL stack into a 1- or 2-column grid

### Requirement: Doctors preview section
The system SHALL display a "Meet Our Doctors" section on the Home page showing at least 4 top doctors using the shared `DoctorCard` component (image, name, specialization). A "View All Doctors" button SHALL link to `/doctors`.

#### Scenario: Doctor cards render on home page
- **WHEN** the Home page loads
- **THEN** at least 4 doctor preview cards are visible with name, specialization, and photo placeholder

### Requirement: Why Choose Us section
The system SHALL display a "Why Choose Us" section with at least 4 differentiator items (Experienced Doctors, 24/7 Emergency, Modern Equipment, Affordable Care), each with a React Icon, heading, and short description.

#### Scenario: Why Choose Us renders
- **WHEN** the Home page loads
- **THEN** four differentiator cards or items SHALL be visible with icons and descriptions

### Requirement: Testimonials preview
The system SHALL display a testimonials section on the Home page showing at least 3 patient review cards with patient name, rating (star icons), and review text using shadcn `Card`.

#### Scenario: Testimonials render
- **WHEN** the Home page loads
- **THEN** at least 3 testimonial cards SHALL be visible with star ratings and review text

### Requirement: Blog preview section
The system SHALL display a "Latest Health Articles" section on the Home page showing at least 3 blog preview cards (title, category, brief excerpt, "Read More" link). A "View All Articles" button SHALL link to `/blog`.

#### Scenario: Blog preview renders
- **WHEN** the Home page loads
- **THEN** at least 3 blog preview cards SHALL be visible with title, excerpt, and link
