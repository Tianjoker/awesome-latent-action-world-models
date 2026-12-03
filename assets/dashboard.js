"use strict";

const dashboard = document.getElementById("library");
let briefsById = new Map();
let briefsUnavailable = false;
let dashboardStatus = {};
let dashboardGroup = "all";
let dashboardCollection = "latest";
let openBriefId = null;
let readingTimer;
const briefParts = {intro:"开头", method:"方法", evidence:"关键实验", related:"相关工作", next:"精读建议", notes:"精读线索"};

function setDashboardData(result, status) {
  briefsUnavailable = result.status !== "fulfilled";
  briefsById = new Map(Object.entries(result.value?.briefs || {}));
  dashboardStatus = status || {};
}

/** Carry over the one-paper design preview into the existing reading record. */
function migratePreviewState() {
  if (localOnly) return;
  const previewKey = "lawm-brief-preview-2612.00916";
  try {
    const raw = localStorage.getItem(previewKey);
    if (!raw) return;
    const preview = JSON.parse(raw) || {};
    const id = "2612.00916";
    if (preview.saved === true) readerState.saved[id] ??= new Date().toISOString();
    if (typeof preview.question === "string" && preview.question) readerState.questions[id] ??= preview.question;
    persistState();
    if (!localOnly) localStorage.removeItem(previewKey);
  } catch {
    // A malformed legacy preview does not affect the main reading record.
  }
}

function dashboardLoadError() {
  const error = element("p", "dash-loading", "论文清单暂时无法载入。");
  error.append(makeButton("重新载入", loadPapers));
  dashboard.replaceChildren(error);
}

function dashLink(text, href, className = "") {
  const anchor = element("a", className, text);
  anchor.href = href;
  return anchor;
}

function paperRouteLink(paper, brief = briefsById.has(paper.id)) {
  return (brief ? "#/brief/" : "#/paper/") + encodeURIComponent(paper.id);
}

/** Show catalogue authors in source order, with the verified institutional byline below. */
function dashboardCredits(paper) {
  const credits = element("div", "dashboard-credits");
  const authors = paper.authors;
  const anonymous = paper.publication_status === "匿名投稿" || (authors.length > 0 && anonymousAuthors(authors));
  const row = element("div", "credit-authors");
  row.append(element("span", "credit-label", "作者"));
  if (anonymous || !authors.length) {
    row.append(element("span", "", anonymous ? "匿名投稿" : "作者待核实"));
  } else if (authors.length <= 5) {
    row.append(element("span", "", authors.join(", ")));
  } else {
    const names = element("div", "credit-names");
    const more = element("details", "more-authors");
    more.append(element("summary", "", "共" + authors.length + "位作者"),
      element("div", "remaining-authors", authors.slice(3).join(", ")));
    names.append(element("span", "", authors.slice(0, 3).join(", ") + " 等"), more);
    row.append(names);
  }
  const units = paperAffiliations(paper);
  if (!units.querySelector(".affil-label")) {
    if (!authors.length && !anonymous) units.textContent = affiliationStatus;
    units.prepend(element("span", "affil-label", "论文署名单位"));
  }
  credits.append(row, units);
  return credits;
}

function briefPaperList() {
  return papers.filter(paper => briefsById.has(paper.id)).sort((a, b) =>
    b.added_at.localeCompare(a.added_at) || b.published.localeCompare(a.published) || a.id.localeCompare(b.id));
}

function chartLabel(value, unit) {
  const number = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 6}).format(value);
  return unit === "%" ? number + "%" : number;
}

/** Draw signed observations against a shared zero baseline, with original numeric labels. */
function plotExperiment(experiment, compact = false) {
  const figure = element("figure", compact ? "experiment-chart compact-chart" : "experiment-chart");
  const caption = element("figcaption", "chart-caption");
  caption.append(element("strong", "", experiment.metric),
    element("span", "", experiment.unit ? "单位 " + experiment.unit : experiment.locator));
  figure.append(caption);
  const values = experiment.series.map(item => item.value);
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  const range = high - low || 1;
  const zero = -low * 100 / range;
  const list = element("ul", "chart-series");
  for (const {label, value} of experiment.series) {
    const row = element("li", "chart-observation");
    const track = element("span", "chart-track");
    track.setAttribute("aria-hidden", "true");
    track.style.setProperty("--zero", zero + "%");
    const bar = element("span", "chart-bar");
    bar.style.left = (Math.min(value, 0) - low) * 100 / range + "%";
    bar.style.width = Math.abs(value) * 100 / range + "%";
    track.append(bar);
    row.append(element("span", "chart-label", label), track,
      element("span", "chart-value", chartLabel(value, experiment.unit)));
    list.append(row);
  }
  figure.append(list, link("数据重绘 · " + experiment.locator, experiment.source));
  return figure;
}

