import { expect } from 'chai';

describe('OrangeHRM Navigation Tests', () => {
    before(async () => {
        // Login before each test suite
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for the page to load and elements to be available
        await browser.pause(5000);

        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 20000 });
        await usernameInput.setValue('Admin');

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 20000 });
        await passwordInput.setValue('admin123');

        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 20000 });
        await loginButton.click();

        // Wait for dashboard to load
        await browser.pause(5000);
    });

    it('should navigate through main menu items', async () => {
        // Test Admin menu
        const adminMenu = await $('//span[text()="Admin"]');
        await adminMenu.waitForDisplayed({ timeout: 10000 });
        await adminMenu.click();

        // Wait for Admin page to load and verify
        const adminHeader = await $('//h6[text()="Admin"]');
        await adminHeader.waitForDisplayed({ timeout: 10000 });
        expect(await adminHeader.isDisplayed()).to.be.true;

        // Test PIM menu
        const pimMenu = await $('//span[text()="PIM"]');
        await pimMenu.waitForDisplayed({ timeout: 10000 });
        await pimMenu.click();

        // Wait for PIM page to load - check for PIM-specific content
        const pimHeader = await $('//h6[text()="PIM"]');
        await pimHeader.waitForDisplayed({ timeout: 10000 });
        expect(await pimHeader.isDisplayed()).to.be.true;

        // Test Leave menu
        const leaveMenu = await $('//span[text()="Leave"]');
        await leaveMenu.waitForDisplayed({ timeout: 10000 });
        await leaveMenu.click();

        // Wait for Leave page to load - check for Leave-specific content
        const leaveHeader = await $('//h6[text()="Leave"]');
        await leaveHeader.waitForDisplayed({ timeout: 10000 });
        expect(await leaveHeader.isDisplayed()).to.be.true;

        console.log('✅ Navigation through main menu items successful');
    });

    it('should navigate to My Info page', async () => {
        // Click on My Info menu
        const myInfoMenu = await $('//span[text()="My Info"]');
        await myInfoMenu.waitForDisplayed({ timeout: 10000 });
        await myInfoMenu.click();

        // Wait for My Info page to load and verify
        const myInfoHeader = await $('//h6[text()="Personal Details"]');
        await myInfoHeader.waitForDisplayed({ timeout: 10000 });
        expect(await myInfoHeader.isDisplayed()).to.be.true;

        // Check if employee details are displayed
        const firstNameField = await $('//input[@name="firstName"]');
        await firstNameField.waitForDisplayed({ timeout: 10000 });
        expect(await firstNameField.isDisplayed()).to.be.true;

        console.log('✅ My Info page navigation successful');
    });

    it('should navigate back to dashboard', async () => {
        // Click on Dashboard menu
        const dashboardMenu = await $('//span[text()="Dashboard"]');
        await dashboardMenu.waitForDisplayed({ timeout: 10000 });
        await dashboardMenu.click();
        await browser.pause(2000);

        // Verify Dashboard page loaded
        const dashboardHeader = await $('//h6[text()="Dashboard"]');
        expect(await dashboardHeader.isDisplayed()).to.be.true;

        console.log('✅ Dashboard navigation successful');
    });
});