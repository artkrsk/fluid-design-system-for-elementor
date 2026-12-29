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

= ✅ Used in Velum and Trigger themes =

My portfolio themes [Velum](https://artemsemkin.com/themes/velum/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=fluid-design-system-for-elementor) and [Trigger](https://artemsemkin.com/themes/trigger/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=fluid-design-system-for-elementor) both require Fluid Design System: their type and spacing come from its presets.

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
* security: preset names and units are now escaped when shown in the Elementor editor.

= 2.8.1 – December 29, 2026 =
* fixed: sites with Elementor older than 3.27 now see a notice about the required version.
* fixed: the notices about Elementor now show this plugin's name instead of "Arts Elementor Extension".

= 2.8.0 – December 17, 2026 =
* added: AI assistants can change an existing preset's min and max sizes.
* fixed: preset changes and deletions made by AI assistants show on the site right away.

= 2.7.2 – December 11, 2026 =
* security: creating or editing presets from the Elementor editor now requires permission to edit Site Settings. Thanks to kta1kri for the report.
* security: preset units are limited to px, rem, em, %, vw and vh.

= 2.7.1 – November 24, 2026 =
* improved: full compatibility with WordPress 7.2

= 2.7.0 – November 16, 2026 =
* improved: fluid values in rem, em, % and other units now scale across the full range, not only px values.
* improved: fluid values can mix units, such as "16px ~ 3rem".
* improved: browsers without the needed CSS support (iOS 18 and older, Firefox ESR) keep the previous px-based scaling.
* improved: custom values entered before this update switch to the new scaling once you edit them.
* fixed: presets with equal min and max values in rem or em now output the plain value instead of a full formula.

= 2.6.1 – October 27, 2026 =
* fixed: unlinking the Tablet or Mobile padding, margin or gap values with a fluid unit no longer resets the inherited values to 0.

= 2.6.0 – October 13, 2026 =
* added: themes and plugins can register preset groups in code (`arts/fluid_design_system/registered_groups` filter); these groups survive an Elementor Kit import and can't be renamed or deleted by mistake
* fixed: inline fluid values like "20px ~ 100px" didn't scale when the site had no presets in any group
* fixed: "Save as Preset" in the editor showed an error although the preset was saved, and the MCP create-preset tool returned an unreadable reply, when Elementor's CSS Print Method was set to Internal Embedding
* fixed: after undo or redo, a fluid control kept showing the old preset until the panel was reopened
* fixed: fluid controls and the "Save as Preset" dialog jumped in size while presets and groups were loading

= 2.5.5 – September 21, 2026 =
* fixed: the number field stayed visible next to the preset dropdown when a control used the fluid unit

= 2.5.4 – September 20, 2026 =
* improved: smaller plugin package and more reliable installation and update process
* improved: updated internal build tools and dependencies for improved stability and security

= 2.5.3 – August 13, 2026 =
* improved: full compatibility with WordPress 7.1

= 2.5.2 – July 16, 2026 =
* fixed: the preset dialog could be closed with the Escape key while saving, hiding save errors
* fixed: the Save button in the "Edit Preset" dialog could stay disabled on slow connections
* fixed: preset groups created outside the editor now appear in the save dialog without reloading
* fixed: retrying after a failed save could create duplicate presets
* improved: preset names display consistently after saving

= 2.5.1 – July 4, 2026 =
* fixed: presets created or edited directly in the editor could disappear after saving Site Settings
* fixed: fatal error when Elementor is deactivated while the plugin is active (WordPress 6.9+)
* improved: overall stability and reliability

= 2.5.0 – June 25, 2026 =
* added: preview the smallest and largest screen sizes of a fluid value while editing, without switching device mode

= 2.4.1 – May 21, 2026 =
* improved: full compatibility with WordPress 7.0

= 2.4.0 – April 7, 2026 =
* fixed: fluid presets now display correctly in the "Show global settings" styleguide preview
* fixed: plugin styles and scripts not loading on some hosting providers with symlinked directories (e.g. Hostinger)
* improved: updated internal dependencies with latest security patches

= 2.3.0 – March 22, 2026 =
* added: AI agent integration via WordPress Abilities API and MCP server
* added: MCP tools for programmatic preset and group management (list, create, update, delete, move)
* fixed: background position and similar styles could render incorrectly when using fluid presets

= 2.2.2 – March 19, 2026 =
* fixed: prevent double widget initialization in Elementor editor when used alongside themes bundling arts/elementor-extension

= 2.2.1 – January 21, 2026 =
* fixed: prevent duplicate widget handler scripts when multiple plugins bundle arts/elementor-extension

= 2.2.0 – January 13, 2026 =
* fixed: resolved conflicts with themes and plugins using older shared libraries
* improved: enhanced security with better input validation
* improved: overall code quality and reliability

= 2.1.0 – January 4, 2026 =
* added: faster workflow - adjust preset values without leaving Elementor editor
* improved: see how changes affect your design as you type

= 2.0.1 – January 3, 2026 =
* fixed: custom fluid values now sync correctly when dimensions are linked

= 2.0.0 – December 29, 2025 =
* added: set fluid values directly in controls ("20px ~ 100px") without visiting Site Settings
* added: save inline values as reusable presets with one click
* improved: full support for linked dimensions and gaps

= 1.2.1 – December 28, 2025 =
* fixed: preset min/max values are now preserved when switching between different units
* improved: better validation for preset data to prevent display issues

= 1.2.0 – December 23, 2025 =
* improved: enhanced code quality and reliability for better performance
* improved: updated to modern PHP standards for improved security
* updated: minimum PHP requirement is now 8.0 (WordPress and Elementor fully support PHP 8.0+)

= 1.1.2 – November 18, 2025 =
* improved: preset search now shows all presets when group name matches

= 1.1.1 – September 9, 2025 =
* improved: security fixes

= 1.1.0 – September 9, 2025 =
* added: Admin interface for managing preset groups (Elementor > Fluid Design System)
* added: Cross-group preset management with drag and drop functionality
* added: Custom preset groups creation, editing, and deletion
* added: Developer-friendly filter-based groups with code examples
* improved: optimize CSS generation for formulas with equal min/max values
* improved: improve fluid preset display for equal min/max values
* improved: add display_value support for custom presets added via hooks

= 1.0.6 – July 17, 2025 =
* added: 'em' unit support to size options in Fluid Typography and Spacing controls
* added: full support for negative values
* improved: proper scale when min value is larger than max value

= 1.0.5 – June 1, 2025 =
* fixed: improve performance in Elementor editor when working with "fluid" unit

= 1.0.4 – May 30, 2025 =
* fixed: "custom" units stopped to render correct values in Elementor editor when the plugin is active

= 1.0.3 – May 6, 2025 =
* fixed: PHP Warning "Undefined array key" when saving presets

= 1.0.2 – May 4, 2025 =
* fixed: plugin error when Elementor is not active

= 1.0.1 – April 29, 2025 =
* added: plugin action links to WordPress admin plugins page

= 1.0.0 – April 29, 2025 =
* Initial release

== Upgrade Notice ==

= 1.0.0 =
Initial release of Fluid Design System for Elementor
