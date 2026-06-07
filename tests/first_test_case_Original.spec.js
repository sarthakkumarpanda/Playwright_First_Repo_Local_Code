const {test, expect} = require('@playwright/test')

test('test case with browser fixture', async ({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://tutorialsninja.com/demo")
    console.log(await page.title());
});

test('test case with page fixture', async ({page})=>{

    await page.goto("https://tutorialsninja.com/demo");
    console.log(await page.title());
    await expect(page).toHaveTitle("Your Store");
    
});

test('login for TutorialsNinja', async({page})=>{

    await page.goto("https://tutorialsninja.com/demo");
    await page.locator("div#top-links ul li.dropdown a i+span").click();
    await page.locator("div#top-links ul li.dropdown ul li:nth-child(2) a").click();
    await page.locator("input#input-email").fill("seleniumbabloo@gmail.com");
    await page.locator("input#input-password").fill("Selenium@123");
    await page.locator("input.btn.btn-primary").click();
    console.log(await page.title()); //My Account
    await expect(page).toHaveTitle("My Account");
    await page.locator("aside#column-right div a:nth-child(13)").click();
    const logoutmessage = await page.locator("div#content>p:nth-child(2)").textContent();
    console.log(logoutmessage) //You have been logged off your account. It is now safe to leave the computer.
    await expect(page.locator("div#content>p:nth-child(2)")).toContainText("You have been logged off your account. It is now safe to leave the computer.");

});

test('storing locators and using them', async ({page})=>{

    await page.goto("https://tutorialsninja.com/demo");

    const myaccountlink = page.locator("div#top-links ul li.dropdown a i+span");
    const logindropdown = page.locator("div#top-links ul li.dropdown ul li:nth-child(2) a");
    const emailtextbox = page.locator("input#input-email");
    const passwordtextbox = page.locator("input#input-password");
    const loginbutton = page.locator("input.btn.btn-primary");

    await myaccountlink.click();
    await logindropdown.click();
    await emailtextbox.fill("seleniumbabloo@gmail.com");
    await passwordtextbox.fill("Selenium@123");
    await loginbutton.click();

});

test('collecting multiple elements or first or last element', async ({page})=>{
    await page.goto("https://tutorialsninja.com/demo");
    await page.locator("div#top-links ul li.dropdown a i+span").click();
    await page.locator("div#top-links ul li.dropdown ul li:nth-child(2) a").click();
    await page.locator("input#input-email").fill("seleniumbabloo@gmail.com");
    await page.locator("input#input-password").fill("Selenium@123");
    await page.locator("input.btn.btn-primary").click();
    console.log(await page.title()); //My Account
    await expect(page).toHaveTitle("My Account");

   
    console.log("**********************************");
    console.log(await page.locator("aside#column-right div a").first().textContent());
    console.log(await page.locator("aside#column-right div a").nth(1).textContent());
    console.log(await page.locator("aside#column-right div a").last().textContent());

});

test.only('Gathering names of all links', async ({page})=>{
    await page.goto("https://tutorialsninja.com/demo");
    await page.locator("div#top-links ul li.dropdown a i+span").click();
    await page.locator("div#top-links ul li.dropdown ul li:nth-child(2) a").click();
    await page.locator("input#input-email").fill("seleniumbabloo@gmail.com");
    await page.locator("input#input-password").fill("Selenium@123");
    await page.locator("input.btn.btn-primary").click();
    console.log(await page.title()); //My Account
    await expect(page).toHaveTitle("My Account");
    //await page.waitForLoadState('networkidle');
    await page.locator("aside#column-right div a").last().waitFor();
    console.log(await page.locator("aside#column-right div a").allTextContents());
});