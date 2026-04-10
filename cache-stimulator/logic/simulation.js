export function runSimulation(config, updateUI, finishSimulation) {

  const { cacheSize, addresses, policy, nValue } = config;

  let cache = [];
  let hits = 0;
  let misses = 0;
  let accessCount = 0;
  let switchCount = 0;

  let currentPolicy = policy;
  let fifoQueue = [];
  let lruMap = new Map();

  function delay(ms) {
    return new Promise(res => setTimeout(res, ms));
  }

  function switchPolicy() {
    currentPolicy = currentPolicy === "FIFO" ? "LRU" : "FIFO";
    switchCount++;

    if (currentPolicy === "LRU") {
      lruMap.clear();
      cache.forEach(block => lruMap.set(block, accessCount));
    }

    if (currentPolicy === "FIFO") {
      fifoQueue = [...cache];
    }
  }

  async function simulate() {
    for (let address of addresses) {

      accessCount++;
      let result = "";

      if (cache.includes(address)) {
        hits++;
        result = "HIT";

        if (currentPolicy === "LRU") {
          lruMap.set(address, accessCount);
        }

      } else {
        misses++;
        result = "MISS";

        if (cache.length < cacheSize) {
          cache.push(address);

          if (currentPolicy === "FIFO") {
            fifoQueue.push(address);
          } else {
            lruMap.set(address, accessCount);
          }

        } else {

          if (currentPolicy === "FIFO") {
            const removed = fifoQueue.shift();
            const index = cache.indexOf(removed);
            cache[index] = address;
            fifoQueue.push(address);

          } else {
            let leastUsed = null;
            let minTime = Infinity;

            for (let [key, value] of lruMap.entries()) {
              if (value < minTime) {
                minTime = value;
                leastUsed = key;
              }
            }

            const index = cache.indexOf(leastUsed);
            cache[index] = address;
            lruMap.delete(leastUsed);
            lruMap.set(address, accessCount);
          }
        }
      }

      if (accessCount % nValue === 0 && accessCount !== 0) {
        const hitRate = (hits / accessCount) * 100;

        if (hitRate < 60) {   // FIXED BUG from your report
          switchPolicy();
        }
      }

      updateUI({
        cache: [...cache],
        hits,
        misses,
        accessCount,
        currentAddress: address,
        result,
        currentPolicy,
        switchCount
      });

      await delay(700);
    }

    finishSimulation({
      total: accessCount,
      hits,
      misses,
      hitRate: ((hits / accessCount) * 100).toFixed(2),
      switchCount,
      currentPolicy
    });
  }

  simulate();
}