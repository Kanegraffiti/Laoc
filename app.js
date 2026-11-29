import { sermons, filterSermons } from "./sermons.js";

const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");
function setMenu(open) {
  navigation.toggleAttribute("data-open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.hasAttribute("data-open")) {
    setMenu(false);
    menu.focus();
  }
});

const form = document.querySelector(".filters");
const results = document.querySelector("#results");
const count = document.querySelector("#results-count");
const fields = Object.fromEntries(
  ["title", "season", "teacher", "date"].map(id => [id, document.getElementById(id)])
);
for (const field of ["season", "teacher"]) {
  const values = [...new Set(sermons.map(sermon => sermon[field]))].sort();
  for (const value of values) fields[field].append(new Option(value, value));
}

const formatDate = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeZone: "UTC",
});
function card(sermon) {
  const article = document.createElement("article");
  article.className = "card";
  const season = document.createElement("p");
  season.className = "eyebrow";
  season.textContent = sermon.season;
  const title = document.createElement("h3");
  title.textContent = sermon.title;
  const metadata = document.createElement("p");
  metadata.textContent = [sermon.teacher, formatDate.format(new Date(sermon.date)), sermon.passage].join(" · ");
  const summary = document.createElement("p");
  summary.textContent = sermon.summary;
  article.append(season, title, metadata, summary);
  return article;
}
function render() {
  const filters = Object.fromEntries(Object.entries(fields).map(([key, input]) => [key, input.value]));
  const matches = filterSermons(filters);
  count.textContent = matches.length === 0 ? "No sermons match. Try clearing a filter."
    : `${matches.length} ${matches.length === 1 ? "sermon" : "sermons"}`;
  results.replaceChildren(...matches.map(card));
}
form.addEventListener("input", render);
form.addEventListener("reset", () => requestAnimationFrame(render));
form.addEventListener("submit", event => {
  event.preventDefault();
  render();
});
render();
