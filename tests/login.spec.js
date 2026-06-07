const {test} = require('@playwright/test')


test('first test case', async ({page})=>
{

    await page.goto("https://tutorialsninja.com/demo");


});