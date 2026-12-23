import {test, expect} from "@playwright/test";

test("Handle Iframe", async ({page})=>{
    
await page.goto("https://demo.automationtesting.in/Frames.html")

let frame =page.frameLocator("#singleframe");

await frame.locator('//input[@type="text"]').fill("Hi");

await expect(frame.locator('//input[@type="text")').toHaveValue("Hi")

}