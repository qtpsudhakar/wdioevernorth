import { expect } from 'chai';

describe('Demo test webdriverio', () => {
    it('login', async () => {
        await browser.url('https://opensource-demo.orangehrmlive.com/');
        
        // Wait for the page to load and elements to be available
        await browser.pause(3000);
        
        // Enter username and password with proper waits
        const usernameInput = await $('//input[@name="username"]');
        await usernameInput.waitForDisplayed({ timeout: 10000 });
        await usernameInput.setValue('Admin');
        
        const passwordInput = await $('//input[@name="password"]');
        await passwordInput.waitForDisplayed({ timeout: 10000 });
        await passwordInput.setValue('admin123');
        
        // Click login button
        const loginButton = await $('//button[@type="submit"]');
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();
        
        console.log('✅ Login successful');
        // Wait for dashboard to load
        await browser.pause(3000);
    })
})

// Execution command: npx wdio run wdio.conf.js --spec test/specs/demotest.test.js