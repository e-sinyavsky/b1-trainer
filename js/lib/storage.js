/**
 * localStorage может быть недоступен (приватный режим, запрет в настройках).
 * Тогда приложение работает, но прогресс живёт до закрытия вкладки.
 */

export function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Сохранить некуда, продолжаем без сохранения.
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Удалять нечего.
  }
}
