<?php
/**
 * Theme functions and definitions
 */

if ( ! function_exists( 'vajirarama_setup' ) ) :
    function vajirarama_setup() {
        add_theme_support( 'title-tag' );
        add_theme_support( 'post-thumbnails' );
        register_nav_menus( array(
            'primary' => __( 'Primary Menu', 'vajirarama-theme' ),
        ) );
    }
endif;
add_action( 'after_setup_theme', 'vajirarama_setup' );

function vajirarama_enqueue_assets() {
    $theme_uri = get_template_directory_uri();
    // Main compiled CSS (Tailwind output)
    wp_enqueue_style( 'vajirarama-main', $theme_uri . '/assets/css/main.css', array(), filemtime( get_template_directory() . '/assets/css/main.css' ) );
    wp_enqueue_script( 'vajirarama-main', $theme_uri . '/assets/js/main.js', array(), filemtime( get_template_directory() . '/assets/js/main.js' ), true );
}
add_action( 'wp_enqueue_scripts', 'vajirarama_enqueue_assets' );

// Shortcode helpers to output template parts so Elementor can use [vajira_hero]
function vajira_shortcode_template_part( $atts, $template ) {
    ob_start();
    get_template_part( 'template-parts/' . $template );
    return ob_get_clean();
}

function vajira_hero_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-hero' ); }
function vajira_events_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-event' ); }
function vajira_gallery_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-gallery' ); }

add_shortcode( 'vajira_hero', 'vajira_hero_shortcode' );
add_shortcode( 'vajira_events', 'vajira_events_shortcode' );
add_shortcode( 'vajira_gallery', 'vajira_gallery_shortcode' );
// New shortcodes for services, monks, news, contact
function vajira_services_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-services' ); }
function vajira_monks_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-monks' ); }
function vajira_news_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-news' ); }
function vajira_contact_shortcode( $atts ) { return vajira_shortcode_template_part( $atts, 'section-contact' ); }
add_shortcode( 'vajira_services', 'vajira_services_shortcode' );
add_shortcode( 'vajira_monks', 'vajira_monks_shortcode' );
add_shortcode( 'vajira_news', 'vajira_news_shortcode' );
add_shortcode( 'vajira_contact', 'vajira_contact_shortcode' );

// Optional: Allow shortcodes in widgets and text
add_filter( 'widget_text', 'do_shortcode' );
add_filter( 'the_content', 'do_shortcode' );

// --- Register Custom Post Types ---
function vajirarama_register_cpts() {
    $labels = array('name'=>'Events','singular_name'=>'Event');
    register_post_type('event', array('labels'=>$labels,'public'=>true,'has_archive'=>true,'supports'=>array('title','editor','thumbnail')));

    $labels = array('name'=>'Monks','singular_name'=>'Monk');
    register_post_type('monk', array('labels'=>$labels,'public'=>true,'has_archive'=>false,'supports'=>array('title','editor','thumbnail')));

    $labels = array('name'=>'Gallery','singular_name'=>'Gallery Item');
    register_post_type('gallery', array('labels'=>$labels,'public'=>true,'has_archive'=>true,'supports'=>array('title','editor','thumbnail')));

    $labels = array('name'=>'Services','singular_name'=>'Service');
    register_post_type('service', array('labels'=>$labels,'public'=>false,'show_ui'=>true,'supports'=>array('title','editor')));

    $labels = array('name'=>'Testimonials','singular_name'=>'Testimonial');
    register_post_type('testimonial', array('labels'=>$labels,'public'=>false,'show_ui'=>true,'supports'=>array('title','editor')));
}
add_action('init','vajirarama_register_cpts');

// --- Demo import admin page ---
function vajirarama_demo_import_menu() {
    add_management_page('Vajirarama Demo Import','Vajirarama Demo Import','manage_options','vajirarama-demo-import','vajirarama_demo_import_page');
}
add_action('admin_menu','vajirarama_demo_import_menu');

