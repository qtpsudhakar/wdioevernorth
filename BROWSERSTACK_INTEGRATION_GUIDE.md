# WebDriverIO BrowserStack Integration Guide

## 📋 Overview

This guide provides comprehensive instructions for running WebDriverIO tests on BrowserStack, a cloud-based testing platform that allows you to test your web and mobile applications across various browsers, devices, and operating systems.

## 🚀 Quick Start with Hardcoded Credentials

### Prerequisites Check
```bash
# 1. Verify your configuration files have credentials
node -e "const config = require('./wdio.browserstack.conf.js').config; console.log('Web config loaded:', !!config.capabilities[0]['bstack:options'].userName);"

# 2. Check mobile configuration
node -e "const config = require('./wdio.browserstack.mobile.conf.js').config; console.log('Mobile config loaded:', !!config.capabilities[0]['bstack:options'].userName);"
```

### Run Your First Tests
```bash
# Web testing on BrowserStack
npm run test:browserstack

# Mobile testing on BrowserStack
npm run test:browserstack:mobile

# Single test execution
npx wdio run wdio.browserstack.conf.js --spec test/specs/web/navigation.test.js
npx wdio run wdio.browserstack.mobile.conf.js --spec test/specs/mobile/demo.test.js
```

### Expected Output
```
🚀 Starting BrowserStack tests...
✅ BrowserStack tests completed
```