function featuredStory(paper) {
  const brief = briefsById.get(paper.id);
  const story = element("article", "dash-feature");
  const copy = element("div", "feature-copy");
  copy.append(element("span", "feature-category", groupNames[paper.group] + " · " + paper.published), element("h2", "", paper.title),
    dashboardCredits(paper), element("p", "guide-question", brief.question),
    element("p", "feature-takeaway", brief.takeaway),
    dashLink("读导读与实验", paperRouteLink(paper), "dash-primary"));
  story.append(copy, plotExperiment(brief.experiments[0], true));
  return story;
}

function dashboardHeading(label, title) {
  const head = element("div", "dash-heading");
  head.append(element("h1", "", title), element("p", "dash-subtitle", label));
  return head;
}

function savedSection() {
  const box = element("section", "dashboard-saved");
  box.id = "dash-saved";
  box.append(element("h2", "", "我的精读清单"));
  const resume = readerState.lastBrief;
  const lastPaper = papersById.get(resume?.id);
  if (lastPaper && briefsById.has(lastPaper.id)) {
    const last = element("div", "resume-brief");
    last.append(element("span", "", "继续上次导读 · " + briefParts[resume.part]),
      dashLink(lastPaper.title, paperRouteLink(lastPaper)));
    box.append(last);
  }
  const saved = papers.filter(paper => readerState.saved[paper.id]).sort((a, b) =>
    readerState.saved[b.id].localeCompare(readerState.saved[a.id]));
  if (!saved.length) box.append(element("p", "dash-muted", "从导读或论文库中保存想精读的工作。"));
  for (const paper of saved.slice(0, 5)) {
    const item = element("div", "saved-line");
    item.append(dashLink(paper.title, paperRouteLink(paper)));
    if (readerState.questions[paper.id]) item.append(element("p", "", readerState.questions[paper.id]));
    box.append(item);
  }
  if (saved.length) box.append(dashLink("在论文库查看全部 " + saved.length + " 篇", "#/catalogue/saved", "dash-inline"));
  return box;
}

function refreshDashboardState() {
  if (!catalogReady || dashboard.hidden) return;
  const savedBox = dashboard.querySelector("#dash-saved");
  if (savedBox) savedBox.replaceWith(savedSection());
  const save = dashboard.querySelector("[data-save-brief]");
  if (save) {
    const saved = Boolean(readerState.saved[save.dataset.saveBrief]);
    save.textContent = saved ? "已留待精读" : "留待精读";
    save.setAttribute("aria-pressed", String(saved));
  }
}

function dashboardEntries() {
  const section = element("section", "dashboard-entries");
  section.id = "dash-entries";
  const header = element("div", "dash-list-head");
  header.append(element("h2", "", "论文与导读"));
  const filters = element("label", "dash-filters");
  filters.append(element("span", "sr-only", "研究专题"));
  const select = element("select");
  for (const [key, name] of Object.entries(groupNames)) select.add(new Option(key === "all" ? "全部专题" : name, key));
  select.value = dashboardGroup;
  select.onchange = () => {
    dashboardGroup = select.value;
    section.replaceWith(dashboardEntries());
    dashboard.querySelector(".dash-filters select").focus();
  };
  filters.append(select);
  header.append(filters);
  const tabs = element("div", "dash-tabs");
  const verified = briefPaperList();
  for (const [key, label, count] of [["latest", "最近收录", latestIds.size], ["reviewed", "全部导读", verified.length]]) {
    const button = makeButton("", () => {
      dashboardCollection = key;
      section.replaceWith(dashboardEntries());
      dashboard.querySelector(".dash-tabs [aria-pressed=true]").focus();
    }, "dash-tab");
    button.setAttribute("aria-pressed", String(key === dashboardCollection));
    button.append(label, element("span", "", count));
    tabs.append(button);
  }
  const list = element("div", "dash-paper-list");
  const collection = dashboardCollection === "latest" ? papers.filter(p => latestIds.has(p.id)) : verified;
  for (const p of collection.filter(p => dashboardGroup === "all" || dashboardGroup === p.group)) {
    const b = briefsById.get(p.id);
    const row = element("article", "dash-paper-row");
    const title = element("h3", "entry-heading");
    title.append(dashLink(p.title, paperRouteLink(p), "entry-title"));
    row.append(element("p", "entry-meta", groupNames[p.group] + " · " + (b ? "已有导读" : briefsUnavailable ? "导读数据暂缺" : "待核原文") + " · " + p.published),
      title, dashboardCredits(p));
    if (b) row.append(element("p", "guide-question", b.question), element("p", "entry-summary", b.takeaway));
    list.append(row);
  }
  if (!list.childElementCount) list.append(element("p", "dash-muted", "此范围内暂无论文。"));
  section.append(header, tabs, list);
  return section;
}

