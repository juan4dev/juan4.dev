import { test, expect } from '@playwright/test';

test('home loads its assets and the project navigation works', async ({ page, baseURL }) => {
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => {
    if (new URL(response.url()).origin === new URL(baseURL).origin && response.status() >= 400) {
      failures.push(`${response.status()} ${response.url()}`);
    }
  });

  const response = await page.goto('/');
  expect(response.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Juan Lopez', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'See my experience' }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole('heading', { name: 'Full-stack developer at Altia' })).toBeInViewport();
  await page.locator('header a[href="/#projects"]').click();
  await expect(page).toHaveURL(/#projects$/);
  const marks = page.locator('#projects article').filter({
    has: page.getByRole('heading', { name: '4000 Marks', exact: true }),
  });
  await expect(marks.getByRole('link', { name: 'Open 4000 Marks' })).toHaveAttribute(
    'href',
    'https://juan4dev.github.io/4000marks/',
  );
  const projectImage = marks.getByRole('img', { name: '4000 Marks' });
  await expect(projectImage).toBeInViewport();
  await expect.poll(() => projectImage.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(failures).toEqual([]);
});

test('theme can be selected with the keyboard and survives a reload', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Choose color theme' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('button', { name: 'Dark', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await toggle.click();
  await page.getByRole('button', { name: 'Light', exact: true }).click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('mobile navigation stays readable over the projects section', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'projects' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('html')).toHaveClass(/dark/);
  const links = await nav.getByRole('link').evaluateAll(elements =>
    elements.map(element => element.getBoundingClientRect().top),
  );
  expect(new Set(links).size).toBe(1);
  await expect(nav).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

  const project = page.locator('#projects article').filter({
    has: page.getByRole('heading', { name: '4000 Marks', exact: true }),
  });
  await expect(project.getByText('TypeScript', { exact: true })).toBeVisible();
  await expect(project.getByText('PWA', { exact: true })).toBeVisible();
});
