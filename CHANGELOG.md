# Changelog

## 2.8.2 – December 29, 2026

* fixed: the unsaved-changes warning on the Groups page no longer disappears too early.
* fixed: AI assistants can no longer save a preset into a group that doesn't exist.
* fixed: inherited preset labels on tablet and phone match the other preset labels.

## 2.8.1 – December 29, 2026

* fixed: sites with Elementor older than 3.27 now see a notice about the required version.
* fixed: notices about Elementor show this plugin's name, not "Arts Elementor Extension".

## 2.8.0 – December 17, 2026

* added: AI assistants can change an existing preset's min and max sizes.
* fixed: preset changes and deletions made by AI assistants show on the site right away.

## 2.7.2 – December 11, 2026

* security: saving a preset requires permission to edit Site Settings. Thanks to kta1kri.
* security: preset units are limited to px, rem, em, %, vw and vh.

## 2.7.1 – November 24, 2026

* improved: Elementor's CSS files are refreshed once after each plugin update.
* improved: confirmed compatibility with WordPress 7.2.

## 2.7.0 – November 16, 2026

* improved: fluid values in rem, em, % and other units now scale as smoothly as px.
* improved: fluid values can mix units, such as "16px ~ 3rem".
* improved: older browsers, such as iOS 18 and Firefox ESR, keep the previous scaling.
* improved: custom values from before this update get the new scaling once you edit them.

## 2.6.1 – October 27, 2026

* fixed: unlinking fluid padding, margin or gaps on tablet or mobile reset them to 0.

## 2.6.0 – October 13, 2026

* added: `arts/fluid_design_system/registered_groups` filter to add preset groups in code.
* added: groups added with this filter survive an Elementor Kit import.
* added: groups added with this filter can't be renamed or deleted by mistake.
* fixed: inline values like "20px ~ 100px" didn't scale on sites without any presets.
* fixed: "Save as Preset" could show an error although the preset was saved.
* fixed: AI assistants could get an unreadable reply after creating a preset.
* fixed: fluid controls kept showing the old preset after undo or redo.
* fixed: fluid controls and the "Save as Preset" dialog jumped in size while loading.

## 2.5.5 – September 21, 2026

* fixed: the number field stayed visible next to the preset dropdown of fluid controls.

## 2.5.4 – September 20, 2026

* improved: the plugin package is smaller.
* improved: updated build tools and dependencies for better stability and security.

## 2.5.3 – August 13, 2026

* improved: confirmed compatibility with WordPress 7.1.

## 2.5.2 – July 16, 2026

* improved: errors while saving a preset now show inside the preset dialog.
* improved: preset names display consistently after saving.
* fixed: the Escape key could close the preset dialog while it was saving.
* fixed: the Save button of "Edit Preset" could stay disabled on slow connections.
* fixed: groups created outside the editor didn't show in the dialog until a reload.
* fixed: retrying after a failed save could create duplicate presets.

## 2.5.1 – July 4, 2026

* improved: the editor no longer reloads the preset list on every Site Settings autosave.
* fixed: presets saved from the editor could disappear after saving Site Settings.
* fixed: requests from AI assistants caused a fatal error while Elementor was inactive.

## 2.5.0 – June 25, 2026

* added: preview a fluid value at its smallest and largest screen size while editing it.

## 2.4.1 – May 21, 2026

* improved: confirmed compatibility with WordPress 7.0.

## 2.4.0 – April 7, 2026

* improved: updated internal dependencies with latest security patches.
* fixed: fluid presets display correctly in the "Show global settings" preview.
* fixed: plugin styles and scripts didn't load on some hosts, such as Hostinger.

## 2.3.0 – March 22, 2026

* added: AI assistants can list, create, rename, move and delete presets.
* added: AI assistants can list, create, rename and delete preset groups.
* added: support for the WordPress Abilities API and an MCP server for AI assistants.
* fixed: background position and similar styles could break with a fluid preset.

## 2.2.2 – March 19, 2026

* fixed: with some Arts themes, widgets could still start twice in the editor.

## 2.2.1 – January 21, 2026

* fixed: with several Arts plugins active, widgets could start twice in the editor.

## 2.2.0 – January 13, 2026

* improved: enhanced security with better input validation.
* fixed: conflicts with themes and plugins that include older shared libraries.

## 2.1.0 – January 4, 2026

* added: edit a preset's name and values without opening Site Settings.
* improved: the page shows your preset changes as you type.
* improved: equal min and max values are joined by "=" instead of "~".

## 2.0.1 – January 3, 2026

* fixed: custom fluid values now apply to all sides when the sides are linked.

## 2.0.0 – December 29, 2025

* added: type fluid values like "20px ~ 100px" right in a control.
* added: save typed values as a reusable preset with one click.
* improved: full support for linked dimensions and gaps.

## 1.2.1 – December 28, 2025

* improved: presets with an empty size no longer cause display issues.
* fixed: preset min and max values were lost when you switched their unit.

## 1.2.0 – December 23, 2025

* improved: updated to modern PHP standards for improved security.
* updated: PHP 8.0 is now the minimum version.

## 1.1.3 – December 1, 2025

* improved: confirmed compatibility with WordPress 6.9.

## 1.1.2 – November 18, 2025

* improved: searching for a group name now shows all presets of that group.

## 1.1.1 – September 9, 2025

* improved: security fixes.

## 1.1.0 – September 9, 2025

* added: a page to manage preset groups (Elementor > Fluid Design System).
* added: create, edit and delete your own preset groups.
* added: drag and drop presets between groups.
* added: the page lists groups added in code and shows a code example.
* improved: presets with equal min and max values show one size instead of two.
* improved: presets added in code can show their value or a custom text (`display_value`).

## 1.0.6 – July 17, 2025

* added: em unit for the min and max values of presets.
* added: full support for negative values.
* improved: presets scale properly when the min value is larger than the max value.

## 1.0.5 – June 1, 2025

* added: `arts/fluid_design_system/custom_presets` filter to add presets in code.
* improved: the Elementor editor works faster with fluid values.

## 1.0.4 – May 30, 2025

* fixed: values with the "custom" unit displayed incorrectly in the Elementor editor.

## 1.0.3 – May 6, 2025

* fixed: PHP warning "Undefined array key" when saving presets.

## 1.0.2 – May 4, 2025

* fixed: an error on the Plugins page when Elementor was not active.

## 1.0.1 – April 29, 2025

* added: Settings link on the WordPress Plugins page.

## 1.0.0 – April 29, 2025

* Initial release.
