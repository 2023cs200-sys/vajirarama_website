<section id="lineage" class="bg-ivory py-28">
  <div class="mx-auto max-w-7xl px-6">
    <div class="mb-8">
      <div class="text-xs uppercase tracking-[0.4em] text-gold-light">Monastic Lineage</div>
      <h2 class="text-3xl font-bold">Our Monks</h2>
    </div>
    <div class="grid gap-6 md:grid-cols-3">
      <?php
        $monks = new WP_Query(array('post_type'=>'monk','posts_per_page'=>9));
        if ( $monks->have_posts() ) {
          while ( $monks->have_posts() ) { $monks->the_post(); ?>
            <article class="rounded-2xl border bg-white p-6 flex gap-4 items-center">
              <?php if ( has_post_thumbnail() ) : ?>
                <div class="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                  <?php the_post_thumbnail('medium', array('class'=>'w-full h-full object-cover')); ?>
                </div>
              <?php endif; ?>
              <div>
                <h3 class="font-semibold"><?php the_title(); ?></h3>
                <div class="text-sm text-foreground"><?php the_content(); ?></div>
              </div>
            </article>
      <?php }
        }
        wp_reset_postdata();
      ?>
    </div>
  </div>
</section>
