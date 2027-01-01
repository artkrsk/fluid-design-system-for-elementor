=== Fluid Design System for Elementor ===
Contributors: artemsemkin
Tags: typography, spacing, responsive, fluid, elementor
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 8.0
Stable tag: 2.8.2
License: GPLv3
License URI: https://www.gnu.org/licenses/gpl-3.0
Text Domain: fluid-design-system-for-elementor
Donate link: https://buymeacoffee.com/artemsemkin
GitHub Plugin URI: https://github.com/artkrsk/fluid-design-system-for-elementor

Create fluid typography & spacing presets natively in Elementor — no CSS clamp formulas, no breakpoints, just seamless responsive design.

== Description ==

**Design once. Scale everywhere.**

Fluid Design System for Elementor is a small yet powerful add-on that brings fluid typography and spacing presets directly into Elementor's interface — helping you create fully responsive designs that scale naturally across every screen size, from tiny phones to ultra-wide desktops.

🎯 *Think of it like color presets — but for padding, font sizes, and layout gaps.*

🎥 **[Video Tutorials](https://artkrsk.github.io/fluid-design-system-for-elementor/guide)**

With just a few clicks, you can:
- Define minimum and maximum values for typography or spacing.
- Apply those values using a new "fluid" unit inside any Elementor control.
- Watch your design scale smoothly—no coding or media queries required.
- Organize your presets into custom groups (e.g. "Border Radius", "Thumbnail Sizes") for better management.

Say goodbye to manually tweaking every breakpoint. Say hello to automatic, intelligent design scaling with organized preset management.

= ✅ Used in these themes =

These portfolio themes take their spacing from this plugin's presets. Each has a live demo:

* **[Velum](https://artemsemkin.com/themes/velum/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=fluid-design-system-for-elementor)**: for architects and interior designers
* **[Trigger](https://artemsemkin.com/themes/trigger/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=fluid-design-system-for-elementor)**: for photographers and filmmakers
* **[Asli](https://artemsemkin.com/themes/asli/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=fluid-design-system-for-elementor)**: for photographers and creative studios

== How It Works ==

❓ **What Does "Fluid" Mean?**

Traditionally in Elementor, you need to set separate values for each breakpoint — for example, one font size for desktop, another for tablet, and another for mobile.

While this gives some control, it has two major downsides:
- 🧩 **It's rigid**: You only define styles for specific screen widths, leaving awkward gaps in between where the design may not scale smoothly.
- ⏱️ **It's time-consuming**: Updating styles across multiple breakpoints for every section and element becomes a repetitive, manual process.

💡 **Fluid Design System solves this.**
Instead of setting fixed values for each breakpoint, you define just two—a minimum and a maximum — and the plugin automatically generates a smooth scaling behavior in between. This means:
- One preset handles all screen sizes.
- You get consistent design and spacing across the entire site.
- You save time and reduce manual effort.
- You can organize presets into groups for different projects or design systems.

This plugin introduces **Fluid Units**, powered by CSS `clamp()` and custom presets, allowing your design to scale automatically across all screen sizes.

Here's how it works in real scenarios:

### ✍️ Fluid Typography Example
- Old way: 24px (mobile), 36px (tablet), 72px (desktop)
- Fluid way: One preset: min = 24px, max = 72px
- Result: Text scales smoothly and proportionally on all devices.

### 📦 Fluid Spacing Example
- Old way: 40px (mobile), 80px (tablet), 160px (desktop)
- Fluid way: One preset: min = 40px, max = 160px
- Result: Section padding adjusts naturally without breakpoints.

### 🔗 Fluid Gaps Example
- Gap between elements: 20px (mobile) to 60px (desktop)
- Result: Even spacing between containers and widgets on any screen.

❓ **Why not Just Use `vw` or `vh` Units?**

While viewport units like `vw` can scale elements based on screen width, they often lack control — your text might become unreadably small or overly large. The Fluid Design System solves this by generating `clamp()` values behind the scenes, so your designs stay within defined min/max boundaries. This gives you the flexibility of responsive scaling, combined with the precision of design tokens.

👉 Behind the scenes, the plugin creates CSS variables like: `clamp(24px, 5vw, 72px)` which Elementor then uses across typography, spacing, padding, margin, and more.

== Installation ==

1. Install and activate the plugin from the Plugins screen in WordPress.
2. Make sure Elementor plugin is installed and activated
3. Go to Elementor Editor > Site Settings > Fluid Typography & Spacing to create your presets
4. Select "fluid" unit in Elementor controls to use your presets
5. Once applied, your designs will fluidly scale across all screen sizes!

== How to Use ==

Follow these steps to set up and use the Fluid Design System in your Elementor projects.

= 📐 Step 1: Configure Fluid Breakpoints =

1. Go to Elementor > Site Settings
2. Navigate to the "Fluid Typography & Spacing" tab
3. In the "Breakpoints" panel, set your:
   - Minimum Screen Width (e.g., 360px for mobile)
   - Maximum Screen Width (e.g., 1920px for desktop)

= 🧰 Step 2: Create Your Presets =

1. In the same "Fluid Typography & Spacing" tab:
   - Go to "Typography Presets" to create fluid font size presets
   - Go to "Spacing Presets" to create fluid spacing presets
2. For each preset:
   - Give it a descriptive name
   - Set minimum and maximum values
   - Optionally set custom breakpoints for this preset

= 🎨 Step 3: Apply Your Presets =

1. Edit any page with Elementor
2. In any control that supports custom units (typography, spacing, etc.):
   - Select "fluid" as the unit
   - Choose your preset from the dropdown
3. Watch your design smoothly adapt to different screen sizes

= 🔧 Step 4: Fine-tune Your Design =

1. Use the live preview to see how your presets work
2. Adjust preset values if needed
3. Create additional presets for different design needs

= Why Use Fluid Design System? =

* **Perfect Responsiveness**: Create websites that look flawless on every device, from mobile phones to large desktop screens including all intermediate sizes
* **Design Consistency**: Maintain perfect spacing and typography harmony across your entire website
* **Time-Saving**: Eliminate manual breakpoint adjustments with intelligent fluid scaling
* **Future-Proof**: Seamlessly integrates with Elementor's latest features and updates
* **User-Friendly**: Manage everything through Elementor's familiar interface - **no coding or CSS knowledge required**

= Key Features =

* **Inline fluid values** - Set values directly in controls ("20px ~ 100px") without visiting Site Settings
* **Save as Preset** - Convert inline values into reusable presets with one click
* Create unlimited fluid typography and spacing presets with custom minimum and maximum values
* Define global breakpoints or set custom breakpoints for individual presets
* Real-time preview of changes in the Elementor editor
* Works with all Elementor widgets and elements
* Compatible with any WordPress theme including Elementor's Hello theme
* Full support for Elementor's responsive controls and additional breakpoints
* Mix different units (px, em, rem) in your presets for ultimate flexibility

= Common Use Cases =

* **Fluid Typography**: Create responsive headings and text that maintain perfect proportions across all devices
* **Consistent Spacing**: Design section padding and margins that adapt smoothly to any screen size
* **Responsive Grids**: Build fluid grid layouts with perfect spacing between elements
* **Typography Scale**: Set up a complete typography system that works flawlessly everywhere
* **Container Spacing**: Create fluid containers that maintain perfect proportions on all devices
* **Element Gaps**: Design consistent gaps between elements that scale naturally

== Frequently Asked Questions ==

= Do I need to know CSS to use this plugin? =

No coding or CSS knowledge required. Everything is managed through Elementor's familiar interface.

= Will this work with my Elementor widgets? =

Yes! The fluid units are available in any Elementor control that supports "custom" units, including typography, spacing, paddings, margins, gaps and more.

= Will this work with my current theme? =

Yes! The plugin works with any WordPress theme, including the default Hello theme by Elementor.

= Will this slow down my website? =

No! The plugin uses Elementor's native CSS generation system, ensuring optimal performance. The fluid calculations are done once during CSS generation, not during page load.

= How is this different from using viewport units like `vw` or `vh`? =

Viewport units (like `vw`) scale based on the entire screen width, but they have no upper or lower limit — which can lead to text or spacing being too small on mobile or too large on desktops. Fluid units in this plugin use CSS `clamp()` behind the scenes, which means you define a minimum and maximum value. The result scales smoothly between those values — giving you precise, predictable, and accessible designs across all screen sizes.

= Can I use different units (px, em, rem) in my presets? =

Yes! You can mix different units in your presets, like using "3em" as a minimum value and "160px" as a maximum value.

= Can I use custom breakpoints for different presets? =

Yes! You can set global breakpoints or define custom breakpoints for each individual preset. The default values (360px to 1920px) are just suggestions - you can set any values that work best for your design.

= Does this plugin support AI agents / MCP? =

Yes. On WordPress 6.9+ with the [MCP Adapter](https://github.com/WordPress/mcp-adapter) plugin active, the plugin registers a `fluid-design-system` MCP server for managing presets and preset groups. AI agents like Claude Code can list, create, update, move, and delete presets programmatically. See the [Developer Reference](https://artkrsk.github.io/fluid-design-system-for-elementor/developers) for connection details.

= What browsers are supported? =

The plugin uses the CSS `clamp()` function, which is supported by all modern browsers, including:
- Chrome 79+
- Firefox 75+
- Safari 13.4+
- Edge 79+
- Opera 66+
- iOS Safari 13.4+
- Android Chrome 79+

== Screenshots ==

1. Fluid Typography & Spacing settings panel in Elementor Site Settings
2. Creating a new "small" fluid spacing preset with min/max values
3. Applying fluid unit for "padding" control
4. Applying fluid unit for "typography" control
5. Applying fluid unit for "gaps" control

== Changelog ==

= 2.8.2 – December 29, 2026 =
* fixed: the unsaved-changes warning on the Groups page no longer disappears too early.
* fixed: AI assistants can no longer save a preset into a group that doesn't exist.
* fixed: inherited preset labels on tablet and phone match the other preset labels.

= 2.8.1 – December 29, 2026 =
* fixed: sites with Elementor older than 3.27 now see a notice about the required version.
* fixed: notices about Elementor show this plugin's name, not "Arts Elementor Extension".

= 2.8.0 – December 17, 2026 =
* added: AI assistants can change an existing preset's min and max sizes.
* fixed: preset changes and deletions made by AI assistants show on the site right away.

= 2.7.2 – December 11, 2026 =
* security: saving a preset requires permission to edit Site Settings. Thanks to kta1kri.
* security: preset units are limited to px, rem, em, %, vw and vh.

= 2.7.1 – November 24, 2026 =
* improved: Elementor's CSS files are refreshed once after each plugin update.
* improved: confirmed compatibility with WordPress 7.2.

= 2.7.0 – November 16, 2026 =
* improved: fluid values in rem, em, % and other units now scale as smoothly as px.
* improved: fluid values can mix units, such as "16px ~ 3rem".
* improved: older browsers, such as iOS 18 and Firefox ESR, keep the previous scaling.
* improved: custom values from before this update get the new scaling once you edit them.

= 2.6.1 – October 27, 2026 =
* fixed: unlinking fluid padding, margin or gaps on tablet or mobile reset them to 0.

= 2.6.0 – October 13, 2026 =
* added: `arts/fluid_design_system/registered_groups` filter to add preset groups in code.
* added: groups added with this filter survive an Elementor Kit import.
* added: groups added with this filter can't be renamed or deleted by mistake.
* fixed: inline values like "20px ~ 100px" didn't scale on sites without any presets.
* fixed: "Save as Preset" could show an error although the preset was saved.
* fixed: AI assistants could get an unreadable reply after creating a preset.
* fixed: fluid controls kept showing the old preset after undo or redo.
* fixed: fluid controls and the "Save as Preset" dialog jumped in size while loading.

= 2.5.5 – September 21, 2026 =
* fixed: the number field stayed visible next to the preset dropdown of fluid controls.

= 2.5.4 – September 20, 2026 =
* improved: the plugin package is smaller.
* improved: updated build tools and dependencies for better stability and security.

= 2.5.3 – August 13, 2026 =
* improved: confirmed compatibility with WordPress 7.1.

= 2.5.2 – July 16, 2026 =
* improved: errors while saving a preset now show inside the preset dialog.
* improved: preset names display consistently after saving.
* fixed: the Escape key could close the preset dialog while it was saving.
* fixed: the Save button of "Edit Preset" could stay disabled on slow connections.
* fixed: groups created outside the editor didn't show in the dialog until a reload.
* fixed: retrying after a failed save could create duplicate presets.

= 2.5.1 – July 4, 2026 =
* improved: the editor no longer reloads the preset list on every Site Settings autosave.
* fixed: presets saved from the editor could disappear after saving Site Settings.
* fixed: requests from AI assistants caused a fatal error while Elementor was inactive.

= 2.5.0 – June 25, 2026 =
* added: preview a fluid value at its smallest and largest screen size while editing it.

= 2.4.1 – May 21, 2026 =
* improved: confirmed compatibility with WordPress 7.0.

= 2.4.0 – April 7, 2026 =
* improved: updated internal dependencies with latest security patches.
* fixed: fluid presets display correctly in the "Show global settings" preview.
* fixed: plugin styles and scripts didn't load on some hosts, such as Hostinger.

= 2.3.0 – March 22, 2026 =
* added: AI assistants can list, create, rename, move and delete presets.
* added: AI assistants can list, create, rename and delete preset groups.
* added: support for the WordPress Abilities API and an MCP server for AI assistants.
* fixed: background position and similar styles could break with a fluid preset.

= 2.2.2 – March 19, 2026 =
* fixed: with some Arts themes, widgets could still start twice in the editor.

= 2.2.1 – January 21, 2026 =
* fixed: with several Arts plugins active, widgets could start twice in the editor.

= 2.2.0 – January 13, 2026 =
* improved: enhanced security with better input validation.
* fixed: conflicts with themes and plugins that include older shared libraries.

= 2.1.0 – January 4, 2026 =
* added: edit a preset's name and values without opening Site Settings.
* improved: the page shows your preset changes as you type.
* improved: equal min and max values are joined by "=" instead of "~".

= 2.0.1 – January 3, 2026 =
* fixed: custom fluid values now apply to all sides when the sides are linked.

= 2.0.0 – December 29, 2025 =
* added: type fluid values like "20px ~ 100px" right in a control.
* added: save typed values as a reusable preset with one click.
* improved: full support for linked dimensions and gaps.

= 1.2.1 – December 28, 2025 =
* improved: presets with an empty size no longer cause display issues.
* fixed: preset min and max values were lost when you switched their unit.

= 1.2.0 – December 23, 2025 =
* improved: updated to modern PHP standards for improved security.
* updated: PHP 8.0 is now the minimum version.

= 1.1.3 – December 1, 2025 =
* improved: confirmed compatibility with WordPress 6.9.

= 1.1.2 – November 18, 2025 =
* improved: searching for a group name now shows all presets of that group.

= 1.1.1 – September 9, 2025 =
* improved: security fixes.

= 1.1.0 – September 9, 2025 =
* added: a page to manage preset groups (Elementor > Fluid Design System).
* added: create, edit and delete your own preset groups.
* added: drag and drop presets between groups.
* added: the page lists groups added in code and shows a code example.
* improved: presets with equal min and max values show one size instead of two.
* improved: presets added in code can show their value or a custom text (`display_value`).

= 1.0.6 – July 17, 2025 =
* added: em unit for the min and max values of presets.
* added: full support for negative values.
* improved: presets scale properly when the min value is larger than the max value.

= 1.0.5 – June 1, 2025 =
* added: `arts/fluid_design_system/custom_presets` filter to add presets in code.
* improved: the Elementor editor works faster with fluid values.

= 1.0.4 – May 30, 2025 =
* fixed: values with the "custom" unit displayed incorrectly in the Elementor editor.

= 1.0.3 – May 6, 2025 =
* fixed: PHP warning "Undefined array key" when saving presets.

= 1.0.2 – May 4, 2025 =
* fixed: an error on the Plugins page when Elementor was not active.

= 1.0.1 – April 29, 2025 =
* added: Settings link on the WordPress Plugins page.

= 1.0.0 – April 29, 2025 =
* Initial release.

== Upgrade Notice ==

= 1.0.0 =
Initial release of Fluid Design System for Elementor
