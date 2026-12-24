<?php
/**
 * Plugin initialization and hook registration.
 *
 * @package Arts\FluidDesignSystem
 */

namespace Arts\FluidDesignSystem;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Arts\FluidDesignSystem\Base\Plugin as BasePlugin;
use ArtsFluidDS\Arts\Base\Elementor\CacheClear;

/**
 * Main plugin class - managers, actions, and filters.
 */
class Plugin extends BasePlugin {
	/** @return array<string, mixed> */
	protected function get_default_config(): array {
		return array();
	}

	/** @return array<string, string> */
	protected function get_default_strings(): array {
		return array();
	}

	protected function get_default_run_action(): string {
		return 'init';
	}

	/**
	 * Keys become $this->managers->key accessors.
	 *
	 * @return array<string, class-string>
	 */
	protected function get_managers_classes(): array {
		return array(
			'extension'                  => Managers\Extension::class,
			'compatibility'              => Managers\Compatibility::class,
			'options'                    => Managers\Options::class,
			'units'                      => Managers\Units::class,
			'notices'                    => Managers\Notices::class,
			'admin_frontend'             => Managers\Admin\Frontend::class,
			'admin_page'                 => Managers\Admin\Page::class,
			'admin_tabs'                 => Managers\Admin\Tabs\Tabs::class,
			'admin_tabs_groups_ajax'     => Managers\Admin\Tabs\Groups\AJAX::class,
			'admin_tabs_groups_handlers' => Managers\Admin\Tabs\Groups\Handlers::class,
			'admin_tabs_groups_view'     => Managers\Admin\Tabs\Groups\View::class,
			'data'                       => Managers\Data::class,
			'groups_data'                => Managers\GroupsData::class,
			'css_variables'              => Managers\CSSVariables::class,
			'control_registry'           => Managers\ControlRegistry::class,
			'abilities'                  => Managers\Abilities::class,
		);
	}

	/** Registers filters for ArtsElementorExtension integration. */
	protected function do_after_init_managers(): void {
		add_filter( 'arts/elementor_extension/tabs/tabs', array( $this->managers->options, 'get_elementor_site_settings_tabs' ) );
		// arts/base builds these two names from the extension's class, which Strauss prefixes: ArtsFluidDS\Arts\ElementorExtension\Plugin.
		add_filter( 'artsfluidds/arts/elementorextension/plugin/config', array( $this->managers->extension, 'filter_plugin_config' ) );
		add_filter( 'artsfluidds/arts/elementorextension/plugin/strings', array( $this->managers->extension, 'get_strings' ) );
	}

	protected function add_actions(): void {
		add_action( 'elementor/element/after_section_end', array( $this->managers->units, 'modify_control_settings' ), 10, 3 );
		add_action( 'elementor/ajax/register_actions', array( $this->managers->units, 'register_ajax_handlers' ) );
		add_action( 'elementor/editor/before_enqueue_scripts', array( $this->managers->compatibility, 'elementor_enqueue_editor_scripts' ) );
		add_action( 'elementor/editor/after_enqueue_styles', array( $this->managers->compatibility, 'elementor_enqueue_editor_styles' ) );
		add_action( 'elementor/css-file/post/parse', array( $this->managers->units, 'optimize_fluid_css_post_parse' ) );
		add_action( 'elementor/frontend/after_register_styles', array( $this->managers->css_variables, 'add_typed_arithmetic_css' ) );
		// Bundled as a library, the host product's own key covers the clear.
		$version = defined( 'ARTS_FLUID_DS_PLUGIN_VERSION' ) ? constant( 'ARTS_FLUID_DS_PLUGIN_VERSION' ) : null;
		if ( is_string( $version ) ) {
			CacheClear::on_version( 'fluid-design-system', $version );
		}
		add_action( 'admin_menu', array( $this->managers->admin_page, 'add_admin_menu' ), 80 );
		add_action( 'admin_enqueue_scripts', array( $this->managers->admin_frontend, 'enqueue_assets' ) );
		add_action( 'wp_ajax_fluid_design_system_admin_action', array( $this->managers->admin_tabs_groups_ajax, 'handle_ajax_requests' ) );

		// WordPress Abilities API + MCP Adapter
		add_action( 'wp_abilities_api_categories_init', array( $this->managers->abilities, 'register_category' ) );
		add_action( 'wp_abilities_api_init', array( $this->managers->abilities, 'register_abilities' ) );
		add_action( 'wp_after_execute_ability', array( $this->managers->abilities, 'log_execution' ), 10, 3 );
		add_action( 'mcp_adapter_init', array( $this->managers->abilities, 'register_mcp_servers' ) );
	}

	protected function add_filters(): void {
		add_filter( 'elementor/files/css/selectors', array( $this->managers->units, 'modify_selectors' ), 10, 3 );

		// Plugin action links only when used as standalone WP plugin
		if ( defined( 'ARTS_FLUID_DS_PLUGIN_FILE' ) ) {
			/** @var string $plugin_file */
			$plugin_file = constant( 'ARTS_FLUID_DS_PLUGIN_FILE' );
			add_filter( 'plugin_action_links_' . plugin_basename( $plugin_file ), array( $this->managers->options, 'add_plugin_action_links' ) );
		}
	}
}
