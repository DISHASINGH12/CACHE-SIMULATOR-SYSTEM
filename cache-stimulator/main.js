import { createControlPanel } from "./components/controlPanel.js";
import { updateCacheView } from "./components/cacheView.js";
import { updateMetrics, finishMetrics } from "./components/metrics.js";
import { runSimulation } from "./logic/simulation.js";

createControlPanel((config) => {
  runSimulation(config, updateUI, finishSimulation);
});

function updateUI(data) {
  updateCacheView(data);
  updateMetrics(data);
}

function finishSimulation(data) {
  finishMetrics(data);
}