import { expect } from 'chai';

describe('OrangeHRM User Management Tests', () => {
    before(async () => {
        // Login before each test suite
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

    it('should search for users in User Management', async () => {
        // Navigate to Admin -> User Management
        const adminMenu = await $('//span[text()="Admin"]');
        await adminMenu.waitForDisplayed({ timeout: 10000 });
        await adminMenu.click();

        // Wait for Admin page to load
        const adminHeader = await $('//h6[text()="Admin"]');
        await adminHeader.waitForDisplayed({ timeout: 10000 });

        // Click on User Management submenu (it might be a link or different element)
        const userManagementLink = await $('//a[contains(text(),"User Management")]');
        await userManagementLink.waitForDisplayed({ timeout: 10000 });
        await userManagementLink.click();
        await browser.pause(1000);

        // Click on Users
        const usersLink = await $('//a[text()="Users"]');
        await usersLink.waitForDisplayed({ timeout: 10000 });
        await usersLink.click();

        // Wait for Users page to load
        const usersHeader = await $('//h6[text()="User Management"]');
        await usersHeader.waitForDisplayed({ timeout: 10000 });
        expect(await usersHeader.isDisplayed()).to.be.true;

        // Test search functionality
        const searchButton = await $('//button[text()=" Search "]');
        await searchButton.waitForDisplayed({ timeout: 10000 });

        // Click search without filters to see all users
        await searchButton.click();
        await browser.pause(2000);

        // Verify search results table is displayed
        const resultsTable = await $('//div[@class="oxd-table"]');
        expect(await resultsTable.isDisplayed()).to.be.true;

        console.log('✅ User search functionality test successful');
    });

    it('should validate user creation form', async () => {
        // Navigate to Admin -> User Management -> Users
        const adminMenu = await $('//span[text()="Admin"]');
        await adminMenu.waitForDisplayed({ timeout: 10000 });
        await adminMenu.click();

        // Wait for Admin page to load
        const adminHeader = await $('//h6[text()="Admin"]');
        await adminHeader.waitForDisplayed({ timeout: 10000 });

        // Click on User Management submenu
        const userManagementLink = await $('//a[contains(text(),"User Management")]');
        await userManagementLink.waitForDisplayed({ timeout: 10000 });
        await userManagementLink.click();
        await browser.pause(1000);

        // Click on Users
        const usersLink = await $('//a[text()="Users"]');
        await usersLink.waitForDisplayed({ timeout: 10000 });
        await usersLink.click();

        // Wait for Users page to load
        const usersHeader = await $('//h6[text()="User Management"]');
        await usersHeader.waitForDisplayed({ timeout: 10000 });

        // Click Add button
        const addButton = await $('//button[text()=" Add "]');
        await addButton.waitForDisplayed({ timeout: 10000 });
        await addButton.click();
        await browser.pause(2000);

        // Verify Add User form is displayed
        const addUserHeader = await $('//h6[text()="Add User"]');
        expect(await addUserHeader.isDisplayed()).to.be.true;

        // Check required fields are present
        const userRoleDropdown = await $('//label[text()="User Role"]/following::div[1]');
        expect(await userRoleDropdown.isDisplayed()).to.be.true;

        const employeeNameField = await $('//label[text()="Employee Name"]/following::input[1]');
        expect(await employeeNameField.isDisplayed()).to.be.true;

        const usernameField = await $('//label[text()="Username"]/following::input[1]');
        expect(await usernameField.isDisplayed()).to.be.true;

        const passwordField = await $('//label[text()="Password"]/following::input[1]');
        expect(await passwordField.isDisplayed()).to.be.true;

        const confirmPasswordField = await $('//label[text()="Confirm Password"]/following::input[1]');
        expect(await confirmPasswordField.isDisplayed()).to.be.true;

        // Click Cancel to go back
        const cancelButton = await $('//button[text()=" Cancel "]');
        await cancelButton.waitForDisplayed({ timeout: 10000 });
        await cancelButton.click();
        await browser.pause(2000);

        console.log('✅ User creation form validation successful');
    });
});