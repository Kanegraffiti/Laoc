import { sermons, filterSermons } from "./sermons.js";

const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");
function setMenu(open) {
  navigation.toggleAttribute("data-open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || !navigation.hasAttribute("data-open")) return;
  setMenu(false);
  if (link.getAttribute("href").startsWith("#")) {
    const section = document.querySelector(link.hash);
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.hasAttribute("data-open")) {
    setMenu(false);
    menu.focus();
  }
});

const form = document.querySelector(".filters");
if (form) {
  setupArchive(form);
}

function setupArchive(form) {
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
    if (sermon.study) {
      const study = document.createElement("a");
      study.className = "text-link";
      study.href = sermon.study;
      study.textContent = "Open the companion study →";
      article.append(study);
    }
    for (const source of sermon.links ?? []) {
      const link = document.createElement("a");
      link.className = "text-link sermon-platform";
      if (!URL.canParse(source.url) || new URL(source.url).protocol !== "https:") continue;
      link.href = source.url;
      link.textContent = source.label;
      article.append(link);
    }
    if (/^[A-Za-z0-9_-]{11}$/.test(sermon.youtubeId ?? "")) {
      const watch = document.createElement("details");
      const watchLabel = document.createElement("summary");
      watchLabel.textContent = "Watch sermon";
      watch.append(watchLabel);
      watch.addEventListener("toggle", () => {
        if (!watch.open || watch.querySelector("iframe")) return;
        const player = document.createElement("iframe");
        player.className = "sermon-player";
        player.src = `https://www.youtube-nocookie.com/embed/${sermon.youtubeId}`;
        player.title = sermon.title;
        player.allowFullscreen = true;
        watch.append(player);
      });
      article.append(watch);
    }
    const materials = document.createElement("details");
    const label = document.createElement("summary");
    label.textContent = "Notes and transcript";
    const notes = document.createElement("ul");
    for (const note of sermon.notes ?? []) {
      const item = document.createElement("li");
      item.textContent = note;
      notes.append(item);
    }
    const transcript = document.createElement("p");
    transcript.textContent = sermon.transcript ?? "An approved transcript is unavailable for this sample entry.";
    materials.append(label, notes, transcript);
    article.append(materials);
    return article;
  }
  const initialFilters = new URLSearchParams(location.search);
  for (const [key, input] of Object.entries(fields)) {
    input.value = initialFilters.get(key) ?? "";
    if (input instanceof HTMLSelectElement && input.selectedIndex < 0) input.value = "";
  }

  function render() {
    const filters = Object.fromEntries(Object.entries(fields).map(([key, input]) => [key, input.value]));
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(filters)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(null, "", url);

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
}
