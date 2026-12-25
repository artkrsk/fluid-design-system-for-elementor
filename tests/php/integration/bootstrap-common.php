<?php
/**
 * Shared bootstrap for the wp-env integration suites.
 *
 * Runs INSIDE the wp-env tests container: WP_TESTS_DIR points at the WordPress
 * core PHPUnit test library the image ships. The suites run
 * with PHPUnit 9.6 and the Yoast polyfills from the isolated Composer project in
 * tests/php/tools, mounted with the rest of tests/ by .wp-env.json. It is a
 * separate project because running the plugin's own vendor as the test runner
 * collides on ComposerAutoloaderInit and fatals.
 *
 * @package Arts\FluidDesignSystem\Tests
 */

$_tests_dir = getenv( 'WP_TESTS_DIR' );
if ( ! $_tests_dir ) {
	$_tests_dir = '/wordpress-phpunit';
}

if ( ! file_exists( $_tests_dir . '/includes/functions.php' ) ) {
	echo 'WordPress test library not found at ' . $_tests_dir . '. Run inside the wp-env tests container.' . PHP_EOL;
	exit( 1 );
}

$_polyfills_dir = dirname( __DIR__ ) . '/tools/vendor/yoast/phpunit-polyfills';
if ( ! defined( 'WP_TESTS_PHPUNIT_POLYFILLS_PATH' ) && file_exists( $_polyfills_dir . '/phpunitpolyfills-autoload.php' ) ) {
	define( 'WP_TESTS_PHPUNIT_POLYFILLS_PATH', $_polyfills_dir );
}

require_once $_tests_dir . '/includes/functions.php';
