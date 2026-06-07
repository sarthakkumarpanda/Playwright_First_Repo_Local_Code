const {test, expect} = require('@playwright/test')


test('Tutorialsninja Register Page', async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register");

    //await page.getByRole('textbox', {name: 'First Name'}).fill("Selenium");
    await page.getByPlaceholder("First Name").fill("Selenium");
    await page.getByRole('textbox', {name: 'Last Name'}).fill("Babloo");
    await page.getByRole('textbox', {name: 'E-Mail'}).fill("seleniumbabloo@gmail.com");
    await page.getByRole('textbox', {name: 'Telephone'}).fill("9876543210");
    await page.waitForLoadState('networkidle');
    //await page.getByRole('textbox', {name: 'Password'}).fill("Selenium@123");
    //await page.getByRole('textbox', {name: 'Password Confirm'}).fill("Selenium@123");
    await page.getByPlaceholder("Password").first().fill("Selenium@123");
    await page.getByPlaceholder("Password Confirm").fill("Selenium@123");
    //await page.getByLabel("Subscribe").click();
    await page.getByRole('radio', {name: 'Yes'}).click();
    await page.getByRole('checkbox', {name: 'Privacy Policy'}).click();

    await page.pause();



});