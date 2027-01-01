const stages = [
  { name: "Interphase", description: "The cell grows and copies its DNA. Each chromosome is replicated before division begins.", count: "STAGE 1 OF 6", shape: "normal" },
  { name: "Prophase", description: "Chromatin condenses into visible chromosomes. The nuclear envelope begins to break down and the spindle forms.", count: "STAGE 2 OF 6", shape: "prophase" },
  { name: "Metaphase", description: "Chromosomes line up along the cell's equator. Spindle fibres attach to their centromere regions.", count: "STAGE 3 OF 6", shape: "metaphase" },
  { name: "Anaphase", description: "Sister chromatids separate and move toward opposite poles of the cell.", count: "STAGE 4 OF 6", shape: "anaphase" },
  { name: "Telophase", description: "Chromosomes reach opposite poles, begin to decondense, and new nuclear envelopes form.", count: "STAGE 5 OF 6", shape: "telophase" },
  { name: "Cytokinesis", description: "The cytoplasm divides, producing two daughter cells that are usually genetically identical to the parent cell.", count: "STAGE 6 OF 6", shape: "cytokinesis" }
];

let current = 0;
const title = document.querySelector("#stage-title");
const description = document.querySelector("#stage-description");
const count = document.querySelector("#stage-count");
const scene = document.querySelector("#cell-scene");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const stageButtons = document.querySelector("#stage-buttons");

function render() {
  const stage = stages[current];
  title.textContent = stage.name;
  description.textContent = stage.description;
  count.textContent = stage.count;
  previous.disabled = current === 0;
  next.disabled = current === stages.length - 1;
  stageButtons.querySelectorAll("button").forEach((button, index) => {
    button.classList.toggle("active", index === current);
    button.setAttribute("aria-current", index === current ? "step" : "false");
  });
  scene.dataset.stage = stage.shape;
}
stages.forEach((stage, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = stage.name;
  button.addEventListener("click", () => { current = index; render(); });
  stageButtons.append(button);
});
previous.addEventListener("click", () => { current--; render(); });
next.addEventListener("click", () => { current++; render(); });
render();
