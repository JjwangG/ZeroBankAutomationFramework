# Playwright Automation Project

# Project Overview
This project uses Playwright for UI automation testing the Zero Bank Web Application. 

# Project Structure
PlaywrightProject/
├── pages/              # Page Object classes
├── tests/              # Test files
├── data/               # Test data and constants
├── playwright.config.ts # Configuration
├── package.json        # Dependencies
└── README.txt          # Documentation

# What Each Folder Does
pages/ - Contains page classes with reusable actions and locators
tests/ - Contains test files (.spec.ts)
data/ - Stores test data like credentials and URLs
playwright.config.ts - Browser settings and test behavior

# How to Run Tests

# Run All Tests
npx playwright test

# Run Tests with Browser Visible
npx playwright test --headed

# Run a Specific Test
npx playwright test tests/example.spec.ts

# View Test Report
npx playwright show-report

# Configuration Changes
Edit playwright.config.ts to change settings:

Change browser or viewport:
use: {
    browserName: 'firefox',
    viewport: { width: 1920, height: 1080 },
}

Turn headless mode on/off:
headless: true | false

Set test retries:
retries: 2

Change reporter:
reporter: 'html'

Enable tracing on failure:
trace: 'on-first-retry'
