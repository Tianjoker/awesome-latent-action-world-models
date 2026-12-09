import { getDocument, GlobalWorkerOptions } from "./pdfjs/build/pdf.min.mjs";
import { EventBus, PDFLinkService, PDFViewer } from "./pdfjs/web/pdf_viewer.mjs";

GlobalWorkerOptions.workerSrc = new URL("./pdfjs/build/pdf.worker.min.mjs", import.meta.url).href;
const byId = id => document.getElementById(id);
const eventBus = new EventBus();
const links = new PDFLinkService({ eventBus, externalLinkTarget: 2 });
const viewer = new PDFViewer({
  container: byId("scroll"), viewer: byId("viewer"), eventBus, linkService: links,
  imageResourcesPath: "./pdfjs/web/images/", annotationMode: 1,
});
links.setViewer(viewer);
let article, loading, stateKey, state, flushTimer, ready, draftPage;
const status = message => { byId("status").textContent = message; };

function persist() {
  clearTimeout(flushTimer);
  if (!state || !stateKey) return;
  try { localStorage.setItem(stateKey, JSON.stringify(state)); }
  catch { status("浏览器无法保存记录，本次阅读仍可继续。"); }
}

function goToPage(number) {
  viewer.scrollPageIntoView({ pageNumber: Math.max(1, Math.min(viewer.pagesCount, Math.trunc(number) || 1)) });
}

function showNotes() {
  byId("note-list").replaceChildren(...state.notes.map(note => {
    const button = document.createElement("button");
    button.textContent = "第" + note.page + "页 · " + note.text;
    button.onclick = () => { goToPage(note.page); if (innerWidth < 680) byId("notes").hidden = true; };
    return button;
  }));
}

eventBus.on("pagesinit", () => {
  viewer.currentScaleValue = "page-width";
  if (state.location) links.setHash(state.location);
  ready = true;
  for (const id of ["page", "zoom", "annotate"]) byId(id).disabled = false;
  byId("page").max = viewer.pagesCount;
  byId("total").textContent = " / " + viewer.pagesCount;
  byId("page").value = viewer.currentPageNumber;
  status("");
});
eventBus.on("pagechanging", event => { byId("page").value = event.pageNumber; });
eventBus.on("updateviewarea", ({location}) => {
  if (!ready) return;
  state.location = location.pdfOpenParams.slice(1);
  clearTimeout(flushTimer);
  flushTimer = setTimeout(persist, 180);
});
window.addEventListener("pagehide", persist);
byId("page").onchange = event => goToPage(Number(event.target.value));
byId("zoom").onchange = event => { viewer.currentScaleValue = event.target.value; };
byId("annotate").onclick = () => {
  if (!byId("note").value.trim()) {
    draftPage = viewer.currentPageNumber;
    byId("note").value = getSelection()?.toString().trim() || "";
  }
  byId("note-label").textContent = "记在第" + draftPage + "页";
  showNotes();
  byId("notes").hidden = false;
  byId("note").focus();
};
byId("close").onclick = () => { byId("notes").hidden = true; };
byId("form").onsubmit = event => {
  event.preventDefault();
  const text = byId("note").value.trim();
  if (!text) return;
  state.notes.unshift({page: draftPage, text});
  byId("note").value = "";
  persist();
  draftPage = viewer.currentPageNumber;
  byId("note-label").textContent = "记在第" + draftPage + "页";
  showNotes();
};

async function openPdf(options) {
  persist();
  ready = false;
  state = stateKey = null;
  byId("note").value = "";
  byId("notes").hidden = true;
  for (const id of ["page", "zoom", "annotate"]) byId(id).disabled = true;
  const previous = loading;
  viewer.setDocument(null);
  if (previous) previous.destroy().catch(() => {});
  status("正在加载PDF…");
  const task = getDocument({...options, isEvalSupported: false, enableXfa: false,
    cMapUrl: "./pdfjs/cmaps/", cMapPacked: true, standardFontDataUrl: "./pdfjs/standard_fonts/",
    wasmUrl: "./pdfjs/wasm/", iccUrl: "./pdfjs/iccs/"});
  loading = task;
  try {
    const pdf = await task.promise;
    if (task !== loading) return;
    stateKey = "lawm-fulltext:" + article.id + ":" + pdf.fingerprints.filter(Boolean).join(".");
    state = {notes: [], location: ""};
    try { Object.assign(state, JSON.parse(localStorage.getItem(stateKey) || "{}")); }
    catch { /* The current session can still hold notes. */ }
    links.setDocument(pdf);
    viewer.setDocument(pdf);
  } catch {
    if (task === loading) status("当前无法在站内读取这个PDF。可打开官方原文，或选择已下载的本机PDF继续阅读。");
  }
}

async function start() {
  const response = await fetch("../data/papers.json", {cache:"no-cache"});
  if (!response.ok) throw new Error("论文清单无法读取，请刷新重试。");
  const id = new URLSearchParams(location.search).get("paper");
  article = (await response.json()).find(paper => paper.id === id);
  if (!article) throw new Error("此链接没有对应的收录论文。");
  document.title = article.title + " · 全文";
  byId("paper-title").textContent = article.title;
  byId("source").href = article.source;
  byId("source").hidden = false;
  byId("file").disabled = false;
  byId("return").href = "../#/paper/" + encodeURIComponent(id);
  if (new URLSearchParams(location.search).get("from") === "brief")
    byId("return").href = "../#/brief/" + encodeURIComponent(id);
  byId("return").textContent = "返回论文";
  byId("file").onchange = async event => {
    const file = event.target.files[0];
    if (file) await openPdf({data:new Uint8Array(await file.arrayBuffer())});
  };
  if (article.arxiv) {
    await openPdf({url:"https://arxiv.org/pdf/" + encodeURIComponent(article.arxiv)});
  } else if (article.openreview) {
    const forum = new URL(article.openreview).searchParams.get("id");
    await openPdf({url:"https://openreview.net/pdf?id=" + encodeURIComponent(forum)});
  } else if (article.pdf && /^https:\/\//i.test(article.pdf)) {
    await openPdf({url: article.pdf});
  } else if (/^https:\/\/.+\.pdf(?:[?#]|$)/i.test(article.source)) {
    await openPdf({url: article.source});
  } else status("请选择这篇论文的PDF，或打开官方原文。");
}
start().catch(error => status(error.message));
