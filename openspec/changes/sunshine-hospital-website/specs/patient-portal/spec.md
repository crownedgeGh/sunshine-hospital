## ADDED Requirements

### Requirement: Patient Portal authentication scaffold
The `/portal` route SHALL render a login page and `/portal/register` SHALL render a registration page. Both pages SHALL use shadcn `Card`, `Form`, `Input`, and `Button` components. No real authentication SHALL be implemented — submitting the login form SHALL navigate to the portal dashboard.

#### Scenario: Login page renders
- **WHEN** a user navigates to `/portal`
- **THEN** a login form with Email, Password fields, and a "Sign In" button SHALL be displayed

#### Scenario: Mock login navigates to dashboard
- **WHEN** a user fills in any email/password and clicks "Sign In"
- **THEN** the router SHALL navigate to `/portal/dashboard`

#### Scenario: Register page renders
- **WHEN** a user navigates to `/portal/register`
- **THEN** a registration form with Name, Email, Password, Confirm Password, and Phone SHALL be displayed

### Requirement: Portal dashboard scaffold
The `/portal/dashboard` page SHALL display a sidebar navigation (shadcn `Sheet` on mobile, static on desktop) with links to: My Reports, Prescriptions, Appointment History, Billing. Each section SHALL display a "Coming Soon" or mock empty state.

#### Scenario: Dashboard renders with sidebar
- **WHEN** a user navigates to `/portal/dashboard`
- **THEN** the sidebar with navigation links and the main content area SHALL be visible

#### Scenario: Portal sections show placeholder content
- **WHEN** a user clicks any portal section link (e.g., "My Reports")
- **THEN** the content area SHALL display mock data or a "No records found" empty state
