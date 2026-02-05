import path from 'path';
// BrowserStack credentials (hardcoded)
const BROWSERSTACK_USERNAME = 'sudhakar_kvrqmx';
const BROWSERSTACK_ACCESS_KEY = 'bQe3thNAppptwp7AMaCm';
const BROWSERSTACK_APP_URL = 'bs://2283793cfc282586b01d88bc6d824ed0411c4b16';

export const config = {
  // ====================
  // Runner Configuration
  // ====================
  runner: 'local',
// ADD THIS
  user: "sudhakar_kvrqmx",
  key: "bQe3thNAppptwp7AMaCm",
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

  // Appium capabilities
  'appium:automationName': 'UiAutomator2',
  'appium:app': BROWSERSTACK_APP_URL,
  'appium:deviceName': 'Samsung Galaxy S22',
  'appium:platformVersion': '12.0',

  // BrowserStack options
  'bstack:options': {
    projectName: 'OrangeHRM Mobile Tests',
    buildName: 'Mobile WebDriverIO Build',
    sessionName: 'ApiDemos App Tests',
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
  path: '/wd/hub',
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
    timeout: 120000 // Longer timeout for mobile tests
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