<section id="testimonials" class="py-16 bg-ivory">
  <div class="mx-auto max-w-6xl px-6">
    <div class="mb-8 text-center">
      <div class="text-xs uppercase tracking-[0.4em] text-gold-light">Reflections from Our Community</div>
      <h2 class="text-2xl font-semibold">What People Say</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <?php
        $t = new WP_Query(array('post_type'=>'testimonial','posts_per_page'=>3));
        if ( $t->have_posts() ) :
          while ( $t->have_posts() ) : $t->the_post(); ?>
            <div class="rounded-2xl bg-white p-6 shadow-sm">
              <div class="text-sm mb-3"><?php the_content(); ?></div>
              <div class="text-xs text-muted font-semibold"><?php the_title(); ?></div>
            </div>
      <?php endwhile; wp_reset_postdata(); else: ?>
        <p>No testimonials yet.</p>
      <?php endif; ?>
    </div>
  </div>
</section>
