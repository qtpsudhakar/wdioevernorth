# BrowserStack Parallel Execution with WebdriverIO

## Overview

Parallel execution allows you to run multiple tests simultaneously
across different devices on BrowserStack, reducing total test execution
time.

WebdriverIO supports parallel execution by distributing test specs
across multiple capabilities and instances.

------------------------------------------------------------------------

## How Parallel Execution Works

Parallel execution is controlled by: 1. Multiple capabilities (devices)
2. `maxInstances` configuration 3. BrowserStack parallel session limits

Each capability launches a separate device session that runs
concurrently.

------------------------------------------------------------------------

## Step 1: Configure maxInstances

``` js
maxInstances: 3,
```

------------------------------------------------------------------------

## Step 2: Define Multiple Capabilities

``` js
capabilities: [
  {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': process.env.BROWSERSTACK_APP_ID,
    'appium:deviceName': 'Samsung Galaxy S22',
    'appium:platformVersion': '12.0',
    'bstack:options': {
      projectName: 'Mobile Tests',
      buildName: 'Parallel Build',
      sessionName: 'Galaxy S22 Execution'
    }
  },
  {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': process.env.BROWSERSTACK_APP_ID,
    'appium:deviceName': 'Google Pixel 7',
    'appium:platformVersion': '13.0',
    'bstack:options': {
      projectName: 'Mobile Tests',
      buildName: 'Parallel Build',
      sessionName: 'Pixel 7 Execution'
    }
  }
]
```

------------------------------------------------------------------------

## Step 3: Plan Limits

Parallel sessions depend on your BrowserStack plan. Extra sessions are
queued if limits are exceeded.

------------------------------------------------------------------------

## Step 4: Parallel Spec Execution

WebdriverIO distributes test specs automatically across sessions.

------------------------------------------------------------------------

## Running Tests

``` bash
npx wdio run wdio.conf.js
```

------------------------------------------------------------------------

## Summary

Parallel execution combines device-level and spec-level concurrency to
reduce execution time in CI/CD pipelines.
