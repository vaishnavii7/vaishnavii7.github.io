/* ============================================================
   Site behaviour: protected gallery images.
   Each block only runs if the page contains that component.
   ============================================================ */

(function () {
  const figures = [...document.querySelectorAll('.gallery figure')];
  if (!figures.length) return;

  figures.forEach(f => {
    const source = f.querySelector('.gallery-photo');
    const src = source?.dataset.src;
    if (!source || !src) { f.remove(); return; }

    const probe = new Image();
    probe.onload = () => {
      source.style.aspectRatio = probe.naturalWidth + ' / ' + probe.naturalHeight;
      source.style.backgroundImage = 'url("' + src + '")';
      f.classList.add('loaded');
    };
    probe.onerror = () => f.remove();
    probe.src = src;
  });
})();

(function () {
  document.querySelectorAll('img, .protected-photo').forEach(el => {
    el.addEventListener('contextmenu', event => event.preventDefault());
    el.addEventListener('dragstart', event => event.preventDefault());
  });
})();
