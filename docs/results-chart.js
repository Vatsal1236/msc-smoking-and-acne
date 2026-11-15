"use strict";
// Read the reported smoking estimates loaded by study-results.js.
// This script changes the presentation when a reader selects a model.
const estimates = window.ACNE_EVIDENCE.smoking_estimates;
const modelText = {
  adjusted:
    "Adjusted for age, sex, onset age, acne duration and family history.",
  unadjusted:
    "Smoking as the only predictor. No adjustment for other characteristics.",
};
// Rebuild the plot and table from the same selected estimates.
function drawModel(model) {
  const rows = estimates.filter((row) => row.model === model);
  const chart = document.getElementById("forest-chart");
  const axisMin = 0.5,
    axisMax = 6,
    left = 36,
    right = 612;
  // A logarithmic axis gives equal spacing to equal ratios. OR = 1 is the reference.
  const x = (value) =>
    left +
    ((Math.log(value) - Math.log(axisMin)) /
      (Math.log(axisMax) - Math.log(axisMin))) *
      (right - left);
  let svg =
    '<svg viewBox="0 0 650 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  [0.5, 1, 2, 4, 6].forEach((tick) => {
    svg += `<line x1="${x(tick)}" y1="18" x2="${x(tick)}" y2="171" stroke="${tick === 1 ? "#7f8a76" : "#e5e9de"}" ${tick === 1 ? 'stroke-dasharray="4 5"' : ""}/>`;
    svg += `<text x="${x(tick)}" y="191" text-anchor="middle" fill="#62746b" font-family="Arial,sans-serif" font-size="12">${tick}</text>`;
  });
  // Each interval is drawn with end caps and a point for the reported odds ratio.
  rows.forEach((row, index) => {
    const y = 65 + index * 80;
    svg += `<text x="36" y="${y - 23}" fill="#1c302b" font-family="Arial,sans-serif" font-size="13">${row.comparison}</text>`;
    svg += `<line x1="${x(row.ci_lower)}" y1="${y}" x2="${x(row.ci_upper)}" y2="${y}" stroke="#173e36" stroke-width="3"/>`;
    [row.ci_lower, row.ci_upper].forEach(
      (v) =>
        (svg += `<line x1="${x(v)}" y1="${y - 7}" x2="${x(v)}" y2="${y + 7}" stroke="#173e36" stroke-width="2"/>`),
    );
    svg += `<circle cx="${x(row.or)}" cy="${y}" r="7" fill="#173e36" stroke="#fffefa" stroke-width="2"/>`;
  });
  svg +=
    '<text x="325" y="219" text-anchor="middle" fill="#62746b" font-family="Arial,sans-serif" font-size="11">Odds ratio · logarithmic scale · dashed line = 1</text></svg>';
  chart.innerHTML = svg;
  chart.setAttribute(
    "aria-label",
    `${model} smoking odds ratios. ` +
      rows
        .map(
          (r) =>
            `${r.comparison}: ${r.or.toFixed(2)}, approximate 95% CI ${r.ci_lower.toFixed(2)} to ${r.ci_upper.toFixed(2)}`,
        )
        .join(". "),
  );
  // Keep numerical values available as a readable table for assistive technology.
  const tbody = document.getElementById("estimate-rows");
  tbody.replaceChildren();
  rows.forEach((r) => {
    const tr = document.createElement("tr");
    [
      r.comparison,
      r.or.toFixed(2),
      `${r.ci_lower.toFixed(2)}–${r.ci_upper.toFixed(2)}`,
      r.p,
    ].forEach((value, index) => {
      const cell = document.createElement(index === 0 ? "th" : "td");
      if (index === 0) cell.scope = "row";
      cell.textContent = value;
      tr.append(cell);
    });
    tbody.append(tr);
  });
  document.getElementById("model-description").textContent = modelText[model];
  // aria-pressed communicates which model is active to keyboard and screen-reader users.
  document.querySelectorAll("[data-model]").forEach((button) => {
    const selected = button.dataset.model === model;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}
// Announce user-initiated changes without moving keyboard focus.
document.querySelectorAll("[data-model]").forEach((button) =>
  button.addEventListener("click", () => {
    drawModel(button.dataset.model);
    document.getElementById("model-announcement").textContent =
      `${button.textContent} estimates shown. ${modelText[button.dataset.model]}`;
  }),
);
drawModel("adjusted");
