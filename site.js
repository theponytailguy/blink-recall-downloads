"use strict";
(() => {
  const choices = document.querySelectorAll("[data-view]");
  const panels = document.querySelectorAll("[data-panel]");
  const figure = document.getElementById("tour-figure");
  const caption = document.getElementById("tour-caption");
  choices.forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.view;
      choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
      panels.forEach((panel) => { panel.hidden = panel.dataset.panel !== view; });
      figure.dataset.active = view;
      caption.textContent = view === "android"
        ? "Actual Android release capture · Blink Recall 1.0.2"
        : "Actual Blink Recall widget · Native app render";
    });
  });
})();
