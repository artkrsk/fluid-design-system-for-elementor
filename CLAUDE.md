# CLAUDE.md

## Role

Adds fluid typography/spacing presets to Elementor. Each preset compiles to a CSS `clamp()` formula
exposed as a `--arts-fluid-preset--{id}` variable, so sizes scale smoothly between a min and max
screen width instead of snapping at breakpoints. Two layers bound by frozen string contracts:

- **PHP (`src/php/`)** — admin group-management UI + Elementor Kit / Site-Settings integration. Owns
  persistence (WP options + Kit repeater meta), the Site Settings tab, AJAX, and the WP
  Abilities / MCP surface.
- **TypeScript (`src/ts/`)** — live preset editing inside Elementor editor panels. Extends control
  views, drives the preview iframe's CSS variables, and tracks undo/redo via an Elementor hook system.

## Elementor v4 (atomic editor / elements) — out of scope

This plugin targets the **classic (v3) editor only**. The `Units` manager's `'fluid'` `size_unit`
injection and the `addControlView` control views do **not** reach v4 **atomic** widgets — those are React
prop-type controls (no `size_units` to inject, no `addControlView`).

A v4 integration via the **Variables** system was spiked and deliberately dropped (2026-07). A third-party
type registers fine (`elementor/variables/register` + `registerVariableType`) and emits
`:root { --…: clamp(…) }`, but the spike never got it into the atomic size picker (forcing
`variableType: 'size'` + `isCompatible` didn't surface it). The only native type holding an arbitrary
`clamp()` is `global-custom-size-variable`, which Elementor through 4.4.4 gates behind Pro — a regression
against this plugin's free+Pro reach. And the surface is undocumented alpha/beta.

Revisit only if Elementor ships a stable documented API.

## Research before guessing (3rd parties)

Never answer questions about external code from training memory — pull authoritative data first.

- Elementor core/Pro → `elementor-backend` (PHP) / `elementor-frontend` (JS); WordPress core →
  `wordpress-internals`; other 3rd-party plugins → `plugin-internals`; `@arts/*` → `arts-framework`
- Any library / framework / CLI / tooling docs (CI, dev server, test runners, build, linters) →
  `context7` MCP — fetch current docs even for well-known tools; APIs drift.
- `chrome-devtools` MCP only when a change must be _seen_ (rendered preview, layout, editor UI); skip
  it for logic a headless test covers.

## Layout

```
src/php/  (namespace Arts\FluidDesignSystem\, PSR-4 → src/php/)
  Plugin.php              bootstrap; get_managers_classes() registry + add_actions/add_filters
  Base/                   thin local subclasses of the arts/* framework Plugin/Manager/ManagersContainer
  Managers/
    ControlRegistry       control-ID generate/parse (frozen pattern)
    CSSVariables          CSS-var constants + clamp() formula builder
    Data / GroupsData     custom-group CRUD (WP options) / aggregate builtin+custom+filter groups
    Units                 inject 'fluid' size unit into eligible controls; optimize generated CSS
    Abilities             WP Abilities API + MCP server
    Options Extension Compatibility Notices
    Admin/                admin page, asset enqueue, Tabs/Groups (AJAX, Handlers, View)
  Services/KitRepeaterService   Kit repeater-meta CRUD (add/get/update/delete/move item)
  Elementor/
    Tabs/FluidTypographySpacing   Site Settings tab; builds fluid-preset repeater controls
    Units/Fluid/Module            editor AJAX handlers (preset data for control dropdowns)
  admin/css|js/           plain jQuery/CSS for the admin Groups page — copied verbatim with the
                          PHP tree, never compiled by the TS/SCSS build

src/ts/  (all .ts; entry index.ts)
  index.ts                registers control views on 'elementor/init'; hook system on 'elementor/init-components'
  components/Component.ts  $e component; maps Elementor commands → hook classes
  hooks/                   HookOnRepeater{Add,Remove,Reorder}, HookOnKitSettingsSave
  views/                   Base* mixins + Dimensions/Slider/Gaps/RepeaterRow/GlobalStyleRepeater views
  managers/                CSSManager, StateManager, DataManager, PreviewSizeManager (singletons);
                           PresetDialogManager (static, create/edit preset dialog)
  services/presetAPI.ts    PresetAPIService — editor AJAX wrappers
  constants/               STYLES (+ FORMULA var names), ELEMENTOR, API, VALUES
  utils/ interfaces/ types/  helpers

src/styles/               editor SCSS, compiled by the build (entry index.scss)
docs/                     VitePress user docs — `pnpm dev` serves these, not the plugin
```

## Public API

**PHP managers** (resolved through the `Plugin` managers container; register new ones in
`get_managers_classes()`):

- `ControlRegistry` — `get_custom_group_control_id($id): string` → `fluid_custom_{id}_presets`;
  `parse_control_id($id): array|false` → `['type'=>'builtin'|'custom','group_id'=>…]`; builtin/custom
  group metadata.
- `CSSVariables` — `get_clamp_formula($min,$max,$minScreen?,$screenRange?): string` — both screen args
  are **unitless**; the 4th is the min-to-max screen **range** used as the scaling divisor, not the max
  breakpoint; `get_typed_arithmetic_css()` → the `@supports` block that switches the formula's term;
  `get_screen_css()` → the registered `--arts-fluid-screen` on `:root`;
  `get_css_var_preset($id): string` → `--arts-fluid-preset--{id}`.
- `Data` — custom-group CRUD over option `arts_fluid_design_system_custom_groups`, + main-group ordering.
  `get_custom_groups()` also returns groups registered in code through the
  `arts/fluid_design_system/registered_groups` filter: never stored, can't be renamed or deleted.

**PHP service** — `KitRepeaterService` (static): `get_item / update_item / delete_item ($kit,
$control_id, $item_id, …)`, plus `move_item($kit, $from_control_id, $to_control_id, $item_id)`.
`add_item($kit, $control_id, $item)` is only a buffered pass-through to Elementor's own
`$kit->add_repeater_row()`: under Internal Embedding, some supported Elementor versions make that call print the
Kit `<style>` into admin-ajax / WP-CLI output (elementor/elementor#37468), so never call `add_repeater_row()`
directly and never write the row yourself.

**JS managers** (singletons; nothing in this repo reads the `window.artsFluidDesignSystem.dataManager` global):

- `CSSManager` — `setCssVariable(id, clampFormula)` / `unsetCssVariable(id)` (writes
  `unset !important`) / `restoreCssVariable(id)` (drops every override rule for it), on a
  `<style id="fluid-design-system-for-elementor-style">` in the preview iframe.
- `StateManager` — undo/redo bookkeeping: removed items and recent removals.
- `DataManager` — caches editor preset data; `getGroups()` fetches the group list fresh per call
  (deduping concurrent callers) since groups change outside the editor; `addPreset`/`updatePreset`
  patch the cache after a write so the dropdowns rebuild without a refetch; `invalidate()` on Kit save.
- `PreviewSizeManager` — resizes the preview iframe to the min/max screen anchor for in-context editing.

## Hooks & contracts

**Installs (WP / Elementor):**

- `elementor/init` (register control views), `elementor/init-components` (register hook system),
  `elementor/element/after_section_end` (inject fluid unit), `elementor/ajax/register_actions`
  (editor AJAX), `elementor/editor/*_enqueue_*` (assets), `elementor/css-file/post/parse` +
  `elementor/files/css/selectors` (generated-CSS cleanup), `elementor/frontend/after_register_styles`
  (screen width and typed-arithmetic `@supports` block as inline style on `elementor-frontend`; not `after_enqueue_styles`,
  which can run after the handle already printed).
- `admin_menu`, `admin_enqueue_scripts`, `wp_ajax_fluid_design_system_admin_action` (admin UI; nonce
  `fluid_design_system_ajax_nonce`).
- `wp_abilities_api_init`, `wp_abilities_api_categories_init`, `wp_after_execute_ability`,
  `mcp_adapter_init` — all no-ops when those APIs are absent.
- Filters into the bundled `arts/elementor-extension`: `arts/elementor_extension/tabs/tabs` (Site Settings tab), and
  `artsfluidds/arts/elementorextension/plugin/{config,strings}` (minimum versions and name in its admin notices).
  arts/base builds the last two from the Strauss-prefixed class name, so they carry the prefix and no underscore.

**Editor AJAX actions** (`arts_fluid_design_system_*`): `presets`, `get_groups`, `save_preset`,
`update_preset`. Elementor's `elementor_ajax` checks only the nonce, which any logged-in user gets: reads gate
on `edit_posts`, writes on the Kit's `is_editable_by_current_user()` and a unit allowlist (Elementor writes
`{{min.unit}}` into the Kit CSS unescaped).

**Internal JS hook system** — registered as `$e` component namespace
`fluid-design-system-for-elementor-hooks`. Before/After hooks intercept
`document/repeater/{insert,remove,move}` and `document/save/save`:

```
remove (Before): StateManager.markItemAsRemoved + setRecentRemoval → CSSManager.unsetCssVariable
insert (After):  undo    → CSSManager.restoreCssVariable + markItemAsRestored
                 reorder → CSSManager.restoreCssVariable + deleteRecentRemoval
move   (After):  CSSManager.restoreCssVariable for the moved row
save   (After):  DataManager.invalidate()   (published Kit only)
```

## Frozen contracts (must stay identical across both layers)

- **Control IDs** — builtin `fluid_spacing_presets`, `fluid_typography_presets`; custom
  `fluid_custom_{group_id}_presets`. PHP: `ControlRegistry::parse_control_id()`, which also still
  accepts the legacy `fluid_{group_id}_presets` form. JS: `isFluidPresetRepeater()` in
  `utils/controls.ts` — it prefers the control's `is_fluid_preset_repeater` model flag (set by
  `FluidTypographySpacing`) and only falls back to matching those ID patterns.
