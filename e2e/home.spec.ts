import { test, expect } from '@playwright/test';

test.describe('Portfolio home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page loads and shows the hero heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('hero section is visible', async ({ page }) => {
    const heroSection = page.getByLabel('Hero');
    await expect(heroSection).toBeVisible();
  });

  test('projects section is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /projects/i })).toBeVisible();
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

  test('contact form validates required fields', async ({ page }) => {
    await page.getByRole('button', { name: /send/i }).click();
    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(page.getByText(/email is required/i)).toBeVisible();
    await expect(page.getByText(/message is required/i)).toBeVisible();
  });

  test('page title is set', async ({ page }) => {
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  });

  test('admin link is visible in footer', async ({ page }) => {
    await expect(page.getByRole('link', { name: /admin/i })).toBeVisible();
  });
});

test.describe('Admin page', () => {
  test('shows login form when not authenticated', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: /admin login/i })).toBeVisible();
    await expect(page.getByLabel(/admin email/i)).toBeVisible();
    await expect(page.getByLabel(/admin password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
  });

  test('has a link back to portfolio', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.getByRole('link', { name: /back to portfolio/i })).toBeVisible();
  });
});
