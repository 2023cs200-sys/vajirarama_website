<section id="contact" class="bg-ivory py-28">
  <div class="mx-auto max-w-7xl px-6">
    <div class="mb-8">
      <div class="text-xs uppercase tracking-[0.4em] text-gold-light">Visitor Information</div>
      <h2 class="text-3xl font-bold">Plan Your Pilgrimage</h2>
    </div>
    <div class="grid gap-8 lg:grid-cols-3">
      <div class="space-y-6 lg:col-span-1">
        <?php
          $info = array(
            array('Opening Hours','Daily · 5:00 AM – 9:00 PM'),
            array('Location','Vajira Road, Bambalapitiya, Colombo 04'),
            array('Dress Code','Respectful attire — white preferred'),
            array('Parking','Free parking available on premises'),
            array('Daily Pooja','Morning · 6:00 AM  ·  Evening · 6:30 PM'),
          );
          foreach($info as $i) : ?>
            <div class="rounded-2xl border border-gold/20 bg-card p-5">
              <div class="text-xs uppercase tracking-[0.3em] text-gold"><?php echo esc_html($i[0]); ?></div>
              <div class="mt-1 text-foreground"><?php echo esc_html($i[1]); ?></div>
            </div>
        <?php endforeach; ?>
      </div>
      <div class="overflow-hidden rounded-3xl shadow-elegant lg:col-span-2">
        <iframe title="Temple location" src="https://www.google.com/maps?q=Siri+Vajirarama+Purana+Viharaya+Colombo&output=embed" class="h-full min-h-[400px] w-full border-0" loading="lazy"></iframe>
      </div>
    </div>
  </div>
</section>
