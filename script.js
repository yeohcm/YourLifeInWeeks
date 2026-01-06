/* ===================================
   Global Variables
   =================================== */
let tooltipElement;
let currentHoveredWeek = null;
let currentTheme = 'light';

/* ===================================
   Core Calculation Functions
   =================================== */

/**
 * Calculate age breakdown from birth date
 * @param {string} birthDate - Date string in YYYY-MM-DD format
 * @returns {Object} Age data with years, months, days, totalDays, totalHours
 */
function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);

  // Calculate total days and hours
  const totalDays = Math.floor((today - birth) / (24 * 60 * 60 * 1000));
  const totalHours = totalDays * 24;

  // Calculate years
  const years = Math.floor((today - birth) / (365.25 * 24 * 60 * 60 * 1000));

  // Calculate remaining months and days
  let tempDate = new Date(birth);
  tempDate.setFullYear(birth.getFullYear() + years);

  let months = 0;
  while (tempDate < today) {
    tempDate.setMonth(tempDate.getMonth() + 1);
    if (tempDate <= today) {
      months++;
    }
  }

  // Reset to last valid month
  tempDate.setMonth(tempDate.getMonth() - 1);

  // Calculate remaining days
  const days = Math.floor((today - tempDate) / (24 * 60 * 60 * 1000));

  return { years, months, days, totalDays, totalHours };
}

/**
 * Calculate weeks lived and remaining
 * @param {string} birthDate - Date string in YYYY-MM-DD format
 * @returns {Object} Weeks data with weeksLived, weeksRemaining, percentComplete
 */
function calculateWeeks(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);

  const weeksLived = Math.floor((today - birth) / (7 * 24 * 60 * 60 * 1000));
  const totalWeeks = 90 * 52; // 4,680 weeks
  const weeksRemaining = totalWeeks - weeksLived;
  const percentComplete = ((weeksLived / totalWeeks) * 100).toFixed(1);

  return { weeksLived, weeksRemaining, percentComplete, totalWeeks };
}

/**
 * Get current week index
 * @param {string} birthDate - Date string in YYYY-MM-DD format
 * @returns {number} Current week index
 */
function getCurrentWeekIndex(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  return Math.floor((today - birth) / (7 * 24 * 60 * 60 * 1000));
}

/**
 * Validate birth date
 * @param {string} dateString - Date string to validate
 * @returns {Object} Validation result with valid flag and optional error message
 */
function validateBirthDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();

  // Check if valid date
  if (isNaN(date.getTime())) {
    return { valid: false, error: 'Invalid date format' };
  }

  // Check if future date
  if (date > today) {
    return { valid: false, error: 'Birth date cannot be in the future' };
  }

  // Check if unreasonably old (>120 years)
  const age = (today - date) / (365.25 * 24 * 60 * 60 * 1000);
  if (age > 120) {
    return { valid: false, error: 'Birth date seems unrealistic' };
  }

  return { valid: true };
}

/* ===================================
   Grid Rendering Functions
   =================================== */

/**
 * Render the life grid with 4,680 weeks
 * @param {string} birthDate - Date string in YYYY-MM-DD format
 */
function renderGrid(birthDate) {
  const gridContainer = document.getElementById('life-grid');

  // Preserve the decade toggle state
  const hasDecadeClass = gridContainer.classList.contains('show-decades');

  gridContainer.innerHTML = ''; // Clear existing

  // Restore decade class if it was enabled
  if (hasDecadeClass) {
    gridContainer.classList.add('show-decades');
  }

  const birth = new Date(birthDate);
  const today = new Date();

  const totalWeeks = 90 * 52; // 4,680 weeks

  // Track separator count for age label adjustment
  let separatorCount = 0;

  for (let weekIndex = 0; weekIndex < totalWeeks; weekIndex++) {
    const yearOfLife = Math.floor(weekIndex / 52);
    const weekOfYear = weekIndex % 52;

    // Insert decade separator BEFORE years 10, 20, 30, 40, 50, 60, 70, 80
    // ONLY if decade mode is currently enabled
    if (hasDecadeClass && weekOfYear === 0 && (yearOfLife === 10 || yearOfLife === 20 || yearOfLife === 30 ||
      yearOfLife === 40 || yearOfLife === 50 || yearOfLife === 60 ||
      yearOfLife === 70 || yearOfLife === 80)) {
      const separator = document.createElement('div');
      separator.className = 'decade-separator';
      separator.innerHTML = `<span>${yearOfLife} years</span>`;
      gridContainer.appendChild(separator);
      separatorCount++;
    }

    const weekCell = document.createElement('div');
    weekCell.className = 'week';

    // Calculate the date this week represents
    const weekDate = new Date(birth);
    weekDate.setFullYear(birth.getFullYear() + yearOfLife);
    weekDate.setDate(weekDate.getDate() + (weekOfYear * 7));

    // Determine week state based on whether this week's date has passed
    if (weekDate < today) {
      // Check if this is the current week (within the last 7 days)
      const nextWeekDate = new Date(weekDate);
      nextWeekDate.setDate(nextWeekDate.getDate() + 7);

      if (today >= weekDate && today < nextWeekDate) {
        weekCell.classList.add('current');
      } else {
        weekCell.classList.add('lived');
      }
    } else {
      weekCell.classList.add('future');
    }

    // Calculate age and week of year for tooltip
    const age = yearOfLife;
    const weekOfYearDisplay = weekOfYear + 1;

    weekCell.dataset.weekNumber = weekIndex;
    weekCell.dataset.age = age;
    weekCell.dataset.weekOfYear = weekOfYearDisplay;

    // Add hover listeners for tooltip
    weekCell.addEventListener('mouseenter', showTooltip);
    weekCell.addEventListener('mouseleave', hideTooltip);

    gridContainer.appendChild(weekCell);
  }

  // Update age label positions if decade mode is enabled
  if (hasDecadeClass) {
    updateAgeLabelPositions();
  }
}

