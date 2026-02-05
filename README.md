# WebdriverIO Mobile Automation Setup

This repository contains a complete WebdriverIO setup for mobile automation testing on Android devices using the API Demos app.

## ✅ Current Status

### Working Demo Test Suite 🎯
- **Status**: ✅ Fully functional and verified
- **Tests**: 3 passing tests (100% success rate)
- **Duration**: ~20 seconds
- **Features**: App launch, Alert Dialogs form filling, Basic UI interactions
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/demo.test.js`

### Sample Test Suite ⚠️
- **Status**: Partially working
- **Tests**: ~50% passing (navigation issues with UiAutomator2)
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/sample.test.js`

## 🚀 Quick Start

### BrowserStack Cloud Testing (Optional)

For cloud-based testing without local device setup:

#### 1. Create BrowserStack Account
- Sign up at [browserstack.com](https://www.browserstack.com/)
- Get your username and access key from the dashboard

#### 2. Configure Credentials
BrowserStack credentials are already configured in the WebDriverIO config files:
- `wdio.browserstack.mobile.conf.js` - Mobile testing configuration
- `wdio.browserstack.parallel.mobile.conf.js` - Parallel mobile testing

#### 3. Install Dependencies
```bash
npm install
```

#### 4. Run Tests on BrowserStack
```bash
# Web tests
npm run test:browserstack

# Mobile tests (upload APK first)
npm run test:browserstack:mobile
```

### 📚 BrowserStack Documentation
For comprehensive BrowserStack setup and configuration details, see:
- **[BROWSERSTACK_INTEGRATION_GUIDE.md](BROWSERSTACK_INTEGRATION_GUIDE.md)** - Complete BrowserStack integration guide with .env setup and execution examples

### Prerequisites

Before installing and starting Appium server, ensure you have the following prerequisites:

#### System Requirements
- **Node.js**: v14 or higher (v16+ recommended)
- **Java JDK**: v8 or higher (v11+ recommended for Android API 30+)
- **Python**: v2.7 or v3.4+ (for some Appium features)
- **Operating System**: Windows 10+, macOS 10.14+, or Linux

#### Android Development Environment
- **Android SDK**: Latest stable version
  - Platform-tools (includes ADB)
  - Build-tools (latest version)
  - At least one Android platform (API level 21+ recommended)
- **Android Emulator**: Android Studio AVD or command-line emulator
- **Physical Android Device** (optional but recommended for testing):
  - USB debugging enabled
  - USB drivers installed (if using Windows)
  - Developer options enabled

#### Network and Security
- **Firewall**: Allow connections on port 4723 (default Appium port)
- **Antivirus**: May need to whitelist Appium processes
- **USB Debugging**: Enabled on physical devices

#### Verification Commands
```bash
# Check Node.js
node --version
npm --version

# Check Java
java -version
javac -version

# Check Android SDK
adb version

# Check Python (optional)
python --version
```

#### Environment Variables (Required)
```bash
# Android SDK
ANDROID_HOME=C:\Users\YourUser\AppData\Local\Android\Sdk

# Java JDK
JAVA_HOME=C:\Program Files\Java\jdk-21

# Add to PATH
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools;%JAVA_HOME%\bin
```

#### Android SDK Components to Install
Using Android Studio SDK Manager or command line:
- **SDK Platforms**: Android API 30+ (recommended)
- **SDK Tools**: Android SDK Build-Tools, Android SDK Platform-Tools
- **SDK Tools (Obsolete)**: Android SDK Tools (if available)

### Required Packages

Install all required packages for WebdriverIO mobile testing:

```bash
# Install WebdriverIO CLI and core packages
npm install --save-dev @wdio/cli@^8.21.0
npm install --save-dev webdriverio@^8.21.0

# Install Appium packages
npm install --save-dev appium@^3.2.0
npm install --save-dev @wdio/appium-service@^8.21.0
npm install --save-dev appium-uiautomator2-driver@^6.8.0

# Install testing framework and assertion library
npm install --save-dev @wdio/mocha-framework@^8.21.0
npm install --save-dev chai@^6.2.2

# Install reporters (optional but recommended)
npm install --save-dev @wdio/spec-reporter@^8.21.0
npm install --save-dev @wdio/allure-reporter@^8.21.0

# Install local runner
npm install @wdio/local-runner@^9.23.3
```

#### Package Descriptions:
- **@wdio/cli**: WebdriverIO command line interface
- **webdriverio**: Core WebdriverIO framework
- **appium**: Appium automation server
- **@wdio/appium-service**: WebdriverIO service for Appium
- **appium-uiautomator2-driver**: Android UiAutomator2 driver for Appium
- **@wdio/mocha-framework**: Mocha testing framework integration
- **chai**: Assertion library for test validations
- **@wdio/spec-reporter**: Console test reporter
- **@wdio/allure-reporter**: Allure test reporting (optional)
- **@wdio/local-runner**: Local test runner for WebdriverIO

#### Quick Install (All at Once):
```bash
npm install
```
*Note: This installs all packages listed in package.json*

### Environment Setup

#### 1. Set Environment Variables (Required)
Add these to your system environment variables:

```bash
# Android SDK
ANDROID_HOME=C:\Users\YourUser\AppData\Local\Android\Sdk

# Java JDK (use the latest version you have installed)
JAVA_HOME=C:\Program Files\Java\jdk-21

# Add to PATH
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%JAVA_HOME%\bin
```

#### 2. Verify Setup
```bash
# Check Java
java -version

# Check Android tools
adb devices

# Should show your emulator: emulator-5554 device
```

#### 3. Start Android Emulator
```bash
# Start your Android emulator (API Demos app should be pre-installed)
emulator -avd Your_AVD_Name
```

#### 4. Start Appium Server
**Important**: Start Appium in a **separate terminal/command prompt** and keep it running:

```bash
# Open a new terminal/command prompt and run:
npx appium --address 127.0.0.1 --port 4723

# Keep this terminal open - Appium must stay running
```

You should see output like:
```
[Appium] Welcome to Appium v3.2.0
[Appium] Appium REST http interface listener started on http://127.0.0.1:4723
[Appium] Available drivers:
[Appium]   - uiautomator2@6.8.0 (automationName 'UiAutomator2')
```

### Appium Installation and Server Management

#### Installing Appium Server

Appium is already included in your package.json dependencies. If you need to install it globally:

```bash
# Install Appium globally (optional)
npm install -g appium

# Verify installation
appium --version
```

#### Installing Appium Drivers

For Android testing, you need the UiAutomator2 driver:

```bash
# Install UiAutomator2 driver (already in package.json)
npm install --save-dev appium-uiautomator2-driver

# Verify driver installation
appium driver list
```

You should see:
```
Available drivers:
- uiautomator2@6.8.0
```

#### Starting Appium Server

**Method 1: Using npx (Recommended)**
```bash
# Start Appium server with default settings
npx appium --address 127.0.0.1 --port 4723
```

**Method 2: Using npm script**
```bash
# Add to package.json scripts section:
"scripts": {
  "appium": "appium --address 127.0.0.1 --port 4723"
}

# Then run:
npm run appium
```

**Method 3: Global installation**
```bash
# If installed globally
appium --address 127.0.0.1 --port 4723
```

#### Appium Server Options

Common startup options:
```bash
# Basic server
npx appium --address 127.0.0.1 --port 4723

# With relaxed security (for development)
npx appium --address 127.0.0.1 --port 4723 --relaxed-security

# With custom log level
npx appium --address 127.0.0.1 --port 4723 --log-level info

# With session override (allows multiple sessions)
npx appium --address 127.0.0.1 --port 4723 --session-override

# With base path (useful for reverse proxy)
npx appium --address 127.0.0.1 --port 4723 --base-path /wd/hub
```

#### Verifying Appium Server Status

**Check if server is running:**
```bash
# Using curl
curl http://127.0.0.1:4723/status

# Using PowerShell
Invoke-WebRequest -Uri http://127.0.0.1:4723/status -Method GET
```

**Expected response:**
```json
{
  "value": {
    "ready": true,
    "message": "Appium server is running",
    "build": {
      "version": "3.2.0"
    }
  }
}
```

#### Troubleshooting Appium Server

**Common Issues:**

1. **Port already in use:**
```bash
# Find process using port 4723
netstat -ano | findstr :4723

# Kill process (replace PID)
taskkill /PID <PID> /F

# Or use different port
npx appium --port 4724
```

2. **Driver not found:**
```bash
# Reinstall driver
npm uninstall appium-uiautomator2-driver
npm install --save-dev appium-uiautomator2-driver

# Update driver
npx appium driver update uiautomator2
```

3. **Java/Android issues:**
```bash
# Verify Java
java -version

# Verify Android SDK
adb version

# Check emulator
adb devices
```

#### Appium Server Logs

Monitor server logs for debugging:
```
[Appium] Welcome to Appium v3.2.0
[Appium] Appium REST http interface listener started on http://127.0.0.1:4723
[Appium] Available drivers:
[Appium]   - uiautomator2@6.8.0 (automationName 'UiAutomator2')
[Appium] No drivers have been installed in 5.1s
```

### Running Tests

#### Demo Test Suite (Recommended)
```bash
npx wdio run wdio.conf.js --spec test/specs/demo.test.js
```

#### Element Inspection (For Debugging)
```bash
# Run element inspection utility
node inspect.js

# Or use Appium Inspector desktop app
npx appium-inspector
```

#### Run All Test Suites
```bash
npx wdio run wdio.conf.js --spec "test/specs/*.test.js"
```

#### Run Specific Test Suites
```bash
# Views tests
npx wdio run wdio.conf.js --spec test/specs/views.test.js

# Content tests
npx wdio run wdio.conf.js --spec test/specs/content.test.js

# Graphics tests
npx wdio run wdio.conf.js --spec test/specs/graphics.test.js

# Media tests
npx wdio run wdio.conf.js --spec test/specs/media.test.js

# Text tests
npx wdio run wdio.conf.js --spec test/specs/text.test.js

# Preference tests
npx wdio run wdio.conf.js --spec test/specs/preference.test.js

# OS tests
npx wdio run wdio.conf.js --spec test/specs/os.test.js
```

## 📱 Test Coverage

### Demo Test Suite ✅
- **Status**: ✅ Fully functional and verified
- **Tests**: 3 passing tests (100% success rate)
- **Duration**: ~20 seconds
- **Features**: App launch, Alert Dialogs form filling, Basic UI interactions
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/demo.test.js`

### Views Test Suite 🎨
- **Status**: ✅ Ready to run
- **Features**: Buttons, TextFields, Checkboxes, RadioButtons, Progress Bars, Date Widgets
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/views.test.js`

### Content Test Suite 📞
- **Status**: ✅ Ready to run
- **Features**: Content Providers (Contacts, People, Phones)
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/content.test.js`

### Graphics Test Suite 🎭
- **Status**: ✅ Ready to run
- **Features**: BitmapMesh, Vertices, OpenGL ES, Layers
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/graphics.test.js`

### Media Test Suite 🎵
- **Status**: ✅ Ready to run
- **Features**: AudioManager, MediaPlayer, VideoView, SoundPool
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/media.test.js`

### Text Test Suite 📝
- **Status**: ✅ Ready to run
- **Features**: LogTextBox, Marquee, Text Clock, Linkify
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/text.test.js`

### Preference Test Suite ⚙️
- **Status**: ✅ Ready to run
- **Features**: Default Values, Launching Preferences, Dependencies, Advanced Preferences
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/preference.test.js`

### OS Test Suite 🤖
- **Status**: ✅ Ready to run
- **Features**: Morse Code, Rotation Vector, Sensors, SMS Messaging
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/os.test.js`

### Sample Test Suite (Partial)
- **Status**: ⚠️ Partial success
- **Tests**: ~50% passing (navigation issues with UiAutomator2)
- **Command**: `npx wdio run wdio.conf.js --spec test/specs/sample.test.js`

## 🛠️ Configuration

### WebdriverIO Configuration (`wdio.conf.js`)
- **Framework**: Mocha
- **Platform**: Android
- **App**: API Demos (pre-installed on Android emulator)
- **Automation**: UiAutomator2
- **Connection**: Manual Appium server (127.0.0.1:4723)

### Key Settings
```javascript
{
  platformName: 'Android',
  platformVersion: '11.0', // Adjust to your emulator version
  deviceName: 'emulator-5554',
  appPackage: 'io.appium.android.apis',
  appActivity: 'io.appium.android.apis.ApiDemos',
  automationName: 'UiAutomator2'
}
```

## 🔧 Troubleshooting

### Common Issues

1. **UiAutomator2 Instrumentation Crashes**
   - This is common with Android emulators
   - Solution: Use simplified test suites, avoid complex navigation

2. **Element Not Found Errors**
   - App UI may vary between Android versions
   - Solution: Update XPath selectors or use different element locators

3. **Appium Server Connection Issues**
   - Ensure Appium server is running on port 4723
   - Check Android device/emulator is connected

4. **Environment Variables**
   - Verify `ANDROID_HOME` and `JAVA_HOME` are set correctly
   - Restart terminal/command prompt after setting variables

### Debug Mode
Run tests with verbose logging:
```bash
npm test -- --logLevel debug
```

## � Element Inspection with Appium Inspector

Appium Inspector is a powerful desktop GUI tool for inspecting mobile app elements, finding selectors, and debugging test automation scripts.

### Installing Appium Inspector

#### Option 1: Install via npm (Recommended)
```bash
# Install globally
npm install -g appium-inspector

# Verify installation
npx appium-inspector --version
```

#### Option 2: Download Desktop App
1. Visit the [Appium Inspector releases page](https://github.com/appium/appium-inspector/releases)
2. Download the latest version for your operating system
3. Install and run the application

### Setting Up Appium Inspector

#### Step 1: Start Appium Server
**Important**: Appium server must be running before starting the inspector.

```bash
# In a separate terminal/command prompt, start Appium server
npx appium --address 127.0.0.1 --port 4723
```

#### Step 2: Configure Desired Capabilities
Create a JSON configuration file or use the inspector interface to set capabilities:

```json
{
  "platformName": "Android",
  "platformVersion": "11.0",
  "deviceName": "emulator-5554",
  "app": "d:/wio/apps/ApiDemos-debug.apk",
  "automationName": "UiAutomator2",
  "newCommandTimeout": 300000,
  "appPackage": "io.appium.android.apis",
  "appActivity": "io.appium.android.apis.ApiDemos"
}
```

#### Step 3: Launch Appium Inspector

##### Using Desktop App:
1. Open the Appium Inspector application
2. Enter the following connection details:
   - **Remote Server**: `http://127.0.0.1:4723`
   - **Desired Capabilities**: Copy the JSON above
3. Click **Start Session**

##### Using Command Line:
```bash
# Create a capabilities file
echo '{
  "platformName": "Android",
  "platformVersion": "11.0",
  "deviceName": "emulator-5554",
  "app": "d:/wio/apps/ApiDemos-debug.apk",
  "automationName": "UiAutomator2",
  "newCommandTimeout": 300000
}' > inspector-capabilities.json

# Start inspector (if GUI version is available)
npx appium-inspector
```

### Inspecting Elements

#### Step 1: Connect to Your App
1. Ensure your Android emulator is running
2. Appium server is started on port 4723
3. Click **Start Session** in Appium Inspector
4. The app should launch on your emulator

#### Step 2: Navigate the App
- Use the **Screenshot** view to see the current app screen
- Click on elements in the screenshot to select them
- Use the **Refresh** button to update the view after app changes

#### Step 3: Examine Element Properties
When you select an element, the inspector shows:

- **Element Tree**: Hierarchical view of all elements
- **Selected Element**: Details of the currently selected element
- **Attributes**: All available properties (text, content-desc, resource-id, etc.)
- **Locator Strategies**: Suggested selectors for the element

#### Step 4: Find Reliable Selectors

##### XPath Selectors (Most Reliable):
```javascript
// By content-desc (recommended)
//android.widget.TextView[@content-desc="Views"]

// By text content
//android.widget.TextView[@text="Views"]

// By resource-id
//android.widget.Button[@resource-id="io.appium.android.apis:id/button"]

// By class and index
//android.widget.TextView[1]
```

##### Other Selector Types:
```javascript
// ID selector
'#button_id'

// Class name selector
'.android.widget.Button'

// Accessibility ID
'~Views'
```

### Advanced Inspection Techniques

#### 1. Finding Elements by Hierarchy
- Use the element tree to understand parent-child relationships
- Look for stable parent containers
- Avoid using fragile index-based selectors

#### 2. Testing Selectors
- Use the **Search** function in Appium Inspector
- Test your XPath selectors before using them in code
- Verify selectors work across different screen orientations

#### 3. Recording Interactions
- Use the **Recorder** feature to capture user interactions
- Generate test code snippets automatically
- Export recorded actions as WebdriverIO code

#### 4. Debugging Selector Issues
- Check if elements have unique identifiers
- Look for dynamic IDs that change between sessions
- Consider using multiple selector strategies as fallbacks

### Best Practices for Element Inspection

#### 1. Selector Priority (Most to Least Reliable):
1. **content-desc** (accessibility labels)
2. **resource-id** (unique identifiers)
3. **text** (visible text content)
4. **XPath with multiple attributes**
5. **Class name + index** (avoid when possible)

#### 2. Writing Robust Selectors:
```javascript
// ✅ Good: Uses content-desc
const viewsButton = await $('//android.widget.TextView[@content-desc="Views"]');

// ✅ Good: Uses resource-id
const submitButton = await $('#io.appium.android.apis:id/submit_button');

// ⚠️ Avoid: Fragile index-based
const firstButton = await $('.android.widget.Button[1]');

// ✅ Good: Multiple attributes for specificity
const specificElement = await $('//android.widget.EditText[@resource-id="username" and @text="Enter username"]');
```

#### 3. Handling Dynamic Elements:
```javascript
// Use partial matches for dynamic content
const dynamicButton = await $('//android.widget.Button[contains(@text, "Submit")]');

// Use parent-child relationships
const buttonInContainer = await $('//android.widget.LinearLayout[@resource-id="container"]//android.widget.Button');
```

#### 4. Cross-Platform Considerations:
- Prefer accessibility labels (content-desc) for better compatibility
- Test selectors on different Android versions
- Avoid device-specific assumptions

### Troubleshooting Element Inspection

#### Common Issues:

1. **"Element not found" errors**
   - Check if the app screen has changed
   - Verify the element is actually visible
   - Try scrolling to bring elements into view

2. **Selectors not working in tests**
   - Test selectors in Appium Inspector first
   - Check for timing issues (add waits)
   - Verify app state is consistent

3. **Inspector won't connect**
   - Ensure Appium server is running
   - Check emulator/device connection
   - Verify capabilities are correct

4. **Elements not visible in inspector**
   - Refresh the screenshot
   - Check if elements are behind other views
   - Try different screen orientations

#### Debug Commands:
```bash
# Check connected devices
adb devices

# Check Appium server status
curl http://127.0.0.1:4723/status

# Get current app page source
adb shell uiautomator dump
adb pull /sdcard/window_dump.xml
```

### Integration with WebdriverIO Tests

#### Using Inspector Findings in Tests:
```javascript
// After finding elements in Appium Inspector, use them in your tests
it('Should navigate to Views section', async () => {
  // Selector found using Appium Inspector
  const viewsButton = await $('//android.widget.TextView[@content-desc="Views"]');
  await viewsButton.waitForDisplayed({ timeout: 10000 });
  await viewsButton.click();
  
  console.log('✅ Navigated to Views section');
});
```

#### Creating Test Scripts from Inspector:
1. Use the **Recorder** to capture interactions
2. Export as WebdriverIO code
3. Clean up and add proper assertions
4. Add error handling and waits

### Alternative Inspection Methods

If Appium Inspector GUI is not available, you can use:

#### 1. Programmatic Inspection:
```javascript
// Create an inspection script (see inspect.js in this repo)
const elements = await driver.$$('//android.widget.TextView');
for (const element of elements) {
  const text = await element.getText();
  const contentDesc = await element.getAttribute('content-desc');
  console.log(`Text: "${text}", Content-Desc: "${contentDesc}"`);
}
```

#### 2. ADB Commands:
```bash
# Dump UI hierarchy
adb shell uiautomator dump /sdcard/window_dump.xml
adb pull /sdcard/window_dump.xml

# Get current activity
adb shell dumpsys activity activities | grep mFocusedActivity
```

#### 3. WebdriverIO Page Source:
```javascript
// Get XML page source
const pageSource = await driver.getPageSource();
console.log(pageSource);
```

### Next Steps

1. **Practice**: Inspect different screens in the API Demos app
2. **Experiment**: Try different selector strategies
3. **Document**: Keep notes on reliable selectors for your app
4. **Test**: Verify selectors work in your WebdriverIO tests
5. **Optimize**: Refine selectors for better performance and reliability

## 🎯 Best Practices

1. **Start Simple**: Begin with the demo test suite
2. **Manual Appium**: Don't use WebdriverIO's Appium service for Android
3. **Stable Navigation**: Avoid complex back/forward navigation
4. **Element Waiting**: Use explicit waits for element interactions
5. **Error Handling**: Implement try-catch blocks for fragile operations

## ✅ Verified Setup

This repository has been tested and verified to work with:
- **WebdriverIO**: v8.21.0
- **Appium**: v2.19.0 (manual server)
- **UiAutomator2**: v6.8.0
- **Android Emulator**: API level 30 (Android 11)
- **Node.js**: v18.x
- **Java**: JDK 11

### Expected Demo Test Output
When you run the demo test suite, you should see:
```
🚀 API Demos app launched successfully
✅ Main screen loaded correctly
📱 Testing Alert Dialogs - Text Entry
✅ Alert Dialogs test completed successfully
🎮 Testing basic UI interactions
✅ OK button clicked successfully
✅ Basic UI interactions test completed

3 passing (11s)
```

## 📈 Test Results Summary

### Demo Test Suite
- **Status**: ✅ Working and verified
- **Tests**: 3 passing (100% success rate)
- **Duration**: ~20 seconds
- **Features**: App launch, Alert Dialogs, Basic UI interactions
- **Stability**: High (no UiAutomator2 crashes)
- **Last Verified**: 2026-02-03

### Sample Test Suite
- **Status**: ⚠️ Partial success
- **Tests**: ~50% passing
- **Issues**: Navigation reliability with UiAutomator2
- **Stability**: Medium (some instrumentation crashes)

## 📚 Project Structure

```
├── apps/
│   └── ApiDemos-debug.apk    # API Demos Android app
├── test/
│   ├── specs/
│   │   ├── web/              # Web application test suites 🌐
│   │   │   ├── navigation.test.js
│   │   │   ├── user-management.test.js
│   │   │   ├── employee-management.test.js
│   │   │   ├── logout.test.js
│   │   │   └── form-validation.test.js
│   │   └── mobile/           # Mobile application test suites 📱
│   │       ├── demo.test.js      # Stable demo test suite ✅
│   │       ├── views.test.js     # Views/UI components test suite 🎨
│   │       ├── content.test.js   # Content providers test suite 📞
│   │       ├── graphics.test.js  # Graphics capabilities test suite 🎭
│   │       ├── media.test.js     # Media functionality test suite 🎵
│   │       ├── text.test.js      # Text input/display test suite 📝
│   │       ├── preference.test.js # Preferences test suite ⚙️
│   │       ├── os.test.js        # OS features test suite 🤖
│   │       └── sample.test.js    # Comprehensive test suite ⚠️
├── inspect.js                # Element inspection utility 🔍
├── wdio.conf.js              # Local WebdriverIO configuration
├── wdio.mobile.conf.js       # Local mobile WebdriverIO configuration
├── wdio.browserstack.conf.js # BrowserStack web testing configuration ☁️
├── wdio.browserstack.mobile.conf.js # BrowserStack mobile testing configuration ☁️
├── BROWSERSTACK_INTEGRATION_GUIDE.md # Complete BrowserStack setup guide 📖
├── WEB_TESTING_SETUP.md      # Web testing documentation
├── MOBILE_TESTING_SETUP.md   # Mobile testing documentation
├── package.json              # Dependencies and scripts
└── README.md                 # This documentation
```

## 🤝 Contributing

1. Test on different Android versions
2. Add new test scenarios
3. Improve element selectors
4. Document additional troubleshooting steps

## 📄 License

This project is for educational and testing purposes.