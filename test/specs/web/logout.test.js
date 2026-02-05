import { expect } from 'chai';

describe('OrangeHRM Logout Tests', () => {
    before(async () => {
        // Login before each test
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.setValue('Admin');

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.setValue('admin123');

        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();

        // Wait for dashboard to load
        await browser.pause(3000);
    });

    it('should logout successfully', async () => {
        // Verify we are logged in by checking dashboard
        const dashboardHeader = await $('//h6[text()="Dashboard"]');
        expect(await dashboardHeader.isDisplayed()).to.be.true;

        // Click on user dropdown menu (profile icon)
        const userDropdown = await $('//span[@class="oxd-userdropdown-tab"]');
        await userDropdown.waitForDisplayed({ timeout: 10000 });
        await userDropdown.click();
        await browser.pause(1000);

        // Click on Logout option
        const logoutOption = await $('//a[text()="Logout"]');
        await logoutOption.waitForDisplayed({ timeout: 10000 });
        await logoutOption.click();
        await browser.pause(3000);

        // Verify we are back to login page
        const loginHeader = await $('//h5[text()="Login"]');
        expect(await loginHeader.isDisplayed()).to.be.true;

        // Verify login form elements are present
        const usernameField = await $('//input[@name="username"]');
        expect(await usernameField.isDisplayed()).to.be.true;

        const passwordField = await $('//input[@name="password"]');
        expect(await passwordField.isDisplayed()).to.be.true;

        const loginButton = await $('//button[@type="submit"]');
        expect(await loginButton.isDisplayed()).to.be.true;

        console.log('✅ Logout functionality test successful');
    });

    it('should handle logout from different pages', async () => {
        // Navigate to PIM page first
        const pimMenu = await $('//span[text()="PIM"]');
        await pimMenu.waitForDisplayed({ timeout: 10000 });
        await pimMenu.click();
        await browser.pause(3000);

        // Verify we are on PIM page
        const pimHeader = await $('//h6[text()="PIM"]');
        expect(await pimHeader.isDisplayed()).to.be.true;

        // Now logout from PIM page
        const userDropdown = await $('//span[@class="oxd-userdropdown-tab"]');
        await userDropdown.waitForDisplayed({ timeout: 10000 });
        await userDropdown.click();
        await browser.pause(1000);

        const logoutOption = await $('//a[text()="Logout"]');
        await logoutOption.waitForDisplayed({ timeout: 10000 });
        await logoutOption.click();
        await browser.pause(3000);

        // Verify we are back to login page
        const loginHeader = await $('//h5[text()="Login"]');
        expect(await loginHeader.isDisplayed()).to.be.true;

        console.log('✅ Logout from different pages test successful');
    });

    it('should verify session ends after logout', async () => {
        // Login again
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.setValue('Admin');

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.setValue('admin123');

        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();
        await browser.pause(3000);

        // Logout
        const userDropdown = await $('//span[@class="oxd-userdropdown-tab"]');
        await userDropdown.waitForDisplayed({ timeout: 10000 });
        await userDropdown.click();
        await browser.pause(1000);

        const logoutOption = await $('//a[text()="Logout"]');
        await logoutOption.waitForDisplayed({ timeout: 10000 });
        await logoutOption.click();
        await browser.pause(3000);

        // Try to access dashboard URL directly (should redirect to login)
        await browser.url('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
        await browser.pause(3000);

        // Should be redirected back to login page
        const loginHeader = await $('//h5[text()="Login"]');
        expect(await loginHeader.isDisplayed()).to.be.true;

        console.log('✅ Session termination after logout test successful');
    });
});