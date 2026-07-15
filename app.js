import { demoEntries, scoreEntry, lifecycle } from "./scoring.js";

let selected = demoEntries[0];
const weights = { freshness: .3, engagement: .4, quality: .3 };

function renderList() {
  document.querySelector("#entries").innerHTML = demoEntries.map((entry) => {
    const result = scoreEntry(entry, weights);
    return `<button class="entry ${entry.id === selected.id ? "selected" : ""}" data-id="${entry.id}">
      <span><small>${entry.id}</small><strong>${entry.title}</strong><em>${entry.creator}</em></span>
      <b class="score ${result.queue ? "warn" : ""}">${result.score}</b>
    </button>`;
  }).join("");
  document.querySelectorAll(".entry").forEach((button) => button.onclick = () => {
    selected = demoEntries.find((entry) => entry.id === button.dataset.id); render();
  });
}

function renderDetail() {
  const result = scoreEntry(selected, weights);
  const states = lifecycle(selected);
  document.querySelector("#title").textContent = selected.title;
  document.querySelector("#creator").textContent = selected.creator;
  document.querySelector("#score").textContent = result.score;
  document.querySelector("#ring").style.setProperty("--score", `${result.score * 3.6}deg`);
  document.querySelector("#signals").innerHTML = ["freshness", "engagement", "quality"].map((key) => `
    <div><span>${key}</span><i><b style="width:${selected[key]}%"></b></i><strong>${selected[key]}</strong></div>`).join("");
  document.querySelector("#reasons").innerHTML = result.reasons.map((reason) => `<span>${reason}</span>`).join("");
  document.querySelector("#lifecycle").innerHTML = Object.entries(states).map(([key, value]) => `<div><small>${key}</small><strong>${value}</strong></div>`).join("");
  const queue = demoEntries.filter((entry) => scoreEntry(entry, weights).queue);
  document.querySelector("#queue-count").textContent = queue.length;
  document.querySelector("#queue").innerHTML = queue.length ? queue.map((entry) => `<li><b>${entry.title}</b><span>${scoreEntry(entry, weights).reasons.join(" · ")}</span></li>`).join("") : "<li>Queue clear</li>";
}

function render() { renderList(); renderDetail(); }
render();
