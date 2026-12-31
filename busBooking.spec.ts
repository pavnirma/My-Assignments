import { chromium, test, webkit } from "@playwright/test";

//REDBUS

test("Launch Redbus in", async () => {

const browserInstance = await chromium.launch({ headless: false, channel: "msedge" });

const browserContext = await browserInstance.newContext();

const page = await browserContext.newPage();

await page.goto("https://www.redbus.in");
await page.waitForTimeout(3000)

});


//FLIPKART

test("Launch flipkart in", async () => {

const browserInstance1 = await webkit.launch({ headless: false });

const browserContext1 = await browserInstance1.newContext();

const page = await browserContext1.newPage();

await page.goto("https://www.flipkart.com");
await page.waitForTimeout(3000)

});