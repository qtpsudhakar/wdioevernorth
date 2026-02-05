import { expect } from 'chai';

describe('API Demo OS Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to OS section', async () => {
    // Click on OS
    const osButton = await $('//android.widget.TextView[@content-desc="OS"]');
    await osButton.waitForDisplayed({ timeout: 10000 });
    await osButton.click();

    console.log('✅ Navigated to OS section');
  });

  it('Should test Morse Code functionality', async () => {
    // Click on Morse Code
    const morseCodeButton = await $('//android.widget.TextView[@content-desc="Morse Code"]');
    await morseCodeButton.waitForDisplayed({ timeout: 10000 });
    await morseCodeButton.click();

    // Test morse code input
    const editText = await $('//android.widget.EditText');
    await editText.waitForDisplayed({ timeout: 10000 });
    await editText.clearValue();
    await editText.setValue('HELLO');

    // Test vibrate button
    const vibrateButton = await $('//android.widget.Button[@content-desc="Vibrate"]');
    if (await vibrateButton.isDisplayed()) {
      await vibrateButton.click();
    }

    console.log('✅ Morse Code functionality tested');
  });

  it('Should test Rotation Vector functionality', async () => {
    // Navigate back and click on Rotation Vector
    await browser.back();
    await browser.pause(1000);

    const rotationVectorButton = await $('//android.widget.TextView[@content-desc="Rotation Vector"]');
    await rotationVectorButton.waitForDisplayed({ timeout: 10000 });
    await rotationVectorButton.click();

    // Test rotation vector sensor data
    await browser.pause(3000); // Allow time for sensor data to display

    console.log('✅ Rotation Vector functionality tested');
  });

  it('Should test Sensors functionality', async () => {
    // Navigate back and click on Sensors
    await browser.back();
    await browser.pause(1000);

    const sensorsButton = await $('//android.widget.TextView[@content-desc="Sensors"]');
    await sensorsButton.waitForDisplayed({ timeout: 10000 });
    await sensorsButton.click();

    // Test sensor data display
    await browser.pause(3000);

    console.log('✅ Sensors functionality tested');
  });

  it('Should test SMS Messaging functionality', async () => {
    // Navigate back and click on SMS Messaging
    await browser.back();
    await browser.pause(1000);

    const smsButton = await $('//android.widget.TextView[@content-desc="SMS Messaging"]');
    await smsButton.waitForDisplayed({ timeout: 10000 });
    await smsButton.click();

    // Test SMS functionality (may require permissions)
    const recipientField = await $('//android.widget.EditText[@content-desc="Recipient"]');
    if (await recipientField.isDisplayed()) {
      await recipientField.setValue('1234567890');
    }

    const messageField = await $('//android.widget.EditText[@content-desc="Message"]');
    if (await messageField.isDisplayed()) {
      await messageField.setValue('Test SMS from WebdriverIO');
    }

    console.log('✅ SMS Messaging functionality tested');
  });
});