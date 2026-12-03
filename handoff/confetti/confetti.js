/* BYS / Lior — "Your Shopify Store Is Live!" confetti.
   Copy of confetti() in funnel/index.html. Needs confetti.css.
   Usage: window.bysConfetti();  — one burst, cleans itself up after 4.5 s. */
(function () {
  // gold/300, gold/200, neutral/50, neutral/300, neutral/600
  var COLORS = ['#dcc09c', '#edcfaa', '#f5f5f5', '#d1d0cc', '#686868'];
  var PIECES = 70;

  function confetti() {
    var box = document.createElement('div');
    box.className = 'f-confetti';
    box.setAttribute('aria-hidden', 'true');
    var html = '';
    for (var k = 0; k < PIECES; k++) {
      var w = 4 + Math.random() * 8;            // 4–12 px square
      var tall = Math.random() < 0.35;          // ~35 % are thin strips 3 × 2w
      html += '<i style="left:' + (Math.random() * 100) + '%;' +
        'width:' + (tall ? 3 : w) + 'px;height:' + (tall ? w * 2 : w) + 'px;' +
        'background:' + COLORS[Math.floor(Math.random() * COLORS.length)] + ';' +
        '--x:' + ((Math.random() - 0.5) * 160) + 'px;' +     // sideways drift ±80 px
        '--r:' + ((Math.random() - 0.5) * 900) + 'deg;' +    // spin ±450°
        '--d:' + (2 + Math.random() * 1.6) + 's;' +          // fall 2–3.6 s
        '--delay:' + (Math.random() * 0.6) + 's"></i>';      // start within 0.6 s
    }
    box.innerHTML = html;
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 4500);
  }

  window.bysConfetti = confetti;
})();
