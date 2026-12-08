/* Progressive enhancement: downloads, sources, screenshots and FAQs work without JS. */
(() => {
  'use strict';
  // Motion is optional: text and product visuals are fully visible before JS runs.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.getElementById('floating-nav');
  const heroAction = document.getElementById('hero-action');
  const scene = document.getElementById('showcase-scene');
  const reading = [...document.querySelectorAll('[data-reading]')];
  let scheduled = false;
  function updateScroll() {
    scheduled = false;
    if (document.hidden) return;
    if (nav && heroAction) {
      const visible = heroAction.getBoundingClientRect().bottom < 25;
      nav.dataset.visible = String(visible);
      nav.inert = !visible;
      nav.setAttribute('aria-hidden', String(!visible));
    }
    reading.forEach(statement => {
      const box = statement.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight * .85 - box.top) / (innerHeight * .44 + box.height)));
      const spans = [...statement.querySelectorAll('span')];
      spans.forEach((span, index) => {
        const ink = Math.max(0, Math.min(1, progress * (spans.length + 1) - index * .62));
        const gray = motion.matches ? 9 : Math.round(142 - ink * 133);
        span.style.color = `rgb(${gray}, ${gray}, ${gray})`;
      });
    });
    if (scene) {
      const box = scene.getBoundingClientRect();
      const amount = motion.matches || innerWidth < 801 ? 0 : Math.max(-1, Math.min(1, (innerHeight / 2 - box.top - box.height / 2) / innerHeight));
      scene.querySelector('.showcase-art').style.transform = amount ? `scale(1.035) translateY(${amount * 15}px)` : 'none';
      scene.querySelector('.showcase-widget').style.transform = amount ? `translateY(${amount * -20}px)` : 'none';
    }
  }
  function scheduleScroll() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); }
  }
  if (nav) nav.hidden = false;
  addEventListener('scroll', scheduleScroll, {passive:true});
  addEventListener('resize', scheduleScroll, {passive:true});
  document.addEventListener('visibilitychange', scheduleScroll);
  motion.addEventListener('change', scheduleScroll);
  updateScroll();
  const tabs = Array.from(document.querySelectorAll('[data-view]'));
  const tablist = document.querySelector('.gallery-tabs');
  const panels = Array.from(document.querySelectorAll('.gallery-panel'));
  function selectView(tab, moveFocus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(`panel-${item.dataset.view}`).hidden = !selected;
    });
    if (moveFocus) tab.focus();
  }
  if (tablist && tabs.length) {
    tablist.setAttribute('role', 'tablist');
    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', `panel-${tab.dataset.view}`);
      const panel = panels[index];
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.addEventListener('click', () => selectView(tab));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== undefined) { event.preventDefault(); selectView(tabs[next], true); }
      });
    });
    selectView(tabs[0]);
    tablist.hidden = false;
  }
  const action = document.getElementById('exercise-action');
  if (action) {
    let stage = 0;
    const names = ['read', 'recall', 'check'];
    const labels = ['Hide the note & recall', 'Show the note & compare', 'Try it again'];
    const status = document.getElementById('exercise-status');
    action.hidden = false;
    action.addEventListener('click', () => {
      stage = (stage + 1) % 3;
      names.forEach((name, i) => { document.getElementById(`exercise-${name}`).hidden = i !== stage; });
      action.querySelector('span').textContent = labels[stage];
      document.getElementById('exercise-step').textContent = ['Read', 'Recall', 'Check'][stage];
      const notes = document.getElementById('recall-answer');
      if (stage === 1) { status.textContent = 'The note is hidden. Try to recall the three actions. Your notes stay only on this page.'; notes.focus({preventScroll:true}); }
      if (stage === 2) {
        document.getElementById('answer-copy').textContent = notes.value.trim();
        document.getElementById('answer-review').hidden = !notes.value.trim();
        status.textContent = 'The note is visible again. Compare your answer with retrieve, check and return.';
      }
      if (stage === 0) { notes.value = ''; status.textContent = 'A web exercise, separate from the app. Your notes are never sent anywhere.'; }
    });
  }
})();
