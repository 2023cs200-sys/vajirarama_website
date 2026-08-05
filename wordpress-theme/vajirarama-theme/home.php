<?php
/*
 * Home fallback — render front-page sections even when Reading is set to 'Your latest posts'
 */
// If a static front page is set, let WP use front-page.php as usual.
if ( file_exists( get_template_directory() . '/front-page.php' ) ) {
    include( get_template_directory() . '/front-page.php' );
    return;
}

// Otherwise, show a simple loop as fallback.
get_header();
?>
<main id="site-content" class="container mx-auto px-6 py-20">
  <h1 class="text-3xl font-semibold mb-6">Welcome</h1>
  <p>If you see this, the theme is active but no static front page is set. To populate demo content, go to Appearance → Vajirarama Demo Import and run the importer (or re-activate the theme to run the automatic import).</p>
</main>
<?php get_footer();
