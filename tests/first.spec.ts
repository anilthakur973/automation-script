import { test, expect } from '@playwright/test';

test.describe('QATestApp - Stable Automation FINAL FIX', () => {

  test('Validate navigation using test id', async ({ page }) => {

    await page.goto('https://personal-oajqxmji.outsystemscloud.com/QATestApp/Screen1');

    // ✅ IMPORTANT FIX: wait for full render
    await page.waitForLoadState('networkidle');

    // ✅ Extra safety (OutSystems needs this sometimes)
    await page.waitForTimeout(3000);

    // ✅ Now check tagged link directly (don't depend on text)
    const taggedLink = page.getByTestId('screen1-link-return-dashboard');

    await expect(taggedLink).toBeVisible({ timeout: 10000 });

    await taggedLink.click();

    await expect(page).toHaveURL(/QATestApp/);

  });

});