### Troubleshooting Quick Check
If tests fail, run this diagnostic:
```bash
# Check configuration syntax
node -c wdio.browserstack.conf.js && node -c wdio.browserstack.mobile.conf.js && echo "✅ Config files are valid"

# Verify hardcoded credentials
node -e "const webConfig = require('./wdio.browserstack.conf.js').config; const mobileConfig = require('./wdio.browserstack.mobile.conf.js').config; console.log('Credentials loaded:', !!webConfig.capabilities[0]['bstack:options'].userName && !!mobileConfig.capabilities[0]['bstack:options'].userName);"
```

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [BrowserStack Account Setup](#browserstack-account-setup)
- [Environment Configuration](#environment-configuration)
- [Web Testing Configuration](#web-testing-configuration)
- [Mobile Testing Configuration](#mobile-testing-configuration)
- [Running Tests](#running-tests)
- [Test Results and Reporting](#test-results-and-reporting)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)
- [Advanced Configuration](#advanced-configuration)

## Prerequisites

### System Requirements
- Node.js 14+ and npm
- WebDriverIO project setup
- Git (for version control)

### BrowserStack Requirements
- Active BrowserStack account
- Valid BrowserStack username and access key
- For mobile testing: APK/IPA file uploaded to BrowserStack

## BrowserStack Account Setup

### 1. Create Account
1. Visit [browserstack.com](https://www.browserstack.com/)
2. Click "Sign Up" and create your account
3. Choose your plan (includes free trial minutes)

### 2. Get Credentials
1. Log in to your BrowserStack account
2. Go to **Account** → **Settings** → **Access Key**
3. Copy your **Username** and **Access Key**

### 3. Upload Mobile App (For Mobile Testing)
1. Go to **App Live** or **App Automate** in BrowserStack
2. Click **Upload** and select your APK/IPA file
3. Wait for upload to complete
4. Copy the **App URL** (starts with `bs://`)

## Environment Configuration

### Current Configuration Status
BrowserStack credentials are hardcoded in the WebDriverIO configuration files for simplicity:

- **Mobile Testing**: `wdio.browserstack.mobile.conf.js`
- **Parallel Mobile Testing**: `wdio.browserstack.parallel.mobile.conf.js`
- **Web Testing**: `wdio.browserstack.conf.js` and `wdio.browserstack.parallel.conf.js`

### Credentials Location
```javascript
// Example from wdio.browserstack.mobile.conf.js
export const config = {
  user: 'sudhakar_kvrqmx',        // BrowserStack username
  key: 'bQe3thNAppptwp7AMaCm',    // BrowserStack access key
  // ... rest of config
}
```

### Verify Configuration
Your project is currently configured with:

- **Web Testing**: Chrome on Windows 10 (latest-1 version)
- **Mobile Testing**: Samsung Galaxy S22, Android 12.0, UiAutomator2
- **App**: ApiDemos app (uploaded to BrowserStack)
- **Project**: OrangeHRM Web & Mobile Tests
- **Build**: WebDriverIO Build / Mobile WebDriverIO Build

## Web Testing Configuration

### Configuration File: `wdio.browserstack.conf.js`

```javascript
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // ====================
  // Runner Configuration
  // ====================
  runner: 'local',

  // ============
  // Specs
  // ============
  specs: [
    './test/specs/web/**/*.test.js'
  ],

  // ============
  // Capabilities
  // ============
  capabilities: [{
    browserName: 'chrome',
    browserVersion: 'latest',
    'bstack:options': {
      os: 'Windows',
      osVersion: '11',
      projectName: 'OrangeHRM Web Tests',
      buildName: 'WebDriverIO Build',
      sessionName: 'OrangeHRM Navigation Tests',
      local: false,
      seleniumVersion: '4.0.0',
      userName: process.env.BROWSERSTACK_USERNAME,
      accessKey: process.env.BROWSERSTACK_ACCESS_KEY
    }
  }],

  // ===================
  // Test Configurations
  // ===================
  logLevel: 'info',
  bail: 0,
  baseUrl: 'https://opensource-demo.orangehrmlive.com',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // BrowserStack remote WebDriver URL
  hostname: 'hub.browserstack.com',
  port: 443,
  protocol: 'https',

  framework: 'mocha',

  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results'
    }]
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },

  // ===================
  // BrowserStack specific hooks
  // ===================
  onPrepare: function (config, capabilities) {
    console.log('🚀 Starting BrowserStack tests...');
  },

  onComplete: function (exitCode, config, capabilities, results) {
    console.log('✅ BrowserStack tests completed');
  },

  afterTest: function (test, context, { error, result, duration, passed, retries }) {
    if (error) {
      console.log(`❌ Test failed: ${test.title}`);
    } else {
      console.log(`✅ Test passed: ${test.title}`);
    }
  }
};
```

### Key Web Configuration Options

| Option | Description | Example |
|--------|-------------|---------|
| `browserName` | Browser to test on | `'chrome'`, `'firefox'`, `'safari'` |
| `browserVersion` | Browser version | `'latest'`, `'latest-1'`, `'121.0'` |
| `os` | Operating system | `'Windows'`, `'OS X'`, `'Android'` |
| `osVersion` | OS version | `'11'`, `'Monterey'`, `'12.0'` |
| `projectName` | Project identifier | `'My Web App Tests'` |
| `buildName` | Build identifier | `'Sprint 25'` |
| `sessionName` | Test session name | `'Login Tests'` |

## Mobile Testing Configuration

### Configuration File: `wdio.browserstack.mobile.conf.js`

```javascript
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // ====================
  // Runner Configuration
  // ====================
  runner: 'local',

  // ============
  // Specs
  // ============
  specs: [
    './test/specs/mobile/**/*.test.js'
  ],

  // ============
  // Capabilities
  // ============
  capabilities: [{
    platformName: 'Android',
    platformVersion: '12.0',
    deviceName: 'Samsung Galaxy S22',
    automationName: 'UiAutomator2',
    app: process.env.BROWSERSTACK_APP_URL || 'bs://2283793cfc282586b01d88bc6d824ed0411c4b16',
    'bstack:options': {
      projectName: 'OrangeHRM Mobile Tests',
      buildName: 'Mobile WebDriverIO Build',
      sessionName: 'ApiDemos App Tests',
      userName: process.env.BROWSERSTACK_USERNAME,
      accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
      appiumVersion: '2.0',
      realMobile: true,
      deviceOrientation: 'portrait'
    }
  }],

  // ===================
  // Test Configurations
  // ===================
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // BrowserStack remote WebDriver URL
  hostname: 'hub.browserstack.com',
  port: 443,
  protocol: 'https',

  framework: 'mocha',

  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results'
    }]
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 120000
  },

  // ===================
  // BrowserStack specific hooks
  // ===================
  onPrepare: function (config, capabilities) {
    console.log('📱 Starting BrowserStack mobile tests...');
  },

  onComplete: function (exitCode, config, capabilities, results) {
    console.log('✅ BrowserStack mobile tests completed');
  },

  afterTest: function (test, context, { error, result, duration, passed, retries }) {
    if (error) {
      console.log(`❌ Mobile test failed: ${test.title}`);
    } else {
      console.log(`✅ Mobile test passed: ${test.title}`);
    }
  }
};
```

### Key Mobile Configuration Options

| Option | Description | Example |
|--------|-------------|---------|
| `platformName` | Mobile platform | `'Android'`, `'iOS'` |
| `platformVersion` | OS version | `'12.0'`, `'16.0'` |
| `deviceName` | Device model | `'Samsung Galaxy S22'`, `'iPhone 14'` |
| `automationName` | Automation engine | `'UiAutomator2'`, `'XCUITest'` |
| `app` | App URL from BrowserStack | `'bs://your-app-id'` |
| `realMobile` | Use real devices | `true`, `false` |
| `deviceOrientation` | Screen orientation | `'portrait'`, `'landscape'` |

## Running Tests

### Environment Setup Verification
Before running tests, ensure your `.env` file is properly configured:

```bash
# Verify environment variables are loaded
node -e "require('dotenv').config(); console.log('✅ BrowserStack Config:'); console.log('Username:', process.env.BROWSERSTACK_USERNAME); console.log('Access Key:', process.env.BROWSERSTACK_ACCESS_KEY ? '****' + process.env.BROWSERSTACK_ACCESS_KEY.slice(-4) : 'Not set'); console.log('App URL:', process.env.BROWSERSTACK_APP_URL ? 'Set' : 'Not set');"
```

### Package.json Scripts
```json
{
  "scripts": {
    "test:browserstack": "wdio run wdio.browserstack.conf.js",
    "test:browserstack:mobile": "wdio run wdio.browserstack.mobile.conf.js"
  }
}
```

### Run Web Tests
```bash
# Run all web tests on BrowserStack (uses .env credentials)
npm run test:browserstack

# Run specific test file
npx wdio run wdio.browserstack.conf.js --spec test/specs/web/navigation.test.js

# Run multiple specific tests
npx wdio run wdio.browserstack.conf.js --spec test/specs/web/navigation.test.js --spec test/specs/web/user-management.test.js

# Run with custom session name
SESSION_NAME="Smoke Tests" npx wdio run wdio.browserstack.conf.js --spec test/specs/web/login.test.js
```

### Run Mobile Tests
```bash
# Run all mobile tests on BrowserStack (uses .env credentials and app URL)
npm run test:browserstack:mobile

# Run specific mobile test
npx wdio run wdio.browserstack.mobile.conf.js --spec test/specs/mobile/demo.test.js

# Run with custom device (override environment settings)
DEVICE_NAME="Google Pixel 7" npx wdio run wdio.browserstack.mobile.conf.js --spec test/specs/mobile/demo.test.js
```

### Dry Run (Validation Only)
```bash
# Validate web configuration without running tests
npx wdio run wdio.browserstack.conf.js --dry-run

# Validate mobile configuration without running tests
npx wdio run wdio.browserstack.mobile.conf.js --dry-run
```

### Environment Variable Override Examples
```bash
# Override BrowserStack credentials for specific run
BROWSERSTACK_USERNAME=new_username BROWSERSTACK_ACCESS_KEY=new_key npm run test:browserstack

# Use different app for mobile testing
BROWSERSTACK_APP_URL=bs://different-app-id npm run test:browserstack:mobile

# Custom build and project names
BUILD_NAME="Sprint-25-Release" PROJECT_NAME="OrangeHRM-v2.0" npm run test:browserstack
```

### Parallel Execution
```bash
# Run tests in parallel (limited by your BrowserStack plan)
npm run test:browserstack  # Will use maxWorkers from config

# Force single worker
npx wdio run wdio.browserstack.conf.js --maxInstances 1
```

## Test Results and Reporting

### BrowserStack Dashboard
- View test results at [automate.browserstack.com](https://automate.browserstack.com)
- Access session details, screenshots, and videos
- View network logs and console output

### Local Reports
- **Allure Reports**: Generated in `allure-results/` directory
- **Spec Reports**: Console output with test results
- **Screenshots**: Automatically captured on failures

### Generate Allure Report
```bash
# Install Allure CLI
npm install -g allure-commandline

# Generate and open report
allure generate allure-results --clean
allure open
```

## Troubleshooting

### Common Issues and Solutions

#### 1. Authentication Errors
**Error**: `Session not started or terminated`

**Solutions**:
- Verify `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY` are set
- Check credentials are correct in BrowserStack dashboard
- Ensure `.env` file exists and is properly formatted

#### 2. App Upload Issues (Mobile)
**Error**: `App not found` or `Invalid app URL`

**Solutions**:
- Verify app is uploaded to BrowserStack
- Check `BROWSERSTACK_APP_URL` in `.env` file
- Ensure app URL starts with `bs://`

#### 3. Timeout Errors
**Error**: `Connection timeout` or `Session timeout`

**Solutions**:
- Increase `connectionRetryTimeout` and `connectionRetryCount`
- Check network connectivity
- Verify BrowserStack service status

#### 4. Capability Errors
**Error**: `Invalid capability` or `Unsupported browser/device`

**Solutions**:
- Check BrowserStack documentation for supported capabilities
- Verify device/browser availability in your plan
- Update capability values to supported options

#### 5. Environment Variable Issues
**Error**: `process.env.BROWSERSTACK_USERNAME is undefined`

**Solutions**:
- Ensure `.env` file exists in project root
- Verify `dotenv.config()` is called at the top of config files
- Check file permissions and encoding

### Debug Commands
```bash
# Check environment variables
node -e "require('dotenv').config(); console.log(process.env);"

# Validate configuration syntax
node -c wdio.browserstack.conf.js

# Test BrowserStack connection
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" https://api.browserstack.com/automate/plan.json
```

## Best Practices

### 1. Test Organization
- Use descriptive test names and session names
- Group related tests in spec files
- Use tags for test categorization

### 2. Configuration Management
- Store credentials securely (never commit to version control)
- Use environment-specific configurations
- Document capability requirements

### 3. Resource Management
- Set appropriate timeouts for different test types
- Use parallel execution when possible
- Monitor BrowserStack usage and costs

### 4. Error Handling
- Implement proper error handling in tests
- Capture screenshots on failures
- Use retry mechanisms for flaky tests

### 5. CI/CD Integration
- Integrate with your CI pipeline
- Use build-specific naming for easy identification
- Set up automated reporting

## Advanced Configuration

### Parallel Testing
```javascript
capabilities: [
  {
    browserName: 'chrome',
    browserVersion: 'latest',
    'bstack:options': {
      // ... other options
    }
  },
  {
    browserName: 'firefox',
    browserVersion: 'latest',
    'bstack:options': {
      // ... other options
    }
  }
]
```

### Local Testing
```javascript
'bstack:options': {
  local: true,
  // Requires BrowserStack Local binary
  localIdentifier: 'test_session_123'
}
```

### Custom Capabilities
```javascript
'bstack:options': {
  // Custom BrowserStack options
  buildTag: 'regression',
  projectTag: 'web-app',
  testTag: 'smoke-tests',

  // Browser-specific options
  seleniumVersion: '4.8.0',
  chromeOptions: {
    args: ['--disable-web-security', '--disable-features=VizDisplayCompositor']
  }
}
```

### Network and Debug Options
```javascript
'bstack:options': {
  // Network configuration
  networkLogs: true,
  consoleLogs: true,

  // Debug options
  debug: true,
  video: true,
  seleniumLogs: true,

  // Performance monitoring
  networkProfile: '4g-lte-good'
}
```

## Support and Resources

### BrowserStack Resources
- [BrowserStack Documentation](https://www.browserstack.com/docs)
- [WebDriverIO Integration Guide](https://www.browserstack.com/docs/automate/selenium/getting-started/nodejs/webdriverio)
- [Capability Generator](https://www.browserstack.com/automate/capabilities)

### WebDriverIO Resources
- [WebDriverIO Documentation](https://webdriver.io/docs/gettingstarted)
- [Configuration Options](https://webdriver.io/docs/configuration)

### Community Support
- [BrowserStack Community](https://www.browserstack.com/support)
- [WebDriverIO Slack](https://webdriverio.slack.com)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/browserstack)

---

## 📞 Need Help?

If you encounter issues not covered in this guide:

1. Check the [troubleshooting section](#troubleshooting)
2. Review BrowserStack status page for service issues
3. Contact BrowserStack support with your session details
4. Check WebDriverIO GitHub issues for framework-specific problems

## 📝 Changelog

- **v1.0** - Initial BrowserStack integration guide
- Comprehensive setup instructions
- Web and mobile testing configurations
- Troubleshooting and best practices

---

*This guide is maintained for the WebDriverIO BrowserStack integration. Last updated: February 2026*</content>
<parameter name="filePath">D:\wio\BROWSERSTACK_INTEGRATION_GUIDE.md