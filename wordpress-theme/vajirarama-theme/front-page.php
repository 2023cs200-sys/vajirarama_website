<?php
/*
Front page template
*/
get_header();
?>

<main id="site-content">
    <?php echo do_shortcode('[vajira_hero]'); ?>
    <?php get_template_part( 'template-parts/section-event' ); ?>
    <?php get_template_part( 'template-parts/section-legacy' ); ?>
    <?php echo do_shortcode('[vajira_monks]'); ?>
    <?php echo do_shortcode('[vajira_services]'); ?>
    <?php get_template_part( 'template-parts/section-countdown' ); ?>
    <?php echo do_shortcode('[vajira_gallery]'); ?>
    <?php get_template_part( 'template-parts/section-moments' ); ?>
    <?php get_template_part( 'template-parts/section-map' ); ?>
    <?php get_template_part( 'template-parts/section-cta' ); ?>
    <?php echo do_shortcode('[vajira_news]'); ?>
    <?php get_template_part( 'template-parts/section-testimonials' ); ?>
</main>

<?php get_footer(); ?>
