# Your Life in Weeks

An interactive, data-driven life visualization dashboard that presents your lifespan as a grid of weeks. This powerful tool provides perspective on the finite nature of human time within a 90-year life expectancy framework.

## Overview

**Your Life in Weeks** visualizes a complete human lifespan (90 years) as a grid of 4,680 individual weeks. Each square represents one week of life, color-coded to show:

- **Teal** - Weeks you've already lived
- **Red** - Your current week (with a distinctive glow effect)
- **Gray** - Future weeks remaining

DEMO: https://yeohcm.github.io/YourLifeInWeeks/

## Features

### Interactive Visualization
- **4,680 Week Grid**: Complete 90-year lifespan (90 years × 52 weeks)
- **Real-time Calculations**: Automatically updates based on your birth date
- **Hover Tooltips**: See detailed information for each week (week number, age, week of year)
- **Decade Grouping**: Optional visual separation by 10-year periods

### Statistics Dashboard
Four key metrics displayed at a glance:
- Years Old
- Total Weeks Lived
- Weeks Remaining (until age 90)
- Life Completion Percentage

### Age Breakdown
Detailed time metrics in multiple units:
- Years, Months, Days
- Total Days Lived
- Total Hours Lived

### Responsive Design
- Desktop-optimized layout (>1024px)
- Tablet-friendly (768px - 1024px)
- Mobile-compatible with horizontal scrolling (<768px)

### Accessibility
- WCAG AA compliant color contrast
- Keyboard navigation support
- Screen reader friendly with semantic HTML
- Focus indicators on all interactive elements
- Reduced motion support for user preferences

## Quick Start

### Installation

No installation required! Simply open `index.html` in any modern web browser.

```bash
# Clone or download the repository
cd YourLifeInWeeks

# Open in your default browser (example for different OS):
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Usage

1. **Open the Application**: Launch `index.html` in your web browser
2. **Enter Your Birth Date**: Use the date picker to select your date of birth
3. **View Your Life Grid**: The visualization updates automatically
4. **Explore Features**:
   - Hover over any week to see detailed information
   - Toggle "Show Year Groups" to see decade separators
   - Review your age breakdown in various time units

## File Structure

```
YourLifeInWeeks/
├── index.html                    # Main HTML structure
├── styles.css                    # All CSS styling
├── script.js                     # JavaScript functionality
├── README.md                     # This file
├── Your Life in Weeks - Functional Specification.md
└── .github/
    └── instructions/
        └── snyk_rules.instructions.md
```

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern grid layouts, custom properties, responsive design
- **Vanilla JavaScript**: No frameworks or external dependencies

### Browser Compatibility
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS Safari 12+, Chrome Android (latest)

### Performance Targets
- Page load: < 1 second
- Grid render: < 500ms
- Toggle response: < 100ms
- Hover response: < 50ms
- Memory usage: < 50MB

## Key Calculations

### Weeks Calculation
```
Weeks Lived = floor((Today - Birth Date) / 7 days)
Total Weeks = 90 × 52 = 4,680 weeks
Weeks Remaining = Total Weeks - Weeks Lived
Percentage Complete = (Weeks Lived / Total Weeks) × 100
```

### Age Breakdown
- Years, months, and days calculated from birth date
- Total days = Entire lifetime in days
- Total hours = Total days × 24

## Customization

### Changing Colors

Edit the CSS custom properties in `styles.css`:

```css
:root {
  --color-teal-500: #218D8D;    /* Weeks lived */
  --color-red-400: #FF5459;     /* Current week */
  --color-gray-200: #F5F5F5;    /* Future weeks */
  /* ... other colors */
}
```

### Adjusting Life Expectancy

Currently set to 90 years. To modify, update the calculation in `script.js`:

```javascript
const totalWeeks = 90 * 52; // Change 90 to desired years
```

## Known Limitations

1. **Life Expectancy**: Fixed at 90 years (not user-configurable)
2. **Weeks per Year**: Simplified to 52 weeks (actual: 52.14)
3. **No Persistence**: Birth date is not saved between sessions
4. **Timezone**: Calculations based on browser's local timezone
5. **Future Dates**: Allows birth dates in the future (edge case)

## Future Enhancements

Potential features for future versions:
- Print optimization for physical copies
- Export as PDF or PNG image
- Multiple timelines (compare with others)
- Milestone markers for significant life events
- Custom color themes and dark mode
- Configurable life expectancy
- Multi-language support
- Data persistence (localStorage)

## Contributing

This is a self-contained educational project. Feel free to fork and customize for your own use.

## Privacy

All calculations are performed locally in your browser. No data is sent to any server or stored anywhere. The application does not use cookies, localStorage, or any form of data persistence.

## License

This project is provided as-is for educational and personal use.

## Credits

Inspired by the "Your Life in Weeks" concept popularized by Tim Urban (Wait But Why).

## Support

For issues or questions, please refer to the [Functional Specification](Your%20Life%20in%20Weeks%20-%20Functional%20Specification.md) document.

---

**Built with:** HTML5, CSS3, Vanilla JavaScript
**Last Updated:** December 7, 2025
**Version:** 1.0
