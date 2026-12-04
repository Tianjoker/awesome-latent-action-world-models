"use strict";

// Public reading notes are keyed by the same paper ID as the private reading record.
let briefsById = new Map();
let briefsUnavailable = false;
const briefParts = {intro:"开头", method:"方法", evidence:"关键实验", related:"相关工作", next:"精读建议", notes:"精读线索"};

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

/** Show catalogue authors in source order, with the verified institutional byline below. */
function paperCredits(paper) {
  const credits = element("div", "paper-credits");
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

function chartLabel(value, unit) {
  const number = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 6}).format(value);
  return unit === "%" ? number + "%" : number;
}

/** Draw signed observations against a shared zero baseline, with original numeric labels. */
function plotExperiment(experiment) {
  const figure = element("figure", "experiment-chart");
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

function briefSection(title, content) {
  const section = element("section", "brief-section");
  section.append(element("h3", "", title));
  if (content) section.append(element("p", "", content));
  return section;
}

function personalActions(paper, brief) {
  const panel = briefSection("带去精读的问题");
  const label = element("label", "question-label");
  const input = element("textarea", "brief-question");
  input.setAttribute("aria-label", "我的追问");
  input.rows = 2;
  input.maxLength = 1000;
  input.placeholder = "留下读原文时想核对的问题";
  input.defaultValue = readerState.questions[paper.id] || "";
  label.append(input);
  const actions = element("div", "brief-actions");
  const message = element("p", "action-status");
  message.setAttribute("role", "status");
  const write = makeButton("保存追问", () => {
    readerState = readStoredState() || readerState;
    const value = input.value.trim();
    input.value = input.defaultValue = value;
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
    const sources = (brief?.experiments || []).map(exp => "[" + exp.locator + "](" + exp.source + ")");
    const lines = ["## " + paper.title, brief?.question, brief?.takeaway || paper.summary,
      "[论文原文](" + (brief?.source || paper.source) + ")", ...sources].filter(Boolean);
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
  actions.append(write, copy);
  panel.append(label, actions, message, manual);
  return panel;
}

/** Link a named comparison to its source and, when available, its catalogue entry. */
function relatedPaperLinks(paper, row) {
  const links = document.createDocumentFragment();
  links.append(link(row.name, row.source));
  const source = new URL(row.source);
  const arxivId = source.hostname === "arxiv.org"
    ? /^\/(?:abs|html|pdf)\/(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?\/?$/.exec(source.pathname)?.[1]
    : null;
  const peer = arxivId ? papersById.get(arxivId) : papers.find(item => item.source === row.source);
  if (peer && peer.id !== paper.id) {
    const internal = element("a", "related-internal", "站内导读");
    internal.href = "#/paper/" + encodeURIComponent(peer.id);
    links.append(" · ", internal);
  }
  return links;
}

/** The opening view keeps each result beside its own question, metric and source. */
function paperShowcase(paper, brief) {
  const section = element("section", "paper-showcase");
  section.setAttribute("aria-label", "论文速读");
  section.append(element("p", "showcase-question", brief.question),
    element("h3", "showcase-claim", brief.claim || brief.takeaway));

  const findings = element("div", "showcase-findings");
  for (const experiment of brief.experiments.slice(0, 2)) {
    const item = element("section", "showcase-finding");
    item.append(link(experiment.locator, experiment.source),
      element("h4", "", experiment.title), element("p", "", experiment.analysis));
    const values = element("details", "showcase-values");
    const summary = element("summary", "", experiment.metric + " · 查看数值");
    const numbers = element("dl");
    for (const point of experiment.series) {
      const unit = experiment.unit && experiment.unit !== "%" ? " " + experiment.unit : "";
      numbers.append(element("dt", "", point.label), element("dd", "", chartLabel(point.value, experiment.unit) + unit));
    }
    values.append(summary, numbers);
    item.append(values);
    findings.append(item);
  }
  if (findings.childElementCount) section.append(findings);
  else section.append(element("p", "brief-status", "原文实验待补。"));

  const context = element("dl", "showcase-context");
  const limit = brief.experiments[0]?.limitation;
  if (limit) context.append(element("dt", "", "结果边界"), element("dd", "", limit));
  const peer = brief.related[0];
  if (peer) {
    const comparison = element("dd");
    comparison.append(relatedPaperLinks(paper, peer), element("p", "", peer.relation));
    context.append(element("dt", "", "相关工作"), comparison);
  }
  if (brief.read_next) {
    const entry = element("dd", "", brief.read_next + " ");
    entry.append(link("核对原文", brief.source));
    context.append(element("dt", "", "精读入口"), entry);
  }
  section.append(context);
  return section;
}

function evidencePanel(experiment) {
  const panel = element("article", "experiment");
  panel.append(element("h4", "", experiment.title), plotExperiment(experiment));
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

/** Attach the verified study notes to the selected paper, in reading order. */
function paperNotes(paper, brief, figure) {
  const notes = element("div", "paper-notes");
  notes.id = "paper-notes";
  notes.tabIndex = -1;
  const study = brief.study || {};
  const problem = briefSection("研究问题与思路", brief.claim ? brief.takeaway : null);
  problem.dataset.part = "intro";
  if (study.problem) problem.append(element("p", "", study.problem));
  if (study.hypothesis) problem.append(element("p", "", study.hypothesis));
  const method = briefSection("方法与训练", brief.method);
  method.dataset.part = "method";
  if (figure) method.append(readerFigure(figure));
  for (const [title, text] of [["训练时", study.training], ["推理时", study.inference]]) {
    if (text) method.append(element("h4", "", title), element("p", "", text));
  }
  method.append(link("原文方法", brief.method_source));
  const evidence = briefSection("关键实验", study.protocol);
  evidence.dataset.part = "evidence";
  for (const experiment of brief.experiments) evidence.append(evidencePanel(experiment));
  if (study.interpretation) evidence.append(element("h4", "", "怎样理解这些结果"), element("p", "", study.interpretation));
  const cluster = briefSection("与相关工作的关系", brief.cluster);
  cluster.dataset.part = "related";
  const related = element("dl", "related-papers");
  for (const row of brief.related) {
    const name = element("dt");
    name.append(relatedPaperLinks(paper, row));
    related.append(name, element("dd", "", row.relation));
  }
  cluster.append(related);
  const next = briefSection("精读建议", brief.read_if);
  next.dataset.part = "next";
  next.append(element("p", "", brief.read_next));
  if (study.follow_up) next.append(element("p", "", study.follow_up));
  const source = link("核对原文 · " + brief.version, brief.source);
  next.append(source);
  notes.append(problem, method, evidence, cluster, next);
  return notes;
}

/** Resume the private section bookmark when reopening that paper's public link. */
function restoreBriefPart(part) {
  if (part === "intro") return;
  const section = detail.querySelector('[data-part="' + part + '"]');
  if (section && detail.clientHeight) detail.scrollTop += section.getBoundingClientRect().top - detail.getBoundingClientRect().top;
}

function rememberBriefPart() {
  if (!readerState || desk.hidden || !detail.clientHeight || !briefsById.has(detailId)) return;
  const boundary = detail.getBoundingClientRect().top + detail.clientHeight * .35;
  let part = "intro";
  for (const section of detail.querySelectorAll("[data-part]")) {
    if (section.getBoundingClientRect().top > boundary) break;
    part = section.dataset.part;
  }
  if (readerState.lastBrief?.id === detailId && readerState.lastBrief.part === part) return;
  readerState = readStoredState() || readerState;
  readerState.lastBrief = {id:detailId, part};
  persistState();
}
