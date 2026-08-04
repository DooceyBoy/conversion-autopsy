(() => {
  "use strict";

  const cases = window.CONVERSION_AUTOPSY_CASES || [];
  const tabs = document.querySelector("#case-tabs");
  const panel = document.querySelector("#case-panel");
  const title = document.querySelector("#case-title");
  const input = document.querySelector("#case-input");
  const position = document.querySelector("#case-position");
  const tier = document.querySelector("#case-tier");
  const output = document.querySelector("#diagnosis-output");
  const source = document.querySelector("#case-source");
  const status = document.querySelector("#run-status");
  const progress = document.querySelector("#run-line-fill");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let runToken = 0;

  if (!cases.length || !tabs || !panel) return;

  const escapeHTML = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const inlineMarkdown = (value) => {
    let safe = escapeHTML(value);
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return safe;
  };

  const wait = (milliseconds, token) => new Promise((resolve) => {
    window.setTimeout(() => resolve(token === runToken), milliseconds);
  });

  function buildTabs() {
    const fragment = document.createDocumentFragment();
    cases.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "case-tab";
      button.id = `tab-${item.id}`;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", "case-panel");
      button.setAttribute("aria-selected", String(index === 0));
      button.tabIndex = index === 0 ? 0 : -1;
      button.innerHTML = `
        <span class="tab-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="tab-name">${escapeHTML(item.name)}</span>
        <span class="tab-result">${escapeHTML(item.expected)}${item.confidence ? ` · ${escapeHTML(item.confidence)}` : ""}</span>
      `;
      button.addEventListener("click", () => selectCase(index, true));
      button.addEventListener("keydown", onTabKeydown);
      fragment.appendChild(button);
    });
    tabs.appendChild(fragment);
  }

  function onTabKeydown(event) {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = activeIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (activeIndex + 1) % cases.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (activeIndex - 1 + cases.length) % cases.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = cases.length - 1;
    selectCase(next, true);
    tabs.children[next].focus();
  }

  function setTabState(index) {
    [...tabs.children].forEach((tab, tabIndex) => {
      const selected = tabIndex === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `tab-${cases[index].id}`);
  }

  function buildOutput(item) {
    output.replaceChildren();
    item.output.forEach((entry) => {
      const row = document.createElement("dl");
      row.className = "output-field";
      row.dataset.label = entry.label;
      row.innerHTML = `<dt>${escapeHTML(entry.label)}</dt><dd>${inlineMarkdown(entry.value)}</dd>`;
      output.appendChild(row);
    });

    source.className = "case-source";
    source.innerHTML = `
      <span>ORIGINAL PUBLIC SOURCE</span>
      <a href="${escapeHTML(item.sourceUrl)}">${escapeHTML(item.sourceLabel)} <span aria-hidden="true">↗</span></a>
    `;
  }

  async function typeTitle(text, token) {
    if (reducedMotion.matches) {
      title.textContent = text;
      return true;
    }
    title.textContent = "";
    for (const character of text) {
      if (token !== runToken) return false;
      title.textContent += character;
      await new Promise((resolve) => window.setTimeout(resolve, 24));
    }
    return token === runToken;
  }

  async function reveal(item, token) {
    progress.className = "running";
    status.textContent = "READING EVIDENCE…";

    const typed = await typeTitle(item.name, token);
    if (!typed || token !== runToken) return;

    if (reducedMotion.matches) {
      [...output.children].forEach((row) => row.classList.add("visible"));
      source.classList.add("visible");
      progress.className = "done";
      status.textContent = item.expected === "OUT OF SCOPE" ? "BOUNDARY FOUND · STOP" : "FIRST MATCH FOUND · STOP";
      return;
    }

    if (!await wait(170, token)) return;
    for (const row of output.children) {
      row.classList.add("visible");
      if (!await wait(135, token)) return;
    }
    source.classList.add("visible");
    progress.className = "done";
    status.textContent = item.expected === "OUT OF SCOPE" ? "BOUNDARY FOUND · STOP" : "FIRST MATCH FOUND · STOP";
  }

  function selectCase(index, updateHash = false) {
    activeIndex = index;
    const token = ++runToken;
    const item = cases[index];
    setTabState(index);
    position.textContent = `CASE ${String(index + 1).padStart(2, "0")} / ${String(cases.length).padStart(2, "0")}`;
    tier.textContent = item.tier;
    input.textContent = item.input;
    title.textContent = "";
    progress.className = "";
    status.textContent = "READING EVIDENCE…";
    buildOutput(item);
    if (updateHash) history.replaceState(null, "", `#${item.id}`);
    reveal(item, token);
  }

  buildTabs();
  const hashIndex = cases.findIndex((item) => `#${item.id}` === window.location.hash);
  selectCase(hashIndex >= 0 ? hashIndex : 0, false);
})();