function renderHome() {
  const reviewed = briefPaperList();
  const feature = reviewed.find(p => latestIds.has(p.id)) || reviewed[0];
  const overview = element("div", "dashboard-home");
  const meta = [papers.length + " 篇已收录", briefsUnavailable ? "导读数据读取失败" : reviewed.length + " 篇有原文导读"];
  if (dashboardStatus.latest_added_at) meta.push("最近收录 " + dateFormat.format(new Date(dashboardStatus.latest_added_at)));
  if (dashboardStatus.last_checked_at) meta.push("上次检索 " + dateFormat.format(new Date(dashboardStatus.last_checked_at)));
  overview.append(dashboardHeading(meta.join("　·　"), "研究总览"));
  if (feature) overview.append(featuredStory(feature));
  if (briefsUnavailable) overview.append(makeButton("重新读取导读", () => location.reload(), "dash-action"));
  const lower = element("div", "dashboard-columns");
  lower.append(dashboardEntries(), savedSection());
  overview.append(lower);
  dashboard.replaceChildren(overview);
}

function briefSection(title, content) {
  const section = element("section", "brief-section");
  section.append(element("h2", "", title));
  if (content) section.append(element("p", "", content));
  return section;
}

function personalActions(paper, brief) {
  const panel = briefSection("带去精读的问题");
  const label = element("label", "question-label", "我的追问");
  const input = element("textarea", "brief-question");
  input.rows = 2;
  input.maxLength = 1000;
  input.placeholder = "留下读原文时想核对的问题";
  input.value = readerState.questions[paper.id] || "";
  label.append(input);
  const actions = element("div", "brief-actions");
  const message = element("p", "action-status");
  message.setAttribute("role", "status");
  const save = makeButton("", () => {
    toggleSavedPaper(paper.id);
    refreshDashboardState();
  }, "dash-action");
  save.dataset.saveBrief = paper.id;
  const write = makeButton("保存追问", () => {
    readerState = readStoredState() || readerState;
    const value = input.value.trim();
    if (value) readerState.questions[paper.id] = value;
    else delete readerState.questions[paper.id];
    persistState();
    message.textContent = localOnly ? "追问已暂存于本页。" : "追问已保存在当前浏览器。";
  }, "dash-action");
  const manual = element("textarea", "brief-question");
  manual.hidden = true;
  manual.readOnly = true;
  manual.setAttribute("aria-label", "可复制的Markdown精读线索");
  const copy = makeButton("复制Markdown线索", async () => {
    const sources = brief.experiments.map(exp => "[" + exp.locator + "](" + exp.source + ")");
    const lines = ["## " + paper.title, brief.question, brief.takeaway,
      "[" + brief.version + " 原文](" + brief.source + ")", ...sources];
    if (input.value.trim()) lines.push("我的追问：" + input.value.trim());
    const value = lines.join("\n\n");
    try {
      await navigator.clipboard.writeText(value);
      message.textContent = "精读线索已复制。";
    } catch {
      manual.hidden = false;
      manual.value = value;
      manual.select();
      message.textContent = "已选中精读线索，可使用系统复制快捷键。";
    }
  }, "dash-action");
  actions.append(save, write, copy);
  panel.append(label, actions, message, manual);
  return panel;
}

function evidencePanel(experiment) {
  const panel = element("article", "experiment");
  panel.append(element("h3", "", experiment.title), plotExperiment(experiment));
  if (experiment.figure) {
    const original = experiment.figure;
    const figure = element("figure", "experiment-original");
    const button = makeButton("", () => {
      const image = document.querySelector("#zoom-image");
      image.src = original.url;
      image.alt = original.caption;
      document.querySelector("#figure-dialog").showModal();
    }, "detail-figure-zoom");
    button.setAttribute("aria-label", "放大原文实验图");
    const image = element("img");
    image.alt = original.caption;
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("error", () => button.remove(), {once: true});
    image.src = original.url;
    button.append(image);
    const caption = element("figcaption", "", original.caption + " ");
    caption.append(link("原文实验图", original.source));
    figure.append(button, caption);
    panel.append(figure);
  }
  panel.append(element("p", "result-interpretation", experiment.analysis),
    element("p", "result-limit", "适用范围 · " + experiment.limitation));
  return panel;
}

