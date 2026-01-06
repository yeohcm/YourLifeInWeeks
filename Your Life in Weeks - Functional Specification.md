<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# Your Life in Weeks - Functional Specification

## 1. Product Overview

**Your Life in Weeks** is an interactive, data-driven life visualization dashboard that presents a user's lifespan as a grid of weeks. It serves as a powerful tool for perspective-taking and motivation by visualizing the finite nature of human time within a 90-year life expectancy framework.

**Core Value Proposition:**

- Makes abstract time tangible through visual representation
- Motivates intentional living by putting mortality into perspective
- Provides granular understanding of life progression
- Enables reflection on time allocation and life priorities

***

## 2. Functional Requirements

### 2.1 Date of Birth Input \& Calculation

**Requirement ID:** FR-001

**User Story:** As a user, I want to enter my date of birth so that the application can calculate my current age and visualize my life progress.

**Acceptance Criteria:**

- Date input accepts valid dates in YYYY-MM-DD format
- Default value populated with Feb 28, 1984 for demo purposes
- Input validation rejects invalid dates
- Calculation updates automatically on date change OR via "Recalculate" button
- Application calculates age in years, months, days, and total days
- Application calculates total hours lived (totalDays × 24)
- Handles dates across full human lifespan (age 0-90 years)

**Implementation Notes:**

- Use HTML5 date input for accessibility
- Handle leap years correctly
- Account for timezone variations

***

### 2.2 Life Statistics Dashboard

**Requirement ID:** FR-002

**User Story:** As a user, I want to see key life statistics at a glance so that I understand my life progress instantly.

**Acceptance Criteria:**

- Display 4 primary stat cards:

1. **Years Old** - Current age in years (integer)
2. **Weeks Lived** - Total weeks lived since birth (integer)
3. **Weeks Remaining** - Weeks remaining until age 90 (integer)
4. **Complete** - Percentage of life lived (XX.X% format)
- Stats cards positioned prominently above visualization
- Values update in real-time when date of birth changes
- Cards display in responsive grid (auto-fit, minimum 200px width)
- Values formatted with thousands separator for large numbers

**Design Requirements:**

- White background with subtle shadow
- Large, bold numbers (2.5rem font size)
- Secondary label text in muted color
- Smooth animations on value change (optional enhancement)

***

### 2.3 Life Grid Visualization - Default View

**Requirement ID:** FR-003

**User Story:** As a user, I want to see my entire 90-year lifespan as a grid so that I can visualize how my life is distributed across time.

**Acceptance Criteria:**

- **Grid Structure:**
    - 90 rows (one per year, ages 0-89)
    - 52 columns (weeks per year)
    - 4,680 total weeks displayed (90 × 52)
    - Consistent 2px gap between weeks for visual separation
