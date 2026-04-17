const containers = document.querySelectorAll('[class^="container-foto"]');

containers.forEach(container => {
  const overlay = container.querySelector('[class^="overlay"]');

  container.addEventListener('click', () => {
    document.querySelectorAll('[class^="overlay"]').forEach(o => {
      o.classList.remove('overlay-ativo');
    });

    overlay.classList.add('overlay-ativo');
  });

  overlay.addEventListener('mouseleave', () => {
    overlay.classList.remove('overlay-ativo');
  });
});