/** Present methods, observed comparisons and related work separately from personal notes. */
function renderBrief(paper, brief) {
  const article = element("article", "research-brief");
  const top = element("div", "brief-intro");
  top.dataset.part = "intro";
  const back = dashLink("返回研究总览", "#library", "brief-back");
  top.append(back, element("p", "brief-kicker", [groupNames[paper.group], "原文导读", paper.published, brief.version].join(" · ")),
    element("h1", "", paper.title), dashboardCredits(paper), element("h2", "guide-question", brief.question));
  const takeaway = element("p", "brief-takeaway", brief.takeaway);
  const decision = element("div", "reading-decision");
  decision.append(element("h2", "", "值得精读吗？"), element("p", "", brief.read_if));
  const links = element("div", "brief-actions");
  links.append(link("论文原文", brief.source),
    dashLink("站内读全文", "./assets/fulltext.html?paper=" + encodeURIComponent(paper.id) + "&from=brief"),
    dashLink("查看题录", paperRouteLink(paper, false)));
  if (paper.code) links.append(link("官方代码", paper.code));
  top.append(takeaway, decision, links);

  const method = briefSection("方法改了什么", brief.method);
  method.append(link("核对原文方法", brief.method_source));
  const evidence = briefSection("关键实验与证据");
  for (const exp of brief.experiments) evidence.append(evidencePanel(exp));
  const cluster = briefSection("在相关工作中的位置", brief.cluster);
  const related = element("dl", "related-papers");
  for (const row of brief.related) {
    const name = element("dt");
    name.append(link(row.name, row.source));
    const source = new URL(row.source);
    const arxivId = source.hostname === "arxiv.org"
      ? /^\/(?:abs|html|pdf)\/(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?\/?$/.exec(source.pathname)?.[1]
      : null;
    const peer = arxivId ? papersById.get(arxivId) : papers.find(item => item.source === row.source);
    if (peer && peer.id !== paper.id) {
      name.append(" · ", dashLink(briefsById.has(peer.id) ? "对照这篇导读" : "查看站内题录", paperRouteLink(peer)));
    }
    related.append(name, element("dd", "", row.relation));
  }
  cluster.append(related);
  const next = briefSection("精读建议", brief.read_next);
  const questions = personalActions(paper, brief);
  next.dataset.part = "next";
  const contents = element("nav", "brief-contents");
  contents.setAttribute("aria-label", "本篇导读");
  for (const [part, section] of [["method", method], ["evidence", evidence], ["related", cluster], ["notes", questions]]) {
    section.dataset.part = part;
    const heading = section.querySelector("h2");
    heading.tabIndex = -1;
    contents.append(makeButton(briefParts[part], () => {
      heading.focus({preventScroll: true});
      section.scrollIntoView({block: "start"});
    }, "brief-jump"));
  }
  top.append(contents);
  const body = element("div", "brief-body");
  body.append(method, evidence, cluster, next, questions);
  article.append(top, body);
  dashboard.replaceChildren(article);
  refreshDashboardState();
  document.title = paper.title + " · 研究导读";
}

/** Keep a section-level bookmark in the same private state as the reading queue. */
function rememberBriefPart() {
  if (!openBriefId || dashboard.hidden || !readerState) return;
  let part = "intro";
  for (const section of dashboard.querySelectorAll("[data-part]")) {
    if (section.getBoundingClientRect().top > innerHeight * .33) break;
    part = section.dataset.part;
  }
  if (document.documentElement.scrollHeight > innerHeight && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    part = "notes";
  }
  if (readerState.lastBrief?.id === openBriefId && readerState.lastBrief.part === part) return;
  readerState = readStoredState() || readerState;
  readerState.lastBrief = {id:openBriefId, part};
  persistState();
}

window.addEventListener("scroll", () => {
  if (!openBriefId || dashboard.hidden) return;
  clearTimeout(readingTimer);
  readingTimer = setTimeout(rememberBriefPart, 160);
}, {passive:true});
window.addEventListener("pagehide", rememberBriefPart);

function renderDashboard() {
  clearTimeout(readingTimer);
  openBriefId = null;
  const match = /^#\/brief\/([^/]+)$/.exec(location.hash);
  if (!match) {
    renderHome();
    return;
  }
  const paper = papersById.get(match[1]);
  const brief = briefsById.get(match[1]);
  if (!paper || !brief) {
    const empty = element("div", "dash-loading", briefsUnavailable ? "导读文件暂时无法读取。 " : "这个编号暂时没有已核导读。 ");
    empty.append(paper ? dashLink("查看论文题录", paperRouteLink(paper, false)) : dashLink("返回总览", "#library"));
    dashboard.replaceChildren(empty);
    return;
  }
  renderBrief(paper, brief);
  openBriefId = paper.id;
  const resume = readerState.lastBrief;
  if (resume?.id === paper.id && resume.part !== "intro") {
    dashboard.querySelector('[data-part="' + resume.part + '"]')?.scrollIntoView({block:"start"});
  } else window.scrollTo(0, 0);
  rememberBriefPart();
}
