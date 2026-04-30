## ADDED Requirements

### Requirement: FAQ accordion listing
The `/faq` page SHALL display frequently asked questions grouped by category (Appointments, Treatments, Billing) using shadcn `Accordion`. Each question expands to reveal its answer on click.

#### Scenario: FAQ categories render
- **WHEN** a user navigates to `/faq`
- **THEN** three category sections (Appointments, Treatments, Billing) SHALL each contain at least 3 FAQ items

#### Scenario: Accordion expand and collapse
- **WHEN** a user clicks an FAQ question
- **THEN** the answer SHALL expand smoothly; clicking the same question again SHALL collapse it

#### Scenario: Only one item expanded at a time (single mode)
- **WHEN** a user opens one FAQ item and then clicks another
- **THEN** the first item SHALL collapse and the new item SHALL expand (shadcn Accordion `type="single"` with `collapsible`)
