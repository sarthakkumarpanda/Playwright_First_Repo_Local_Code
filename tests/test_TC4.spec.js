const {test, expect} = require('@playwright/test')


test('listing elements', async ({page})=>{

    //understanding how wait mechanism works if list of items are returned


    await page.goto("https://tutorialsninja.com/demo");
    await page.waitForLoadState('networkidle');
    //console.log(await page.locator("//div[@class = 'caption']/descendant::a").first().textContent());
    await page.locator("//div[@class = 'caption']/descendant::a").last().waitFor();
   console.log(await page.locator("//div[@class = 'caption']/descendant::a").allTextContents());


   const devices = await page.locator("//div[@class = 'caption']/descendant::a").allTextContents();
   console.log(`Total devices found: ${devices.length}`);
   console.log(devices);



});