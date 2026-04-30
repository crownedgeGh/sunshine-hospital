## ADDED Requirements

### Requirement: Job openings listing
The `/careers` page SHALL display current job openings from `src/data/careers.js` as a list of shadcn `Card` components. Each listing SHALL show job title, department, location, job type (Full-time/Part-time/Contract), and an "Apply Now" button.

#### Scenario: Job listings render
- **WHEN** a user navigates to `/careers`
- **THEN** all job openings SHALL be displayed as cards with title, department, and apply button

#### Scenario: No openings state
- **WHEN** the careers data array is empty
- **THEN** the page SHALL display "No current openings. Check back soon!" with HR contact details

### Requirement: Job application form
The `/careers` page SHALL include a job application form (or each job card SHALL link to a modal/dialog with the form) containing fields: Full Name (required), Email (required), Phone (required), Position Applying For (pre-filled from card, editable Select), Resume/CV Upload (file input), Cover Letter (Textarea, optional).

#### Scenario: Application form opens from job card
- **WHEN** a user clicks "Apply Now" on a job card
- **THEN** a shadcn `Dialog` SHALL open containing the application form with the position pre-filled

#### Scenario: Successful application submission
- **WHEN** a user fills required fields and submits
- **THEN** a success toast SHALL appear: "Application submitted! Our HR team will contact you." and the dialog SHALL close

### Requirement: HR contact section
The `/careers` page SHALL display an HR contact section with HR department email and phone number.

#### Scenario: HR contact details render
- **WHEN** a user navigates to `/careers`
- **THEN** the HR email and phone number SHALL be visible on the page
