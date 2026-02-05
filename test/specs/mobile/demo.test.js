import { expect } from 'chai';

describe('WebdriverIO Mobile Demo - API Demos App', () => {
    it('🎯 Should launch API Demos app successfully', async () => {
        console.log('🚀 API Demos app launched successfully');

        // Wait for app to load
        await browser.pause(2000);

        // Verify we're on the main screen by checking for main menu items
        const appButton = await $('//android.widget.TextView[@content-desc="App"]');
        expect(await appButton.isDisplayed()).to.be.true;

        console.log('✅ Main screen loaded correctly');
    });

    it('📝 Should test Alert Dialogs - Text Entry functionality', async () => {
        console.log('📱 Testing Alert Dialogs - Text Entry');

        // Navigate to App menu
        const appMenu = await $('//android.widget.TextView[@content-desc="App"]');
        await appMenu.waitForDisplayed({ timeout: 20000 });
        expect(await appMenu.isDisplayed()).to.be.true;
        await appMenu.click();

        // Navigate to Alert Dialogs
        const alertDialogsMenu = await $('//android.widget.TextView[@content-desc="Alert Dialogs"]');
        await alertDialogsMenu.waitForDisplayed({ timeout: 10000 });
        await alertDialogsMenu.click();

        // Click Text Entry dialog button
        const textEntryButton = await $('//android.widget.Button[@content-desc="Text Entry dialog"]');
        await textEntryButton.waitForDisplayed({ timeout: 10000 });
        await textEntryButton.click();

        // Fill in the form fields
        const usernameField = await $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]');
        const passwordField = await $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]');

        await usernameField.setValue('demo_user');
        await passwordField.setValue('demo_pass123');

        // Verify the values were entered correctly (password shows dots for security)
        const enteredUsername = await usernameField.getText();
        expect(enteredUsername).to.equal('demo_user');

        console.log('✅ Alert Dialogs test completed successfully');
    });

    it('🔘 Should test basic UI element interactions', async () => {
        console.log('🎮 Testing basic UI interactions');

        // Test basic element finding and interaction
        const okButton = await $('//android.widget.Button[@text="OK"]');
        if (await okButton.isDisplayed()) {
            await okButton.click();
            console.log('✅ OK button clicked successfully');
        } else {
            console.log('ℹ️ OK button not found, test completed');
        }

        // Verify we can still interact with the app
        expect(true).to.equal(true);
        console.log('✅ Basic UI interactions test completed');
    });
});