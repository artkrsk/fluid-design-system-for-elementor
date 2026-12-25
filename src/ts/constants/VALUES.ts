/** Supported CSS units for fluid values */
const CSS_UNITS = ['px', 'rem', 'em', '%', 'vw', 'vh'] as const

/** Regex pattern for parsing value with unit (e.g., "20px", "1.5rem") */
export const VALUE_WITH_UNIT_PATTERN = new RegExp(`^(-?[\\d.]+)\\s?(${CSS_UNITS.join('|')})?$`, 'i')

/** Special value identifier for custom/inline fluid mode in dropdown */
export const CUSTOM_FLUID_VALUE = '__custom__' as const

/** UI default values */
export const UI_DEFAULTS = {
  /** Default placeholder text for inline min/max inputs */
  INLINE_INPUT_PLACEHOLDER: '0px'
} as const

/** UI timing constants (milliseconds) */
export const UI_TIMING = {
  /** Delay for Select2 dropdown render completion */
  DROPDOWN_RENDER_DELAY: 10,

  /** Delay before opening dialog after dropdown close (avoids conflicts) */
  DIALOG_OPEN_DELAY: 50,

  /** Delay for Select2 to process dropdown refresh before auto-selecting */
  PRESET_AUTO_SELECT_DELAY: 100
} as const

/** Select2 dropdown configuration constants */
export const SELECT2_CONFIG = {
  /** `minimumResultsForSearch` value that hides the dropdown search box */
  HIDE_SEARCH_BOX: -1
} as const
