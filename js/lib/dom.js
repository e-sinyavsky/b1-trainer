export const find = (root, selector) => root.querySelector(selector);
export const findAll = (root, selector) => [...root.querySelectorAll(selector)];

/** Вешает обработчик на все подходящие элементы. Если таких нет, ничего не делает. */
export function on(root, selector, event, handler) {
  for (const element of findAll(root, selector)) {
    element.addEventListener(event, (e) => handler(e, element));
  }
}
