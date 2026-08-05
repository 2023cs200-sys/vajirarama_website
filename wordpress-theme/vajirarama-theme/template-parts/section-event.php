<section id="events" class="events py-16 bg-gray-50">
  <div class="container mx-auto px-4">
    <h2 class="text-3xl font-bold mb-6">Upcoming Events</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <?php
      $events = new WP_Query(array('post_type'=>'event','posts_per_page'=>6));
      if ( $events->have_posts() ) :
        while ( $events->have_posts() ) : $events->the_post(); ?>
          <article class="card bg-white p-6 rounded shadow">
            <h3 class="font-semibold"><?php the_title(); ?></h3>
            <p class="text-sm text-gray-600"><?php the_excerpt(); ?></p>
            <a href="<?php the_permalink(); ?>" class="text-sm text-yellow-600">Read more</a>
          </article>
      <?php endwhile; wp_reset_postdata(); else: ?>
        <p>No upcoming events found.</p>
      <?php endif; ?>
    </div>
  </div>
</section>