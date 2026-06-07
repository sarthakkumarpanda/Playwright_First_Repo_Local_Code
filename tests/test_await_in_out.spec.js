const {test, expect} = require('@playwright/test')

test('understanding awaits inside and outside', async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register");
    await page.locator("//input[@name = 'agree']").click();
    console.log(await page.locator("//input[@name = 'agree']").isChecked()); //this will come true
    await expect(page.locator("//input[@name = 'agree']")).toBeChecked();
    await page.locator("//input[@name = 'agree']").uncheck();
    console.log(await page.locator("//input[@name = 'agree']").isChecked());//this will come false
    expect (await page.locator("//input[@name = 'agree']").isChecked()).toBeFalsy();
    await page.pause();


});