- **CSS-var prefix** — `--arts-fluid-preset--`. PHP `CSSVariables::CSS_VAR_PRESET_PREFIX` **must equal**
  JS `STYLES.VAR_PREFIX`. Change one without the other and preview rendering silently breaks.
- **clamp() formula** — PHP `CSSVariables::get_clamp_formula()` and JS `generateClampFormula()` emit the
  same string, pinned by `tests/fixtures/clamp-formulas.json` (both test suites read it). It carries two
  terms: the legacy px-only term for engines without CSS typed arithmetic and the unit-aware term,
  picked by `--arts-fluid-typed` / `--arts-fluid-vw` / `--arts-fluid-px`, which only the
  `@supports (width: calc(1px * (1px / 1px)))` block sets (JS `FORMULA` in `constants/STYLES.ts`).
  Both terms take the screen width from `--arts-fluid-screen`, `100vw` registered as a `<length>` on `:root`: iOS
  Safari drops the CSS transitions of an element with a viewport unit in its own styles whenever its toolbar moves,
  and an element inherits a registered length without the unit. So never write `100vw` into the formula itself.
  Values typed into a control are stored as the whole formula: `Units::optimize_fluid_css_post_parse()` updates the
  ones saved by older versions as Elementor writes its CSS.
  Missing block = the legacy result, never a broken value. `parseClampFormula()` reads only
  `min(A, B)` and `calc((A)`, so formulas saved by older versions still parse. Changing the formula:
  regenerate the fixture; the release's version bump clears Elementor's CSS once (arts/base
  `CacheClear::on_version()` in `Plugin::add_actions()`) so cached Kit CSS picks it up. Never put `;` in it: Elementor splits selector values on `;`.
  e2e: every Playwright project pins the term it must render (`metadata.typedArithmetic`, checked by
  the `typedArithmetic` fixture); `firefox-legacy` (weekly) turns the feature off to cover the legacy term.
