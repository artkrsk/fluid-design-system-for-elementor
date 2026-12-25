import type { $e, ElementorCommon, ElementorEditor } from '@artemsemkin/elementor-types'
import type { IArtsFluidDesignSystem, IArtsFluidDSStrings } from './interfaces'

declare global {
  interface Window {
    /** Elementor command system (already set when this bundle runs; hook classes read it at module scope) */
    $e?: $e
    /** Elementor editor instance (available after elementor/init) */
    elementor?: ElementorEditor
    /** Elementor common utilities (available before elementor/init-components) */
    elementorCommon?: ElementorCommon
    /** Underscore.js */
    _?: typeof import('underscore')
    /** Localized strings (initialized by wp_localize_script) */
    ArtsFluidDSStrings?: IArtsFluidDSStrings
    /** Plugin namespace (initialized in index.ts) */
    artsFluidDesignSystem: IArtsFluidDesignSystem
  }
}
