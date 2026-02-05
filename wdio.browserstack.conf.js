import path from 'path';
// BrowserStack credentials (hardcoded)
const BROWSERSTACK_USERNAME = 'sudhakar_kvrqmx';
const BROWSERSTACK_ACCESS_KEY = 'bQe3thNAppptwp7AMaCm';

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
    // BrowserStack capabilities for web testing
    browserName: 'chrome',
    browserVersion: 'latest-1', // Use latest-1 instead of latest
    'bstack:options': {
      os: 'Windows',
      osVersion: '10', // Use Windows 10 instead of 11
      projectName: 'OrangeHRM Web Tests',
      buildName: 'WebDriverIO Build',
      sessionName: 'OrangeHRM Navigation Tests',
      local: false,
      userName: BROWSERSTACK_USERNAME,
      accessKey: BROWSERSTACK_ACCESS_KEY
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

  // Remove local services for BrowserStack
  // services: [],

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