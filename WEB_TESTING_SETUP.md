# Web Testing Setup Guide

This comprehensive guide explains how to set up, configure, write, and run web tests using WebDriverIO in this project.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Setup](#project-setup)
- [Configuration](#configuration)
- [Writing Tests](#writing-tests)
- [Running Tests](#running-tests)
- [Test Results & Reporting](#test-results--reporting)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### 1. Node.js and npm
- **Version Required**: Node.js 16+ and npm 7+
- **Installation**:
  1. Download from [nodejs.org](https://nodejs.org/)
  2. Run the installer
  3. Restart your terminal/command prompt
- **Verification**:
  ```bash
  node --version
  npm --version
  ```

### 2. Chrome Browser
- **Required**: Google Chrome browser must be installed
- **Version**: Latest stable version recommended
- **Installation**:
  1. Download from [google.com/chrome](https://www.google.com/chrome/)
  2. Install the browser
- **Verification**:
  ```bash
  # Open Chrome and check version in chrome://version
  chrome --version
  ```

### 3. Code Editor (Optional but Recommended)
- Visual Studio Code with WebDriverIO extensions
- Or any preferred code editor

## Installation

### Step 1: Clone or Download the Project
```bash
git clone <repository-url>
cd webdriverio-mobile-automation
```

### Step 2: Install Dependencies
```bash
npm install
```

This command installs all required packages:
- **WebDriverIO**: Main testing framework
- **ChromeDriver**: Automatically managed browser driver
- **Mocha**: Test framework
- **Allure Reporter**: Test reporting
- **Spec Reporter**: Console reporting
- **Chai**: Assertion library

### Step 3: Verify Installation
```bash
# Check WebDriverIO installation
npx wdio --version

# Check if ChromeDriver is available
npx chromedriver --version
```

## Project Setup

### Project Structure
```
webdriverio-mobile-automation/
├── test/
│   ├── specs/
│   │   ├── demotest.test.js    # Sample web test
│   │   └── *.test.js           # Other test files
├── wdio.conf.js                # WebDriverIO configuration
├── package.json                # Project dependencies
├── README.md                   # Project documentation
└── allure-results/             # Test reports (generated)
```

### Key Files Explanation
- **`wdio.conf.js`**: Main configuration file for web tests
- **`test/specs/`**: Directory containing test files
- **`package.json`**: Contains scripts and dependencies
- **`allure-results/`**: Generated test reports

## Configuration

### WebDriverIO Configuration (`wdio.conf.js`)

The main configuration file controls how tests run. Here's the current setup:

```javascript
const path = require('path');

exports.config = {
  // ====================
  // Runner Configuration
  // ====================
  runner: 'local',  // Runs tests locally

  // ============
  // Specs
  // ============
  specs: [
    './test/specs/demotest.test.js'  // Test files to run
  ],

  // ============
  // Capabilities
  // ============
  capabilities: [{
    browserName: 'chrome'  // Browser to use
  }],

  // ===================
  // Test Configurations
  // ===================
  logLevel: 'info',                    // Logging level
  bail: 0,                            // Continue on failures
  baseUrl: '',                        // Base URL for tests
  waitforTimeout: 10000,              // Element wait timeout
  connectionRetryTimeout: 120000,     // Connection retry timeout
  connectionRetryCount: 3,           // Retry attempts

  // Framework and reporters
  framework: 'mocha',                 // Test framework
  reporters: [
    'spec',                           // Console reporter
    ['allure', {                      // Allure HTML reports
      outputDir: 'allure-results'
    }]
  ],

  // Mocha specific options
  mochaOpts: {
    ui: 'bdd',                        // BDD interface
    timeout: 60000                    // Test timeout
  }
};
```

### Configuration Options Explained

#### Runner Types
- **`'local'`**: Runs tests on local machine (recommended for web)
- **`'browser'`**: Runs in browser environment (not used here)

#### Capabilities
```javascript
capabilities: [{
  browserName: 'chrome',           // Browser: chrome, firefox, safari, edge
  browserVersion: 'latest',        // Browser version
  'goog:chromeOptions': {          // Chrome specific options
    args: ['--headless']           // Run headless (no UI)
  }
}]
```

#### Common Chrome Options
```javascript
'goog:chromeOptions': {
  args: [
    '--headless',           // Run without UI
    '--disable-gpu',        // Disable GPU acceleration
    '--window-size=1920,1080', // Set window size
    '--no-sandbox',         // Disable sandbox (for CI)
    '--disable-dev-shm-usage' // Overcome limited resource problems
  ]
}
```

#### Timeouts and Retries
- **`waitforTimeout`**: How long to wait for elements (default: 10000ms)
- **`connectionRetryTimeout`**: How long to wait for WebDriver connection
- **`connectionRetryCount`**: Number of retry attempts
- **`mochaOpts.timeout`**: Maximum test execution time

## Writing Tests

### Basic Test Structure

Tests are written using Mocha's BDD syntax with WebDriverIO commands:

```javascript
import { expect } from 'chai';

describe('Web Application Tests', () => {
    it('should perform login', async () => {
        // Test steps go here
    });
});
```

### Sample Test File (`test/specs/demotest.test.js`)

```javascript
import { expect } from 'chai';

describe('Demo Web Test - OrangeHRM Login', () => {
    it('should login successfully', async () => {
        // Navigate to the application
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for page to load
        await browser.pause(2000);

        // Find and interact with username field
        const usernameField = await $('#txtUsername'); // CSS selector
        await usernameField.waitForDisplayed({ timeout: 5000 });
        await usernameField.setValue('Admin');

        // Find and interact with password field
        const passwordField = await $('#txtPassword');
        await passwordField.waitForDisplayed({ timeout: 5000 });
        await passwordField.setValue('admin123');

        // Click login button
        const loginButton = await $('#btnLogin');
        await loginButton.waitForClickable({ timeout: 5000 });
        await loginButton.click();

        // Verify login success
        const dashboard = await $('.head');
        await dashboard.waitForDisplayed({ timeout: 10000 });
        expect(await dashboard.isDisplayed()).to.be.true;

        console.log('✅ Login test passed!');
    });
});
```

### WebDriverIO Commands

#### Element Selection
```javascript
// CSS Selectors
const element = await $('#elementId');
const elements = await $$('.className');

// XPath Selectors
const element = await $('//input[@name="username"]');
const elements = await $$('//button[@type="submit"]');

// Text-based selection
const button = await $('button=Login');
const link = await $('a*=Click here');
```

#### Element Interactions
```javascript
// Click elements
await element.click();

// Set text values
await input.setValue('text here');
await input.addValue('more text'); // Append text

// Clear fields
await input.clearValue();

// Get element properties
const text = await element.getText();
const value = await element.getValue();
const isVisible = await element.isDisplayed();
const isEnabled = await element.isEnabled();
```

#### Waiting Commands
```javascript
// Wait for element to be displayed
await element.waitForDisplayed({ timeout: 5000 });

// Wait for element to be clickable
await element.waitForClickable({ timeout: 5000 });

// Wait for specific condition
await browser.waitUntil(
    async () => await element.isDisplayed(),
    { timeout: 5000, timeoutMsg: 'Element not displayed' }
);

// Pause execution
await browser.pause(2000); // Wait 2 seconds
```

#### Browser Commands
```javascript
// Navigate to URL
await browser.url('https://example.com');

// Get current URL
const currentUrl = await browser.getUrl();

// Navigate back/forward
await browser.back();
await browser.forward();

// Refresh page
await browser.refresh();

// Get page title
const title = await browser.getTitle();

// Take screenshot
await browser.saveScreenshot('screenshot.png');
```

#### Assertions with Chai
```javascript
import { expect } from 'chai';

// Element assertions
expect(await element.isDisplayed()).to.be.true;
expect(await element.getText()).to.equal('Expected Text');
expect(await element.getValue()).to.contain('partial text');

// Browser assertions
expect(await browser.getUrl()).to.include('dashboard');
expect(await browser.getTitle()).to.equal('Dashboard');

// Array assertions
const elements = await $$('.items');
expect(elements).to.have.lengthOf(5);
```

### Advanced Test Patterns

#### Page Object Model
```javascript
// pages/LoginPage.js
class LoginPage {
    get usernameField() { return $('#txtUsername'); }
    get passwordField() { return $('#txtPassword'); }
    get loginButton() { return $('#btnLogin'); }

    async login(username, password) {
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
        await this.loginButton.click();
    }

    async open() {
        await browser.url('https://opensource-demo.orangehrmlive.com/');
    }
}

export default new LoginPage();

// test/specs/login.test.js
import LoginPage from '../pages/LoginPage.js';

describe('Login Tests', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.open();
        await LoginPage.login('Admin', 'admin123');

        const dashboard = await $('.head');
        expect(await dashboard.isDisplayed()).to.be.true;
    });
});
```

#### Data-Driven Tests
```javascript
const testData = [
    { username: 'Admin', password: 'admin123', expected: true },
    { username: 'invalid', password: 'invalid', expected: false }
];

describe('Login Tests', () => {
    testData.forEach(({ username, password, expected }) => {
        it(`should login with ${username}/${password}`, async () => {
            await browser.url('https://opensource-demo.orangehrmlive.com/');

            await $('#txtUsername').setValue(username);
            await $('#txtPassword').setValue(password);
            await $('#btnLogin').click();

            if (expected) {
                const dashboard = await $('.head');
                expect(await dashboard.isDisplayed()).to.be.true;
            } else {
                const error = await $('.error-message');
                expect(await error.isDisplayed()).to.be.true;
            }
        });
    });
});
```

## Running Tests

### Basic Test Execution
```bash
# Run all web tests
npm test

# Run specific test file
npx wdio run wdio.conf.js --spec test/specs/demotest.test.js

# Run tests with specific browser
npx wdio run wdio.conf.js --capability browserName=firefox
```

### Test Execution Options

#### Run Specific Tests
```bash
# Run single test file
npx wdio run wdio.conf.js --spec test/specs/login.test.js

# Run multiple specific files
npx wdio run wdio.conf.js --spec test/specs/login.test.js --spec test/specs/dashboard.test.js

# Run tests matching pattern
npx wdio run wdio.conf.js --spec "test/specs/**/*.test.js"
```

#### Run with Different Browsers
```bash
# Chrome (default)
npm test

# Firefox
npx wdio run wdio.conf.js --capability browserName=firefox

# Microsoft Edge
npx wdio run wdio.conf.js --capability browserName=MicrosoftEdge

# Safari (macOS only)
npx wdio run wdio.conf.js --capability browserName=safari
```

#### Headless Mode
```javascript
// In wdio.conf.js, add to capabilities
capabilities: [{
  browserName: 'chrome',
  'goog:chromeOptions': {
    args: ['--headless', '--disable-gpu']
  }
}]
```

#### Parallel Execution
```javascript
// In wdio.conf.js
capabilities: [{
  browserName: 'chrome'
}, {
  browserName: 'firefox'
}],

// Set maxInstances for parallel execution
maxInstances: 2
```

### Debugging Tests

#### Debug Mode
```bash
# Run in debug mode (stops on debugger statements)
npx wdio run wdio.conf.js --debug

# Run with specific timeout
npx wdio run wdio.conf.js --debug --debugTimeout 300000
```

#### Verbose Logging
```bash
# Enable detailed logging
DEBUG=webdriverio:* npm test

# Log to file
npx wdio run wdio.conf.js > test.log 2>&1
```

## Test Results & Reporting

### Console Output
Tests provide real-time feedback:
```
Execution of 1 workers started at 2026-02-05T07:54:23.214Z

[chrome 144.0.7559.110 windows #0-0] Running: chrome (v144.0.7559.110) on windows
[chrome 144.0.7559.110 windows #0-0] Session ID: 711e0c6bbf9d808c080737dec3bec0fb
[chrome 144.0.7559.110 windows #0-0]
[chrome 144.0.7559.110 windows #0-0] » \test\specs\demotest.test.js
[chrome 144.0.7559.110 windows #0-0] Demo test webdriverio
[chrome 144.0.7559.110 windows #0-0]    ✓ login
[chrome 144.0.7559.110 windows #0-0]
[chrome 144.0.7559.110 windows #0-0] 1 passing (16.8s)
```

### Allure Reports
Generate and view HTML reports:
```bash
# Generate Allure report
npx allure generate allure-results --clean

# Open report in browser
npx allure open
```

### Screenshots on Failure
Add to `wdio.conf.js`:
```javascript
afterTest: async function(test, context, { error, result, duration, passed, retries }) {
    if (!passed) {
        await browser.takeScreenshot();
    }
}
```

## Troubleshooting

### Common Issues and Solutions

#### 1. Chrome Not Found
**Error**: `Chrome not found`
**Solution**:
- Ensure Chrome is installed
- Check Chrome is in PATH: `chrome --version`
- Update Chrome to latest version

#### 2. WebDriver Error
**Error**: `WebDriverError: Request failed`
**Solution**:
- Check internet connection
- Verify ChromeDriver compatibility
- Try updating WebDriverIO: `npm update`

#### 3. Element Not Found
**Error**: `Can't call click on element`
**Solution**:
- Add wait commands: `await element.waitForDisplayed()`
- Check selector accuracy
- Use browser developer tools to verify selectors

#### 4. Timeout Errors
**Error**: `Timeout of 60000ms exceeded`
**Solution**:
- Increase timeout in `wdio.conf.js`
- Add explicit waits
- Check page load performance

#### 5. Port Already in Use
**Error**: `Port 4444 already in use`
**Solution**:
- Kill existing ChromeDriver processes
- Use different port in capabilities
- Restart computer

### Performance Tips

#### Optimize Test Speed
```javascript
// Use efficient selectors
const element = await $('#id'); // Fastest
const element = await $('[data-testid="button"]'); // Good
const element = await $('//div[@class="button"]'); // Slower

// Avoid unnecessary waits
await element.click(); // Don't wait if not needed
await browser.pause(1000); // Avoid arbitrary pauses
```

#### Handle Dynamic Content
```javascript
// Wait for AJAX calls to complete
await browser.waitUntil(
    async () => await $('#loading').isDisplayed() === false,
    { timeout: 10000 }
);

// Handle animations
await browser.pause(500); // Brief pause for animations
```

### Environment-Specific Configuration

#### Development vs CI
```javascript
// wdio.conf.js
const isCI = process.env.CI;

capabilities: [{
  browserName: 'chrome',
  'goog:chromeOptions': {
    args: isCI ? ['--headless', '--no-sandbox'] : []
  }
}]
```

#### Cross-Browser Testing
```javascript
// Multiple browsers
capabilities: [
  {
    browserName: 'chrome'
  },
  {
    browserName: 'firefox'
  },
  {
    browserName: 'MicrosoftEdge'
  }
]
```

This comprehensive guide covers everything needed to set up, configure, write, and run web tests with WebDriverIO. Start with the basic setup and gradually explore advanced features as needed.
```