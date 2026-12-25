/**
 * Namespace Conflict Detection Tests
 *
 * These tests verify that Fluid Design System works correctly even when
 * another plugin/theme loads an older version of ArtsUtilities first.
 *
 * Test setup:
 * - "AAAA Arts Utilities Conflict Test" plugin loads FIRST (alphabetically)
 * - It registers a stub Arts\Utilities\Utilities class missing TypeGuards methods
 * - Fluid Design System loads after it and should use its own prefixed version
 *
 * These are the regression guard for Strauss prefixing: they fail the moment
 * the plugin resolves Arts\Utilities\Utilities instead of its own ArtsFluidDS\ copy.
 */

import { expect, test } from '@playwright/test'

const BASE_URL = process.env.WP_BASE_URL || 'http://localhost:8882'

test.describe('Namespace Conflict Handling', () => {
  /**
   * Track page errors during tests.
   * PHP fatal errors often manifest as JavaScript errors or 500 responses.
   */
  let pageErrors: string[] = []

  test.beforeEach(async ({ page }) => {
    pageErrors = []
    page.on('pageerror', (error) => {
      pageErrors.push(error.message)
    })
  })

  test('WordPress admin loads without fatal errors when conflict plugin is active', async ({
    page
  }) => {
    const response = await page.goto(`${BASE_URL}/wp-admin/plugins.php`)

    // Should not return 500 (PHP fatal error)
    expect(response?.status(), 'Admin should not return 500 error').toBeLessThan(500)

    // Verify we're on the plugins page (not an error page)
    await expect(page.locator('#wpbody-content'), 'Admin body should be visible').toBeVisible({
      timeout: 15000
    })

    await expect(
      page.locator('tr[data-slug="aaaa-arts-utilities-conflict-test"]:not(.plugin-update-tr)'),
      'Conflict test plugin should be listed'
    ).toBeVisible()

    await expect(
      page.locator('tr[data-slug="fluid-design-system-for-elementor"]:not(.plugin-update-tr)'),
      'Fluid Design System should be listed'
    ).toBeVisible()
  })

  test('both plugins are active simultaneously', async ({ page }) => {
    // wp-env auto-activates every configured plugin, so assert the coexistence
    // state directly instead of activating anything here.
    await page.goto(`${BASE_URL}/wp-admin/plugins.php`)

    await expect(
      page.locator(
        'tr[data-slug="aaaa-arts-utilities-conflict-test"]:not(.plugin-update-tr) .deactivate a'
      ),
      'Conflict plugin should be active'
    ).toBeVisible()

    await expect(
      page.locator(
        'tr[data-slug="fluid-design-system-for-elementor"]:not(.plugin-update-tr) .deactivate a'
      ),
      'Fluid Design System should be active'
    ).toBeVisible()

    const fatalErrors = pageErrors.filter(
      (e) =>
        e.includes('get_string_value') ||
        e.includes('get_array_value') ||
        e.includes('get_int_value') ||
        e.includes('Fatal error')
    )
    expect(fatalErrors, 'No TypeGuards-related fatal errors should occur').toHaveLength(0)
  })

  test('Fluid Design System admin page loads correctly', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/wp-admin/admin.php?page=fluid-design-system`, {
      waitUntil: 'domcontentloaded'
    })

    expect(response?.status(), 'FDS admin page should not return 500').toBeLessThan(500)

    await page.waitForLoadState('load')

    // Page should have content (not error message)
    await expect(page.locator('#wpbody-content'), 'Admin content should be visible').toBeVisible({
      timeout: 15000
    })

    await expect(
      page.locator('h2:has-text("Groups")'),
      'Groups heading should be visible'
    ).toBeVisible()

    const pageContent = await page.content()

    expect(pageContent.includes('Fatal error'), 'Page should not contain fatal error message').toBe(
      false
    )

    // The conflict plugin's own admin notice mentions get_string_value, so the name
    // counts as a failure only together with "Call to undefined method"
    const hasFatalMethodError =
      pageContent.includes('Call to undefined method') && pageContent.includes('get_string_value')
    expect(hasFatalMethodError, 'Page should not show fatal method call errors').toBe(false)
  })

  test('Elementor menu integration works without conflicts', async ({ page }) => {
    // Navigate to Elementor menu (simpler than opening full editor)
    await page.goto(`${BASE_URL}/wp-admin/admin.php?page=elementor`)

    await expect(page.locator('#wpbody-content'), 'Elementor admin should be visible').toBeVisible({
      timeout: 15000
    })

    // Verify no fatal errors occurred during Elementor initialization
    const pageContent = await page.content()
    const hasFatalError =
      pageContent.includes('Fatal error') ||
      (pageContent.includes('Call to undefined method') && pageContent.includes('ArtsUtilities'))

    expect(hasFatalError, 'Elementor should load without namespace-related fatal errors').toBe(
      false
    )

    expect(
      pageErrors.filter((e) => e.includes('get_string_value')),
      'No get_string_value errors should occur'
    ).toHaveLength(0)
  })
})

test.describe('Conflict Plugin Verification', () => {
  test('conflict plugin warning notice is displayed', async ({ page }) => {
    await page.goto(`${BASE_URL}/wp-admin/`)

    const warningNotice = page.locator(
      '.notice-warning:has-text("Arts Utilities Conflict Test Active")'
    )

    await expect(warningNotice, 'Conflict plugin warning should be visible in admin').toBeVisible()
  })
})
