# Mobile Application Testing Setup Guide

This comprehensive guide explains how to set up, develop, inspect, and execute mobile application tests using WebDriverIO and Appium in this project.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Setup](#project-setup)
- [Configuration](#configuration)
- [Writing Mobile Tests](#writing-mobile-tests)
- [Test Inspection & Debugging](#test-inspection--debugging)
- [Running Tests on Emulators](#running-tests-on-emulators)
- [Running Tests on Real Devices](#running-tests-on-real-devices)
- [BrowserStack Integration](#browserstack-integration)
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

### 2. Java Development Kit (JDK)
- **Version Required**: JDK 8 or 11 (required for Android development)
- **Installation**:
  1. Download from [oracle.com](https://www.oracle.com/java/technologies/javase-downloads.html)
  2. Run the installer
- **Environment Variables**:
  - Set `JAVA_HOME` to JDK installation path
  - Add `%JAVA_HOME%\bin` to PATH
- **Verification**:
  ```bash
  java -version
  javac -version
  ```

### 3. Android SDK
- **Installation**: Install Android Studio from [developer.android.com](https://developer.android.com/studio)
- **SDK Components**: Ensure these are installed via SDK Manager:
  - Android SDK Platform (API 29+ recommended)
  - Android SDK Build-tools
  - Android SDK Platform-tools
  - Android SDK Command-line Tools
- **Environment Variables**:
  - Set `ANDROID_HOME` to SDK path (usually `C:\Users\<username>\AppData\Local\Android\Sdk`)
  - Add `%ANDROID_HOME%\platform-tools` to PATH
  - Add `%ANDROID_HOME%\tools` to PATH
  - Add `%ANDROID_HOME%\tools\bin` to PATH
- **Verification**:
  ```bash
  adb version
  ```

### 4. Android Emulator or Physical Device
- **Emulator**: Create AVD through Android Studio AVD Manager
- **Physical Device**: Enable USB debugging in developer options
- **Verification**:
  ```bash
  adb devices
  ```

## Installation

### Step 1: Install Dependencies
```bash
npm install
```

This installs all required packages:
- **WebDriverIO**: Main testing framework
- **Appium Server**: Mobile automation server
- **Appium UiAutomator2 Driver**: Android automation driver
- **Mocha**: Test framework
- **Allure Reporter**: Test reporting
- **Spec Reporter**: Console reporting
- **Chai**: Assertion library

### Step 2: Verify Installation
```bash
# Check WebDriverIO installation
npx wdio --version

# Check Appium installation
npx appium --version

# Run Appium doctor for Android
npx appium-doctor --android
```

## Project Setup

### Project Structure
```
webdriverio-mobile-automation/
├── test/
│   ├── specs/
│   │   ├── demo.test.js        # Android API Demos test
│   │   └── *.test.js           # Other test files
├── wdio.mobile.conf.js         # Mobile testing configuration
├── package.json                # Project dependencies
├── README.md                   # Project documentation
├── allure-results/             # Test reports (generated)
└── apps/                       # APK files (optional)
```

### Key Files Explanation
- **`wdio.mobile.conf.js`**: Mobile-specific WebDriverIO configuration
- **`test/specs/`**: Directory containing mobile test files
- **`apps/`**: Directory for APK files (if testing custom apps)
- **`allure-results/`**: Generated test reports

## Configuration

### Mobile WebDriverIO Configuration (`wdio.mobile.conf.js`)

```javascript
const path = require('path');

exports.config = {
  // ====================
  // Runner Configuration
  // ====================
  runner: 'local',

  // ============
  // Specs
  // ============
  specs: [
    './test/specs/demo.test.js'
  ],

  // ============
  // Capabilities
  // ============
  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'emulator-5554',
    'appium:platformVersion': '11.0',
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'io.appium.android.apis', // Pre-installed app
    'appium:newCommandTimeout': 300,
    'appium:appWaitTimeout': 30000,
    'appium:deviceReadyTimeout': 30000,
    'appium:androidDeviceReadyTimeout': 30000
  }],

  // ===================
  // Test Configurations
  // ===================
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 45000,              // Longer timeout for mobile
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // Appium service configuration
  services: [
    ['appium', {
      command: 'appium',
      args: {
        address: '127.0.0.1',
        port: 4723,
        log: './appium.log'
      }
    }]
  ],

  // Framework and reporters
  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results'
    }]
  ],

  // Mocha specific options
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000  // Longer timeout for mobile tests
  },

  // Hooks
  beforeTest: async function (test, context) {
    console.log(`Starting test: ${test.title}`);
  },

  afterTest: async function (test, context, { error, result, duration, passed }) {
    if (!passed) {
      console.log(`Test failed: ${test.title}`);
      // Take screenshot on failure
      await browser.takeScreenshot();
    }
  }
};
```

### Configuration Options Explained

#### Mobile Capabilities
```javascript
capabilities: [{
  platformName: 'Android',           // iOS or Android
  'appium:deviceName': 'emulator-5554', // Device name from adb devices
  'appium:platformVersion': '11.0',     // Android/iOS version
  'appium:automationName': 'UiAutomator2', // UiAutomator2 for Android, XCUITest for iOS
  'appium:app': 'io.appium.android.apis', // App package name or APK path
  'appium:newCommandTimeout': 300,       // Command timeout in seconds
  'appium:appWaitTimeout': 30000,        // App launch timeout
  'appium:deviceReadyTimeout': 30000,    // Device ready timeout
  'appium:androidDeviceReadyTimeout': 30000 // Android specific timeout
}]
```

#### Appium Service Configuration
```javascript
services: [
  ['appium', {
    command: 'appium',
    args: {
      address: '127.0.0.1',    // Appium server address
      port: 4723,              // Appium server port
      log: './appium.log'      // Log file path
    }
  }]
]
```

## Writing Mobile Tests

### Basic Mobile Test Structure

```javascript
import { expect } from 'chai';

describe('Mobile App Tests - API Demos', () => {
    it('should launch app and verify main screen', async () => {
        console.log('🚀 API Demos app launched successfully');

        // Wait for app to load
        await browser.pause(2000);

        // Verify main screen elements
        const appButton = await $('//android.widget.TextView[@content-desc="App"]');
        expect(await appButton.isDisplayed()).to.be.true;

        console.log('✅ Main screen loaded correctly');
    });
});
```

### Mobile-Specific WebDriverIO Commands

#### Element Selection for Mobile
```javascript
// Android UI Automator selectors
const element = await $('//android.widget.TextView[@content-desc="App"]');
const button = await $('//android.widget.Button[@text="Click Me"]');

// iOS XCUITest selectors (for iOS testing)
const element = await $('//XCUIElementTypeButton[@name="Login"]');

// Resource ID selectors
const input = await $('//android.widget.EditText[@resource-id="com.example:id/username"]');

// Class-based selectors
const list = await $('//android.widget.ListView');

// Index-based selection
const firstItem = await $('//android.widget.TextView[1]');
```

#### Mobile Gestures and Interactions
```javascript
// Tap/Click
await element.touchAction('tap');

// Long press
await element.touchAction([
    { action: 'press', x: 100, y: 200 },
    { action: 'wait', ms: 1000 },
    { action: 'release' }
]);

// Swipe gestures
await browser.touchAction([
    { action: 'press', x: 500, y: 1000 },
    { action: 'wait', ms: 1000 },
    { action: 'moveTo', x: 500, y: 200 },
    { action: 'release' }
]);

// Scroll to element
await $('//android.widget.TextView[@text="Target Text"]').scrollIntoView();

// Swipe up/down/left/right
await browser.swipeUp();
await browser.swipeDown();
await browser.swipeLeft();
await browser.swipeRight();
```

#### Mobile-Specific Commands
```javascript
// Get device orientation
const orientation = await browser.getOrientation();

// Set orientation
await browser.setOrientation('LANDSCAPE');

// Get network connection type
const networkType = await browser.getNetworkConnection();

// Set network connection
await browser.setNetworkConnection(6); // WiFi only

// Press device keys
await browser.pressKeyCode(4); // Back button
await browser.pressKeyCode(82); // Menu button

// Get page source (XML)
const pageSource = await browser.getPageSource();

// Take screenshot
await browser.saveScreenshot('mobile_screenshot.png');
```

### Sample Mobile Test (`test/specs/demo.test.js`)

```javascript
import { expect } from 'chai';

describe('WebdriverIO Mobile Demo - API Demos App', () => {
    it('🎯 Should launch API Demos app successfully', async () => {
        console.log('🚀 API Demos app launched successfully');

        // Wait for app to load
        await browser.pause(2000);

        // Verify we're on the main screen
        const appButton = await $('//android.widget.TextView[@content-desc="App"]');
        expect(await appButton.isDisplayed()).to.be.true;

        console.log('✅ Main screen loaded correctly');
    });

    it('📝 Should test Alert Dialogs - Text Entry functionality', async () => {
        console.log('📱 Testing Alert Dialogs - Text Entry');

        // Navigate to App menu
        const appMenu = await $('//android.widget.TextView[@content-desc="App"]');
        await appMenu.waitForDisplayed({ timeout: 20000 });
        expect(await appMenu.isDisplayed()).to.be.true;
        await appMenu.click();

        // Navigate to Alert Dialogs
        const alertDialogsMenu = await $('//android.widget.TextView[@content-desc="Alert Dialogs"]');
        await alertDialogsMenu.waitForDisplayed({ timeout: 10000 });
        await alertDialogsMenu.click();

        // Click Text Entry dialog button
        const textEntryButton = await $('//android.widget.Button[@content-desc="Text Entry dialog"]');
        await textEntryButton.waitForDisplayed({ timeout: 5000 });
        await textEntryButton.click();

        // Enter text in dialog fields
        const usernameField = await $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]');
        await usernameField.waitForDisplayed({ timeout: 5000 });
        await usernameField.setValue('demo_user');

        const passwordField = await $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]');
        await passwordField.waitForDisplayed({ timeout: 5000 });
        await passwordField.setValue('demo_pass123');

        // Verify entered values
        expect(await usernameField.getText()).to.equal('demo_user');
        expect(await passwordField.getText()).to.equal('demo_pass123');

        // Click OK button
        const okButton = await $('//android.widget.Button[@text="OK"]');
        await okButton.click();

        console.log('✅ Alert Dialogs test completed successfully');
    });

    it('🔘 Should test basic UI element interactions', async () => {
        console.log('🎮 Testing basic UI interactions');

        // Navigate back to main screen if needed
        await browser.back();
        await browser.back();

        // Test button interaction
        const appButton = await $('//android.widget.TextView[@content-desc="App"]');
        await appButton.click();

        // Test scrolling
        const viewsMenu = await $('//android.widget.TextView[@content-desc="Views"]');
        await viewsMenu.scrollIntoView();
        await viewsMenu.click();

        // Test list interaction
        const listsMenu = await $('//android.widget.TextView[@content-desc="Lists"]');
        await listsMenu.click();

        console.log('✅ Basic UI interactions test completed');
    });
});
```

### Advanced Mobile Test Patterns

#### Page Object Model for Mobile
```javascript
// pages/ApiDemosPage.js
class ApiDemosPage {
    // Main screen elements
    get appMenu() { return $('//android.widget.TextView[@content-desc="App"]'); }
    get viewsMenu() { return $('//android.widget.TextView[@content-desc="Views"]'); }

    // Alert Dialogs page elements
    get alertDialogsMenu() { return $('//android.widget.TextView[@content-desc="Alert Dialogs"]'); }
    get textEntryButton() { return $('//android.widget.Button[@content-desc="Text Entry dialog"]'); }
    get usernameField() { return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]'); }
    get passwordField() { return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]'); }
    get okButton() { return $('//android.widget.Button[@text="OK"]'); }

    async openAppMenu() {
        await this.appMenu.waitForDisplayed();
        await this.appMenu.click();
    }

    async openAlertDialogs() {
        await this.alertDialogsMenu.waitForDisplayed();
        await this.alertDialogsMenu.click();
    }

    async fillTextEntryDialog(username, password) {
        await this.textEntryButton.click();
        await this.usernameField.waitForDisplayed();
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
        await this.okButton.click();
    }
}

export default new ApiDemosPage();

// test/specs/mobile-tests.test.js
import ApiDemosPage from '../pages/ApiDemosPage.js';

describe('Mobile App Tests with Page Objects', () => {
    it('should complete text entry workflow', async () => {
        await ApiDemosPage.openAppMenu();
        await ApiDemosPage.openAlertDialogs();
        await ApiDemosPage.fillTextEntryDialog('testuser', 'testpass');

        // Verify success
        const successMessage = await $('//android.widget.Toast');
        expect(await successMessage.isDisplayed()).to.be.true;
    });
});
```

## Test Inspection & Debugging

### Appium Inspector Setup

#### Installing Appium Inspector
```bash
# Install Appium Inspector
npm install -g appium-inspector
```

#### Starting Appium Inspector
```bash
# Start Appium Inspector
appium-inspector
```

#### Inspector Configuration
1. **Remote Host**: `127.0.0.1`
2. **Port**: `4723`
3. **Capabilities**:
   ```json
   {
     "platformName": "Android",
     "appium:deviceName": "emulator-5554",
     "appium:platformVersion": "11.0",
     "appium:automationName": "UiAutomator2",
     "appium:app": "io.appium.android.apis"
   }
   ```

#### Using Inspector for Test Development
1. Start emulator/device
2. Start Appium server
3. Launch Appium Inspector
4. Connect to session
5. Inspect elements and record actions
6. Copy selectors for test code

### Debugging Mobile Tests

#### Enable Verbose Logging
```bash
# Enable detailed WebDriverIO logging
DEBUG=webdriverio:* npm run test:android

# Enable Appium verbose logging
npx appium --log-level debug
```

#### Debug Mode
```javascript
// Add debugger statement in test
it('should debug mobile interaction', async () => {
    await browser.pause(2000); // Pause for inspection
    debugger; // Breakpoint
    const element = await $('//android.widget.Button');
    await element.click();
});
```

#### Inspect App State
```javascript
// Get current activity
const currentActivity = await browser.getCurrentActivity();

// Get page source (XML hierarchy)
const pageSource = await browser.getPageSource();
console.log(pageSource);

// Get network logs
const networkLogs = await browser.getLogs('performance');

// Take screenshot for debugging
await browser.saveScreenshot('debug_screenshot.png');
```

#### Device Logs
```bash
# View Android device logs
adb logcat

# Filter logs for specific app
adb logcat | grep "io.appium.android.apis"

# Save logs to file
adb logcat > device_logs.txt
```

## Running Tests on Emulators

### Android Emulator Setup

#### Creating an AVD
1. Open Android Studio
2. Go to **Tools → AVD Manager**
3. Click **Create Virtual Device**
4. Select device profile (e.g., Pixel 4)
5. Select system image (API level 29+ recommended)
6. Configure AVD settings:
   - RAM: 2048 MB minimum
   - Internal Storage: 4096 MB minimum
   - Enable hardware acceleration
7. Start emulator

#### Emulator Commands
```bash
# List available AVDs
emulator -list-avds

# Start specific emulator
emulator -avd Pixel_4_API_30

# Start emulator in background
emulator -avd Pixel_4_API_30 -no-window

# Check running devices
adb devices

# Get emulator details
adb -s emulator-5554 shell getprop
```

### Running Tests on Emulator
```bash
# Basic test run
npm run test:android

# Run with specific emulator
ANDROID_DEVICE_NAME=emulator-5554 npm run test:android

# Run in headless mode (no emulator window)
emulator -avd Pixel_4_API_30 -no-window &
npm run test:android
```

### Multiple Emulator Testing
```javascript
// wdio.conf.js for multiple emulators
capabilities: [
  {
    platformName: 'Android',
    'appium:deviceName': 'emulator-5554',
    'appium:platformVersion': '11.0',
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'io.appium.android.apis'
  },
  {
    platformName: 'Android',
    'appium:deviceName': 'emulator-5556',
    'appium:platformVersion': '10.0',
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'io.appium.android.apis'
  }
]
```

## Running Tests on Real Devices

### Physical Device Setup

#### Enable Developer Options
1. Go to **Settings → About Phone**
2. Tap **Build Number** 7 times until "You are now a developer" appears
3. Go back to **Settings → Developer Options**
4. Enable **USB Debugging**
5. Enable **Install via USB** (if needed)
6. Enable **USB Debugging (Security Settings)**

#### Connect Device
```bash
# Connect device via USB
# Allow USB debugging on device when prompted

# Verify connection
adb devices

# Get device information
adb -s <device-id> shell getprop ro.product.model
```

### Device-Specific Configuration
```javascript
capabilities: [{
  platformName: 'Android',
  'appium:deviceName': 'Samsung_Galaxy_S21',  // From adb devices
  'appium:platformVersion': '12.0',
  'appium:automationName': 'UiAutomator2',
  'appium:app': '/path/to/your/app.apk',  // For custom apps
  'appium:udid': 'R58N123ABCD',  // Device UDID
  'appium:noReset': true,  // Don't reset app state
  'appium:fullReset': false  // Don't uninstall app
}]
```

### Testing Custom Apps
```javascript
capabilities: [{
  platformName: 'Android',
  'appium:deviceName': 'emulator-5554',
  'appium:automationName': 'UiAutomator2',
  'appium:app': '/path/to/your/app.apk',
  'appium:appPackage': 'com.example.myapp',
  'appium:appActivity': 'com.example.myapp.MainActivity',
  'appium:appWaitTimeout': 30000,
  'appium:deviceReadyTimeout': 30000
}]
```

## BrowserStack Integration

### BrowserStack Setup

#### Account Setup
1. Sign up at [browserstack.com](https://www.browserstack.com/)
2. Get username and access key from account settings
3. Install BrowserStack CLI (optional):
   ```bash
   npm install -g browserstack-cypress-cli
   ```

#### Environment Variables
```bash
# Set BrowserStack credentials
export BROWSERSTACK_USERNAME="your_username"
export BROWSERSTACK_ACCESS_KEY="your_access_key"
```

### BrowserStack Configuration
```javascript
// wdio.browserstack.conf.js
const browserstack = require('browserstack-local');

exports.config = {
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,

  capabilities: [{
    // BrowserStack capabilities
    'bstack:options': {
      deviceName: 'Samsung Galaxy S22',
      platformVersion: '12.0',
      platformName: 'android',
      buildName: 'Mobile App Tests',
      projectName: 'WebDriverIO Mobile Demo',
      sessionName: 'API Demos Test',
      appiumVersion: '2.0.1'
    },

    // Appium capabilities
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'bs://<app-url>',  // Upload app to BrowserStack first
    'appium:newCommandTimeout': 300
  }],

  services: [
    ['browserstack', {
      browserstackLocal: true  // For local testing
    }]
  ],

  // BrowserStack reporting
  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results' }],
    ['browserstack', {}]
  ]
};
```

### Uploading App to BrowserStack
```bash
# Upload APK via REST API
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@/path/to/your/app.apk"

# Response will contain app URL like: bs://abc123def456
```

### Running Tests on BrowserStack
```bash
# Run BrowserStack tests
npx wdio run wdio.browserstack.conf.js

# Run with specific device
DEVICE="Samsung Galaxy S22" npx wdio run wdio.browserstack.conf.js
```

### BrowserStack Local Testing
For testing apps that need local server access:
```javascript
services: [
  ['browserstack', {
    browserstackLocal: true,
    browserstackLocalOptions: {
      localIdentifier: 'test_session'
    }
  }]
]
```

### BrowserStack Dashboard
- View test results at [automate.browserstack.com](https://automate.browserstack.com/)
- Access session videos, screenshots, and logs
- Debug failed tests with device logs
- Analyze performance metrics

## Test Results & Reporting

### Console Output
```
Execution of 1 workers started at 2026-02-05T07:55:50.353Z

[Android #0-0] Running: Android on emulator-5554
[Android #0-0] Session ID: 77892a1c-a8c7-41e0-84e3-032ffadee9e7
[Android #0-0] 🚀 API Demos app launched successfully
[Android #0-0] ✅ Main screen loaded correctly
[Android #0-0] 📱 Testing Alert Dialogs - Text Entry
[Android #0-0] ✅ Alert Dialogs test completed successfully
[Android #0-0] 🎮 Testing basic UI interactions
[Android #0-0] ✅ Basic UI interactions test completed
[Android #0-0] 3 passing (12.5s)
```

### Allure Reports
```bash
# Generate Allure report
npx allure generate allure-results --clean

# Open report in browser
npx allure open
```

### Screenshots on Failure
```javascript
// In wdio.mobile.conf.js
afterTest: async function(test, context, { error, result, duration, passed }) {
    if (!passed) {
        const screenshotPath = `screenshots/${test.title.replace(/\s+/g, '_')}_failed.png`;
        await browser.saveScreenshot(screenshotPath);
    }
}
```

### Device-Specific Reporting
```javascript
// Add device info to test context
beforeTest: async function(test, context) {
    const deviceInfo = await browser.capabilities;
    context.device = {
        name: deviceInfo.deviceName,
        platform: deviceInfo.platformName,
        version: deviceInfo.platformVersion
    };
}
```

## Troubleshooting

### Common Mobile Testing Issues

#### 1. Appium Server Issues
**Error**: `Unable to connect to Appium server`
**Solutions**:
- Ensure Appium is installed: `npx appium --version`
- Check port availability: `netstat -an | find "4723"`
- Kill existing Appium processes
- Run Appium doctor: `npx appium-doctor --android`

#### 2. Device Connection Issues
**Error**: `Device not found`
**Solutions**:
- Verify device connected: `adb devices`
- Restart ADB: `adb kill-server && adb start-server`
- Check USB debugging enabled
- Try different USB cable/port

#### 3. App Installation Issues
**Error**: `Failed to install app`
**Solutions**:
- Check APK file integrity
- Ensure sufficient device storage
- Clear device cache: `adb shell pm clear <package>`
- Reinstall app with force: `adb install -r app.apk`

#### 4. Element Not Found
**Error**: `Element not found`
**Solutions**:
- Use Appium Inspector to verify selectors
- Add explicit waits: `await element.waitForDisplayed({ timeout: 10000 })`
- Check for dynamic element IDs
- Use more stable selectors (content-desc, resource-id)

#### 5. Test Timeouts
**Error**: `Timeout of 60000ms exceeded`
**Solutions**:
- Increase timeouts in configuration
- Add proper wait strategies
- Check device performance
- Optimize test steps

#### 6. BrowserStack Issues
**Error**: `BrowserStack connection failed`
**Solutions**:
- Verify credentials and network
- Check app uploaded correctly
- Ensure device availability
- Review BrowserStack dashboard for errors

### Performance Optimization

#### Mobile Test Best Practices
```javascript
// Use efficient selectors
const element = await $('//android.widget.Button[@content-desc="Login"]'); // Good
const element = await $('//android.widget.Button[3]'); // Avoid

// Minimize app interactions
await element.click(); // Direct action
await browser.pause(1000); // Avoid unnecessary waits

// Use appropriate wait strategies
await element.waitForDisplayed({ timeout: 5000 }); // Specific wait
await browser.pause(3000); // Avoid generic pauses
```

#### Device-Specific Optimizations
```javascript
// Handle different screen sizes
const { width, height } = await browser.getWindowSize();
if (width < 1080) {
    // Small screen logic
}

// Handle orientation changes
await browser.setOrientation('LANDSCAPE');
// Test logic
await browser.setOrientation('PORTRAIT');
```

### Advanced Debugging

#### Network Inspection
```javascript
// Enable network logging
capabilities: [{
  // ... other capabilities
  'appium:enablePerformanceLogging': true
}]

// Get network logs
const logs = await browser.getLogs('performance');
```

#### Memory and Performance Monitoring
```javascript
// Get device memory info
const memInfo = await browser.execute('mobile: shell', {
    command: 'dumpsys',
    args: ['meminfo', 'com.example.app']
});

// Monitor CPU usage
const cpuInfo = await browser.execute('mobile: shell', {
    command: 'top',
    args: ['-n', '1']
});
```

This comprehensive guide covers everything needed for mobile application testing with WebDriverIO and Appium, including development, inspection, emulator execution, and BrowserStack integration.</content>
<parameter name="filePath">d:\wio\MOBILE_TESTING_SETUP.md