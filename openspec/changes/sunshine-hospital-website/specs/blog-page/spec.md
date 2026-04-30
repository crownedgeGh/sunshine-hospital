## ADDED Requirements

### Requirement: Blog article listing page
The `/blog` page SHALL display all blog articles from `src/data/blog.js` as a grid of article preview cards. Each card SHALL show title, category badge, published date, brief excerpt, author name, and a "Read More" link. A category filter tab bar (shadcn `Tabs`) SHALL allow filtering by category.

#### Scenario: All articles display on load
- **WHEN** a user navigates to `/blog`
- **THEN** all blog articles SHALL be rendered as preview cards

#### Scenario: Category filter updates list
- **WHEN** a user clicks a category tab (e.g., "Cardiology")
- **THEN** only articles tagged with that category SHALL be displayed

#### Scenario: Article card navigates to detail
- **WHEN** a user clicks "Read More" on an article card
- **THEN** the router SHALL navigate to `/blog/<slug>`

### Requirement: Blog article detail page
The `/blog/<slug>` page SHALL render the full article content including title, category, author, published date, and the full article body text (rendered from a string or markdown-like structure).

#### Scenario: Article detail renders full content
- **WHEN** a user navigates to a valid blog article URL
- **THEN** the full article with title, author, date, and body SHALL be displayed

#### Scenario: Invalid article slug
- **WHEN** a user navigates to a non-existent blog slug
- **THEN** a "Article not found" message with a link back to `/blog` SHALL be displayed
