/** Custom preset without fluid values, as added via the `arts/fluid_design_system/custom_presets` filter */
export interface ICustomPreset {
  id: string
  value: string
  title: string
  display_value?: string | boolean
}
