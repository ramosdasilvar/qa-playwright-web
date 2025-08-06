import {test, expect } from '@playwright/test';

test('all product names names begin with "Sauce Labs', async ( { page } ) => {
  test.fail();
  // login step
  await test.step('login', async ()=> {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();
    });
  
  await test.step('product titlle verification', async () => {
    const titleListLocator = await page.locator('.inventory_item_name');
    const productTitleList = await titleListLocator.allTextContents();

    for(const item of productTitleList){
      await expect(item.slice(0, 10)).toBe('Sauce Labs');
    }

    await page.pause();
  })
});
