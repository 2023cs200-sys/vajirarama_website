<section id="news" class="bg-[color:var(--soft-white)] py-28">
  <div class="mx-auto max-w-7xl px-6">
    <div class="mb-8">
      <div class="text-xs uppercase tracking-[0.4em] text-gold-light">News & Notices</div>
      <h2 class="text-3xl font-bold">From the Temple</h2>
    </div>
    <div class="grid gap-6 md:grid-cols-3">
      <?php
        $posts = new WP_Query(array('post_type'=>'post','posts_per_page'=>3));
        if ( $posts->have_posts() ) {
          while ( $posts->have_posts() ) { $posts->the_post(); ?>
            <article class="rounded-2xl border bg-white p-6">
              <div class="text-xs text-muted mb-2"><?php echo get_the_date(); ?></div>
              <h3 class="font-semibold mb-2"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
              <div class="text-sm text-foreground"><?php echo wp_trim_words( get_the_content(), 20 ); ?></div>
            </article>
      <?php }
        }
        wp_reset_postdata();
      ?>
    </div>
  </div>
</section>
