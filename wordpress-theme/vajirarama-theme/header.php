<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- Tailwind CDN for development/testing only: removes need to build locally -->
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?> >
    <header class="site-header bg-ivory shadow-sm">
        <div class="container mx-auto px-4 py-4 flex items-center justify-between">
            <div class="flex items-center gap-4">
                <?php if ( has_custom_logo() ) {
                    the_custom_logo();
                } else { ?>
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-lg font-semibold">Siri Vajirarama</a>
                <?php } ?>
            </div>

            <nav class="site-nav">
                <?php wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false, 'menu_class' => 'flex items-center gap-6 text-sm', 'fallback_cb' => false ) ); ?>
            </nav>

            <div class="flex items-center gap-4">
                <a href="#donate" class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded">Donate</a>
            </div>
        </div>
    </header>
    <style>
    /* Load theme fonts */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Cormorant+Garamond:wght@400;500;600;700&display=swap');
    body { font-family: var(--font-sans, Inter), system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; }
    h1,h2,h3,.serif { font-family: var(--font-serif, 'Cormorant Garamond'), Georgia, serif; }
    </style>