/**
 * Update age label positions to account for decade separators
 */
function updateAgeLabelPositions() {
  const ageLabels = document.querySelectorAll('.age-label');
  const separatorHeight = 64; // 40px height + 24px margin (12px top + 12px bottom)
  const weekHeight = 13; // 12px + 1px gap

  // Age labels are at: 0, 10, 20, 30, 40, 50, 60, 70, 80, 90
  // Separators appear before: 10, 20, 30, 40, 50, 60, 70, 80
  const separatorsBefore = [0, 0, 1, 2, 3, 4, 5, 6, 7, 8];

  ageLabels.forEach((label, index) => {
    const decade = index * 10;
    const basePosition = decade * weekHeight;
    const separatorOffset = separatorsBefore[index] * separatorHeight;
    label.style.top = `${basePosition + separatorOffset}px`;
  });
}

/* ===================================
   Tooltip System
   =================================== */

/**
 * Create tooltip element
 */
function createTooltip() {
  tooltipElement = document.createElement('div');
  tooltipElement.className = 'tooltip';
  tooltipElement.style.display = 'none';
  document.body.appendChild(tooltipElement);
}

/**
 * Show enhanced tooltip on week hover with date range
 * @param {Event} event - Mouse event
 */
function showTooltip(event) {
  const weekCell = event.target;
  const weekNum = parseInt(weekCell.dataset.weekNumber);
  const age = weekCell.dataset.age;
  const weekOfYear = weekCell.dataset.weekOfYear;

  // Calculate date range for this week
  const dateInput = document.getElementById('birthdate-input');
  if (!dateInput.value) return;

  const birth = new Date(dateInput.value);
  const weekStartDate = new Date(birth);
  weekStartDate.setDate(weekStartDate.getDate() + (weekNum * 7));

  const weekEndDate = new Date(weekStartDate);
  weekEndDate.setDate(weekEndDate.getDate() + 6);

  const formatDate = (date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  // Enhanced tooltip content
  tooltipElement.innerHTML = `
    <div class="tooltip-week">Week ${weekNum}</div>
    <div class="tooltip-details">
      Age ${age}, Week ${weekOfYear} of year<br>
      ${formatDate(weekStartDate)} - ${formatDate(weekEndDate)}
    </div>
  `;

  const rect = weekCell.getBoundingClientRect();
  tooltipElement.style.left = `${rect.left + rect.width / 2}px`;
  tooltipElement.style.top = `${rect.top - 10}px`;
  tooltipElement.style.transform = 'translate(-50%, -100%)';
  tooltipElement.style.display = 'block';
  tooltipElement.style.opacity = '1';

  // Apply crosshair highlighting
  applyCrosshairHighlight(weekCell);
}

/**
 * Hide tooltip and remove crosshair
 */
function hideTooltip() {
  tooltipElement.style.display = 'none';
  tooltipElement.style.opacity = '0';
  removeCrosshairHighlight();
}

/**
 * Apply crosshair highlighting to row and column
 * @param {HTMLElement} weekCell - The hovered week cell
 */
function applyCrosshairHighlight(weekCell) {
  // Remove previous highlights
  removeCrosshairHighlight();

  currentHoveredWeek = weekCell;
  const weekIndex = parseInt(weekCell.dataset.weekNumber);
  const row = Math.floor(weekIndex / 52);
  const col = weekIndex % 52;

  const allWeeks = document.querySelectorAll('.week');

  allWeeks.forEach((week, index) => {
    const weekRow = Math.floor(index / 52);
    const weekCol = index % 52;

    if (weekRow === row) {
      week.classList.add('highlight-row');
    }
    if (weekCol === col) {
      week.classList.add('highlight-column');
    }
  });
}

/**
 * Remove crosshair highlighting
 */
function removeCrosshairHighlight() {
  const highlighted = document.querySelectorAll('.highlight-row, .highlight-column');
  highlighted.forEach(week => {
    week.classList.remove('highlight-row', 'highlight-column');
  });
  currentHoveredWeek = null;
}

/* ===================================
   Event Handlers
   =================================== */

/**
 * Handle decade toggle change
 * @param {Event} event - Change event
 */
function handleDecadeToggle(event) {
  const isChecked = event.target.checked;
  const gridContainer = document.getElementById('life-grid');

  if (isChecked) {
    gridContainer.classList.add('show-decades');
  } else {
    gridContainer.classList.remove('show-decades');
    // Reset age label positions to default
    resetAgeLabelPositions();
  }

  // Re-render the grid to add/remove separator elements
  const dateInput = document.getElementById('birthdate-input');
  if (dateInput.value) {
    renderGrid(dateInput.value);
  }
}

/**
 * Reset age label positions to default (without decade separators)
 */
function resetAgeLabelPositions() {
  const ageLabels = document.querySelectorAll('.age-label');
  const weekHeight = 13; // 12px + 1px gap

  ageLabels.forEach((label, index) => {
    const decade = index * 10;
    const basePosition = decade * weekHeight;
    label.style.top = `${basePosition}px`;
  });
}

/**
 * Handle date input change
 * @param {Event} event - Change event
 */
function handleDateChange(event) {
  const birthDate = event.target.value;

  if (!birthDate) return;

  // Validate birth date
  const validation = validateBirthDate(birthDate);
  if (!validation.valid) {
    alert(validation.error);
    return;
  }

  updateApplication(birthDate);
}

/* ===================================
   Update Functions
   =================================== */

/**
 * Update all application components with new birth date
 * @param {string} birthDate - Date string in YYYY-MM-DD format
 */
function updateApplication(birthDate) {
  // Recalculate all values
  const ageData = calculateAge(birthDate);
  const weeksData = calculateWeeks(birthDate);

  // Update stat cards
  updateStatCards(ageData, weeksData);

  // Update age breakdown
  updateAgeBreakdown(ageData);

  // Re-render grid
  renderGrid(birthDate);
}

/**
 * Update statistics cards
 * @param {Object} ageData - Age calculation data
 * @param {Object} weeksData - Weeks calculation data
 */
function updateStatCards(ageData, weeksData) {
  document.getElementById('years-old').textContent = ageData.years;
  document.getElementById('weeks-lived').textContent = weeksData.weeksLived.toLocaleString();
  document.getElementById('weeks-remaining').textContent = weeksData.weeksRemaining.toLocaleString();
  document.getElementById('percent-complete').textContent = `${weeksData.percentComplete}%`;

  // Update progress bar
  updateProgressBar(weeksData.percentComplete);
}

/**
 * Update the visual progress bar
 * @param {number} percentage - Completion percentage
 */
function updateProgressBar(percentage) {
  const progressBar = document.getElementById('life-progress-bar');
  const progressLabel = document.getElementById('life-progress-label');

  if (progressBar && progressLabel) {
    progressBar.style.width = `${percentage}%`;
    progressLabel.textContent = `${percentage}% Complete`;
  }
}

/**
 * Update age breakdown section
 * @param {Object} ageData - Age calculation data
 */
function updateAgeBreakdown(ageData) {
  document.getElementById('breakdown-years').textContent = ageData.years;
  document.getElementById('breakdown-months').textContent = ageData.months;
  document.getElementById('breakdown-days').textContent = ageData.days;
  document.getElementById('breakdown-total-days').textContent = ageData.totalDays.toLocaleString();
  document.getElementById('breakdown-total-hours').textContent = ageData.totalHours.toLocaleString();
}

/* ===================================
   Initialization
   =================================== */

/**
 * Initialize application on DOM ready
 */
document.addEventListener('DOMContentLoaded', function () {
  // Create tooltip element
  createTooltip();

  // Initialize theme
  initializeTheme();

  // Set default birth date
  const dateInput = document.getElementById('birthdate-input');
  dateInput.value = '1984-02-28';

  // Initial render with default date
  updateApplication('1984-02-28');

  // Attach event listeners
  dateInput.addEventListener('change', handleDateChange);

  const toggleCheckbox = document.getElementById('decade-toggle');
  toggleCheckbox.addEventListener('change', handleDecadeToggle);

  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', toggleTheme);
});

/* ===================================
   Theme Management
   =================================== */

/**
 * Initialize theme from localStorage or system preference
 */
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(currentTheme);
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(currentTheme);
  localStorage.setItem('theme', currentTheme);
}

/**
 * Apply theme to document
 * @param {string} theme - 'light' or 'dark'
 */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}
