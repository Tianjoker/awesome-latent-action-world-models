"use strict";

const groupNames = {
  all: "全部论文", world: "潜动作世界模型", representation: "潜动作表示学习", policy: "潜动作策略与控制", code: "Code World Models", spatial: "空间重建与推理", related: "CWM相关工作",
};
const representations = { discrete: "离散动作", continuous: "连续动作", program: "可执行世界状态", other: "其他或未注明" };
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
let originalsById = new Map();
let originalsUnavailable = false;
let figures = {};
let affiliations = {};
let affiliationStatus = "正在读取署名单位";
let latestIds = new Set();
const desk = document.querySelector("#library");
const detail = document.querySelector("#paper-detail");
const group = document.querySelector("#group");
const codeOnly = document.querySelector("#code-only");
const filterPanel = document.querySelector("#filter-panel");
const backupMenu = document.querySelector("#reader-settings");
const viewNames = { inbox: "收件箱", saved: "留待精读", all: "全部论文", latest: "最近收录" };
const defaultSort = { inbox: "added", saved: "saved", all: "desc", latest: "added" };
const storageKey = "lawm-reading-desk-v1";
let readerState;
let currentView = "all";
let selectedId = null;
let visiblePapers = [];
let lastProcessed = null;
let detailId = null;
let listScroll = 0;
let localOnly = false;
let noticeTimer;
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
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
  return anchor;
}

function attachFigure(card, paper) {
  const figure = figures[paper.id];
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

/** Validate the same format for local reading records and imported backups. */
function parseState(json) {
  const state = JSON.parse(json);
  const record = value => value && typeof value === "object" && !Array.isArray(value);
  const timestamp = value => typeof value === "string" && Number.isFinite(Date.parse(value));
  if (state?.version !== 1 || !timestamp(state.since) || !record(state.processed) || !record(state.saved) ||
      ![...Object.values(state.saved), ...Object.values(state.processed)].every(timestamp)) {
    throw new Error("阅读记录格式不匹配");
  }
  state.questions ??= {};
  if (!record(state.questions) || !Object.values(state.questions).every(item => typeof item === "string")) {
    throw new Error("论文追问格式不匹配");
  }
  if (state.lastBrief && (typeof state.lastBrief.id !== "string" || !Object.hasOwn(briefParts, state.lastBrief.part))) {
    throw new Error("导读位置格式不匹配");
  }
  return state;
}

function storageWarning() {
  localOnly = true;
  const warning = document.querySelector("#storage-warning");
  warning.textContent = "浏览器无法保存阅读记录。本次操作仅在当前页面有效，可从设置导出备份。";
  warning.hidden = false;
}

function persistState() {
  if (localOnly) return;
  try { localStorage.setItem(storageKey, JSON.stringify(readerState)); }
  catch { storageWarning(); }
}

function readStoredState() {
  if (localOnly) return null;
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? parseState(raw) : null;
  } catch {
    storageWarning();
    return null;
  }
}

/** Related work is available by explicit topic or bookmark, outside the main queues and counts. */
function queueFor(name, paper, topic = "all") {
  if (name === "saved") return Boolean(readerState.saved[paper.id]);
  if (paper.group === "related") return name === "all" && topic === "related";
  if (name === "inbox") return Date.parse(paper.added_at) >= Date.parse(readerState.since) && !readerState.processed[paper.id];
  if (name === "latest") return latestIds.has(paper.id);
  return true;
}

