"use strict";

/** Render the selected paper using its catalogue record and the verified source maps. */
function renderPaperDetail(paper) {
  const article = element("article", "reader-paper");
  article.setAttribute("aria-labelledby", "detail-heading");
  const meta = element("div", "detail-meta");
  const date = element("time", "", "首次公开 " + paper.published);
  date.dateTime = paper.published;
  meta.append(element("span", "tag " + paper.group, groupNames[paper.group]), date);
  if (paper.publication_status) meta.append(element("span", "publication-status", paper.publication_status));

  const title = element("h2", "detail-title", paper.title);
  title.id = "detail-heading";
  title.tabIndex = -1;
  title.lang = "en";
  article.append(meta, title, paperCredits(paper));

  const brief = briefsById.get(paper.id);
  const sourceFigure = figures[paper.id];
  const figure = sourceFigure && /^https:\/\//i.test(sourceFigure.url) ? sourceFigure : null;
  const original = originalsById.get(paper.id);
  const overview = element("section", "core-method");
  overview.append(element("h3", "", "核心方法"), element("p", "", paper.summary));
  if (brief) overview.append(link("原文方法", brief.method_source));
  article.append(overview);
  if (brief) {
    article.append(paperShowcase(paper, brief));
  } else {
    const status = briefsUnavailable ? "详细笔记暂时无法载入。" : "原文笔记待补。";
    article.append(element("p", "brief-status", status));
  }
  const chat = renderPaperChat(paper, brief, original);
  chat.panel.id = "paper-chat-panel";
  article.append(paperOriginals(paper, original), chat);
  if (brief) article.append(paperNotes(paper, brief, figure));
  else if (figure) article.append(readerFigure(figure));

  const labels = element("div", "detail-section paper-labels");
  const representationLabel = paper.group === "spatial" ? "空间表示" : ["code", "related"].includes(paper.group) ? "状态表示" : "动作表示";
  const representationValue = paper.group === "spatial" && paper.representation === "other" ? null : representations[paper.representation];
  for (const [caption, values] of [["模型类型", paper.model_types], [representationLabel, representationValue ? [representationValue] : []], ["研究标签", paper.tags]]) {
    if (!values?.length) continue;
    const row = element("div", "paper-label-row");
    row.append(element("span", "label-caption", caption), element("span", "", values.join(" · ")));
    labels.append(row);
  }
  article.append(labels);

  const links = element("div", "paper-links");
  const used = new Set([paper.source]);
  const html = readerHtmlSource(paper.arxiv, [figure?.source, affiliations[paper.id]?.source]);
  for (const [label, url] of [["读网页版", html], ["代码", paper.code], ["项目主页", paper.project], ["OpenReview", paper.openreview]]) {
    if (!url || used.has(url)) continue;
    const anchor = link(label, url);
    if (!anchor.hasAttribute("href")) continue;
    used.add(url);
    if (label === "代码") {
      anchor.className = "paper-code";
      showCodeStars(anchor, paper.id);
    }
    links.append(anchor);
  }
  if (links.childElementCount) article.append(links);
  const questions = personalActions(paper, brief);
  questions.dataset.part = "notes";
  article.append(questions);
  return article;
}

/** Display the authors' wording from the cited version inside the selected paper. */
function paperOriginals(paper, original) {
  const panel = element("details", "paper-originals");
  const toggle = element("summary", "", "作者原文");
  toggle.append(element("span", "", "Abstract · Contributions"));
  panel.append(toggle);
  if (originalsUnavailable) {
    panel.append(element("p", "", "原文数据暂时无法载入。"), link("打开论文", paper.source));
    return panel;
  }
  const abstract = original?.abstract;
  const contributions = original?.contributions;
  const source = original?.source || paper.source;
  const head = element("div", "original-heading");
  head.append(element("h3", "", abstract?.excerpt ? "Abstract · 节选" : "Abstract"), link("摘要出处", abstract?.source || source));
  panel.append(head);
  const body = element("p", "original-text", abstract?.text || (abstract?.sourceOnly ? "可在摘要出处阅读作者原文。" : "摘要原文待核对。"));
  if (abstract?.text) body.lang = "en";
  panel.append(body);
  const heading = element("div", "original-heading");
  heading.append(element("h3", "", "Contributions"));
  if (contributions?.excerpt) heading.append(element("small", "", "作者原文节选"));
  else if (contributions?.status === "passage") heading.append(element("small", "", "作者正文原段"));
  heading.append(link("贡献出处", contributions?.source || source));
  panel.append(heading);
  if (contributions?.items?.length) {
    const listed = contributions.status === "explicit" && contributions.items.length > 1;
    const content = element(listed ? "ol" : "div", "original-text");
    content.lang = "en";
    for (const item of contributions.items) content.append(element(listed ? "li" : "p", "", item));
    panel.append(content);
  } else {
    panel.append(element("p", "", contributions?.sourceOnly ? "可在贡献出处阅读作者的论述。" : "作者陈述贡献的原文待核对。"));
  }
  if (original?.version) panel.append(element("small", "original-version", original.version));
  if (original?.license) panel.append(link("原文许可", original.license));
  return panel;
}

/** A cited figure or affiliation can establish an HTML edition for the same arXiv ID. */
function readerHtmlSource(arxiv, sources) {
  for (const source of sources) {
    const match = /^https:\/\/arxiv\.org\/html\/(\d{4}\.\d{4,5})(?:v\d+)?\/?(?:#.*)?$/.exec(source);
    if (match && match[1] === arxiv) return source.split("#")[0];
  }
  return null;
}

/** Keep the figure source accessible when the remote image cannot be displayed. */
function readerFigure(figure) {
  const preview = element("figure", "detail-figure");
  const caption = element("figcaption");
  const label = element("span", "figure-label", "方法图");
  caption.append(label);
  const source = link("查看图源", figure.source);
  if (source.hasAttribute("href")) caption.append(source);
  const zoom = element("button", "detail-figure-zoom");
  zoom.type = "button";
  zoom.disabled = true;
  const loading = element("span", "", "正在加载方法图…");
  zoom.setAttribute("aria-label", "放大方法图");
  zoom.title = "放大方法图";
  const image = element("img");
  image.loading = "lazy";
  image.alt = figure.alt || "论文方法图";
  image.decoding = "async";
  image.referrerPolicy = "no-referrer";
  image.addEventListener("load", () => {
    loading.remove();
    zoom.disabled = false;
  }, { once: true });
  image.addEventListener("error", () => {
    zoom.remove();
    label.textContent = "方法图加载失败";
  }, { once: true });
  image.src = figure.url;
  zoom.append(loading, image);
  zoom.addEventListener("click", () => {
    const expanded = document.getElementById("zoom-image");
    expanded.alt = image.alt;
    expanded.referrerPolicy = "no-referrer";
    expanded.src = figure.url;
    document.getElementById("figure-dialog").showModal();
  });
  preview.append(caption, zoom);
  return preview;
}

document.getElementById("close-figure").addEventListener("click", () => {
  document.getElementById("figure-dialog").close();
});
