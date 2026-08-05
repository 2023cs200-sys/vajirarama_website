<section id="services" class="bg-[color:var(--soft-white)] py-28">
  <div class="mx-auto max-w-7xl px-6">
    <div class="mb-8">
      <div class="text-xs uppercase tracking-[0.4em] text-gold-light">Our Work</div>
      <h2 class="text-3xl font-bold">Services & Programmes</h2>
    </div>
    <div class="grid gap-6 md:grid-cols-3">
      <?php
        $services = new WP_Query(array('post_type'=>'service','posts_per_page'=>9));
        if ( $services->have_posts() ) {
          while ( $services->have_posts() ) { $services->the_post(); ?>
            <article class="rounded-2xl border bg-white p-6">
              <h3 class="font-semibold mb-2"><?php the_title(); ?></h3>
              <div class="text-sm text-foreground"><?php the_content(); ?></div>
            </article>
      <?php }
        }
        wp_reset_postdata();
      ?>
    </div>
  </div>
</section>
