## ADDED Requirements

### Requirement: Health packages listing
The `/health-packages` page SHALL display all available health packages from `src/data/packages.js` as a grid of `PackageCard` components. Each card SHALL show the package name, included tests list, price, and a "Book Now" button.

#### Scenario: All packages display
- **WHEN** a user navigates to `/health-packages`
- **THEN** all packages (Full Body Checkup, Diabetes Package, Heart Checkup, and any others) SHALL be rendered as cards

#### Scenario: Package card shows included tests
- **WHEN** a PackageCard is rendered
- **THEN** the card SHALL display a bullet list or badge list of included tests

#### Scenario: Book Now links to appointment
- **WHEN** a user clicks "Book Now" on a package card
- **THEN** the router SHALL navigate to `/appointment` with the package name as a query param

### Requirement: Package pricing display
Each package card SHALL display the price in Indian Rupees (₹) formatted clearly. A "Most Popular" badge (shadcn `Badge`) SHALL be displayed on the recommended package.

#### Scenario: Price renders correctly
- **WHEN** a PackageCard is rendered
- **THEN** the price SHALL display in ₹ format (e.g., "₹2,499")

#### Scenario: Popular badge renders on highlighted package
- **WHEN** a package is marked as `popular: true` in the data
- **THEN** the card SHALL display a "Most Popular" badge using `bg-primary` styling
