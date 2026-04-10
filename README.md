# 📦 Cache Memory Simulator with Dynamic Replacement Policy Switching

## 📌 Overview

This project is a web-based simulator that demonstrates the working of cache memory and compares different cache replacement policies.

The simulator implements:

* FIFO (First In First Out)
* LRU (Least Recently Used)

It also introduces a **dynamic switching mechanism** that changes the replacement policy based on cache hit rate to improve performance.

---

## 🎯 Objective

To simulate cache memory behavior and analyze the performance of different replacement policies by dynamically switching between them using a rule-based approach.

---

## ⚙️ Features

* Single-level cache simulation
* FIFO replacement policy
* LRU replacement policy
* Dynamic policy switching (based on hit rate)
* Step-by-step memory access visualization
* Real-time hit/miss tracking
* Performance metrics display
* Interactive user inputs

---

## 🧠 How It Works

1. User inputs:

   * Cache size
   * Memory address sequence
   * Initial replacement policy
   * N (interval for checking performance)

2. For each memory access:

   * Check if data is in cache (HIT/MISS)
   * Update cache accordingly
   * Apply FIFO or LRU policy if needed

3. After every N accesses:

   * Calculate hit rate
   * If hit rate < 60% → switch policy

---

## 🔄 Dynamic Switching Rule

```
If Hit Rate < 60% → Switch Policy (FIFO ↔ LRU)
```

---

## 📊 Metrics Displayed

* Total Accesses
* Hits
* Misses
* Hit Rate
* Current Policy
* Number of Policy Switches

---

## 🛠️ Tech Stack

* HTML
* CSS
* JavaScript
* (Optional) React + Vite version

---

## 🚀 How to Run

### 🔹 Option 1: HTML Version

1. Open project folder
2. Double click `index.html`
3. Run directly in browser

---

### 🔹 Option 2: React Version

```bash
npm install
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## 📁 Project Structure

```
cacheSimulator/
 ├── index.html
 ├── style.css
 ├── script.js
 ├── src/ (React version)
 ├── package.json
```

---

## 👥 Team Members

* Disha Singh
* Raghav Jee Ojha
* Samrat Singh

---

## 📽️ Demo Video

👉 *(Add your Google Drive link here)*

---

## 🔗 GitHub Repository

👉 *(Repo link here)*

---

## 🔮 Future Scope

* Multi-level cache simulation
* Additional policies (LFU, Random)
* Graphical performance analysis
* Step-by-step manual control
* UI/UX improvements

---

## 📚 Concepts Used

* Cache Memory
* Memory Hierarchy
* Replacement Policies
* Hit Rate / Miss Rate
* Performance Optimization

---

## ✅ Conclusion

This project provides a practical and interactive way to understand cache memory behavior and the impact of replacement policies. The dynamic switching mechanism enhances performance and demonstrates adaptive system design.