function vajirarama_demo_import_page() {
    if ( ! current_user_can('manage_options') ) return;
    echo '<div class="wrap"><h1>Vajirarama Demo Import</h1>';
    if ( isset($_POST['vajira_import']) ) {
        vajirarama_run_import();
    }
    // Add nonce-protected form and a one-click admin-post URL for convenience
    $nonce = wp_create_nonce('vajirarama_demo_import');
    $admin_post_url = admin_url('admin-post.php?action=vajirarama_import');
    echo '<form method="post"><p>Click Import to create example Events, Monks, Gallery, Services and Testimonials.</p>';
    echo '<p><button class="button button-primary" type="submit" name="vajira_import">Import Demo Content</button> ';
    echo '<a class="button" href="' . esc_url( $admin_post_url . '&_wpnonce=' . $nonce ) . '">One-Click Import</a></p></form></div>';
}

function vajirarama_run_import() {
    // Demo data mirrored from client/src/constants/data.js
    $events = array(
        array('post_title'=>'125th Vesak Sermon','post_content'=>'Event imported','meta'=>array('date'=>'May 22, 2026','place'=>'Main Shrine Hall')),
        array('post_title'=>'Anniversary Alms Giving','post_content'=>'Event imported','meta'=>array('date'=>'Jun 10, 2026','place'=>'Temple Grounds')),
        array('post_title'=>'Cultural Heritage Night','post_content'=>'Event imported','meta'=>array('date'=>'Aug 15, 2026','place'=>'Bodhi Court')),
        array('post_title'=>'International Dhamma Symposium','post_content'=>'Event imported','meta'=>array('date'=>'Oct 05, 2026','place'=>'Vajirarama Hall')),
    );

    foreach($events as $e) {
        wp_insert_post(array('post_title'=>$e['post_title'],'post_content'=>$e['post_content'],'post_type'=>'event','post_status'=>'publish'));
    }

    $monks = array(
        array('post_title'=>'Most Ven. Pelene Sri Vajiragnana','post_content'=>'Founding Chief Incumbent'),
        array('post_title'=>'Most Ven. Madihe Paññāsīha','post_content'=>'Sangha Nāyaka Thera'),
        array('post_title'=>'Ven. Bhikkhu of the New Generation','post_content'=>'Resident Dhamma Teacher'),
    );
    foreach($monks as $m) wp_insert_post(array('post_title'=>$m['post_title'],'post_content'=>$m['post_content'],'post_type'=>'monk','post_status'=>'publish'));

    $services = array('Library','Dhamma School','Meditation','Publications','Religious Programs','Community Service','Donations');
    foreach($services as $s) wp_insert_post(array('post_title'=>$s,'post_content'=>'Service information','post_type'=>'service','post_status'=>'publish'));

    $testimonials = array(
        array('post_title'=>'Anoma R.','post_content'=>'For four generations, my family has found refuge...'),
        array('post_title'=>'Dr. Nishantha P.','post_content'=>'The Dhamma school here gave me a foundation for life.'),
        array('post_title'=>'Ven. Ānanda','post_content'=>'A living heritage — a place where silence teaches more than words ever could.'),
    );
    foreach($testimonials as $t) wp_insert_post(array('post_title'=>$t['post_title'],'post_content'=>$t['post_content'],'post_type'=>'testimonial','post_status'=>'publish'));

    // Gallery images — add as gallery posts with featured images
    $theme_uri = get_template_directory_uri();
    $imgs = array('hero-temple.jpg','gallery1.jpg','gallery2.jpg','gallery3.jpg','legacy.jpg','emblem.png','monk1.jpg','monk2.jpg','monk3.jpg');
    foreach($imgs as $img) {
        $post_id = wp_insert_post(array('post_title'=>$img,'post_content'=>'','post_type'=>'gallery','post_status'=>'publish'));
        // attach image from theme assets: media_sideload_image requires URL
        $img_url = $theme_uri . '/assets/images/' . $img;
        // use media_sideload_image to add image to post content and set as featured
        require_once( ABSPATH . 'wp-admin/includes/image.php' );
        require_once( ABSPATH . 'wp-admin/includes/file.php' );
        require_once( ABSPATH . 'wp-admin/includes/media.php' );
        $attach_id = media_sideload_image( $img_url, $post_id, null, 'id' );
        if ( ! is_wp_error( $attach_id ) ) set_post_thumbnail($post_id, $attach_id);
    }

    // --- Create pages (Home + content pages) ---
    $pages = array(
        'Home' => "[vajira_hero]\n\n[vajira_events]\n\n[vajira_gallery]\n\n",
        'About' => "<h2>Our Legacy</h2><p>Founded amid the great Buddhist revival, Siri Vajirarama Temple has stood as a quiet mountain of learning, meditation and compassion for over a century. Under the guidance of illustrious monks, it has shaped Sri Lanka's Sāsana and touched millions of lives across the world.</p>\n\n[vajira_news]",
        'History' => "<h2>Temple Milestones</h2><ul><li>1901 — The Founding: Siri Vajirarama Temple is established in Bambalapitiya, Colombo, as a beacon of Theravāda scholarship.</li><li>1925 — Scholarly Awakening: The temple becomes a leading centre for Dhamma education and Pali studies in South Asia.</li><li>1950 — Community Uplift: Free Dhamma school and public library founded — serving thousands.</li><li>1975 — A Global Voice: Resident monks travel worldwide, spreading the Dhamma.</li><li>2026 — 125th Anniversary: Honouring 125 years of service to the Sāsana.</li></ul>",
        '125 Years' => "<h2>125 Years of Preserving the Dhamma</h2><p>Since 1901, Siri Vajirarama Temple has inspired generations through wisdom, compassion, education and spiritual guidance.</p>",
        'Lineage' => "[vajira_monks]",
        'Dhamma School' => "[vajira_services]",
        'Library' => "<h2>Library</h2><p>One of Sri Lanka's finest Buddhist libraries — Pali, Sanskrit and rare manuscripts.</p>",
        'Contact' => "[vajira_contact]"
    );

    foreach($pages as $title => $content) {
        $existing = get_page_by_title( $title );
        if ( $existing ) {
            // if page exists but content is empty, update it; otherwise leave as-is
            $current = trim( get_post_field( 'post_content', $existing->ID ) );
            if ( empty( $current ) ) {
                wp_update_post( array( 'ID' => $existing->ID, 'post_content' => $content ) );
            }
            continue;
        }
        wp_insert_post( array( 'post_title' => $title, 'post_content' => $content, 'post_status' => 'publish', 'post_type' => 'page' ) );
    }

    // --- Create primary navigation menu and assign pages ---
    $menu_name = 'Primary Menu';
    $menu = wp_get_nav_menu_object( $menu_name );
    if ( ! $menu ) {
        $menu_id = wp_create_nav_menu( $menu_name );
        // Add pages to menu in defined order
        $menu_items = array('Home','About','History','125 Years','Lineage','Dhamma School','Library','Events','Gallery','Donate','Contact');
        foreach ( $menu_items as $item_title ) {
            $page = get_page_by_title( $item_title );
            $args = array('menu-item-title' => $item_title, 'menu-item-status' => 'publish');
            if ( $page ) {
                $args['menu-item-object-id'] = $page->ID;
                $args['menu-item-object'] = 'page';
                $args['menu-item-type'] = 'post_type';
            } else {
                // fallback: link to top-level anchor or home
                $args['menu-item-url'] = home_url('#' . sanitize_title($item_title));
                $args['menu-item-type'] = 'custom';
            }
            wp_update_nav_menu_item( $menu_id, 0, $args );
        }
        // assign to theme location 'primary'
        $locations = get_theme_mod('nav_menu_locations');
        if ( ! is_array( $locations ) ) $locations = array();
        $locations['primary'] = $menu_id;
        set_theme_mod( 'nav_menu_locations', $locations );
    }

    // --- Create News posts from React sample posts ---
    $news = array(
        array('title'=>'125th Anniversary Programme Unveiled','date'=>'Apr 12, 2026','tag'=>'Announcement','content'=>'The programme for the 125th anniversary has been released.'),
        array('title'=>'Restoration of the Historic Manuscript Wing','date'=>'Mar 30, 2026','tag'=>'Update','content'=>'Conservation work on the manuscript wing is underway.'),
        array('title'=>'Dhamma School Welcomes 200 New Students','date'=>'Mar 08, 2026','tag'=>'Community','content'=>'The Dhamma School begins a new term with an expanded intake.'),
    );
    foreach($news as $n) {
        if ( null !== get_page_by_title( $n['title'], OBJECT, 'post' ) ) continue; // skip duplicate
        wp_insert_post( array( 'post_title' => $n['title'], 'post_content' => $n['content'], 'post_status' => 'publish', 'post_type' => 'post' ) );
    }

    // --- Set Home page as static front page if present ---
    $home = get_page_by_title('Home');
    if ( $home ) {
        update_option('show_on_front','page');
        update_option('page_on_front',$home->ID);
    }

    echo '<div class="updated"><p>Demo content and pages imported.</p></div>';
}


