<?php
/**
 * Page template — renders full page content so shortcodes and HTML display correctly.
 */
get_header();
?>
<main id="site-content" class="container mx-auto px-4 py-8">
<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
    <article <?php post_class(); ?>>
        <h1 class="text-3xl font-bold mb-4"><?php the_title(); ?></h1>
        <div class="entry-content"><?php the_content(); ?></div>
    </article>
<?php endwhile; endif; ?>
</main>
<?php get_footer();
