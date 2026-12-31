/* The assistant stays whole beside the explanation; the step being read is highlighted.
   All copy and images remain available without this enhancement. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 601px)');
  const steps = [...document.querySelectorAll('.workflow-step')];
  if (!steps.length) return;
  let queued = false;
  // The last step whose top is above the reading line, else the first: right after a jump too.
  const update = () => {
    queued = false;
    const on = desktop.matches && !reduced.matches;
    const line = window.innerHeight * 0.45;
    const current = steps.filter(step => step.getBoundingClientRect().top <= line).pop() || steps[0];
    steps.forEach(step => step.classList.toggle('active', on && step === current));
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  reduced.addEventListener('change', queue);
  desktop.addEventListener('change', queue);
  queue();
})();
