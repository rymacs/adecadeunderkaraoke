(() => {
  // Random button shadow colours on mouse hover
  const shadowColors = ['#ff3d8b', '#ff7a00', '#ffc800', '#00b86b', '#00a3e0', '#8a3ffc'];
  document.querySelectorAll('.links-list__item').forEach(el => {
    el.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') {
        return;
      }
      const color = shadowColors[Math.floor(Math.random() * shadowColors.length)];
      el.style.boxShadow = `${color} 10px 10px 0px 0px`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.boxShadow = '';
    });
  });

  // Modals
  MicroModal.init({ disableScroll: true });
})();
