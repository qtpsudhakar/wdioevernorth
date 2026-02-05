import { expect } from 'chai';

describe('OrangeHRM Form Validation Tests', () => {
    it('should validate login form with invalid credentials', async () => {
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for the page to load
        await browser.pause(3000);

        // Enter invalid username and password
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.setValue('InvalidUser');

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.setValue('wrongpassword');

        // Click login button
        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();

        // Wait for error message
        await browser.pause(2000);

        // Check for error message
        const errorMessage = await $('//p[text()="Invalid credentials"]');
        expect(await errorMessage.isDisplayed()).to.be.true;

        console.log('✅ Invalid login validation test successful');
    });

    it('should validate login form with empty fields', async () => {
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for the page to load
        await browser.pause(3000);

        // Leave username and password empty
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.clearValue();

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.clearValue();

        // Click login button
        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();

        // Wait for validation messages
        await browser.pause(2000);

        // Check for required field validation (may appear as error messages or styling)
        const usernameField = await $('//input[@name="username"]');
        const passwordField = await $('//input[@name="password"]');

        // The fields should still be empty and form should not submit
        expect(await usernameField.getValue()).to.equal('');
        expect(await passwordField.getValue()).to.equal('');

        console.log('✅ Empty fields validation test successful');
    });

    it('should validate login form with only username', async () => {
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for the page to load
        await browser.pause(3000);

        // Enter only username
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.setValue('Admin');

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.clearValue(); // Leave password empty

        // Click login button
        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();

        // Wait for validation
        await browser.pause(2000);

        // Check that we're still on login page (form didn't submit)
        const loginHeader = await $('//h5[text()="Login"]');
        expect(await loginHeader.isDisplayed()).to.be.true;

        console.log('✅ Username only validation test successful');
    });

    it('should validate login form with only password', async () => {
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for the page to load
        await browser.pause(3000);

        // Enter only password
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.clearValue(); // Leave username empty

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.setValue('admin123');

        // Click login button
        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();

        // Wait for validation
        await browser.pause(2000);

        // Check that we're still on login page (form didn't submit)
        const loginHeader = await $('//h5[text()="Login"]');
        expect(await loginHeader.isDisplayed()).to.be.true;

        console.log('✅ Password only validation test successful');
    });

    it('should handle case-sensitive login validation', async () => {
        await browser.url('https://opensource-demo.orangehrmlive.com/');

        // Wait for the page to load
        await browser.pause(3000);

        // Enter correct password but wrong case username
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.setValue('admin'); // lowercase instead of Admin

        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.setValue('admin123');

        // Click login button
        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();

        // Wait for error message
        await browser.pause(2000);

        // Check for error message
        const errorMessage = await $('//p[text()="Invalid credentials"]');
        expect(await errorMessage.isDisplayed()).to.be.true;

        console.log('✅ Case-sensitive login validation test successful');
    });
});