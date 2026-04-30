## ADDED Requirements

### Requirement: Departments listing page
The `/departments` page SHALL display all departments as a grid of cards. Each card SHALL show the department name, a React Icon, and a brief description. Clicking a card SHALL navigate to the department's detail page.

#### Scenario: All departments display
- **WHEN** a user navigates to `/departments`
- **THEN** all departments (Cardiology, Orthopedics, Neurology, Oncology, Gynecology, Pediatrics, Emergency) SHALL be displayed as cards

#### Scenario: Department card navigates to detail
- **WHEN** a user clicks a department card
- **THEN** the router SHALL navigate to `/departments/<slug>` (e.g., `/departments/cardiology`)

### Requirement: Department detail page
Each department SHALL have a detail page at `/departments/<slug>` displaying: department overview, list of treatments offered, equipment used, list of doctors in the department (DoctorCard components), and an FAQ accordion.

#### Scenario: Department overview renders
- **WHEN** a user navigates to `/departments/cardiology` (or any valid department slug)
- **THEN** the page SHALL display the department's overview description, treatments list, and equipment list

#### Scenario: Department doctors section renders
- **WHEN** a user views a department detail page
- **THEN** DoctorCards for doctors associated with that department SHALL be displayed

#### Scenario: Department FAQ accordion works
- **WHEN** a user clicks an FAQ question on the department detail page
- **THEN** the shadcn `Accordion` component SHALL expand to reveal the answer; clicking again SHALL collapse it

#### Scenario: Invalid department slug
- **WHEN** a user navigates to a non-existent department slug (e.g., `/departments/unknown`)
- **THEN** the page SHALL display a "Department not found" message with a link back to `/departments`
