"use strict";

const data = window.benchmarkData;
const selector = document.querySelector("#metric");
const charts = document.querySelector("#charts");
const note = document.querySelector("#chart-note");
const metrics = {
  p50: { title: "median forward latency", lowerIsBetter: true },
  p95: { title: "p95 forward latency", lowerIsBetter: true },
  throughput: { title: "throughput", lowerIsBetter: false },
  memory: { title: "peak allocated GPU memory", lowerIsBetter: true }
};
const tasks = {
  detection: "Object detection",
  classification: "Image classification",
  embedding: "Image embeddings"
};
const names = {
  "dinov3-vits16": "DINOv3 ViT-S/16",
  "dinov3-vits16-plus": "DINOv3 ViT-S+/16",
  "dinov3-vitb16": "DINOv3 ViT-B/16",
  "rfdetr-small": "RF-DETR Small",
  "rfdetr-medium": "RF-DETR Medium",
  "rfdetr-large": "RF-DETR Large",
  "dfine-s": "D-FINE-S", "dfine-m": "D-FINE-M", "dfine-l": "D-FINE-L",
  "deimv2-s": "DEIMv2-S", "deimv2-m": "DEIMv2-M", "deimv2-l": "DEIMv2-L",
  "eva02-tiny": "EVA-02-Tiny", "eva02-small": "EVA-02-Small", "eva02-base": "EVA-02-Base",
  "swinv2-t": "Swin V2-T", "swinv2-s": "Swin V2-S", "swinv2-b": "Swin V2-B"
};

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
}

function render() {
  const metric = selector.value;
  const { title, lowerIsBetter } = metrics[metric];
  const extreme = Math.max(...data.map(row => row[metric]));
  const scale = lowerIsBetter ? Math.ceil(extreme) : 1;
  note.textContent = `Each task's best ${title} is 1.00×. ${lowerIsBetter ? "Lower" : "Higher"} is better. The axis is shared across tasks for this metric.`;
  charts.replaceChildren();

  const axisRow = node("div", "chart-row");
  axisRow.setAttribute("aria-hidden", "true");
  const axis = node("div", "axis");
  for (const tick of [0, scale / 2, scale]) axis.append(node("span", "", `${tick}×`));
  axisRow.append(node("span"), axis);
  charts.append(axisRow);

  for (const [task, taskName] of Object.entries(tasks)) {
    const heading = node("h3", "", taskName);
    heading.id = `chart-${task}`;
    const group = node("div");
    group.setAttribute("role", "list");
    group.setAttribute("aria-labelledby", heading.id);
    const models = data.filter(row => row.task === task);
    models.sort((a, b) => (a[metric] - b[metric]) * (lowerIsBetter ? 1 : -1));
    for (const model of models) {
      const label = node("span", "", names[model.id]);
      label.append(" ", node("span", "shape", `${model.size}²`));
      const track = node("span", "track");
      track.setAttribute("aria-hidden", "true");
      const bar = node("span", "bar");
      bar.style.width = `${100 * model[metric] / scale}%`;
      track.append(bar);
      const row = node("div", "chart-row");
      row.setAttribute("role", "listitem");
      row.append(label, track, node("span", "value", `${model[metric].toFixed(2)}×`));
      group.append(row);
    }
    charts.append(heading, group);
  }
}

for (const model of data) {
  const row = node("tr");
  const link = node("a", "", model.digest ? "Published weights" : "Pinned revision");
  link.href = model.checkpoint;
  const checkpoint = node("td");
  checkpoint.append(link);
  if (model.digest) checkpoint.append(" · MD5 ", node("code", "", model.digest));
  row.append(node("td", "", names[model.id]), node("td", "", `${model.size} × ${model.size}`), checkpoint);
  document.querySelector("#checkpoint-rows").append(row);
}
selector.addEventListener("change", render);
render();
