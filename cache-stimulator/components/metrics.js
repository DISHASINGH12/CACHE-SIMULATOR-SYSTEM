export function updateMetrics(data) {
  const div = document.getElementById("metrics");

  div.innerHTML = `
    <div class="section">
      <h2>Metrics</h2>
      <p>Accesses: ${data.accessCount}</p>
      <p>Hits: ${data.hits}</p>
      <p>Misses: ${data.misses}</p>
      <p>Switches: ${data.switchCount}</p>
    </div>
  `;
}

export function finishMetrics(data) {
  const div = document.getElementById("metrics");

  div.innerHTML += `
    <h3>Final Result</h3>
    <p>Hit Rate: ${data.hitRate}%</p>
  `;
}