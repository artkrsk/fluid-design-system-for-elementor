/** Elementor editor AJAX action identifiers, registered by the PHP Units/Fluid/Module */
export const AJAX_ACTIONS = {
  /** Fetch every preset group for the control dropdowns, filter-added ones included */
  FETCH_PRESETS: 'arts_fluid_design_system_presets',

  /** Save a new fluid preset to database */
  SAVE_PRESET: 'arts_fluid_design_system_save_preset',

  /** Update an existing fluid preset in database */
  UPDATE_PRESET: 'arts_fluid_design_system_update_preset',

  /** Fetch preset group metadata */
  GET_GROUPS: 'arts_fluid_design_system_get_groups'
} as const

/** Default AJAX request parameters */
export const AJAX_DEFAULTS = {
  /** Default search data for preset fetching */
  FETCH_PRESETS: { search: '' }
} as const