- **Visual Encoding:**
    - **Lived weeks:** Teal color (\#218D8D / var(--color-teal-500))
    - **Current week:** Red with glow effect (\#FF5459 / var(--color-red-400))
    - **Future weeks:** Light gray (\#F5F5F5 / var(--color-gray-200))
- **Hover Interactions:**
    - Week scales up 15% on hover
    - Brightness decreases on hover for visual feedback
    - Tooltip appears showing: "Week [number] (Age [year], Week [week_of_year] of year)"
    - Tooltip positioned above week element, centered
    - Tooltip disappears on mouse leave
- **Responsive Design:**
    - Grid maintains aspect ratio (square weeks)
    - Minimum week size: 12px
    - Grid container width: responsive, max 900px
    - Horizontal scroll on mobile/smaller screens

***

### 2.4 Axis Labels \& Navigation

**Requirement ID:** FR-004

**User Story:** As a user, I want to understand the grid structure at a glance through clear axis labels so that I can navigate my life visualization intuitively.

**Acceptance Criteria:**

- **Y-Axis (Age Labels):**
    - Left side shows age markers: 0, 10, 20, 30, 40, 50, 60, 70, 80, 90
    - Positioned to align with decade start rows
    - Small font (0.75rem), muted color
    - Labels spaced consistently using flexbox space-between
- **X-Axis (Week Markers):**
    - Top row shows week numbers: 0, 26, 52
    - Represents weeks within each year
    - Centered under corresponding week columns
    - Repeats for clarity across grid
    - Small font (0.65rem), muted color
- **Header Row:**
    - Separate visual element above grid
    - Same column structure as grid (52 columns)
    - Bordered bottom for visual separation

***

### 2.5 Decade Grouping Toggle Feature

**Requirement ID:** FR-005

**User Story:** As a user, I want to toggle decade separation on/off so that I can view my life in cohesive 10-year chunks when needed.

**Acceptance Criteria:**

- **Toggle Control:**
    - Checkbox input with custom styled toggle switch
    - Label: "Show Year Groups (by decade)"
    - Positioned below visualization title
    - Toggle defaults to OFF (unchecked)
- **Toggle Behavior - OFF (Default):**
    - Standard grid view with thin borders (1px)
    - No decade labels visible
    - Rows have minimal visual separation
    - Clean, minimal aesthetic
- **Toggle Behavior - ON:**
    - Decade separators appear (3px bottom border on decade-start rows)
    - Decade labels visible (0-9, 10-19, ... 80-89)
    - Decade labels positioned to left of grid at row start
    - Thicker spacing (8px margin) between decade blocks
    - More pronounced visual hierarchy
- **Visual Design:**
    - Smooth CSS transitions (0.3s) when toggling
    - Toggle switch uses teal color when checked
    - White slider background when unchecked
    - Smooth 20px slider movement
- **Performance:**
    - Toggle updates grid instantly (<100ms)
    - No page flicker during transition
    - Maintains scroll position

***

### 2.6 Age Breakdown Card

**Requirement ID:** FR-006

**User Story:** As a user, I want to see detailed age metrics beyond just "years old" so that I can reflect on my life progress in multiple time units.

**Acceptance Criteria:**

- Display 5 breakdown metrics in a responsive grid:

1. **Years** (integer)
2. **Months** (0-11)
3. **Days** (0-30)
4. **Total Days** (formatted with thousands separator)
5. **Total Hours** (formatted with thousands separator)
- Each metric in separate card with:
    - Teal value text (large, bold, 1.8rem)
    - Gray label text (small, 0.85rem, uppercase)
    - White background
    - Light gray border
    - Responsive grid (auto-fit, minimum 150px)
- Values update when date of birth changes
- Accurate calculation of days considering leap years
- Hours calculated as totalDays × 24

***

### 2.7 Legend \& Information Section

**Requirement ID:** FR-007

**User Story:** As a new user, I want visual indicators explaining what the colors mean so that I can interpret the grid correctly.

**Acceptance Criteria:**

- **Legend:**
    - 3 color indicators:
        - Teal square + "Weeks Lived"
        - Red square + "Current Week"
        - Gray square + "Future Weeks"
    - Horizontally centered below grid
    - Responsive wrapping on smaller screens
    - Small font (0.9rem)
- **Information Section:**
    - Positioned below visualization
    - Background: light teal (rgba(33, 128, 141, 0.05))
    - Left border: 4px teal
    - Contains explanatory text about visualization
    - Includes age breakdown card section
    - Padding and border-radius for visual separation

***

### 2.8 Responsive Design

**Requirement ID:** FR-008

**User Story:** As a mobile user, I want the dashboard to display correctly on my device so that I can view my life visualization anywhere.

**Acceptance Criteria:**

- **Desktop (>1024px):**
    - Full grid visible without scrolling
    - Stats cards in 4-column layout
    - Optimal viewing experience
- **Tablet (768px - 1024px):**
    - Controls stack to single column
    - Grid may require horizontal scroll
    - Age labels visible on left
    - Stats cards in 2-column layout
- **Mobile (<768px):**
    - Single column controls
    - Single column stats cards
    - Grid with horizontal scroll
    - Readable fonts and tap targets
    - Age labels remain visible
- **Grid Container:**
    - Max-width: 1400px
    - Centered with auto margins
    - Padding adjusts for viewport

***

### 2.9 Tooltip \& Hover States

**Requirement ID:** FR-009

**User Story:** As a user, I want detailed information about specific weeks when I hover over them so that I can understand what period of my life each square represents.

**Acceptance Criteria:**

- **Tooltip Display:**
    - Format: "Week [number] (Age [years], Week [week_in_year] of year)"
    - Example: "Week 2150 (Age 41, Week 26 of year)"
    - Positioned 40px above hovered week
    - Horizontally centered on week
    - Black background with white text
    - 6px border radius
    - Small font (0.85rem)
    - No-wrap (single line)
- **Tooltip Behavior:**
    - Appears on mouseenter
    - Disappears on mouseleave
    - Smooth fade transitions (0.2s)
    - Z-index: 10 (above grid)
    - Pointer-events: none (doesn't interfere with hover)
- **Week Hover Effect:**
    - Scale: 1.15x (15% larger)
    - Brightness: -10%
    - Smooth transition (0.2s)
    - Z-index: 5 (above sibling weeks)

***

### 2.10 Data Persistence (Future Enhancement)

**Requirement ID:** FR-010

**Priority:** LOW (Future)

**User Story:** As a returning user, I want my date of birth remembered so that I don't need to re-enter it each time.

**Acceptance Criteria:**

- Save date of birth to localStorage (client-side)
- Load date from localStorage on page load
- Allow user to clear stored data via settings option
- Handle localStorage unavailability gracefully
- Note: Currently NOT implemented per security constraints

***

## 3. Non-Functional Requirements

### 3.1 Performance

**Requirement ID:** NFR-001

- **Grid Rendering:** <500ms initial load
- **Toggle Switching:** <100ms visual update
- **Hover Response:** <50ms
- **Recalculation:** <200ms
- **Memory Usage:** <50MB for full visualization


### 3.2 Accessibility

**Requirement ID:** NFR-002

- **Color Contrast:** WCAG AA compliant (4.5:1 minimum)
- **Keyboard Navigation:** Tab through controls, Enter to submit
- **Screen Readers:** Semantic HTML, ARIA labels where needed
- **Focus Indicators:** Visible outline on all interactive elements
- **Touch Targets:** Minimum 44×44px on mobile


### 3.3 Browser Compatibility

**Requirement ID:** NFR-003

- **Chrome/Edge:** Latest 2 versions
- **Firefox:** Latest 2 versions
- **Safari:** Latest 2 versions
- **Mobile:** iOS Safari 12+, Chrome Android latest


### 3.4 Code Quality

**Requirement ID:** NFR-004

- **Single-file HTML:** All CSS and JS embedded
- **No external dependencies:** Uses vanilla JavaScript
- **No localStorage/SessionStorage:** Uses variables only
- **Clean, readable code:** Proper comments and structure

***

## 4. User Interface Specifications

### 4.1 Color Palette

| Element | Color | Hex | CSS Variable |
| :-- | :-- | :-- | :-- |
| Background | Cream | \#FCFCF9 | --color-cream-50 |
| Primary Text | Slate | \#134252 | --color-slate-900 |
| Secondary Text | Gray | \#626C71 | --color-slate-500 |
| Primary Action | Teal | \#218D8D | --color-teal-500 |
| Primary Hover | Teal Dark | \#1D7480 | --color-teal-600 |
| Accent | Teal Light | \#32B8C6 | --color-teal-300 |
| Neutral | Light Gray | \#F5F5F5 | --color-gray-200 |
| Alert | Red | \#FF5459 | --color-red-400 |

### 4.2 Typography

- **Font Family:** System stack (-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)
- **Base Size:** 14px
- **Headings:** 600-weight (semibold)
- **Body:** 400-weight (normal)
- **Line Height:** 1.6 (body), 1.2 (headings)


### 4.3 Spacing

- **Base unit:** 8px
- **Standard gaps:** 16px, 24px, 32px
- **Week grid gap:** 2-3px
- **Row gap:** 8-12px


### 4.4 Layout Grid

- **Container max-width:** 1400px
- **Columns:** 52 (for weeks)
- **Gap:** 2-3px (variable)
- **Age axis width:** 40px

***

## 5. Technical Implementation Notes

### 5.1 Calculation Method

```
Weeks Lived = floor((Today - DOB) / 7 days)
Current Week Index = Weeks Lived
Weeks Remaining = (90 × 52) - Weeks Lived
Percentage = (Weeks Lived / Total Weeks) × 100
```


### 5.2 Grid Structure

- **Row Count:** 90 (ages 0-89)
- **Column Count:** 52 (weeks per year)
- **Total Cells:** 4,680 weeks
- **Gap Size:** 2px (configurable)
- **Cell Size:** Responsive, minimum 12px


### 5.3 Decade Detection

```
Decade Index = floor(Year / 10)
Decade Label = "0-9", "10-19", ... "80-89"
Is Decade Start = (Year % 10 === 0)
```


***

## 6. Success Metrics

| Metric | Target | Measurement |
| :-- | :-- | :-- |
| Page Load Time | <1s | Performance API |
| Toggle Response | <100ms | Visual update time |
| User Engagement | High hover interaction | Analytics (future) |
| Mobile Usability | 95%+ | Mobile usability score |
| Accessibility Score | 95+ | Lighthouse audit |
| Calculation Accuracy | 100% | Unit test coverage |


***

## 7. Future Enhancements (Backlog)

1. **Print Optimization:** CSS for printing with proper formatting
2. **Data Export:** Download as PDF or PNG image
3. **Multiple Timelines:** Compare multiple people's lifespans
4. **Goal Setting:** Mark specific weeks with personal milestones
5. **Color Customization:** User-defined colors for different life phases
6. **Theme Support:** Dark mode theme option
7. **Lifespan Editor:** Allow custom life expectancy input
8. **Locale Support:** Multiple languages, date formats
9. **Time Travel:** "What if" scenarios with different DOBs
10. **Analytics Dashboard:** Track time spent in different life categories

***

## 8. Known Limitations

1. **Life Expectancy:** Fixed at 90 years (could be parameterized)
2. **Weeks Calculation:** Uses simplified 52 weeks/year (actual: 52.14)
3. **Storage:** No persistent data (future enhancement)
4. **Timezone:** Calculations based on browser timezone
5. **Future Dates:** Allows birth dates in future (edge case handling)

***

## 9. Glossary

| Term | Definition |
| :-- | :-- |
| **Decade** | 10-year period (0-9, 10-19, etc.) |
| **Week** | 7-day period; basic unit of visualization |
| **Toggle** | UI control to switch between two states |
| **Epoch** | Reference date for age calculation |
| **Aspect Ratio** | 1:1 for square week cells |
| **Z-index** | Layering order for overlapping elements |


***

**Document Version:** 1.0
**Last Updated:** December 6, 2025
**Status:** Active
**Owner:** Product Management Team

