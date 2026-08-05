<section id="gallery" class="gallery py-16">
  <div class="container mx-auto px-4">
    <h2 class="text-3xl font-bold mb-6">Photo Gallery</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <?php
      $g = new WP_Query(array('post_type'=>'gallery','posts_per_page'=>8));
      if ( $g->have_posts() ) :
        while ( $g->have_posts() ) : $g->the_post(); ?>
          <div class="rounded overflow-hidden">
            <?php if ( has_post_thumbnail() ) {
              the_post_thumbnail('medium', array('class'=>'w-full h-40 object-cover'));
            } else { ?>
              <div class="bg-gray-200 h-40"></div>
            <?php } ?>
          </div>
      <?php endwhile; wp_reset_postdata(); else: ?>
        <p>No gallery items found.</p>
      <?php endif; ?>
    </div>
  </div>
</section>