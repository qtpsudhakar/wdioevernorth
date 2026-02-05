import path from 'path';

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
    browserName: 'chrome'
    // platformName: 'Android',
    // 'appium:deviceName': 'emulator-5554',
    // 'appium:automationName': 'UiAutomator2',
    // 'appium:appPackage': 'io.appium.android.apis',
    // 'appium:appActivity': 'io.appium.android.apis.ApiDemos'
  }],

  // ===================
  // Test Configurations
  // ===================
  logLevel: 'info',
  bail: 0,
  // baseUrl: '',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  // hostname: '127.0.0.1',
  // port: 4723,

  // services: [
  //   ['appium', {
  //     command: 'appium'
  //   }]
  // ],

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
  }
};