"use strict";

const groupNames = { all: "全部论文", world: "世界模型", related: "相关方法" };
const groupDescriptions = {
  all: "",
  world: "从视频或状态变化中学习动作，并以动作控制下一步状态或画面预测。",
  related: "研究潜动作表示，或将它用于策略预训练和机器人控制。",
};
const representations = { discrete: "离散动作", continuous: "连续动作", other: "其他动作表示" };
const catalog = document.querySelector("#paper-list");
const search = document.querySelector("#search");
const representation = document.querySelector("#representation");
const sort = document.querySelector("#sort");
const latestButton = document.querySelector("#show-latest");
const dateFormat = new Intl.DateTimeFormat("zh-CN", {
  dateStyle: "medium", timeZone: "Asia/Shanghai",
});
const checkTimeFormat = new Intl.DateTimeFormat("zh-CN", {
  month: "numeric", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit",
  hourCycle: "h23", timeZone: "Asia/Shanghai",
});
let papers = [];
let figures = {};
let latestIds = new Set();
let group = "all";
let latestOnly = false;
let catalogReady = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(label, href) {
  const anchor = element("a", "", label);
  if (typeof href === "string" && /^https?:\/\//i.test(href)) {
    anchor.href = href;
  }
  return anchor;
}

function attachFigure(card, paper) {
  const figure = figures[paper.arxiv];
  if (!figure || !/^https:\/\//i.test(figure.url)) return;
  const preview = link("", paper.source);
  preview.className = "paper-figure";
  preview.setAttribute("aria-label", "查看论文中的原图 · " + paper.title);
  preview.setAttribute("aria-hidden", "true");
  preview.tabIndex = -1;
  const image = element("img");
  image.alt = figure.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.referrerPolicy = "no-referrer";
  image.addEventListener("load", () => {
    card.classList.add("has-figure");
    preview.removeAttribute("aria-hidden");
    preview.removeAttribute("tabindex");
  }, { once: true });
  image.addEventListener("error", () => preview.remove(), { once: true });
  preview.append(image);
  card.append(preview);
  image.src = figure.url;
}

function paperCard(paper) {
  const card = element("article", "paper");
  const meta = element("div", "paper-meta");
  const badge = element("span", "tag", groupNames[paper.group]);
  if (paper.group === "related") badge.classList.add("related");
  const published = element("time", "", paper.published);
  published.dateTime = paper.published;
  published.title = "首次发表日期";
  meta.append(badge, element("span", "", representations[paper.representation]), published);

  const title = element("h3");
  title.lang = "en";
  title.append(link(paper.title, paper.source));
  const authors = element("p", "authors", paper.authors.slice(0, 3).join(", ") + (paper.authors.length > 3 ? " 等" : ""));
  authors.title = paper.authors.join(", ");
  const links = element("div", "paper-links");
  for (const [label, href] of [["论文原文", paper.source], ["代码", paper.code], ["项目主页", paper.project]]) {
    if (!href) continue;
    const anchor = link(label, href);
    if (!anchor.hasAttribute("href")) continue;
    anchor.setAttribute("aria-label", label + " · " + paper.title);
    links.append(anchor);
  }
  const copy = element("div", "paper-copy");
  copy.append(meta, title, authors, element("p", "summary", paper.summary), links);
  card.append(copy);
  attachFigure(card, paper);
  return card;
}

function resetFilters() {
  group = "all";
  latestOnly = false;
  search.value = "";
  representation.value = "all";
  render();
  search.focus();
}

function render() {
  if (!catalogReady) return;
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const selected = papers.filter(paper => {
    if (group !== "all" && paper.group !== group) return false;
    if (latestOnly && !latestIds.has(paper.id)) return false;
    if (representation.value !== "all" && representation.value !== paper.representation) return false;
    const searchable = [paper.title, ...paper.authors, paper.summary, groupNames[paper.group],
      representations[paper.representation], paper.arxiv, paper.doi].join(" ").toLowerCase();
    return terms.every(term => searchable.includes(term));
  });
  selected.sort((a, b) => {
    const byDate = a.published.localeCompare(b.published);
    return (sort.value === "asc" ? byDate : -byDate) || a.title.localeCompare(b.title);
  });

  const title = latestOnly ? "最近新增论文" : groupNames[group];
  document.querySelector("#catalog-title").textContent = title;
  document.querySelector("#result-count").textContent = selected.length + " 篇论文";
  const description = document.querySelector("#group-description");
  description.textContent = groupDescriptions[group];
  description.hidden = !description.textContent;
  for (const button of document.querySelectorAll("[data-group]")) {
    button.setAttribute("aria-pressed", String(!latestOnly && button.dataset.group === group));
  }
  latestButton.setAttribute("aria-pressed", String(latestOnly));
  latestButton.textContent = latestOnly ? "返回全部论文" : "查看本批新增";
  if (selected.length) {
    catalog.replaceChildren(...selected.map(paperCard));
  } else {
    const box = element("div", "feedback", "没有符合当前条件的论文。");
    const reset = element("button", "text-button", "清除筛选");
    reset.type = "button";
    reset.addEventListener("click", resetFilters);
    box.append(reset);
    catalog.replaceChildren(box);
  }
}

for (const button of document.querySelectorAll("[data-group]")) {
  button.addEventListener("click", () => {
    group = button.dataset.group;
    latestOnly = false;
    render();
  });
}
latestButton.addEventListener("click", () => {
  latestOnly = !latestOnly;
  group = "all";
  search.value = "";
  representation.value = "all";
  render();
  document.querySelector("#catalog-title").scrollIntoView({ block: "start" });
});
search.addEventListener("input", render);
representation.addEventListener("change", render);
sort.addEventListener("change", render);

// GitHub project Pages share their owner and repository with the public source URL.
const owner = location.hostname.match(/^([a-z\d-]+)\.github\.io$/i);
const repo = location.pathname.split("/").filter(Boolean)[0];
if (owner && repo && /^[\w.-]+$/.test(repo)) {
  const repoUrl = "https://github.com/" + owner[1] + "/" + repo;
  const repository = document.querySelector("[data-repo-link]");
  repository.href = repoUrl;
  repository.hidden = false;
  const contribute = document.querySelector("[data-contribute]");
  contribute.href = repoUrl + "/issues/new";
  contribute.hidden = false;
}

async function readData(path) {
  const response = await fetch(path, { cache: "no-cache" });
  if (!response.ok) throw new Error(path + " HTTP " + response.status);
  return response.json();
}

async function loadPapers() {
  try {
    papers = await readData("./data/papers.json");
    for (const count of document.querySelectorAll("[data-count]")) {
      const key = count.dataset.count;
      count.textContent = key === "all" ? papers.length : papers.filter(paper => paper.group === key).length;
    }
    catalogReady = true;
    render();
  } catch (error) {
    console.error(error);
    document.querySelector("#result-count").textContent = "清单读取失败";
    const box = element("p", "feedback", "未能载入论文清单。");
    const retry = element("button", "text-button", "重新载入");
    retry.type = "button";
    retry.addEventListener("click", loadPapers);
    box.append(retry);
    catalog.replaceChildren(box);
  } finally {
    catalog.setAttribute("aria-busy", "false");
  }
}

// Article text and controls remain available when the optional image index is offline.
async function loadFigures() {
  try {
    figures = await readData("./data/figures.json");
    if (catalogReady) render();
  } catch (error) {
    console.info("论文图片清单未载入", error.message);
  }
}

async function loadStatus() {
  const checked = document.querySelector("#last-check");
  const added = document.querySelector("#last-added");
  try {
    const status = await readData("./data/status.json");
    checked.textContent = status.last_checked_at ? checkTimeFormat.format(new Date(status.last_checked_at)) : "尚未记录";
    checked.title = "北京时间";
    added.textContent = status.latest_added_at ? dateFormat.format(new Date(status.latest_added_at)) : "尚未记录";
    latestIds = new Set(status.latest_added_ids);
    latestButton.hidden = latestIds.size === 0;
  } catch (error) {
    console.error(error);
    checked.textContent = added.textContent = "暂时无法读取";
  }
}

loadPapers();
loadStatus();
loadFigures();
