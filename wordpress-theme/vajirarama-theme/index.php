<?php
/**
 * Main index fallback for the theme
 */

// If front page exists, load it directly (it includes header/footer)
if ( function_exists( 'is_front_page' ) && is_front_page() && file_exists( get_template_directory() . '/front-page.php' ) ) {
    include get_template_directory() . '/front-page.php';
    return;
}

get_header();
?>
<main id="site-content" class="container mx-auto px-4 py-8">
<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
    <article <?php post_class(); ?>>
        <h2 class="text-2xl font-bold mb-2"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
        <div class="entry-content"><?php the_excerpt(); ?></div>
    </article>
<?php endwhile; else: ?>
    <p><?php esc_html_e( 'No posts found.', 'vajirarama-theme' ); ?></p>
<?php endif; ?>
</main>
<?php get_footer();
