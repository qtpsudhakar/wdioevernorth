import { expect } from 'chai';

describe('API Demo Content Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to Content section', async () => {
    // Click on Content
    const contentButton = await $('//android.widget.TextView[@content-desc="Content"]');
    await contentButton.waitForDisplayed({ timeout: 10000 });
    await contentButton.click();

    console.log('✅ Navigated to Content section');
  });

  it('Should test Content Providers - Contacts', async () => {
    // Click on Providers
    const providersButton = await $('//android.widget.TextView[@content-desc="Providers"]');
    await providersButton.waitForDisplayed({ timeout: 10000 });
    await providersButton.click();

    // Click on Contacts
    const contactsButton = await $('//android.widget.TextView[@content-desc="Contacts"]');
    await contactsButton.waitForDisplayed({ timeout: 10000 });
    await contactsButton.click();

    // Test contact picker
    const pickContactButton = await $('//android.widget.Button[@content-desc="Pick Contact"]');
    await pickContactButton.waitForDisplayed({ timeout: 10000 });
    await pickContactButton.click();

    // Handle contact picker dialog (may not have contacts, but test the interaction)
    await browser.pause(2000);

    // Go back
    await browser.back();
    await browser.pause(1000);

    console.log('✅ Content Providers - Contacts tested');
  });

  it('Should test Content Providers - People', async () => {
    // Click on People
    const peopleButton = await $('//android.widget.TextView[@content-desc="People"]');
    await peopleButton.waitForDisplayed({ timeout: 10000 });
    await peopleButton.click();

    // Test people list
    const listView = await $('//android.widget.ListView');
    await listView.waitForDisplayed({ timeout: 10000 });

    console.log('✅ Content Providers - People tested');
  });

  it('Should test Content Providers - Phones', async () => {
    // Navigate back and click on Phones
    await browser.back();
    await browser.pause(1000);

    const phonesButton = await $('//android.widget.TextView[@content-desc="Phones"]');
    await phonesButton.waitForDisplayed({ timeout: 10000 });
    await phonesButton.click();

    // Test phone functionality
    const phoneList = await $('//android.widget.ListView');
    await phoneList.waitForDisplayed({ timeout: 10000 });

    console.log('✅ Content Providers - Phones tested');
  });
});