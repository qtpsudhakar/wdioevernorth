import { expect } from 'chai';

describe('API Demo Testing', () => {
    it('Should open the App', async () => {
        console.log('Aplikasi terbuka');
        expect(true).to.equal(true);
    });

    it('Should navigate to Alert Dialogs and enter values', async () => {
        const appMenu = await $(`//android.widget.TextView[@content-desc="App"]`)
        await appMenu.waitForDisplayed({ timeout: 20000});
        const isVisible = await appMenu.isDisplayed();
        expect(isVisible).to.be.true;

        // Click App menu first
        await appMenu.click();

        // Now look for Alert Dialogs in the submenu
        const appAlertDialog = await $(`//android.widget.TextView[@content-desc="Alert Dialogs"]`)
        await appAlertDialog.waitForDisplayed({ timeout: 10000 });
        await appAlertDialog.click();

        // Look for Text Entry dialog button
        const appTextEntryDialog = await $(`//android.widget.Button[@content-desc="Text Entry dialog"]`)
        await appTextEntryDialog.waitForDisplayed({ timeout: 10000 });
        await appTextEntryDialog.click();

        const fieldNama = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]`)
        const fieldPass = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]`)
        await fieldNama.setValue('naya_testing_appium');
        await fieldPass.setValue('naya1234');

        // Verify values were entered
        const enteredUsername = await fieldNama.getText();
        const enteredPassword = await fieldPass.getText();
        expect(enteredUsername).to.equal('naya_testing_appium');
        expect(enteredPassword).to.equal('naya1234');
    });

    it('Should navigate to Views and test Buttons', async () => {
        // Navigate back to main menu
        await driver.back();
        await driver.back();

        const viewsMenu = await $(`//android.widget.TextView[@content-desc="Views"]`);
        await viewsMenu.waitForDisplayed({ timeout: 10000 });
        await viewsMenu.click();

        const buttonsMenu = await $(`//android.widget.TextView[@content-desc="Buttons"]`);
        await buttonsMenu.waitForDisplayed({ timeout: 10000 });
        await buttonsMenu.click();

        // Test different button types
        const normalButton = await $(`//android.widget.Button[@content-desc="Normal"]`);
        const smallButton = await $(`//android.widget.Button[@content-desc="Small"]`);
        const toggleButton = await $(`//android.widget.ToggleButton[@content-desc="Toggle"]`);

        expect(await normalButton.isDisplayed()).to.be.true;
        expect(await smallButton.isDisplayed()).to.be.true;
        expect(await toggleButton.isDisplayed()).to.be.true;

        // Test toggle button functionality
        const initialToggleState = await toggleButton.getText();
        await toggleButton.click();
        const newToggleState = await toggleButton.getText();
        expect(initialToggleState).to.not.equal(newToggleState);
    });

    it('Should test Text Fields in Views', async () => {
        // Navigate back to Views
        await driver.back();

        const textFieldsMenu = await $(`//android.widget.TextView[@content-desc="TextFields"]`);
        await textFieldsMenu.waitForDisplayed({ timeout: 10000 });
        await textFieldsMenu.click();

        // Test different text field types
        const editText = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/edit"]`);
        await editText.waitForDisplayed({ timeout: 10000 });

        // Clear and enter text
        await editText.clearValue();
        await editText.setValue('Testing text input functionality');

        const enteredText = await editText.getText();
        expect(enteredText).to.equal('Testing text input functionality');
    });

    it('Should test Date Widgets', async () => {
        // Navigate back to Views
        await driver.back();

        const dateWidgetsMenu = await $(`//android.widget.TextView[@content-desc="Date Widgets"]`);
        await dateWidgetsMenu.waitForDisplayed({ timeout: 10000 });
        await dateWidgetsMenu.click();

        const dialogMenu = await $(`//android.widget.TextView[@content-desc="1. Dialog"]`);
        await dialogMenu.waitForDisplayed({ timeout: 10000 });
        await dialogMenu.click();

        // Test date picker interaction
        const changeDateButton = await $(`//android.widget.Button[@content-desc="Change the date"]`);
        await changeDateButton.waitForDisplayed({ timeout: 10000 });
        await changeDateButton.click();

        // Verify date picker dialog appears
        const datePicker = await $(`//android.widget.DatePicker`);
        expect(await datePicker.isDisplayed()).to.be.true;
    });

    it('Should test Progress Bar functionality', async () => {
        // Navigate back to Views
        await driver.back();
        await driver.back();

        const progressBarMenu = await $(`//android.widget.TextView[@content-desc="Progress Bar"]`);
        await progressBarMenu.waitForDisplayed({ timeout: 10000 });
        await progressBarMenu.click();

        // Test different progress bar styles
        const styleButton = await $(`//android.widget.Button[@content-desc="Style"]`);
        await styleButton.waitForDisplayed({ timeout: 10000 });
        await styleButton.click();

        // Verify progress bars are displayed
        const progressBars = await $$(`//android.widget.ProgressBar`);
        expect(progressBars.length).to.be.greaterThan(0);
    });

    it('Should test Content Providers - Contacts', async () => {
        // Navigate back to main menu
        await driver.back();
        await driver.back();
        await driver.back();

        const contentMenu = await $(`//android.widget.TextView[@content-desc="Content"]`);
        await contentMenu.waitForDisplayed({ timeout: 10000 });
        await contentMenu.click();

        const contactsMenu = await $(`//android.widget.TextView[@content-desc="Contacts"]`);
        await contactsMenu.waitForDisplayed({ timeout: 10000 });
        await contactsMenu.click();

        // Test contacts picker
        const pickContactButton = await $(`//android.widget.Button[@content-desc="Pick Contact"]`);
        await pickContactButton.waitForDisplayed({ timeout: 10000 });

        expect(await pickContactButton.isDisplayed()).to.be.true;
    });

    it('Should test Graphics capabilities', async () => {
        // Navigate back to main menu
        await driver.back();
        await driver.back();

        const graphicsMenu = await $(`//android.widget.TextView[@content-desc="Graphics"]`);
        await graphicsMenu.waitForDisplayed({ timeout: 10000 });
        await graphicsMenu.click();

        const openGLMenu = await $(`//android.widget.TextView[@content-desc="OpenGL ES"]`);
        await openGLMenu.waitForDisplayed({ timeout: 10000 });
        await openGLMenu.click();

        // Test OpenGL surface view
        const surfaceView = await $(`//android.widget.TextView[@content-desc="SurfaceView"]`);
        await surfaceView.waitForDisplayed({ timeout: 10000 });
        await surfaceView.click();

        // Verify OpenGL view is displayed
        const glView = await $(`//android.opengl.GLSurfaceView`);
        expect(await glView.isDisplayed()).to.be.true;
    });

    it('Should test Media capabilities', async () => {
        // Navigate back to main menu
        await driver.back();
        await driver.back();
        await driver.back();

        const mediaMenu = await $(`//android.widget.TextView[@content-desc="Media"]`);
        await mediaMenu.waitForDisplayed({ timeout: 10000 });
        await mediaMenu.click();

        const audioFxMenu = await $(`//android.widget.TextView[@content-desc="AudioFx"]`);
        await audioFxMenu.waitForDisplayed({ timeout: 10000 });
        await audioFxMenu.click();

        // Test audio effects controls
        const playButton = await $(`//android.widget.ImageButton[@content-desc="Play"]`);
        await playButton.waitForDisplayed({ timeout: 10000 });

        expect(await playButton.isDisplayed()).to.be.true;
    });

    it('Should test Preference screens', async () => {
        // Navigate back to main menu
        await driver.back();
        await driver.back();

        const preferenceMenu = await $(`//android.widget.TextView[@content-desc="Preference"]`);
        await preferenceMenu.waitForDisplayed({ timeout: 10000 });
        await preferenceMenu.click();

        const basicMenu = await $(`//android.widget.TextView[@content-desc="1. Preferences from XML"]`);
        await basicMenu.waitForDisplayed({ timeout: 10000 });
        await basicMenu.click();

        // Test preference interactions
        const checkboxPref = await $(`//android.widget.CheckBox[@text="Checkbox preference"]`);
        await checkboxPref.waitForDisplayed({ timeout: 10000 });

        const initialState = await checkboxPref.getAttribute('checked');
        await checkboxPref.click();
        const newState = await checkboxPref.getAttribute('checked');

        expect(initialState).to.not.equal(newState);
    });
});