// Admin-post handler to run the import via a one-click link. Requires manage_options.
add_action('admin_post_vajirarama_import', function(){
    if ( ! current_user_can('manage_options') ) {
        wp_die('Insufficient permissions');
    }
    if ( ! isset( $_REQUEST['_wpnonce'] ) || ! wp_verify_nonce( $_REQUEST['_wpnonce'], 'vajirarama_demo_import' ) ) {
        wp_die('Invalid nonce');
    }
    vajirarama_run_import();
    // Redirect back to Themes page with a query param
    wp_safe_redirect( admin_url('themes.php?page=vajirarama-demo-import&imported=1') );
    exit;
});

// Also add a submenu under Appearance for easier discovery (uses edit_theme_options capability)
function vajirarama_demo_import_theme_menu() {
    add_theme_page( 'Vajirarama Demo Import', 'Vajirarama Demo Import', 'edit_theme_options', 'vajirarama-demo-import', 'vajirarama_demo_import_page' );
}
add_action('admin_menu','vajirarama_demo_import_theme_menu');

// Run demo import automatically once on theme activation to help preview
function vajirarama_run_import_on_activation() {
    // only run once
    if ( get_option( 'vajirarama_demo_imported', false ) ) return;
    // run import (creates pages, posts, media)
    vajirarama_run_import();
    update_option( 'vajirarama_demo_imported', 1 );
}
add_action( 'after_switch_theme', 'vajirarama_run_import_on_activation' );

// Admin-only quick importer trigger: visit /wp-admin/?vajira_run_import=1 while logged in as an administrator
add_action( 'admin_init', function() {
    if ( ! current_user_can( 'manage_options' ) ) return;
    if ( isset( $_GET['vajira_run_import'] ) && '1' === $_GET['vajira_run_import'] ) {
        vajirarama_run_import();
        // redirect to remove query arg and show admin notice
        wp_safe_redirect( remove_query_arg( 'vajira_run_import' ) );
        exit;
    }
} );

// Show admin notice with a one-click importer link if demo hasn't been imported yet.
function vajirarama_admin_import_notice() {
    if ( ! current_user_can( 'manage_options' ) ) return;
    if ( get_option( 'vajirarama_demo_imported', false ) ) return;
    $link = esc_url( admin_url( '?vajira_run_import=1' ) );
    echo '<div class="notice notice-warning is-dismissible"><p><strong>Vajirarama theme:</strong> Demo content not detected. <a href="' . $link . '">Click here to import demo content</a>. This will create pages, posts and menus for preview.</p></div>';
}
add_action( 'admin_notices', 'vajirarama_admin_import_notice' );

?>