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
let paperLoadFailed = false;
let starLoadState = "loading";
let starCheckedAt;
let rankedRepos = [];
let reposByPaper = new Map();
const numbers = new Intl.NumberFormat("en-US");
const repoSearch = document.querySelector("#repo-search");
const boardGroup = document.querySelector("#board-group");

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
    if (label === "代码") {
      anchor.className = "paper-code";
      showCodeStars(anchor, paper.id);
    }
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
    paperLoadFailed = false;
    render();
    document.querySelector("#paper-total").textContent = " / " + numbers.format(papers.length);
    renderRanking();
  } catch (error) {
    console.error(error);
    paperLoadFailed = true;
    renderRanking();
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
    renderRanking();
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

function hasStars(repo) {
  return repo.status !== "unavailable" && Number.isInteger(repo.stars) && repo.stars >= 0;
}

function snapshotDate(value) {
  return value ? checkTimeFormat.format(new Date(value)) : "未记录";
}

function showCodeStars(anchor, paperId) {
  const repo = reposByPaper.get(paperId);
  if (!repo) return;
  anchor.replaceChildren(document.createTextNode("代码"));
  if (!hasStars(repo)) {
    anchor.append(element("span", "paper-star-note", "星数待获取"));
    return;
  }
  const star = element("span", "code-stars", numbers.format(repo.stars));
  star.prepend(element("i", "star-icon"));
  anchor.append(star);
  if (repo.status === "stale") anchor.append(element("span", "paper-star-note", "上次记录"));
  anchor.setAttribute("aria-label", "代码 · " + repo.full_name + " · " + repo.stars + " Stars" + (repo.status === "stale" ? "，上次记录" : ""));
  if (repo.checked_at) anchor.title = "星数记录于 " + snapshotDate(repo.checked_at) + "（北京时间）";
}

async function loadStars() {
  try {
    const data = await readData("./data/stars.json");
    starCheckedAt = data.checked_at;
    rankedRepos = data.repositories.slice().sort((a, b) => {
      if (hasStars(a) !== hasStars(b)) return hasStars(a) ? -1 : 1;
      return (hasStars(a) ? b.stars - a.stars : 0) || a.full_name.localeCompare(b.full_name, "en");
    });
    let rank = 0;
    rankedRepos.forEach((repo, index) => {
      if (hasStars(repo)) {
        if (!index || repo.stars !== rankedRepos[index - 1].stars) rank = index + 1;
        repo.rank = rank;
      }
    });
    reposByPaper = new Map(rankedRepos.flatMap(repo => repo.paper_ids.map(id => [id, repo])));
    starLoadState = "ready";
    for (const card of catalog.querySelectorAll(".paper")) {
      const anchor = card.querySelector(".paper-code");
      if (anchor) showCodeStars(anchor, card.dataset.paperId);
    }
  } catch (error) {
    console.error("星数快照读取失败", error);
    starLoadState = "error";
  }
  renderStarOverview();
  renderRanking();
}

function renderStarOverview() {
  const ok = starLoadState === "ready";
  const measured = rankedRepos.filter(hasStars);
  const total = measured.reduce((sum, repo) => sum + repo.stars, 0);
  const values = [
    ["#star-total", measured.length ? numbers.format(total) : "暂无"],
    ["#repo-total", numbers.format(rankedRepos.length)],
    ["#coded-total", numbers.format(reposByPaper.size)],
  ];
  for (const [id, value] of values) document.querySelector(id).textContent = ok ? value : "暂缺";
  document.querySelector("#star-checked").textContent = ok && starCheckedAt ?
    "星数同步于 " + snapshotDate(starCheckedAt) + "（北京时间）" : "暂无星数同步时间";
  const panel = document.querySelector("#top-repos");
  if (!measured.length) {
    panel.replaceChildren(element("p", "panel-status", ok ? "尚无可比较的星数。" : "星数快照暂时无法读取。"));
    return;
  }
  const top = element("ol", "top-repos");
  for (const repo of measured.slice(0, 3)) {
    const row = element("li");
    const position = element("span", "preview-position", String(repo.rank).padStart(2, "0"));
    position.setAttribute("aria-label", "第" + repo.rank + "名");
    const name = link(repo.full_name, repo.html_url);
    name.className = "preview-name";
    const count = element("span", "preview-count", numbers.format(repo.stars));
    if (repo.status === "stale") count.prepend(element("small", "", "上次记录 "));
    const track = element("span", "preview-track");
    track.setAttribute("aria-hidden", "true");
    const bar = element("i");
    bar.style.width = (measured[0].stars ? 100 * repo.stars / measured[0].stars : 0) + "%";
    track.append(bar);
    row.append(position, name, count, track);
    top.append(row);
  }
  panel.replaceChildren(top);
}

function repositoryRow(repo) {
  const row = element("tr");
  const position = element("td", "rank-num", hasStars(repo) ? String(repo.rank).padStart(2, "0") : "待定");
  if (repo.rank <= 3) position.classList.add("rank-leading");
  const project = element("td", "rank-project");
  const projectLayout = element("div", "rank-layout");
  const copy = element("div", "rank-copy");
  const name = link(repo.full_name, repo.html_url);
  name.className = "repo-name";
  name.setAttribute("aria-label", "GitHub 仓库 · " + repo.full_name);
  name.append(element("span", "out-arrow", "↗"));
  copy.append(name);
  const linkedPapers = repo.paper_ids.map(id => papersById.get(id)).filter(Boolean);
  const groups = new Set();
  for (const paper of linkedPapers) {
    groups.add(paper.group);
    const entry = element("div", "rank-paper");
    const source = link(paper.title, paper.source);
    source.lang = "en";
    const date = element("time", "", paper.published);
    date.dateTime = paper.published;
    date.title = "论文首次公开日期";
    entry.append(source, date);
    copy.append(entry);
  }
  projectLayout.append(copy);
  const illustrated = linkedPapers.find(paper => figures[paper.arxiv]);
  if (illustrated) attachFigure(projectLayout, illustrated);
  project.append(projectLayout);
  const topics = element("td", "rank-topics");
  for (const group of groups) topics.append(element("span", "tag " + group, groupNames[group]));
  const count = element("td", "rank-stars");
  if (hasStars(repo)) {
    const number = element("strong", "", numbers.format(repo.stars));
    number.prepend(element("i", "star-icon"));
    count.append(number);
    if (repo.status === "stale") {
      const prior = element("small", "", "上次记录");
      if (repo.checked_at) prior.append(element("time", "", dateFormat.format(new Date(repo.checked_at))));
      count.append(prior);
    }
  } else {
    count.append(element("span", "pending-stars", "待获取"));
  }
  row.append(position, project, topics, count);
  return row;
}

function renderRanking() {
  const list = document.querySelector("#repo-list");
  const result = document.querySelector("#board-result");
  if (starLoadState !== "ready" || !catalogReady) {
    const failed = starLoadState === "error" || paperLoadFailed;
    result.textContent = failed ? "榜单暂时无法读取。" : "正在读取榜单";
    list.setAttribute("aria-busy", String(!failed));
    if (failed) {
      const retry = element("button", "text-button", "重新载入榜单");
      retry.type = "button";
      retry.addEventListener("click", () => {
        if (starLoadState === "error") loadStars();
        if (paperLoadFailed) loadPapers();
      });
      list.replaceChildren(retry);
    }
    return;
  }
  list.setAttribute("aria-busy", "false");
  const terms = repoSearch.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const selected = rankedRepos.filter(repo => {
    const linked = repo.paper_ids.map(id => papersById.get(id)).filter(Boolean);
    if (boardGroup.value !== "all" && !linked.some(paper => paper.group === boardGroup.value)) return false;
    const searchable = [repo.full_name, ...linked.map(paper => paper.title)].join(" ").toLowerCase();
    return terms.every(term => searchable.includes(term));
  });
  result.textContent = selected.length + " 个仓库 · 按星数降序" + (boardGroup.value !== "all" || terms.length ? " · 保留总榜名次" : "");
  if (!selected.length) {
    list.replaceChildren(element("p", "feedback", rankedRepos.length ? "没有符合当前条件的仓库。" : "暂未收录公开代码仓库。"));
    return;
  }
  const table = element("table", "rank-table");
  table.setAttribute("aria-label", "研究代码仓库 GitHub Stars 排名");
  const head = table.createTHead().insertRow();
  for (const label of ["名次", "GitHub 仓库 / 论文", "研究专题", "GitHub Stars"]) {
    const cell = element("th", "", label);
    cell.scope = "col";
    head.append(cell);
  }
  const body = table.createTBody();
  body.append(...selected.map(repositoryRow));
  list.replaceChildren(table);
}

function updateRoute() {
  const board = location.hash === "#/leaderboard";
  document.querySelector("#board-page").hidden = !board;
  document.querySelector("#home-hero").hidden = board;
  document.querySelector("#library").hidden = board;
  document.querySelector("#nav-board").toggleAttribute("aria-current", board);
  document.querySelector("#nav-library").toggleAttribute("aria-current", !board);
  document.querySelector(board ? "#nav-board" : "#nav-library").setAttribute("aria-current", "page");
  document.querySelector("#back-top").href = board ? "#/leaderboard" : "#top";
  document.title = board ? "Stars Leaderboard · 潜动作世界模型论文库" : "Awesome Latent Action World Models · 潜动作世界模型论文库";
  if (location.hash === "#library") document.querySelector("#library").scrollIntoView();
  else if (board || location.hash === "#top") window.scrollTo(0, 0);
}

repoSearch.addEventListener("input", renderRanking);
boardGroup.addEventListener("change", renderRanking);
window.addEventListener("hashchange", updateRoute);
document.querySelector("#back-top").addEventListener("click", () => window.scrollTo(0, 0));
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector("#main-content").focus();
});
updateRoute();
loadStars();
loadPapers();
loadStatus();
loadFigures();
loadAffiliations();
