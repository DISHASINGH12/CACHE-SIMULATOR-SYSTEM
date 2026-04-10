export function updateCacheView(data) {
  const div = document.getElementById("cache-view");

  div.innerHTML = `
    <div class="section">
      <h2>Cache</h2>
      <p>
        Accessing: ${data.currentAddress} → 
        <span class="${data.result === 'HIT' ? 'hit' : 'miss'}">
        ${data.result}
        </span>
      </p>
      <p>Policy: ${data.currentPolicy}</p>
      ${data.cache.map(c => `<div class="cache-box">${c}</div>`).join("")}
    </div>
  `;
}