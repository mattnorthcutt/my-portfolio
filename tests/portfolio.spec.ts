import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  ['/my-portfolio/', 'Matthew Northcutt'],
  ['/my-portfolio/projects/diy-project-planner/', 'DIY Project Planner'],
  ['/my-portfolio/projects/modforge/', 'ModForgeFS'],
] as const

for (const [path, title] of pages) {
  test(`${title} opens directly, reloads, and has accessible content`, async ({ page, request }) => {
    expect((await page.goto(path))?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    expect((await page.reload())?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()

    for (const image of await page.getByRole('img').all()) {
      const source = new URL((await image.getAttribute('src'))!, page.url())
      expect(source.pathname).toMatch(/^\/my-portfolio\/images\//)
      const response = await request.get(source.href)
      expect(response.ok()).toBe(true)
      expect(response.headers()['content-type']).toMatch(/^image\//)
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(result.violations).toEqual([])
  })
}

test('keyboard skip and featured project navigation', async ({ page }) => {
  await page.goto('/my-portfolio/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.getByRole('link', { name: 'Read DIY Project Planner case study' }).click()
  await expect(page).toHaveURL(/\/my-portfolio\/projects\/diy-project-planner\/$/)
  await page.getByRole('link', { name: 'Selected work' }).click()
  await page.getByRole('link', { name: 'Read ModForgeFS case study' }).click()
  await expect(page).toHaveURL(/\/my-portfolio\/projects\/modforge\/$/)
})