function matches(paper, terms) {
  const models = paper.model_types || [];
  const tags = paper.tags || [];
  if ((group.value !== "all" && group.value !== paper.group) ||
      (representation.value !== "all" && representation.value !== paper.representation) ||
      (researchTag.value !== "all" && !tags.includes(researchTag.value)) ||
      (modelType.value !== "all" && !models.includes(modelType.value)) ||
      (codeOnly.checked && !paper.code)) return false;
  if (!terms.length) return true;
  const units = affiliations[paper.id]?.institutions || [];
  const searchable = [paper.title, ...paper.authors, anonymousAuthors(paper.authors) ? "匿名投稿" : "",
    paper.summary, briefsById.get(paper.id)?.claim, briefsById.get(paper.id)?.question, paper.publication_status, groupNames[paper.group], ...models, ...tags,
    ...units.flatMap(unit => [unit.name, unit.type]), representations[paper.representation],
    paper.id, paper.arxiv, paper.doi].join(" ").toLowerCase();
  return terms.every(term => searchable.includes(term));
}

function starValue(id) {
  const repo = reposByPaper.get(id);
  return repo && hasStars(repo) ? repo.stars : -1;
}

function comparePapers(a, b) {
  let order = 0;
  if (sort.value === "saved") order = Date.parse(readerState.saved[b.id]) - Date.parse(readerState.saved[a.id]);
  if (sort.value === "added") order = Date.parse(b.added_at) - Date.parse(a.added_at);
  if (sort.value === "stars") order = starValue(b.id) - starValue(a.id);
  const byPublished = b.published.localeCompare(a.published);
  return order || (sort.value === "asc" ? -byPublished : byPublished) || a.id.localeCompare(b.id);
}

