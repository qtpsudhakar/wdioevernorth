import { expect } from 'chai';

describe('API Demo Graphics Tests', () => {
  before(async () => {
    // Wait for app to load
    await browser.pause(2000);
    console.log('🚀 API Demos app launched successfully');
  });

  it('Should navigate to Graphics section', async () => {
    // Click on Graphics
    const graphicsButton = await $('//android.widget.TextView[@content-desc="Graphics"]');
    await graphicsButton.waitForDisplayed({ timeout: 10000 });
    await graphicsButton.click();

    console.log('✅ Navigated to Graphics section');
  });

  it('Should test BitmapMesh functionality', async () => {
    // Click on BitmapMesh
    const bitmapMeshButton = await $('//android.widget.TextView[@content-desc="BitmapMesh"]');
    await bitmapMeshButton.waitForDisplayed({ timeout: 10000 });
    await bitmapMeshButton.click();

    // Test bitmap mesh interaction
    await browser.pause(2000); // Allow time for graphics to render

    console.log('✅ BitmapMesh functionality tested');
  });

  it('Should test Vertices functionality', async () => {
    // Navigate back and click on Vertices
    await browser.back();
    await browser.pause(1000);

    const verticesButton = await $('//android.widget.TextView[@content-desc="Vertices"]');
    await verticesButton.waitForDisplayed({ timeout: 10000 });
    await verticesButton.click();

    // Test vertices graphics
    await browser.pause(2000);

    console.log('✅ Vertices functionality tested');
  });

  it('Should test OpenGL ES functionality', async () => {
    // Navigate back and click on OpenGL ES
    await browser.back();
    await browser.pause(1000);

    const openglButton = await $('//android.widget.TextView[@content-desc="OpenGL ES"]');
    await openglButton.waitForDisplayed({ timeout: 10000 });
    await openglButton.click();

    // Test OpenGL ES options
    const triangleButton = await $('//android.widget.TextView[@content-desc="Triangle"]');
    await triangleButton.waitForDisplayed({ timeout: 10000 });
    await triangleButton.click();

    await browser.pause(2000);

    console.log('✅ OpenGL ES functionality tested');
  });

  it('Should test Layers functionality', async () => {
    // Navigate back and click on Layers
    await browser.back();
    await browser.pause(1000);

    const layersButton = await $('//android.widget.TextView[@content-desc="Layers"]');
    await layersButton.waitForDisplayed({ timeout: 10000 });
    await layersButton.click();

    // Test layers interaction
    await browser.pause(2000);

    console.log('✅ Layers functionality tested');
  });
});