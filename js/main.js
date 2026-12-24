import { enableOptionShortcuts } from "./components/keyboard.js";
import { startRouter } from "./router.js";
import { getMistakes, onProgressChange } from "./state/progress.js";
import { startTestClock } from "./views/timed-test.js";

const root = document.getElementById("app");
const mistakesCounter = document.getElementById("mistakes-count");

function updateMistakesCounter() {
  const count = getMistakes().length;
  mistakesCounter.textContent = count ? `(${count})` : "";
}

onProgressChange(updateMistakesCounter);
updateMistakesCounter();
enableOptionShortcuts(root);
startRouter(root);
startTestClock(root);
