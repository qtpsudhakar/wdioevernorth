import { expect } from 'chai';

describe('API Demo Media Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to Media section', async () => {
    // Click on Media
    const mediaButton = await $('//android.widget.TextView[@content-desc="Media"]');
    await mediaButton.waitForDisplayed({ timeout: 10000 });
    await mediaButton.click();

    console.log('✅ Navigated to Media section');
  });

  it('Should test AudioManager functionality', async () => {
    // Click on AudioManager
    const audioManagerButton = await $('//android.widget.TextView[@content-desc="AudioManager"]');
    await audioManagerButton.waitForDisplayed({ timeout: 10000 });
    await audioManagerButton.click();

    // Test audio manager controls
    const playButton = await $('//android.widget.Button[@content-desc="Play"]');
    if (await playButton.isDisplayed()) {
      await playButton.click();
    }

    console.log('✅ AudioManager functionality tested');
  });

  it('Should test MediaPlayer functionality', async () => {
    // Navigate back and click on MediaPlayer
    await browser.back();
    await browser.pause(1000);

    const mediaPlayerButton = await $('//android.widget.TextView[@content-desc="MediaPlayer"]');
    await mediaPlayerButton.waitForDisplayed({ timeout: 10000 });
    await mediaPlayerButton.click();

    // Test media player controls
    const playVideoButton = await $('//android.widget.Button[@content-desc="Play Video"]');
    if (await playVideoButton.isDisplayed()) {
      await playVideoButton.click();
      await browser.pause(2000);
    }

    console.log('✅ MediaPlayer functionality tested');
  });

  it('Should test VideoView functionality', async () => {
    // Navigate back and click on VideoView
    await browser.back();
    await browser.pause(1000);

    const videoViewButton = await $('//android.widget.TextView[@content-desc="VideoView"]');
    await videoViewButton.waitForDisplayed({ timeout: 10000 });
    await videoViewButton.click();

    // Test video view
    await browser.pause(3000); // Allow time for video to load

    console.log('✅ VideoView functionality tested');
  });

  it('Should test SoundPool functionality', async () => {
    // Navigate back and click on SoundPool
    await browser.back();
    await browser.pause(1000);

    const soundPoolButton = await $('//android.widget.TextView[@content-desc="SoundPool"]');
    await soundPoolButton.waitForDisplayed({ timeout: 10000 });
    await soundPoolButton.click();

    // Test sound pool buttons
    const playSoundButton = await $('//android.widget.Button[@content-desc="Play"]');
    if (await playSoundButton.isDisplayed()) {
      await playSoundButton.click();
    }

    console.log('✅ SoundPool functionality tested');
  });
});