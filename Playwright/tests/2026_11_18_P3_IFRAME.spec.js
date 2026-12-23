// What is an IFRAME?
// iframe stands for Inline Frame.
// An iframe is an HTML element that allows us to display
// one webpage inside another webpage.

// An iframe is like a small browser window embedded inside a webpage.

// Examples:
// 1. Google Maps
// 2. YouTube videos
// 3. Embedded documents

import { test, expect } from "@playwright/test";

// test.use({
//   headless: false, // Browser screen par dikhane ke liye false rakhein
//   launchOptions: {
//     slowMo: 1500, // Har step 1.5 second ruk kar chalega
//   },
// });

test("Handle Iframe", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Frames.html"); 

    const frame = page.frameLocator("#singleframe");   // Locate the iframe using frameLocator()

    // await page.waitForTimeout(3000); 
    await frame.locator('//input[@type="text"]').fill("Automation");     // Locate the text box inside the iframe and enter text
     //await page.waitForTimeout(3000);

    // Verify the entered text
    await expect(frame.locator('//input[@type="text"]'))  // Verify the entered text
        .toHaveValue("Automation");

});