- **Abilities / MCP** — ability category and MCP server ID are both `fluid-design-system`; abilities
  are namespaced `fluid/*` (list/get/create/rename/delete groups; list/get/create/update/delete/move
  presets). Reads gate on `edit_posts`, writes on `manage_options`.
- **Kit settings keys** — preset repeaters live under their control IDs in Kit meta; global screen
  bounds `min_screen_width` / `max_screen_width` (defaults 360 / 1920).
- **WP options** — `arts_fluid_design_system_custom_groups`, `arts_fluid_design_system_main_group_order`,
  `arts_elementor_cache_fluid-design-system` (written by arts/base `CacheClear`).

## Gotchas / invariants

- **Never bypass the Kit API.** Create via `KitRepeaterService::add_item()`; update/delete/move via
  `KitRepeaterService`, which saves through the Kit (`page`) settings manager (meta only, so it then
  deletes the cached Kit CSS) **and** mirrors to the autosave document. Writing Kit meta directly desyncs the open editor. The admin cross-group snapshot
  (`Admin/Tabs/Groups/AJAX`) is the lone exception — it rewrites the whole settings array through the
  `page` manager and does **not** mirror to autosave.
- **AbortController cleanup is mandatory.** Control-view `onDestroy()` must `abort()` every per-setting
  `AbortController` and unregister the preview switcher, then `callSuper`. Skipping it leaks listeners
  across panel re-renders.
