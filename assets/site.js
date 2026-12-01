"use strict";

const groupNames = {
  all: "全部论文", world: "潜动作世界模型", representation: "潜动作表示学习", policy: "潜动作策略与控制",
};
const groupDescriptions = {
  all: "",
  world: "从观测中推断动作，用学到的动作预测未来状态或画面。",
  representation: "研究动作编码保留了哪些运动信息，以及它如何区分主体运动与场景变化。",
  policy: "用学到的动作做规划，或训练策略，让机器人根据观察和目标选择动作。",
};
const representations = { discrete: "离散动作", continuous: "连续动作", other: "其他或未注明" };
const catalog = document.querySelector("#paper-list");
const search = document.querySelector("#search");
const representation = document.querySelector("#representation");
const modelType = document.querySelector("#model-type");
const researchTag = document.querySelector("#research-tag");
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
let papersById = new Map();
let figures = {};
let affiliations = {};
let affiliationStatus = "正在读取署名单位";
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
  const preview = link("", figure.source || paper.source);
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

function anonymousAuthors(authors) {
  return authors.every(name => /^(?:匿名(?:投稿|作者)?|anonymous(?: authors?| submission)?|anonymous et al\.?)$/i.test(name.trim()));
}

function paperAffiliations(paper) {
  const entry = affiliations[paper.id];
  const block = element("div", "affiliations");
  if (!entry?.institutions?.length) {
    block.textContent = anonymousAuthors(paper.authors) ? "作者单位尚未公开" : affiliationStatus;
    return block;
  }
  block.append(element("span", "affil-label", "论文署名单位"));
  function institution(item) {
    const unit = element("span", "institution", item.name);
    if (item.type) unit.append(element("span", "institution-type", item.type));
    return unit;
  }
  const units = entry.institutions;
  block.append(...units.slice(0, 2).map(institution));
  if (units.length > 2) {
    const extra = element("details", "affil-extra");
    const toggle = element("summary");
    toggle.append(element("span", "expand-units", "另" + (units.length - 2) + "家单位"),
      element("span", "collapse-units", "收起"));
    const rest = element("div", "affil-rest");
    rest.append(...units.slice(2).map(institution));
    extra.append(toggle, rest);
    block.append(extra);
  }
  const source = link("署名来源", entry.source);
  if (source.hasAttribute("href")) block.append(source);
  return block;
}

function paperCard(paper) {
  const card = element("article", "paper");
  card.dataset.paperId = paper.id;
  const meta = element("div", "paper-meta");
  const badge = element("span", "tag", groupNames[paper.group]);
  badge.classList.add(paper.group);
  const published = element("time", "", paper.published);
  published.dateTime = paper.published;
  published.title = "首次公开日期";
  meta.append(badge, element("span", "", representations[paper.representation]), published);
  if (paper.publication_status) meta.append(element("span", "", paper.publication_status));

  const title = element("h3");
  title.lang = "en";
  title.append(link(paper.title, paper.source));
  const anonymous = anonymousAuthors(paper.authors);
  const byline = anonymous ? "匿名投稿" :
    paper.authors.slice(0, 3).join(", ") + (paper.authors.length > 3 ? " 等" : "");
  const authors = element("p", "authors", byline);
  if (!anonymous) authors.title = paper.authors.join(", ");
  const links = element("div", "paper-links");
  const openReview = paper.openreview !== paper.source ? paper.openreview : null;
  for (const [label, href] of [["论文原文", paper.source], ["OpenReview", openReview], ["代码", paper.code], ["项目主页", paper.project]]) {
    if (!href) continue;
    const anchor = link(label, href);
    if (!anchor.hasAttribute("href")) continue;
    anchor.setAttribute("aria-label", label + " · " + paper.title);
    links.append(anchor);
  }
  const copy = element("div", "paper-copy");
  copy.append(meta, title, authors, paperAffiliations(paper), element("p", "summary", paper.summary));
  const labels = element("div", "paper-labels");
  for (const [caption, values] of [["模型类型", paper.model_types], ["研究标签", paper.tags]]) {
    if (!values?.length) continue;
    const field = element("div", "paper-label-row");
    field.append(element("span", "label-caption", caption), element("span", "", values.join(" · ")));
    labels.append(field);
  }
  if (labels.childElementCount) copy.append(labels);
  copy.append(links);
  card.append(copy);
  attachFigure(card, paper);
  return card;
}

function clearControls() {
  search.value = "";
  representation.value = "all";
  researchTag.value = "all";
  modelType.value = "all";
}

function resetFilters() {
  group = "all";
  latestOnly = false;
  clearControls();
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
    const models = paper.model_types || [];
    const tags = paper.tags || [];
    if (researchTag.value !== "all" && !tags.includes(researchTag.value)) return false;
    if (modelType.value !== "all" && !models.includes(modelType.value)) return false;
    if (!terms.length) return true;
    const units = affiliations[paper.id]?.institutions || [];
    const byline = anonymousAuthors(paper.authors) ? ["匿名投稿", ...paper.authors] : paper.authors;
    const searchable = [paper.title, ...byline, paper.summary, paper.publication_status, groupNames[paper.group],
      ...models, ...tags, ...units.flatMap(unit => [unit.name, unit.type]),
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
  clearControls();
  render();
  document.querySelector("#catalog-title").scrollIntoView({ block: "start" });
});
search.addEventListener("input", render);
representation.addEventListener("change", render);
researchTag.addEventListener("change", render);
modelType.addEventListener("change", render);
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
    papersById = new Map(papers.map(paper => [paper.id, paper]));
    for (const [select, key] of [[researchTag, "tags"], [modelType, "model_types"]]) {
      const values = [...new Set(papers.flatMap(paper => paper[key] || []))].sort((a, b) => a.localeCompare(b, "zh"));
      for (const value of values) select.add(new Option(value, value));
      select.parentElement.hidden = values.length === 0;
    }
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

async function loadAffiliations() {
  try {
    affiliations = await readData("./data/affiliations.json");
    affiliationStatus = "论文署名单位待核实";
  } catch (error) {
    affiliationStatus = "署名单位暂时无法读取";
    console.info("署名单位清单未载入", error.message);
  }
  if (search.value.trim()) {
    render();
  } else {
    for (const card of catalog.querySelectorAll(".paper")) {
      card.querySelector(".affiliations").replaceWith(paperAffiliations(papersById.get(card.dataset.paperId)));
    }
  }
}

async function loadFigures() {
  try {
    figures = await readData("./data/figures.json");
    for (const card of catalog.querySelectorAll(".paper")) {
      attachFigure(card, papersById.get(card.dataset.paperId));
    }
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
loadAffiliations();
