import { html, render } from "../lib/html.js";

/** Спрашивает подтверждение. Возвращает true, если пользователь согласился. */
export function confirmDialog(message, confirmLabel) {
  const dialog = document.createElement("dialog");
  dialog.className = "dialog";
  render(
    dialog,
    html`
      <form method="dialog">
        <p>${message}</p>
        <div class="actions">
          <button class="button button--primary" value="confirm">${confirmLabel}</button>
          <button class="button" value="cancel">Отмена</button>
        </div>
      </form>
    `,
  );
  document.body.append(dialog);
  dialog.showModal();

  return new Promise((resolve) => {
    dialog.addEventListener("close", () => {
      dialog.remove();
      resolve(dialog.returnValue === "confirm");
    });
  });
}
