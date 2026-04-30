## ADDED Requirements

### Requirement: Sticky top navigation bar
The system SHALL render a sticky top navigation bar visible on all pages containing the Sunshine Hospitals logo/name, primary navigation links, and a prominent "Book Appointment" CTA button styled with `bg-primary`.

#### Scenario: Navigation renders on desktop
- **WHEN** a user visits any page on a viewport wider than 768px
- **THEN** the navbar SHALL display the logo, all nav links (Home, About Us, Departments, Doctors, Health Packages, Appointment, Blog, Contact) horizontally, and a "Book Appointment" button

#### Scenario: Navigation collapses on mobile
- **WHEN** a user visits any page on a viewport 768px wide or narrower
- **THEN** the navbar SHALL show only the logo and a hamburger icon; tapping the icon SHALL open a shadcn `Sheet` drawer containing all nav links and the CTA button

#### Scenario: Active page link is highlighted
- **WHEN** a user is on a specific page (e.g., Doctors)
- **THEN** the corresponding nav link SHALL appear visually active using `text-primary` or an underline

#### Scenario: Sticky behavior on scroll
- **WHEN** a user scrolls down any page
- **THEN** the navbar SHALL remain fixed at the top of the viewport with a `bg-card` or semi-transparent background

### Requirement: Footer with contact, links, and social media
The system SHALL render a consistent footer on all pages containing hospital contact info (address, phone, email), quick navigation links, department links, and social media icon links.

#### Scenario: Footer displays contact details
- **WHEN** a user scrolls to the bottom of any page
- **THEN** the footer SHALL display Sunshine Hospitals' address, phone number, email, and emergency contact prominently

#### Scenario: Footer quick links navigate correctly
- **WHEN** a user clicks a quick link in the footer (e.g., "Doctors")
- **THEN** the browser SHALL navigate to the corresponding page without a full page reload

#### Scenario: Social media links open in new tab
- **WHEN** a user clicks a social media icon (Facebook, Twitter/X, Instagram, LinkedIn)
- **THEN** the link SHALL open in a new browser tab (`target="_blank"` with `rel="noopener noreferrer"`)