function makeButton(label, action, css = "text-button") {
  const button = element("button", css, label);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

function paperRow(paper) {
  const row = makeButton("", () => openPaper(paper.id), "reader-row");
  row.dataset.paperId = paper.id;
  if (paper.id === selectedId) row.setAttribute("aria-current", "true");
  const title = element("span", "row-title", paper.title);
  title.lang = "en";
  const institutions = affiliations[paper.id]?.institutions || [];
  const units = institutions.slice(0, 2).map(unit => unit.name).join(" · ") +
    (institutions.length > 2 ? " +" + (institutions.length - 2) : "");
  const meta = element("span", "row-meta");
  const scope = paper.group === "spatial" && group.value === "spatial"
    ? paper.tags?.filter(tag => ["联合方法", "单环节方法", "专项评测"].includes(tag)).join(" · ")
    : null;
  const topic = element("span", "row-topic " + paper.group,
    scope || {world: "世界模型", representation: "表示学习", policy: "策略与控制", code: "代码世界模型"}[paper.group] || groupNames[paper.group]);
  const authors = paper.authors;
  const anonymous = authors.length > 0 && anonymousAuthors(authors);
  const byline = anonymous ? "匿名投稿" : authors.length ? authors[0] + (authors.length > 1 ? " 等" : "") : "作者待核实";
  meta.append(topic, element("span", "row-author", byline));
  if (units || !anonymous) meta.append(element("span", "row-units", units || affiliationStatus));
  if (sort.value === "stars" && starValue(paper.id) >= 0) meta.append(element("span", "row-stars", starValue(paper.id) + " Stars"));
  const question = briefsById.get(paper.id)?.question;
  row.append(title, element("span", "row-summary", question || paper.summary || "导读待补"), meta);
  return row;
}

function filterChips() {
  const chips = [];
  for (const select of [group, researchTag, modelType, representation]) {
    if (select.value === "all") continue;
    chips.push(makeButton(select.selectedOptions[0].textContent + " ×", () => {
      select.value = "all";
      changeFilter();
    }, "filter-chip"));
  }
  if (codeOnly.checked) chips.push(makeButton("有官方代码 ×", () => {
    codeOnly.checked = false;
    changeFilter();
  }, "filter-chip"));
  document.querySelector("#active-filters").replaceChildren(...chips);
  return chips.length > 0 || Boolean(search.value.trim());
}

function emptyList(filtered) {
  const title = filtered ? "没有符合筛选条件的论文" :
    {inbox: "收件箱已清空", saved: "还没有留待精读的论文", latest: "本批暂无论文", all: "暂无论文"}[currentView];
  const box = element("div", "feedback", title);
  const nextView = currentView === "inbox" ? "saved" : "all";
  box.append(makeButton(filtered ? "清除筛选" : "打开" + viewNames[nextView], () => {
    if (filtered) { clearFilters(); changeFilter(); }
    else switchView(nextView);
  }));
  return box;
}

function renderDetail() {
  const paper = papersById.get(selectedId);
  const actions = document.querySelector("#reader-actions");
  actions.hidden = !paper;
  if (!paper) {
    detail.replaceChildren();
    detailId = null;
    return;
  }
  if (detailId !== selectedId) {
    detail.replaceChildren(renderPaperDetail(paper));
    detail.scrollTop = 0;
    detailId = selectedId;
  }
  document.querySelector("#read-brief").hidden = !briefsById.has(selectedId);
  const save = document.querySelector("#save-paper");
  const saved = Boolean(readerState.saved[selectedId]);
  save.setAttribute("aria-pressed", String(saved));
  save.textContent = saved ? "已留待精读" : "留待精读";
  const process = document.querySelector("#process-paper");
  process.hidden = paper.group === "related" || Date.parse(paper.added_at) < Date.parse(readerState.since);
  process.disabled = Boolean(readerState.processed[selectedId]);
  process.textContent = process.disabled ? "已处理" : "处理完，下一篇";
  document.querySelector("#read-fulltext").href = "./assets/fulltext.html?paper=" + encodeURIComponent(paper.id);
  document.querySelector("#read-original").href = paper.source;
}

/** Keep the selected paper and scroll position through queue mutations and filtering. */
function render(preferredIndex = 0) {
  if (!catalogReady || desk.hidden) return;
  if (catalog.clientHeight) listScroll = catalog.scrollTop;
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  visiblePapers = papers.filter(paper => queueFor(currentView, paper, group.value) && matches(paper, terms)).sort(comparePapers);
  if (!visiblePapers.some(paper => paper.id === selectedId)) {
    selectedId = visiblePapers[Math.min(preferredIndex, visiblePapers.length - 1)]?.id ?? null;
  }
  for (const item of desk.querySelectorAll("[data-view]")) {
    item.setAttribute("aria-pressed", String(item.dataset.view === currentView));
    item.querySelector("[data-count]").textContent = papers.filter(paper => queueFor(item.dataset.view, paper)).length;
  }
  latestButton.setAttribute("aria-pressed", String(currentView === "latest"));
  document.querySelector("#catalog-title").textContent = currentView === "all" ? groupNames[group.value] : viewNames[currentView];
  document.querySelector("#result-count").textContent = visiblePapers.length + " 篇";
  const filtered = filterChips();
  if (visiblePapers.length) catalog.replaceChildren(...visiblePapers.map(paperRow));
  else catalog.replaceChildren(emptyList(filtered));
  if (!selectedId) desk.classList.remove("detail-open");
  catalog.scrollTop = listScroll;
  renderDetail();
}

function clearFilters() {
  search.value = "";
  for (const select of [group, representation, modelType, researchTag]) select.value = "all";
  codeOnly.checked = false;
}

function setSort(value) {
  const savedOption = sort.querySelector('option[value="saved"]');
  savedOption.disabled = savedOption.hidden = currentView !== "saved";
  sort.value = value;
  if (!sort.value || (value === "saved" && currentView !== "saved")) sort.value = defaultSort[currentView];
}

function catalogueRoute() {
  return currentView === "all" && group.value !== "all" ? "#/topic/" + group.value : "#/catalogue";
}

function changeFilter() {
  if (group.value === "related" && currentView !== "saved") currentView = "all";
  desk.classList.remove("detail-open");
  render();
  catalog.scrollTop = 0;
  remember("replace", catalogueRoute());
}

function switchView(view) {
  document.querySelector("#notice").hidden = true;
  currentView = view;
  selectedId = null;
  clearFilters();
  setSort(defaultSort[view]);
  desk.classList.remove("detail-open");
  render();
  catalog.scrollTop = 0;
  remember("push", "#/catalogue");
}

function openPaper(id, mode = "push") {
  if (catalog.clientHeight) listScroll = catalog.scrollTop;
  if (mode === "push") remember("replace", location.hash || "#/catalogue");
  selectedId = id;
  desk.classList.add("detail-open");
  for (const row of catalog.querySelectorAll("[data-paper-id]")) {
    if (row.dataset.paperId === id) row.setAttribute("aria-current", "true");
    else row.removeAttribute("aria-current");
  }
  renderDetail();
  remember(mode, "#/paper/" + encodeURIComponent(id));
  if (matchMedia("(max-width: 959px)").matches) document.querySelector("#detail-back").focus({preventScroll: true});
  else if (catalog.contains(document.activeElement)) currentRow()?.focus({preventScroll: true});
}

function closeDetail() {
  if (!desk.classList.contains("detail-open")) return;
  desk.classList.remove("detail-open");
  catalog.scrollTop = listScroll;
  remember("replace", catalogueRoute());
  currentRow()?.focus({preventScroll: true});
}

function currentRow() {
  return catalog.querySelector('[aria-current="true"]');
}

function notify(message, undo = false) {
  const notice = document.querySelector("#notice");
  document.querySelector("#notice-message").textContent = message;
  notice.hidden = false;
  document.querySelector("#undo").hidden = !undo;
  clearTimeout(noticeTimer);
  function dismiss() {
    if (notice.matches(":focus-within, :hover")) noticeTimer = setTimeout(dismiss, 2000);
    else notice.hidden = true;
  }
  noticeTimer = setTimeout(dismiss, undo ? 15000 : 3500);
}

function toggleSavedPaper(id) {
  readerState = readStoredState() || readerState;
  const wasSaved = Boolean(readerState.saved[id]);
  if (wasSaved) delete readerState.saved[id];
  else readerState.saved[id] = new Date().toISOString();
  persistState();
  return !wasSaved;
}

function toggleSave() {
  if (!selectedId) return;
  const index = visiblePapers.findIndex(paper => paper.id === selectedId);
  const saved = toggleSavedPaper(selectedId);
  render(index);
  rememberSelection();
  notify(saved ? "已留待精读" : "已移出精读清单");
  if (!selectedId) catalog.querySelector("button")?.focus({preventScroll: true});
}

function processPaper() {
  const paper = papersById.get(selectedId);
  if (!paper) return;
  readerState = readStoredState() || readerState;
  if (!queueFor("inbox", paper)) return;
  const index = visiblePapers.findIndex(item => item.id === paper.id);
  lastProcessed = {id: paper.id, timestamp: new Date().toISOString()};
  readerState.processed[paper.id] = lastProcessed.timestamp;
  persistState();
  selectedId = visiblePapers[index + 1]?.id ?? visiblePapers[index - 1]?.id ?? null;
  render(index);
  rememberSelection();
  currentRow()?.scrollIntoView({block: "nearest"});
  notify("已处理这篇论文", true);
  if (!selectedId) document.querySelector("#undo").focus({preventScroll: true});
}

function undoProcess() {
  if (!lastProcessed) return;
  readerState = readStoredState() || readerState;
  const {id, timestamp} = lastProcessed;
  if (readerState.processed[id] === timestamp) delete readerState.processed[id];
  lastProcessed = null;
  persistState();
  selectedId = id;
  render();
  rememberSelection();
  if (desk.classList.contains("detail-open") && !catalog.clientHeight) {
    document.querySelector("#process-paper").focus({preventScroll: true});
  } else currentRow()?.focus({preventScroll: true});
  notify("已撤销处理");
}

function rememberSelection() {
  const showPaper = selectedId && desk.classList.contains("detail-open");
  remember("replace", showPaper ? "#/paper/" + encodeURIComponent(selectedId) : catalogueRoute());
}

/** Keep filters and selection in tab history. A shared URL carries only a public paper ID. */
function remember(mode, hash) {
  if (!catalogReady || desk.hidden) return;
  const snapshot = {
    view: currentView, id: selectedId, q: search.value, group: group.value, model: modelType.value,
    tag: researchTag.value, repr: representation.value, code: codeOnly.checked, sort: sort.value,
    scroll: catalog.clientHeight ? catalog.scrollTop : listScroll, open: desk.classList.contains("detail-open"),
  };
  history[mode === "push" ? "pushState" : "replaceState"]({desk: snapshot}, "", hash);
}

function restoreRoute() {
  const board = location.hash === "#/leaderboard";
  desk.hidden = board;
  document.querySelector("#board-page").hidden = !board;
  document.querySelector("#notice").hidden = true;
  document.querySelector("#back-top").href = location.hash || "#library";
  for (const [id, active] of [["#nav-board", board], ["#nav-library", !board]]) {
    const nav = document.querySelector(id);
    if (active) nav.setAttribute("aria-current", "page");
    else nav.removeAttribute("aria-current");
  }
  document.title = board ? "Stars Leaderboard · 潜动作世界模型论文库" : "LAWM · 潜动作论文库";
  if (board) { renderRanking(); return; }
  if (!catalogReady) return;
  const rawId = location.hash.match(/^#\/(?:paper|brief)\/([^/]+)$/)?.[1];
  let id = null;
  if (rawId) {
    try { id = decodeURIComponent(rawId); }
    catch { id = rawId; }
  }
  const state = history.state?.desk;
  currentView = state?.view ?? (location.hash === "#/catalogue/saved" ? "saved" : "all");
  clearFilters();
  if (state) {
    search.value = state.q;
    group.value = state.group;
    modelType.value = state.model;
    researchTag.value = state.tag;
    representation.value = state.repr;
    codeOnly.checked = state.code;
  }
  const topic = location.hash.match(/^#\/topic\/([a-z]+)$/)?.[1];
  if (topic && Object.hasOwn(groupNames, topic)) group.value = topic;
  // Old paper links can carry the previous CWM filter or an inbox entry in browser history.
  if (papersById.get(id)?.group === "related") {
    if (currentView !== "saved" || !readerState.saved[id]) currentView = "all";
    if (currentView === "all" || group.value === "code") group.value = "related";
  }
  setSort(state?.sort ?? defaultSort[currentView]);
  selectedId = id || state?.id || null;
  desk.classList.toggle("detail-open", Boolean(id || state?.open));
  render();
  listScroll = state?.scroll || 0;
  catalog.scrollTop = listScroll;
  if (id && !state && catalog.clientHeight) currentRow()?.scrollIntoView({block: "nearest"});
  if (id && readerState.lastBrief?.id === id) restoreBriefPart(readerState.lastBrief.part);
  if (id && !papersById.has(id)) notify("此论文尚未收录");
  if (id && selectedId !== id) rememberSelection();
  else remember("replace", location.hash || location.pathname + location.search);
}

function installControls() {
  document.addEventListener("click", event => {
    for (const panel of [filterPanel, backupMenu]) {
      if (panel.open && !panel.contains(event.target)) panel.open = false;
    }
  });
  for (const tab of desk.querySelectorAll("[data-view]")) tab.addEventListener("click", () => switchView(tab.dataset.view));
  latestButton.addEventListener("click", () => switchView("latest"));
  for (const control of [group, modelType, representation, researchTag, sort, codeOnly]) control.addEventListener("change", changeFilter);
  search.addEventListener("input", changeFilter);
  document.querySelector("#ask-paper").addEventListener("click", () => {
    const chat = detail.querySelector("#paper-chat-panel");
    if (chat) {
      chat.open = true;
      chat.scrollIntoView({block: "start"});
      chat.querySelector("summary")?.focus({preventScroll: true});
    }
  });
  document.querySelector("#read-brief").addEventListener("click", event => {
    event.preventDefault();
    const notes = document.getElementById("paper-notes");
    notes.focus({preventScroll:true});
    notes.scrollIntoView({block:"start"});
  });
  document.querySelector("#save-paper").addEventListener("click", toggleSave);
  document.querySelector("#process-paper").addEventListener("click", processPaper);
  document.querySelector("#undo").addEventListener("click", undoProcess);
  document.querySelector("#detail-back").addEventListener("click", closeDetail);
  catalog.addEventListener("scrollend", rememberSelection);
  detail.addEventListener("scrollend", rememberBriefPart);
  window.addEventListener("pagehide", rememberBriefPart);
  document.addEventListener("keydown", event => {
    if (desk.hidden || !catalogReady || event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented ||
        document.querySelector("dialog[open]") || event.isComposing) return;
    if (event.key === "Escape") {
      if (filterPanel.open) { filterPanel.open = false; filterPanel.querySelector("summary").focus(); }
      else if (backupMenu.open) { backupMenu.open = false; backupMenu.querySelector("summary").focus(); }
      else if (event.target === search) { search.value = ""; changeFilter(); }
      else closeDetail();
      return;
    }
    if (event.target.closest("input,select,textarea,[contenteditable=true],summary") || backupMenu.open || filterPanel.open) return;
    if (event.key === "/") {
      event.preventDefault();
      closeDetail();
      search.focus();
    } else if (event.key.toLowerCase() === "s" && !event.repeat) {
      toggleSave();
    } else if (["j", "k"].includes(event.key) && visiblePapers.length) {
      event.preventDefault();
      const index = visiblePapers.findIndex(paper => paper.id === selectedId);
      const next = Math.max(0, Math.min(index + (event.key === "j" ? 1 : -1), visiblePapers.length - 1));
      openPaper(visiblePapers[next].id, location.hash.startsWith("#/paper/") ? "replace" : "push");
      currentRow()?.scrollIntoView({block: "nearest"});
    }
  });
}

/** Reflect restored notes in the open editor, keeping a local draft during cross-tab updates. */
function refreshOpenQuestion(replaceDraft) {
  const input = detail.querySelector(".brief-question:not([readonly])");
  if (input && (replaceDraft || input.value === input.defaultValue)) {
    const question = readerState.questions[detailId] || "";
    input.value = input.defaultValue = question;
  }
}

function installBackup() {
  document.querySelector("#export-state").addEventListener("click", () => {
    if (!readerState) return;
    readerState = readStoredState() || readerState;
    const json = new Blob([JSON.stringify(readerState, null, 2)], {type: "application/json"});
    const url = URL.createObjectURL(json);
    const download = element("a");
    download.href = url;
    download.download = "lawm-reading-desk-" + new Date().toISOString().slice(0, 10) + ".json";
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.querySelector("#import-state").addEventListener("change", async event => {
    if (!readerState) return;
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = "";
    let restored;
    try { restored = parseState(await file.text()); }
    catch {
      notify("无法读取备份，请选择从阅读台导出的JSON文件");
      return;
    }
    const count = (state, key) => Object.keys(state[key]).length;
    const summary = state => "起始批次 " + dateFormat.format(new Date(state.since)) +
      "，已处理 " + count(state, "processed") + " 篇，留待精读 " + count(state, "saved") + " 篇";
    if (!window.confirm("用备份覆盖本浏览器的阅读记录？\n当前：" + summary(readerState) + "\n备份：" + summary(restored))) return;
    readerState = restored;
    refreshOpenQuestion(true);
    lastProcessed = null;
    persistState();
    render();
    rememberSelection();
    notify("已恢复阅读记录");
  });
  window.addEventListener("storage", event => {
    if (event.key !== storageKey || !event.newValue || !catalogReady) return;
    const latest = readStoredState();
    if (!latest) return;
    readerState = latest;
    refreshOpenQuestion(false);
    render();
    rememberSelection();
  });
}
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

/** Load the directory and its optional metadata together so the initial queue is stable. */
async function loadPapers() {
  const files = ["papers", "status", "affiliations", "figures", "briefs", "originals"];
  const [list, status, units, images, briefResult, originalResult] = await Promise.allSettled(files.map(name => readData("./data/" + name + ".json")));
  catalog.setAttribute("aria-busy", "false");
  if (list.status === "rejected") {
    paperLoadFailed = true;
    console.error(list.reason);
    renderRanking();
    document.querySelector("#result-count").textContent = "清单读取失败";
    const box = element("p", "feedback", "未能载入论文清单。");
    box.append(makeButton("重新载入", loadPapers));
    catalog.replaceChildren(box);
    return;
  }
  briefsUnavailable = briefResult.status !== "fulfilled";
  briefsById = new Map(Object.entries(briefResult.value?.briefs || {}));
  originalsUnavailable = originalResult.status !== "fulfilled";
  originalsById = new Map(Object.entries(originalResult.value?.papers || {}));
  papers = list.value;
  papersById = new Map(papers.map(paper => [paper.id, paper]));
  affiliations = units.value || {};
  affiliationStatus = units.status === "fulfilled" ? "论文署名单位待核实" : "署名单位暂时无法读取";
  figures = images.value || {};
  for (const [select, key] of [[researchTag, "tags"], [modelType, "model_types"]]) {
    const values = [...new Set(papers.flatMap(paper => paper[key] || []))].sort((a, b) => a.localeCompare(b, "zh"));
    for (const value of values) select.add(new Option(value, value));
  }

  // Each catalogue entry carries its admission time, including papers added by manual review.
  const mainPapers = papers.filter(paper => queueFor("all", paper));
  const times = mainPapers.map(paper => Date.parse(paper.added_at)).filter(Number.isFinite);
  const newest = times.length ? Math.max(...times) : null;
  const latestAddedAt = newest === null ? null : new Date(newest).toISOString();
  latestIds = new Set(mainPapers.filter(paper => Date.parse(paper.added_at) === newest).map(paper => paper.id));
  latestButton.hidden = !latestAddedAt;
  if (latestAddedAt) latestButton.textContent = "最近收录 " + dateFormat.format(new Date(latestAddedAt)) + " · " + latestIds.size + " 篇";
  const checkedAt = status.value?.last_checked_at;
  const checked = document.querySelector("#last-check");
  checked.textContent = checkedAt ? dateFormat.format(new Date(checkedAt)) : "暂时无法读取";
  if (checkedAt) checked.title = snapshotDate(checkedAt) + "（北京时间）";
  readerState = readStoredState();
  if (!readerState) {
    readerState = {version: 1, since: latestAddedAt || new Date().toISOString(), processed: {}, saved: {}, questions: {}};
    persistState();
  }
  migratePreviewState();
  catalogReady = true;
  paperLoadFailed = false;
  document.querySelector("#paper-total").textContent = " / " + numbers.format(mainPapers.length);
  restoreRoute();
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

  } catch (error) {
    console.error("星数快照读取失败", error);
    starLoadState = "error";
  }
  renderStarOverview();
  renderRanking();
  if (catalogReady && !desk.hidden) {
    const code = detail.querySelector(".paper-code");
    if (code) {
      code.textContent = "代码";
      showCodeStars(code, detailId);
    }
    render();
  }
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
  const illustrated = linkedPapers.find(paper => figures[paper.id]);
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
  if (location.hash !== "#/leaderboard") return;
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

repoSearch.addEventListener("input", renderRanking);
boardGroup.addEventListener("change", renderRanking);
window.addEventListener("popstate", restoreRoute);
document.querySelector("#back-top").addEventListener("click", () => window.scrollTo(0, 0));
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector("#main-content").focus();
});
installControls();
installBackup();
restoreRoute();
loadStars();
loadPapers();
