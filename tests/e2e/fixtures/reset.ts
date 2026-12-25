import { execSync } from 'node:child_process'
import * as path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** Repo root (this file lives at tests/e2e/fixtures/) */
const REPO_ROOT = path.resolve(__dirname, '../../..')

/** Plugin path inside the wp-env container (same constant as global-setup) */
const PLUGIN_PATH = '/var/www/html/wp-content/plugins/fluid-design-system-for-elementor'

/**
 * Resets seeded presets, groups, breakpoints and the test page to the exact
 * global-setup baseline. Mutating specs call this in beforeAll to start clean,
 * in afterAll so their writes don't reach later specs, or both. A Playwright
 * retry restarts the worker and re-runs beforeAll, wiping a failed attempt's
 * state.
 *
 * Costs one wp-env CLI round-trip (a few seconds) — call it per spec file,
 * not per test.
 */
export function resetTestState(): void {
  evalFixture('reset-state.php')
}

/**
 * Empties every preset repeater in the Kit (breakpoints kept) and drops the
 * cached Kit CSS. Pair with resetTestState() in afterAll.
 */
export function emptyKitPresets(): void {
  evalFixture('empty-presets.php')
}

/** Run a fixtures/ PHP script inside the wp-env CLI container */
function evalFixture(file: string): void {
  execSync(`pnpm exec wp-env run cli -- wp eval-file ${PLUGIN_PATH}/tests/e2e/fixtures/${file}`, {
    cwd: REPO_ROOT,
    stdio: 'pipe',
    timeout: 120000
  })
}
