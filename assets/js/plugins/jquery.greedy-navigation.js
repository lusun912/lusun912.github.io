/*
 * Greedy navigation: keep primary links visible while space permits.
 * The overflow remains a list of ordinary links, not an application menu.
 */

(function($) {
  var $nav = $('#site-nav');
  var $btn = $nav.find('button');
  var $vlinks = $nav.find('.visible-links');
  var $hlinks = $nav.find('.hidden-links');

  function setNavOpen(open, returnFocus) {
    open = open && $hlinks.children().length > 0;
    $hlinks.toggleClass('hidden', !open);
    $btn.toggleClass('close', open)
      .attr('aria-expanded', open ? 'true' : 'false')
      .attr('aria-label', open ? 'Hide additional navigation links' : 'Show more navigation links');
    if (returnFocus && !$btn.hasClass('hidden')) {
      $btn.focus();
    }
  }

  function updateNav() {
    if (!$nav.length) { return; }

    // Recalculate from the full list so one resize can restore all links.
    $hlinks.children().appendTo($vlinks);
    $btn.addClass('hidden');
    setNavOpen(false, false);

    if ($vlinks.width() > $nav.width()) {
      $btn.removeClass('hidden');
      var availableSpace = Math.max(0, $nav.width() - $btn.outerWidth(true) - 24);
      // Keep the site title visible even on unusually narrow viewports.
      while ($vlinks.width() > availableSpace && $vlinks.children().length > 1) {
        $vlinks.children().last().prependTo($hlinks);
      }
    }

    $btn.toggleClass('hidden', $hlinks.children().length === 0)
      .attr('count', $hlinks.children().length);
  }

  $btn.on('click', function() {
    setNavOpen($btn.attr('aria-expanded') !== 'true', false);
  });

  $(document).on('click focusin', function(event) {
    if (!$(event.target).closest('#site-nav').length) {
      setNavOpen(false, false);
    }
  });

  $(document).on('keydown', function(event) {
    if ((event.key === 'Escape' || event.keyCode === 27) && $btn.attr('aria-expanded') === 'true') {
      setNavOpen(false, true);
    }
  });

  $(window).on('resize load', updateNav);
  updateNav();
})(jQuery);
