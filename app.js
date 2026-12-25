/* فورس جيم — shared behaviour */
(function () {
  var modal = document.getElementById('demoModal');
  if (!modal) return;

  function open(e) {
    if (e) e.preventDefault();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-demo]');
    if (t) open(e);
  });

  var c1 = document.getElementById('modalClose');
  var c2 = document.getElementById('modalClose2');
  if (c1) c1.addEventListener('click', close);
  if (c2) c2.addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  document.querySelectorAll('form[data-demo-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); open(e); });
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
