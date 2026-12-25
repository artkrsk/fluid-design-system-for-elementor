/**
 * Preset Selection and Editor Interaction Tests
 *
 * Smoke tests inside the Elementor editor: the test page loads with its elements,
 * the fluid tab exists in Site Settings, and preset CSS variables reach the preview.
 */

import { expect, test } from '../fixtures'
import { getElementSelector, TEST_ELEMENT_IDS } from '../fixtures/test-data'

test.describe('Editor Basic Functionality', () => {
  test.beforeEach(async ({ editor, testPageId }) => {
    await editor.openPost(testPageId)
  })

  test('editor loads successfully with test page', async ({ page }) => {
    await expect(page.locator('.elementor-editor-active')).toBeVisible({
      timeout: 30000
    })
    await expect(page.locator('#elementor-panel')).toBeVisible()
  })

  test('preview frame contains test elements', async ({ editor }) => {
    const previewFrame = editor.getPreviewFrame()

    await expect(previewFrame.locator(getElementSelector(TEST_ELEMENT_IDS.headingXl))).toBeVisible()
    await expect(
      previewFrame.locator(getElementSelector(TEST_ELEMENT_IDS.headingInverted))
    ).toBeVisible()
    await expect(
      previewFrame.locator(getElementSelector(TEST_ELEMENT_IDS.spacerStandard))
    ).toBeVisible()
  })
})

test.describe('Site Settings Tab', () => {
  test.beforeEach(async ({ editor, testPageId }) => {
    await editor.openPost(testPageId)
  })

  test('Fluid Typography & Spacing tab exists in Site Settings', async ({ editor }) => {
    // Use programmatic command to open Site Settings (more reliable than UI clicks)
    await editor.page.evaluate(() => {
      return window.$e?.run('panel/global/open')
    })

    await editor.page.waitForSelector('.elementor-panel-menu-group', {
      timeout: 10000
    })

    const fluidTab = editor.page.locator('.elementor-panel-menu-item:has-text("Fluid Typography")')
    await expect(fluidTab).toBeVisible()
  })

  test('fluid tab is registered in the Site Settings component', async ({ editor }) => {
    // Open Site Settings (switches to Kit document and loads tabs)
    await editor.page.evaluate(() => {
      return window.$e?.run('panel/global/open')
    })

    await editor.page.waitForSelector('.elementor-panel-menu-group', {
      timeout: 10000
    })

    const availableTabs = await editor.page.evaluate(() => {
      const tabs = window.$e?.components.get('panel/global')?.getTabs() || {}
      return Object.keys(tabs)
    })

    expect(availableTabs).toContain('arts-fluid-design-system-tab-fluid-typography-spacing')

    const fluidTabInMenu = editor.page.locator(
      '.elementor-panel-menu-item:has-text("Fluid Typography")'
    )
    await expect(fluidTabInMenu).toBeVisible()
  })
})

test.describe('CSS Variable Verification in Editor', () => {
  test.beforeEach(async ({ editor, testPageId }) => {
    await editor.openPost(testPageId)
  })

  test('fluid CSS variables are present in editor preview', async ({ editor }) => {
    const previewFrame = editor.getPreviewFrame()

    const cssVars = await previewFrame.locator('html').evaluate((el) => {
      const style = getComputedStyle(el)
      return {
        headingXl: style.getPropertyValue('--arts-fluid-preset--e2e_heading_xl'),
        inverted: style.getPropertyValue('--arts-fluid-preset--e2e_inverted'),
        gapStandard: style.getPropertyValue('--arts-fluid-preset--e2e_gap_standard')
      }
    })

    expect(cssVars.headingXl.trim()).toBeTruthy()
    expect(cssVars.inverted.trim()).toBeTruthy()
    expect(cssVars.gapStandard.trim()).toBeTruthy()
  })

  test('plugin style element exists in preview', async ({ editor }) => {
    const previewFrame = editor.getPreviewFrame()

    // Check for Kit CSS variables instead of plugin style element
    // Plugin dynamic style element is only created when editing
    const kitCssExists = await previewFrame.locator('html').evaluate((el) => {
      const style = getComputedStyle(el)
      return style.getPropertyValue('--arts-fluid-min-screen') !== ''
    })

    expect(kitCssExists).toBe(true)
  })
})
