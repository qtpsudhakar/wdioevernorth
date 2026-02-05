import { expect } from 'chai';

describe('API Demo Preference Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to Preference section', async () => {
    // Click on Preference
    const preferenceButton = await $('//android.widget.TextView[@content-desc="Preference"]');
    await preferenceButton.waitForDisplayed({ timeout: 10000 });
    await preferenceButton.click();

    console.log('✅ Navigated to Preference section');
  });

  it('Should test Default Values functionality', async () => {
    // Click on Default Values
    const defaultValuesButton = await $('//android.widget.TextView[@content-desc="Default Values"]');
    await defaultValuesButton.waitForDisplayed({ timeout: 10000 });
    await defaultValuesButton.click();

    // Test preference controls
    const checkboxPref = await $('//android.widget.CheckBox[@text="Checkbox preference"]');
    if (await checkboxPref.isDisplayed()) {
      await checkboxPref.click();
    }

    const editTextPref = await $('//android.widget.EditText[@text="Edit text preference"]');
    if (await editTextPref.isDisplayed()) {
      await editTextPref.clearValue();
      await editTextPref.setValue('Test preference value');
    }

    console.log('✅ Default Values functionality tested');
  });

  it('Should test Launching Preferences functionality', async () => {
    // Navigate back and click on Launching Preferences
    await browser.back();
    await browser.pause(1000);

    const launchingPrefsButton = await $('//android.widget.TextView[@content-desc="Launching Preferences"]');
    await launchingPrefsButton.waitForDisplayed({ timeout: 10000 });
    await launchingPrefsButton.click();

    // Test preference screen
    const listPreference = await $('//android.widget.TextView[@text="List preference"]');
    if (await listPreference.isDisplayed()) {
      await listPreference.click();
      await browser.pause(1000);
      await browser.back();
    }

    console.log('✅ Launching Preferences functionality tested');
  });

  it('Should test Preference Dependencies functionality', async () => {
    // Navigate back and click on Preference Dependencies
    await browser.back();
    await browser.pause(1000);

    const prefDependenciesButton = await $('//android.widget.TextView[@content-desc="Preference Dependencies"]');
    await prefDependenciesButton.waitForDisplayed({ timeout: 10000 });
    await prefDependenciesButton.click();

    // Test dependent preferences
    const wifiCheckbox = await $('//android.widget.CheckBox[@text="Wi-Fi"]');
    if (await wifiCheckbox.isDisplayed()) {
      await wifiCheckbox.click();
    }

    const wifiSettings = await $('//android.widget.TextView[@text="Wi-Fi settings"]');
    if (await wifiSettings.isDisplayed()) {
      await wifiSettings.click();
      await browser.pause(1000);
      await browser.back();
    }

    console.log('✅ Preference Dependencies functionality tested');
  });

  it('Should test Advanced Preferences functionality', async () => {
    // Navigate back and click on Advanced Preferences
    await browser.back();
    await browser.pause(1000);

    const advancedPrefsButton = await $('//android.widget.TextView[@content-desc="Advanced Preferences"]');
    await advancedPrefsButton.waitForDisplayed({ timeout: 10000 });
    await advancedPrefsButton.click();

    // Test advanced preference controls
    const numberPicker = await $('//android.widget.NumberPicker');
    if (await numberPicker.isDisplayed()) {
      // Try to interact with number picker
      await browser.pause(1000);
    }

    console.log('✅ Advanced Preferences functionality tested');
  });
});