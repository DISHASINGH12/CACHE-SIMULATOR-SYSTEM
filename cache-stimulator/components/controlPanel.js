export function createControlPanel(startCallback) {
  const div = document.getElementById("control-panel");

  div.innerHTML = `
    <div class="section">
      <h2>Control Panel</h2>
      Cache Size: <input id="size" type="number"><br>
      Addresses: <input id="addresses" type="text"><br>
      Policy:
      <select id="policy">
        <option value="FIFO">FIFO</option>
        <option value="LRU">LRU</option>
      </select><br>
      Check after N: <input id="nValue" type="number"><br>
      <button id="start">Start Simulation</button>
    </div>
  `;

  document.getElementById("start").onclick = () => {
    const config = {
      cacheSize: parseInt(document.getElementById("size").value),
      addresses: document.getElementById("addresses").value.split(",").map(Number),
      policy: document.getElementById("policy").value,
      nValue: parseInt(document.getElementById("nValue").value)
    };

    startCallback(config);
  };
}