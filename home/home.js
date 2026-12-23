/* The job picker: tick jobs, copy the list, paste it into the booking form. */
(function () {
  var boxes = [].slice.call(document.querySelectorAll('.picks input')),
    tally = document.getElementById('tally'),
    count = document.getElementById('count'),
    copy = document.getElementById('copy');
  if (!tally) return;
  var t = tally.dataset;
  tally.hidden = false;
  function picked() {
    return boxes.filter(function (b) { return b.checked; })
      .map(function (b) { return b.parentNode.querySelector('h3').textContent.replace(/"/g, ''); });
  }
  function update() {
    var n = picked().length;
    copy.hidden = !n;
    copy.textContent = t.copy;
    count.textContent = !n ? '' : n === 1 ? t.one : t.many.replace('{n}', n);
  }
  boxes.forEach(function (b) { b.addEventListener('change', update); });
  update();
  copy.addEventListener('click', function () {
    var list = t.intro + '\n- ' + picked().join('\n- ');
    function fail() { count.textContent = list; }
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(list).then(function () { copy.textContent = t.copied; }, fail);
  });
})();
