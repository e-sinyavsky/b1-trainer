/**
 * Безопасные шаблоны: всё, что подставляется в html`...`, экранируется.
 * Вложенные шаблоны и массивы шаблонов вставляются как есть.
 */

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

class SafeHtml {
  constructor(value) {
    this.value = value;
  }
}

function toHtml(value) {
  if (value === null || value === undefined || value === false) return "";
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(toHtml).join("");
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

export function html(strings, ...values) {
  return new SafeHtml(strings.reduce((out, part, i) => out + toHtml(values[i - 1]) + part));
}

export function render(element, content) {
  element.innerHTML = toHtml(content);
}

/** Превращает «I *lost* my key» в текст с выделенным словом. */
export function rich(text) {
  return text
    .split(/\*(.+?)\*/)
    .map((part, i) => (i % 2 ? html`<b class="highlight">${part}</b>` : part));
}
