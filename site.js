/* The three steps. In the page each step carries its own picture; on a wide window the script gathers the pictures
   in one sticky frame beside the text and shows the one of the step being read. Phones, and pages without the
   script, keep each picture with its step. */
(() => {
  const grid = document.querySelector('.workflow-grid');
  const steps = [...document.querySelectorAll('.workflow-step')];
  if (!grid || !steps.length) return;
  const wide = window.matchMedia('(min-width: 601px)');
  let shots = [];
  // Made once, the first time the window is wide. All three load at once, so a step never waits for its picture.
  const build = () => {
    const frame = document.createElement('div');
    frame.className = 'workflow-picture';
    shots = steps.map(step => {
      const shot = step.querySelector('.step-shot').cloneNode(true);
      const img = shot.querySelector('img');
      img.loading = 'eager';
      img.decoding = 'sync';
      frame.append(shot);
      return shot;
    });
    grid.prepend(frame);
    grid.classList.add('stepped');
  };
  let queued = false;
  // The last step whose top is above the reading line, else the first: right after a jump too.
  const update = () => {
    queued = false;
    if (wide.matches && !shots.length) build();
    const line = window.innerHeight * 0.45;
    const passed = steps.filter(step => step.getBoundingClientRect().top <= line).length;
    const current = Math.max(0, passed - 1);
    steps.forEach((step, i) => step.classList.toggle('active', wide.matches && i === current));
    shots.forEach((shot, i) => {
      shot.classList.toggle('active', i === current);
      shot.setAttribute('aria-hidden', String(i !== current));
    });
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  wide.addEventListener('change', queue);
  update();
})();