- **Mixin-based view extension.** The Slider/Dimensions/Gaps views are Backbone mixins, not subclasses:
  `editor.modules.controls.<Type>.extend({...BaseControlView, ...Base<Type>ControlView},
{...BaseControlViewStatic})`, registered via `editor.addControlView()`. Add control support by
  composing the existing Base mixins.
- **Undo/redo timing.** Outside undo, re-inserting an id still held in `StateManager`'s `recentRemovals`
  counts as a reorder. The 200ms window only drives pruning (on an insert that matched neither restore
  branch), so age isn't checked at re-insert; don't change either casually.
- **Fluid unit is opt-in per control.** `Units` only adds `'fluid'` to controls whose `size_units`
  already include `'custom'`; eligibility is filterable, not universal.
- **Off-limits to grep.** Never search `src/` for Elementor's own internals or `@arts/*` framework
  code — use the research agents (see _Research before guessing_ above).

## Dependencies & build

- **Composer:** `arts/base`, `arts/elementor-extension`, `arts/utilities`. Strauss prefixes
  these into `vendor-prefixed/` under `ArtsFluidDS\` (classmap-autoloaded) so the shipped plugin can't
  collide with other Arts plugins — it runs automatically on `composer install`/`update`, or by hand via
  `composer prefix-namespaces`.
- **QA:** PHPStan `level: max` (PHP 8.0 target) over `src/php`; PHPCS (`ArtsFramework`); Biome;
  Vitest unit tests with coverage thresholds; Playwright e2e; knip as a hard gate, fallow advisory.
  Locally: `pnpm test`, `pnpm exec tsc --noEmit`, `pnpm exec biome check`, `composer check` (PHPCS +
  PHPStan), `composer test:php:unit`. PHP integration suites and e2e need wp-env; see
  `.github/workflows/test.yml`.
- **Build:** the runner is shared — `@arts/wp-plugin-tooling` (`arts-wp`), not an in-repo pipeline; its
  mechanics are documented there. `pnpm dev:plugin` (watch) / `pnpm build` are allowed after checking
  matching process commands, working directories, and shared outputs. Reuse a suitable watcher or
  perform a coordinated targeted restart; serialize conflicting writers. `pnpm build` assembles the
  distributable in `dist/<slug>/` (main file and readme.txt from `src/wordpress-plugin/`) and zips it;
  JS/CSS compile to `src/php/libraries/fluid-design-system-for-elementor/` (inside `dist/<slug>/` for a build,
  in the repo under `dev:plugin`; slug-derived — the enqueue paths in `Managers/Compatibility.php` must match).
- **wp-env** (ports 8882/8883) mounts `./dist/<slug>`, not `src/`: `pnpm build` before `wp-env start|run`,
  and `wp-env stop` before rebuilding, since its `tests` mapping mounts into `dist/` and the build then fails
  with `EACCES … dist/<slug>/tests`.

## Release & version stamping

Fleet rules (composer.json as version/meta source, readme.txt changelog grammar) live in
`~/Projects/Plugins/CLAUDE.md`. Repo specifics:

- `Requires PHP` / `Requires at least` / `Tested up to` come from composer.json's `wordpress` object;
  name/description/URI/license/text domain from its `plugin` object. Hand-editing those fields in
  `src/wordpress-plugin/` gets overwritten on the next stamp.
- `pnpm exec arts-wp changelog sync` regenerates CHANGELOG.md from readme.txt, never the reverse.
- **Release flow:** readme.txt changelog entry first, then `pnpm release <patch|minor|major|x.y.z>` — it
  refuses a dirty tree, gates on the changelog, bumps composer.json, stamps, syncs CHANGELOG.md, commits
  and tags. Pushing the `v*` tag runs `release.yml`: GitHub release + wp.org SVN deploy, validating that
  plugin header / readme.txt / package.json all match the tag version.
- **Automated path:** `prepare-release.yml` (weekly, or manual with `dry_run` unticked) opens a
  `release/x.y.z` PR; merging it makes `cut-release.yml` tag the merge commit, which starts `release.yml`.

**Stack:** PHP 8.0+ · WordPress 6.0+ · Elementor 3.27+ · ES2022 / TypeScript · SCSS · pnpm
