## ADDED Requirements

### Requirement: Doctor listing with search and filters
The Doctors page SHALL display all doctors from `src/data/doctors.js` as a grid of `DoctorCard` components. The page SHALL include a search input and filter controls for specialization and availability.

#### Scenario: All doctors display on load
- **WHEN** a user navigates to `/doctors`
- **THEN** all doctors from the mock data SHALL be rendered as cards

#### Scenario: Filter by specialization
- **WHEN** a user selects a specialization from the filter dropdown (shadcn `Select`)
- **THEN** the doctor grid SHALL update to show only doctors matching that specialization

#### Scenario: Filter by availability
- **WHEN** a user selects an availability option (e.g., "Available Today")
- **THEN** the doctor grid SHALL update to show only doctors matching that availability

#### Scenario: Search by name
- **WHEN** a user types in the search input
- **THEN** the doctor grid SHALL filter in real-time to show only doctors whose names match the query (case-insensitive)

#### Scenario: No results state
- **WHEN** filters or search yield zero matching doctors
- **THEN** the page SHALL display a "No doctors found" message with a reset filters button

### Requirement: DoctorCard component
The shared `DoctorCard` component SHALL display a doctor's photo (or placeholder), full name, qualification(s), specialization, experience years, availability timing, and a "Book Appointment" button linking to `/appointment?doctor=<id>`.

#### Scenario: DoctorCard renders all fields
- **WHEN** a DoctorCard is rendered with a complete doctor data object
- **THEN** the card SHALL display photo, name, specialization, experience, and the Book Appointment button

#### Scenario: Book Appointment button pre-fills form
- **WHEN** a user clicks "Book Appointment" on a DoctorCard
- **THEN** the router SHALL navigate to `/appointment` with the doctor's ID as a query param so the appointment form can pre-select that doctor
