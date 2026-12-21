import {test,expect} from "@playwright/test";
test("My test case",async ({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
let pagetitle=await page.title();
console.log(pagetitle);
await expect(page).toHaveTitle(pagetitle);

await page.waitForTimeout(5000);
})