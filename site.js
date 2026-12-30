// Tap a home: a heart travels along the line to the other home
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var HEART = 'M0,7 C-3,3 -9,-1 -9,-6 A5,5 0 0 1 0,-7 A5,5 0 0 1 9,-6 C9,-1 3,3 0,7Z';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.scene').forEach(function (scene) {
    var trail = scene.querySelector('.trail');
    var layer = scene.querySelector('.hearts');
    var homes = scene.querySelectorAll('.home');
    var size = scene.classList.contains('wide') ? 2.6 : 1.7;
    function send(from) {
      var to = from === homes[0] ? homes[1] : homes[0];
      if (calm) { greet(to); return; }
      var heart = document.createElementNS(NS, 'path');
      heart.setAttribute('d', HEART);
      heart.setAttribute('fill', '#f0457e');
      heart.setAttribute('stroke', '#fff');
      heart.setAttribute('stroke-width', '1.6');
      layer.appendChild(heart);
      var length = trail.getTotalLength(), start = null, time = 2600;
      requestAnimationFrame(function step(now) {
        if (start === null) start = now;
        var t = Math.min(1, (now - start) / time);
        var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var p = trail.getPointAtLength(length * (from === homes[0] ? e : 1 - e));
        var beat = size * (1 + 0.14 * Math.sin(now / 90));
        heart.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') scale(' + beat + ')');
        if (t < 1) requestAnimationFrame(step);
        else { heart.remove(); greet(to); }
      });
    }
    function greet(home) {
      home.classList.remove('glad');
      void home.getBoundingClientRect();
      home.classList.add('glad');
    }
    homes.forEach(function (home) {
      home.addEventListener('click', function () { send(home); });
      home.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); send(home); }
      });
    });
  });
})();

// Copy the support address
document.querySelectorAll('.copy').forEach(function (button) {
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(button.dataset.copy).then(function () {
      button.textContent = 'Copied';
      setTimeout(function () { button.textContent = 'Copy address'; }, 2000);
    }, function () { button.textContent = 'Could not copy'; });
  });
});
