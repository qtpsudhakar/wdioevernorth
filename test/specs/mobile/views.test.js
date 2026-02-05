import { expect } from 'chai';

describe('API Demo Views Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to Views section', async () => {
    // Click on Views directly from main screen
    const viewsButton = await $('//android.widget.TextView[@content-desc="Views"]');
    await viewsButton.waitForDisplayed({ timeout: 10000 });
    await viewsButton.click();

    console.log('✅ Navigated to Views section');
  });

  it('Should test Buttons functionality', async () => {
    // Click on Buttons
    const buttonsButton = await $('//android.widget.TextView[@content-desc="Buttons"]');
    await buttonsButton.waitForDisplayed({ timeout: 10000 });
    await buttonsButton.click();

    // Test different button types
    const normalButton = await $('//android.widget.Button[@content-desc="Normal Button"]');
    await normalButton.waitForDisplayed({ timeout: 10000 });
    await normalButton.click();

    const smallButton = await $('//android.widget.Button[@content-desc="Small Button"]');
    await smallButton.waitForDisplayed({ timeout: 10000 });
    await smallButton.click();

    console.log('✅ Buttons functionality tested');
  });

  it('Should test TextFields functionality', async () => {
    // Navigate back and go to TextFields
    await browser.back();
    await browser.pause(1000);

    const textFieldsButton = await $('//android.widget.TextView[@content-desc="TextFields"]');
    await textFieldsButton.waitForDisplayed({ timeout: 10000 });
    await textFieldsButton.click();

    // Test text input
    const editText = await $('//android.widget.EditText');
    await editText.waitForDisplayed({ timeout: 10000 });
    await editText.clearValue();
    await editText.setValue('Hello WebdriverIO!');

    const textValue = await editText.getText();
    expect(textValue).to.equal('Hello WebdriverIO!');

    console.log('✅ TextFields functionality tested');
  });

  it('Should test Checkboxes and RadioButtons', async () => {
    // Navigate back and go to Controls
    await browser.back();
    await browser.pause(1000);

    const controlsButton = await $('//android.widget.TextView[@content-desc="Controls"]');
    await controlsButton.waitForDisplayed({ timeout: 10000 });
    await controlsButton.click();

    // Test checkbox
    const checkBox = await $('//android.widget.CheckBox');
    await checkBox.waitForDisplayed({ timeout: 10000 });
    await checkBox.click();

    // Test radio buttons
    const radioButton1 = await $('//android.widget.RadioButton[@text="RadioButton 1"]');
    await radioButton1.waitForDisplayed({ timeout: 10000 });
    await radioButton1.click();

    const radioButton2 = await $('//android.widget.RadioButton[@text="RadioButton 2"]');
    await radioButton2.click();

    console.log('✅ Checkboxes and RadioButtons tested');
  });

  it('Should test Progress Bar functionality', async () => {
    // Navigate back and go to Progress Bar
    await browser.back();
    await browser.pause(1000);

    const progressBarButton = await $('//android.widget.TextView[@content-desc="Progress Bar"]');
    await progressBarButton.waitForDisplayed({ timeout: 10000 });
    await progressBarButton.click();

    // Test progress bar visibility
    const progressBar = await $('//android.widget.ProgressBar');
    await progressBar.waitForDisplayed({ timeout: 10000 });

    console.log('✅ Progress Bar functionality tested');
  });

  it('Should test Date Widgets', async () => {
    // Navigate back and go to Date Widgets
    await browser.back();
    await browser.pause(1000);

    const dateWidgetsButton = await $('//android.widget.TextView[@content-desc="Date Widgets"]');
    await dateWidgetsButton.waitForDisplayed({ timeout: 10000 });
    await dateWidgetsButton.click();

    // Test date picker
    const datePicker = await $('//android.widget.TextView[@content-desc="1. Dialog"]');
    await datePicker.waitForDisplayed({ timeout: 10000 });
    await datePicker.click();

    // Close the dialog
    const okButton = await $('//android.widget.Button[@text="Set"]');
    await okButton.waitForDisplayed({ timeout: 10000 });
    await okButton.click();

    console.log('✅ Date Widgets functionality tested');
  });
});