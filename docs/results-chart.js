"use strict";

function setUpModelSwitch() {
  const estimates = window.ACNE_EVIDENCE?.smoking_estimates;
  if (!estimates) return;

  const controls = document.querySelector(".model-switch");
  const buttons = [...controls.querySelectorAll("[data-model]")];
  const figure = document.getElementById("forest-figure");
  const chart = document.getElementById("forest-chart");
  const tableBody = document.getElementById("estimate-rows");
  const description = document.getElementById("model-description");
  const output = document.getElementById("model-output");
  const status = document.getElementById("model-announcement");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const modelDescriptions = {
    adjusted: description.textContent.trim().replace(/\s+/g, " "),
    unadjusted: "Smoking was the only predictor in this model.",
  };
  const ticks = [0.5, 1, 2, 4, 6];
  let selectedModel = "adjusted";
  let animation;

  // Use the same log scale for both models so their intervals can be compared.
  function position(value) {
    const min = ticks[0];
    const max = ticks[ticks.length - 1];
    return 100 * Math.log(value / min) / Math.log(max / min);
  }

  function chartElement(className, label) {
    const element = document.createElement("div");
    element.className = className;
    if (label !== undefined) element.textContent = label;
    return element;
  }

  function drawPlot(rows) {
    const plot = document.createDocumentFragment();

    for (const row of rows) {
      const line = chartElement("forest-row");
      const label = chartElement("forest-label", row.comparison);
      const track = chartElement("forest-track");
      const reference = chartElement("forest-reference");
      const interval = chartElement("forest-interval");
      const point = chartElement("forest-point");
      const lower = position(row.ci_lower);
      const upper = position(row.ci_upper);

      reference.style.setProperty("--position", position(1) + "%");
      interval.style.setProperty("--position", lower + "%");
      interval.style.setProperty("--width", (upper - lower) + "%");
      point.style.setProperty("--position", position(row.or) + "%");
      track.append(reference, interval, point);
      line.append(label, track);
      plot.append(line);
    }

    const axis = chartElement("forest-ticks");
    for (const value of ticks) {
      const label = chartElement("forest-tick", value);
      label.style.setProperty("--position", position(value) + "%");
      axis.append(label);
    }
    plot.append(axis);
    chart.replaceChildren(plot);
  }

  // Both displays use the same estimates, including the rounded CI conversions.
  function render(model) {
    const rows = estimates.filter((row) => row.model === model);
    drawPlot(rows);

    const tableRows = rows.map((row) => {
      const tr = document.createElement("tr");
      const label = document.createElement("th");
      label.scope = "row";
      label.textContent = row.comparison;
      tr.append(label);

      const interval = row.ci_lower.toFixed(2) + "-" + row.ci_upper.toFixed(2);
      const values = [row.or.toFixed(2), interval, row.p];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        tr.append(cell);
      }
      return tr;
    });
    tableBody.replaceChildren(...tableRows);
    description.textContent = modelDescriptions[model];

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.model === model));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const model = button.dataset.model;
      if (model === selectedModel) return;

      selectedModel = model;
      render(model);

      // Update the view in place and leave keyboard focus on the control.
      status.textContent = button.textContent.trim() + " estimates shown.";
      animation?.cancel();
      if (!reduceMotion.matches && typeof output.animate === "function") {
        animation = output.animate(
          [{ opacity: 0.7, transform: "translateY(3px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 160, easing: "ease-out" },
        );
      }
    });
  }

  render(selectedModel);
  controls.hidden = false;
  figure.hidden = false;
}

function trackStudySections() {
  const nav = document.querySelector(".section-nav");
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  const mobileNav = window.matchMedia("(max-width: 51rem)");
  let currentIndex = 0;
  let framePending = false;

  // Read the boundary below the sticky bar and check at most once per frame.
  function update() {
    framePending = false;
    const navBottom = mobileNav.matches ? nav.getBoundingClientRect().bottom : 0;
    const readingLine = Math.max(100, navBottom + 32);
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
    let activeIndex = 0;

    for (const [index, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= readingLine) activeIndex = index;
    }
    if (atBottom) activeIndex = sections.length - 1;
    if (activeIndex === currentIndex) return;

    links[currentIndex].removeAttribute("aria-current");
    links[activeIndex].setAttribute("aria-current", "location");
    currentIndex = activeIndex;
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  document.addEventListener("toggle", scheduleUpdate, true);
  update();
}

setUpModelSwitch();
trackStudySections();
