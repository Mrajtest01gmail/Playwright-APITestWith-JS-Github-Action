
import {test, expect} from '@playwright/test';

test('Browser Context Concept', async ({ browser }) => {

  // Create a new incognito browser context
    const context1 = await browser.newContext();
// Create a new page inside context.
    const page1 = await context1.newPage();
    await page1.goto('https://www.google.com');
    console.log(await page1.title());

    // Create a new incognito browser context
    const context2 = await browser.newContext();
// Create a new page inside context.
    const page2 = await context2.newPage();
    await page2.goto('https://www.avlview.com');
    console.log(await page2.title());
// Dispose context once it's no longer needed.
    await page1.close();
    await context1.close();
    await page2.close();
    await context2.close();
    //await browser.close();

 //   playwright playwright = playwright.create();
 //   Bowser browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
 //   BrowserContext context1 = browser.newContext();
  //  Page page1 = context1.newPage();
 //   page1.navigate("https://www.google.com");
    //system.out.printlin(page1.title());
  // Expect a title "to contain" a substring.
 // await expect(page).toHaveTitle(/Playwright/);


/*Public class BrowserContextConcept{

Public static void main(String[] args){
    playwright playwright = playwright.create();
    Bowser browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
    BrowserContext context1 = browser.newContext();
    Page page1 = context1.newPage();
    page1.navigate("https://www.google.com");
    system.out.printlin(page1.title());

    BrowserContext context2 = browser.newContext();
    Page page2 = context2.newPage();
    page2.navigate("https://www.google.com");
    system.out.printlin(page2.title());
    page1.close();
    conyext1.close();
    page2.close();
    context2.close();
    browser.close();
}}*/

});