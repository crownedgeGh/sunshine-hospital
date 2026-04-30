## ADDED Requirements

### Requirement: Appointment booking form
The `/appointment` page SHALL render a form with the following fields: Patient Name (text), Phone Number (tel), Email (email), Department (Select), Doctor (Select, filtered by chosen department), Preferred Date (Date picker), Preferred Time (Select), and Message/Notes (Textarea). The form SHALL use `react-hook-form` with shadcn `Form` components and client-side validation.

#### Scenario: Form renders all fields
- **WHEN** a user navigates to `/appointment`
- **THEN** all form fields SHALL be visible and interactive

#### Scenario: Doctor dropdown filters by department
- **WHEN** a user selects a department from the Department dropdown
- **THEN** the Doctor dropdown SHALL update to show only doctors belonging to that department

#### Scenario: Doctor pre-selected via query param
- **WHEN** a user navigates to `/appointment?doctor=<id>`
- **THEN** the Doctor field SHALL be pre-populated with the matching doctor

#### Scenario: Validation on submit
- **WHEN** a user submits the form with one or more required fields empty
- **THEN** inline validation error messages SHALL appear below the relevant fields; the form SHALL NOT submit

#### Scenario: Successful form submission
- **WHEN** a user fills in all required fields and clicks "Book Appointment"
- **THEN** the system SHALL display a shadcn `Sonner` success toast ("Appointment booked successfully!") and reset the form

### Requirement: Form field validation rules
The system SHALL enforce the following validation rules using `react-hook-form`:
- Patient Name: required, minimum 2 characters
- Phone Number: required, must match a 10-digit pattern
- Email: required, must be a valid email format
- Department: required
- Doctor: required
- Preferred Date: required, must not be a past date
- Preferred Time: required

#### Scenario: Invalid phone number
- **WHEN** a user enters fewer than 10 digits in the Phone Number field and submits
- **THEN** an error message "Please enter a valid 10-digit phone number" SHALL appear

#### Scenario: Past date selection
- **WHEN** a user selects a date in the past and submits
- **THEN** an error message "Please select a future date" SHALL appear
