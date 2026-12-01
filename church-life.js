import { churchContent } from "./church-content.js";

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

for (const container of document.querySelectorAll("[data-church-list]")) {
  const entries = churchContent[container.dataset.churchList];
  if (!entries?.length) continue;
  const list = document.createElement("ul");
  list.className = "life-list content-entries";
  for (const entry of entries) {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = entry.title;
    const description = document.createElement("p");
    description.textContent = entry.description;
    item.append(title, description);
    const url = httpsUrl(entry.url);
    if (url) {
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = url;
      link.textContent = entry.linkLabel || "Learn more";
      item.append(link);
    }
    list.append(item);
  }
  container.replaceChildren(list);
}

for (const form of document.querySelectorAll("[data-church-form]")) {
  const url = httpsUrl(churchContent.forms[form.dataset.churchForm]);
  if (!url) continue;
  form.action = url;
  form.hidden = false;
  const unavailable = form.parentElement.querySelector("[data-form-unavailable]");
  if (unavailable) unavailable.hidden = true;
}

const identity = document.querySelector("#include-identity");
if (identity) {
  const name = document.querySelector("#youth-name");
  const syncIdentity = () => {
    name.disabled = !identity.checked;
    name.required = identity.checked;
    name.closest("label").hidden = !identity.checked;
    if (!identity.checked) name.value = "";
  };
  identity.addEventListener("change", syncIdentity);
  syncIdentity();
}

const season = document.querySelector("[data-seasonal-word]");
if (season && churchContent.seasonalWord) season.textContent = churchContent.seasonalWord;

const gathering = document.querySelector("[data-gathering]");
if (gathering && churchContent.gathering.address && churchContent.gathering.times) {
  gathering.textContent = [churchContent.gathering.times, churchContent.gathering.address].join(" · ");
  const directions = httpsUrl(churchContent.gathering.directions);
  if (directions) {
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = directions;
    link.textContent = "Get directions";
    gathering.after(link);
  }
}
