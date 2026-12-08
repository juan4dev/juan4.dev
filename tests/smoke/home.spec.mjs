import { test, expect } from '@playwright/test';

test('mobile navigation stays readable over the projects section', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'projects' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('html')).toHaveClass(/dark/);
  const links = await nav.getByRole('link').evaluateAll(elements =>
    elements.map(element => element.getBoundingClientRect().top),
  );
  expect(new Set(links).size).toBe(1);
  await expect(nav).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

});
