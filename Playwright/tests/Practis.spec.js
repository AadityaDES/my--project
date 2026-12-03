import{test, expect} from "@playwright/test";

test("Home Page Test", async ({page})=> {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    
    await page.title();
    console.log("Page Title:", pageTitle);

    await page.waitForTimeout(5000)
});