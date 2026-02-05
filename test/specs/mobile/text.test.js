import { expect } from 'chai';

describe('API Demo Text Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to Text section', async () => {
    // Click on Text
    const textButton = await $('//android.widget.TextView[@content-desc="Text"]');
    await textButton.waitForDisplayed({ timeout: 10000 });
    await textButton.click();

    console.log('✅ Navigated to Text section');
  });

  it('Should test LogTextBox functionality', async () => {
    // Click on LogTextBox
    const logTextBoxButton = await $('//android.widget.TextView[@content-desc="LogTextBox"]');
    await logTextBoxButton.waitForDisplayed({ timeout: 10000 });
    await logTextBoxButton.click();

    // Test text input
    const editText = await $('//android.widget.EditText');
    await editText.waitForDisplayed({ timeout: 10000 });
    await editText.clearValue();
    await editText.setValue('Testing LogTextBox functionality');

    // Test add button
    const addButton = await $('//android.widget.Button[@content-desc="Add"]');
    await addButton.waitForDisplayed({ timeout: 10000 });
    await addButton.click();

    console.log('✅ LogTextBox functionality tested');
  });

  it('Should test Marquee functionality', async () => {
    // Navigate back and click on Marquee
    await browser.back();
    await browser.pause(1000);

    const marqueeButton = await $('//android.widget.TextView[@content-desc="Marquee"]');
    await marqueeButton.waitForDisplayed({ timeout: 10000 });
    await marqueeButton.click();

    // Test marquee text scrolling
    await browser.pause(3000); // Allow time for marquee animation

    console.log('✅ Marquee functionality tested');
  });

  it('Should test Text Clock functionality', async () => {
    // Navigate back and click on Text Clock
    await browser.back();
    await browser.pause(1000);

    const textClockButton = await $('//android.widget.TextView[@content-desc="Text Clock"]');
    await textClockButton.waitForDisplayed({ timeout: 10000 });
    await textClockButton.click();

    // Test text clock display
    const textClock = await $('//android.widget.TextClock');
    await textClock.waitForDisplayed({ timeout: 10000 });

    console.log('✅ Text Clock functionality tested');
  });

  it('Should test Linkify functionality', async () => {
    // Navigate back and click on Linkify
    await browser.back();
    await browser.pause(1000);

    const linkifyButton = await $('//android.widget.TextView[@content-desc="Linkify"]');
    await linkifyButton.waitForDisplayed({ timeout: 10000 });
    await linkifyButton.click();

    // Test linkify text
    const linkifiedText = await $('//android.widget.TextView[contains(@text, "http")]');
    await linkifiedText.waitForDisplayed({ timeout: 10000 });

    console.log('✅ Linkify functionality tested');
  });
});