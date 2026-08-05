<section id="countdown" class="bg-maroon py-16 text-ivory">
  <div class="mx-auto max-w-6xl px-6 text-center">
    <div class="mb-6 text-sm uppercase tracking-widest text-gold-light">Countdown to Our 125th Vesak</div>
    <div class="flex justify-center gap-4 mb-8">
      <div class="bg-white/5 px-6 py-4 rounded">01<br/><span class="text-xs">Days</span></div>
      <div class="bg-white/5 px-6 py-4 rounded">12<br/><span class="text-xs">Hours</span></div>
      <div class="bg-white/5 px-6 py-4 rounded">43<br/><span class="text-xs">Minutes</span></div>
      <div class="bg-white/5 px-6 py-4 rounded">02<br/><span class="text-xs">Seconds</span></div>
    </div>
    <div class="max-w-3xl mx-auto text-left">
      <div class="mb-4 text-lg font-semibold">Upcoming Events</div>
      <div class="space-y-3">
        <?php
          $events = new WP_Query(array('post_type'=>'event','posts_per_page'=>3));
          if ( $events->have_posts() ) :
            while ( $events->have_posts() ) : $events->the_post(); ?>
              <details class="bg-white/5 p-4 rounded">
                <summary class="cursor-pointer font-medium"><?php the_title(); ?> — <span class="text-sm"><?php echo get_post_meta(get_the_ID(),'date',true); ?></span></summary>
                <div class="mt-2 text-sm"><?php the_excerpt(); ?></div>
              </details>
        <?php endwhile; wp_reset_postdata(); endif; ?>
      </div>
    </div>
  </div>
</section>
