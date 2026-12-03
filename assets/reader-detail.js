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
  const byline = element("div", "detail-authors");
  if (anonymousAuthors(paper.authors)) {
    byline.textContent = "作者匿名";
  } else if (paper.authors.length <= 3) {
    byline.textContent = paper.authors.join(", ");
  } else {
    const fullAuthors = element("details");
    const names = element("summary", "", paper.authors.slice(0, 3).join(", ") + " 等");
    names.append(element("span", "author-count", "全部" + paper.authors.length + "位作者"));
    fullAuthors.append(names, element("p", "author-list", paper.authors.join(", ")));
    byline.append(fullAuthors);
  }
  article.append(meta, title, byline, paperAffiliations(paper));

  const method = element("section", "detail-section");
  method.append(element("h3", "", "方法简介"), element("p", "detail-summary", paper.summary));
  article.append(method);
  const figure = figures[paper.arxiv];
  if (figure && /^https:\/\//i.test(figure.url)) article.append(readerFigure(figure));

  const labels = element("div", "detail-section paper-labels");
  for (const [caption, values] of [["模型类型", paper.model_types], ["动作表示", [representations[paper.representation]]], ["研究标签", paper.tags]]) {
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
  return article;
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
