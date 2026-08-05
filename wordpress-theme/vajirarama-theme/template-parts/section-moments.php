<section id="moments" class="py-16 bg-ivory">
  <div class="mx-auto max-w-6xl px-6">
    <div class="mb-8 text-center">
      <div class="text-xs uppercase tracking-[0.4em] text-gold-light">Moments Etched in Time</div>
      <h2 class="text-2xl font-semibold">Memories from the Temple</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <?php
        // static sample cards; the demo importer can be extended to populate these
        $cards = array(
          array('title'=>'1901','text'=>'The founding of the temple.'),
          array('title'=>'1925','text'=>'Scholarly awakening and Pali studies.'),
          array('title'=>'1950','text'=>'Dhamma school and library established.'),
          array('title'=>'2026','text'=>'125th Anniversary celebrations.')
        );
        foreach($cards as $c) { ?>
          <div class="rounded-2xl bg-white p-6 shadow-sm">
            <div class="text-xs text-gold-light mb-2 uppercase tracking-widest"><?php echo $c['title']; ?></div>
            <div class="text-sm"><?php echo $c['text']; ?></div>
          </div>
      <?php } ?>
    </div>
  </div>
</section>
