## ADDED Requirements

### Requirement: Hospital introduction and mission/vision
The About page SHALL display a hospital introduction paragraph, a mission statement, and a vision statement in clearly labeled sections.

#### Scenario: Introduction and mission render
- **WHEN** a user navigates to `/about`
- **THEN** the page SHALL display the hospital introduction, mission, and vision in distinct, well-labeled sections

### Requirement: Chairman/Director message
The About page SHALL display a "Message from the Director" section with a photo placeholder, director's name, title, and a personal message paragraph.

#### Scenario: Director message renders
- **WHEN** a user navigates to `/about`
- **THEN** a section with the director's photo, name, and message SHALL be visible

### Requirement: History and journey timeline
The About page SHALL display a visual timeline of key milestones in the hospital's history (e.g., founding year, expansions, accreditations).

#### Scenario: Timeline renders with milestones
- **WHEN** a user navigates to `/about`
- **THEN** at least 4 timeline milestones SHALL be displayed with year and description

### Requirement: Infrastructure details
The About page SHALL list infrastructure highlights (e.g., number of beds, OT rooms, ICU capacity, diagnostic labs) using icon + stat cards.

#### Scenario: Infrastructure stats render
- **WHEN** a user navigates to `/about`
- **THEN** at least 4 infrastructure stat cards SHALL be visible

### Requirement: Certifications and awards
The About page SHALL display a section listing hospital certifications and awards (e.g., NABH Accreditation, Best Hospital Award) with badge/card layout.

#### Scenario: Certifications render
- **WHEN** a user navigates to `/about`
- **THEN** at least 3 certification or award items SHALL be displayed
