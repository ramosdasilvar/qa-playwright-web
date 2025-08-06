import {test, expect } from '@playwright/test';

test.describe('Login tests', async () => {
  test('the user login with sucess', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    expect(await page.title()).toBe('Swag Labs');

    await page.waitForSelector('[data-test="username"]');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();

    expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
    const productTitle = page.locator('.header_secondary_container > span');
    await expect(productTitle).toHaveText('Products');
  });

  test('the user inserts wrong credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('abc123');

    await page.locator('[data-test="login-button"]').click();

    const errorText = await page.getByText('Epic sadface: Username and password do not match any user in this service');

    await expect(errorText).toBeVisible();
  });
})

