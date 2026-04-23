import { test, expect } from '@playwright/test';

test.describe('Portfolio home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page loads and shows the hero heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('hero section is visible', async ({ page }) => {
    const heroSection = page.locator('section').first();
    await expect(heroSection).toBeVisible();
    await expect(heroSection).toContainText(/developer/i);
  });

  test('projects section is visible with project cards', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /projects/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /project alpha/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /project beta/i })).toBeVisible();
  });

  test('contact section is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /contact/i })).toBeVisible();
  });

  test('contact form fields are present', async ({ page }) => {
    await expect(page.getByPlaceholder(/name/i)).toBeVisible();
    await expect(page.getByPlaceholder(/email/i)).toBeVisible();
    await expect(page.getByPlaceholder(/message/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /send/i })).toBeVisible();
  });

  test('contact form accepts user input', async ({ page }) => {
    await page.getByPlaceholder(/name/i).fill('Test User');
    await page.getByPlaceholder(/email/i).fill('test@example.com');
    await page.getByPlaceholder(/message/i).fill('Hello from Playwright!');

    await expect(page.getByPlaceholder(/name/i)).toHaveValue('Test User');
    await expect(page.getByPlaceholder(/email/i)).toHaveValue('test@example.com');
    await expect(page.getByPlaceholder(/message/i)).toHaveValue('Hello from Playwright!');
  });

  test('tech badges are visible in projects section', async ({ page }) => {
    await expect(page.getByText('React')).toBeVisible();
    await expect(page.getByText('TypeScript')).toBeVisible();
  });

  test('page title is set', async ({ page }) => {
    // The HTML title should be non-empty
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  });
});
