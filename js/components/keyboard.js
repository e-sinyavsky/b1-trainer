import { findAll } from "../lib/dom.js";

/** Цифры 1-9 нажимают вариант ответа с этим номером. */
export function enableOptionShortcuts(root) {
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target instanceof HTMLInputElement || !/^[1-9]$/.test(event.key)) return;

    const button = findAll(root, "[data-option]")[Number(event.key) - 1];
    if (!button || button.disabled) return;
    event.preventDefault();
    button.click();
  });
}
