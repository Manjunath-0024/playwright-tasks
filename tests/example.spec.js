// @ts-check
import { test, expect } from '@playwright/test';
import { validateHeaderValue } from 'node:http';

test('has title', async ({ page }) => {
  await page.goto("https://www.amazon.in/")
  await page.getByPlaceholder('Search Amazon.in').fill("lg smart tv")
 // await page.locator("nav-search-submit-button").click()
 await page.getByRole('button',{name:"Go"}).click()
  await page.locator("//span[normalize-space()='XIAOMI']").click()

  await page.waitForTimeout(3000)
 
 
 
  
});


